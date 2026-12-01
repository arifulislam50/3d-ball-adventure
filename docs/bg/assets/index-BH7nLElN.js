(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Sc="180",Oh=0,pf=1,kh=2,Yd=1,jd=2,_i=3,Gi=0,hn=1,_n=2,Oi=0,ki=1,Tn=2,mf=3,gf=4,Bh=5,ns=100,zh=101,Gh=102,Hh=103,Vh=104,Wh=200,Xh=201,qh=202,$h=203,yl=204,bl=205,Yh=206,jh=207,Kh=208,Zh=209,Jh=210,Qh=211,ep=212,tp=213,np=214,Ml=0,Sl=1,wl=2,ir=3,El=4,Tl=5,Al=6,Cl=7,Kd=0,ip=1,sp=2,Bi=0,rp=1,ap=2,op=3,lp=4,cp=5,fp=6,dp=7,Zd=300,sr=301,rr=302,qa=303,Rl=304,lo=306,Pl=1e3,ss=1001,Ll=1002,Rn=1003,up=1004,ia=1005,si=1006,Ao=1007,rs=1008,ci=1009,Jd=1010,Qd=1011,zr=1012,wc=1013,hs=1014,ri=1015,Kr=1016,Ec=1017,Tc=1018,Gr=1020,eu=35902,tu=35899,nu=1021,iu=1022,jn=1023,Hr=1026,Vr=1027,Ac=1028,Cc=1029,su=1030,Rc=1031,Pc=1033,Fa=33776,Oa=33777,ka=33778,Ba=33779,Dl=35840,Il=35841,Ul=35842,Nl=35843,Fl=36196,Ol=37492,kl=37496,Bl=37808,zl=37809,Gl=37810,Hl=37811,Vl=37812,Wl=37813,Xl=37814,ql=37815,$l=37816,Yl=37817,jl=37818,Kl=37819,Zl=37820,Jl=37821,Ql=36492,ec=36494,tc=36495,nc=36283,ic=36284,sc=36285,rc=36286,hp=3200,pp=3201,ru=0,mp=1,Ii="",Wt="srgb",ar="srgb-linear",$a="linear",yt="srgb",ws=7680,_f=519,gp=512,_p=513,xp=514,au=515,vp=516,yp=517,bp=518,Mp=519,ac=35044,Wr=35048,xf="300 es",ai=2e3,Ya=2001;class mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vf=1234567;const Ur=Math.PI/180,Xr=180/Math.PI;function bi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Lc(n,e){return(n%e+e)%e}function Sp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function wp(n,e,t){return n!==e?(t-n)/(e-n):0}function Nr(n,e,t){return(1-t)*n+t*e}function Ep(n,e,t,i){return Nr(n,e,1-Math.exp(-t*i))}function Tp(n,e=1){return e-Math.abs(Lc(n,e*2)-e)}function Ap(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Cp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Rp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Pp(n,e){return n+Math.random()*(e-n)}function Lp(n){return n*(.5-Math.random())}function Dp(n){n!==void 0&&(vf=n);let e=vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ip(n){return n*Ur}function Up(n){return n*Xr}function Np(n){return(n&n-1)===0&&n!==0}function Fp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Op(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),m=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*u,l*h,o*c);break;case"YZY":n.set(l*h,o*d,l*u,o*c);break;case"ZXZ":n.set(l*u,l*h,o*d,o*c);break;case"XZX":n.set(o*d,l*_,l*m,o*c);break;case"YXY":n.set(l*m,o*d,l*_,o*c);break;case"ZYZ":n.set(l*_,l*m,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vn={DEG2RAD:Ur,RAD2DEG:Xr,generateUUID:bi,clamp:lt,euclideanModulo:Lc,mapLinear:Sp,inverseLerp:wp,lerp:Nr,damp:Ep,pingpong:Tp,smoothstep:Ap,smootherstep:Cp,randInt:Rp,randFloat:Pp,randFloatSpread:Lp,seededRandom:Dp,degToRad:Ip,radToDeg:Up,isPowerOfTwo:Np,ceilPowerOfTwo:Fp,floorPowerOfTwo:Op,setQuaternionFromProperEuler:kp,normalize:_t,denormalize:Yn};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3];const h=r[a+0],m=r[a+1],_=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(u!==g||l!==h||c!==m||d!==_){let f=1-o;const p=l*h+c*m+d*_+u*g,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const L=Math.sqrt(E),C=Math.atan2(L,p*y);f=Math.sin(f*C)/L,o=Math.sin(o*C)/L}const b=o*y;if(l=l*f+h*b,c=c*f+m*b,d=d*f+_*b,u=u*f+g*b,f===1-o){const L=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=L,c*=L,d*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+d*u+l*m-c*h,e[t+1]=l*_+d*h+c*u-o*m,e[t+2]=c*_+d*m+o*h-l*u,e[t+3]=d*_-o*u-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(r/2),h=l(i/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*m*_,this._y=c*m*u-h*d*_,this._z=c*d*_+h*m*u,this._w=c*d*u-h*m*_;break;case"YXZ":this._x=h*d*u+c*m*_,this._y=c*m*u-h*d*_,this._z=c*d*_-h*m*u,this._w=c*d*u+h*m*_;break;case"ZXY":this._x=h*d*u-c*m*_,this._y=c*m*u+h*d*_,this._z=c*d*_+h*m*u,this._w=c*d*u-h*m*_;break;case"ZYX":this._x=h*d*u-c*m*_,this._y=c*m*u+h*d*_,this._z=c*d*_-h*m*u,this._w=c*d*u+h*m*_;break;case"YZX":this._x=h*d*u+c*m*_,this._y=c*m*u+h*d*_,this._z=c*d*_-h*m*u,this._w=c*d*u-h*m*_;break;case"XZY":this._x=h*d*u-c*m*_,this._y=c*m*u-h*d*_,this._z=c*d*_+h*m*u,this._w=c*d*u+h*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>u){const m=2*Math.sqrt(1+i-o-u);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=a*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Co=new F,yf=new xs;class it{constructor(e,t,i,s,r,a,o,l,c){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],m=i[5],_=i[8],g=s[0],f=s[3],p=s[6],y=s[1],E=s[4],b=s[7],L=s[2],C=s[5],I=s[8];return r[0]=a*g+o*y+l*L,r[3]=a*f+o*E+l*C,r[6]=a*p+o*b+l*I,r[1]=c*g+d*y+u*L,r[4]=c*f+d*E+u*C,r[7]=c*p+d*b+u*I,r[2]=h*g+m*y+_*L,r[5]=h*f+m*E+_*C,r[8]=h*p+m*b+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,m=c*r-a*l,_=t*u+i*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=u*g,e[1]=(s*c-d*i)*g,e[2]=(o*i-s*a)*g,e[3]=h*g,e[4]=(d*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ro=new it;function ou(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){const n=ja("canvas");return n.style.display="block",n}const bf={};function qr(n){n in bf||(bf[n]=!0,console.warn(n))}function zp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Mf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){const n={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?$a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ar]:{primaries:e,whitePoint:i,transfer:$a,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}const ht=Gp();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Es;class Hp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Es===void 0&&(Es=ja("canvas")),Es.width=e.width,Es.height=e.height;const s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ja("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vp=0;class Dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Po(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wp=0;const Lo=new F;class on extends mr{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,i=ss,s=ss,r=si,a=rs,o=jn,l=ci,c=on.DEFAULT_ANISOTROPY,d=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=bi(),this.name="",this.source=new Dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pl:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pl:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Zd;on.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,i=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],m=l[5],_=l[9],g=l[2],f=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-g)<.01&&Math.abs(_-f)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+g)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,b=(m+1)/2,L=(p+1)/2,C=(d+h)/4,I=(u+g)/4,U=(_+f)/4;return E>b&&E>L?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=C/i,r=I/i):b>L?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=C/s,r=U/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=I/r,s=U/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-_)*(f-_)+(u-g)*(u-g)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(f-_)/y,this.y=(u-g)/y,this.z=(h-d)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xp extends mr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new on(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ps extends Xp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class lu extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qp extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),ra.subVectors(this.max,yr),Ts.subVectors(e.a,yr),As.subVectors(e.b,yr),Cs.subVectors(e.c,yr),Ai.subVectors(As,Ts),Ci.subVectors(Cs,As),qi.subVectors(Ts,Cs);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-qi.y,qi.x,0];return!Do(t,Ts,As,Cs,ra)||(t=[1,0,0,0,1,0,0,0,1],!Do(t,Ts,As,Cs,ra))?!1:(aa.crossVectors(Ai,Ci),t=[aa.x,aa.y,aa.z],Do(t,Ts,As,Cs,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new F,new F,new F,new F,new F,new F,new F,new F],Bn=new F,sa=new vs,Ts=new F,As=new F,Cs=new F,Ai=new F,Ci=new F,qi=new F,yr=new F,ra=new F,aa=new F,$i=new F;function Do(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);const o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),d=i.dot($i);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const $p=new vs,br=new F,Io=new F;class gr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$p.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);const t=br.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Io)),this.expandByPoint(br.copy(e.center).sub(Io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const hi=new F,Uo=new F,oa=new F,Ri=new F,No=new F,la=new F,Fo=new F;class cu{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Uo.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Uo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(oa),o=Ri.dot(this.direction),l=-Ri.dot(oa),c=Ri.lengthSq(),d=Math.abs(1-a*a);let u,h,m,_;if(d>0)if(u=a*l-o,h=a*o-l,_=r*d,u>=0)if(h>=-_)if(h<=_){const g=1/d;u*=g,h*=g,m=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h<=-_?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+h*(h+2*l)+c):h<=_?(u=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uo).addScaledVector(oa,h),m}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,s,r){No.subVectors(t,e),la.subVectors(i,e),Fo.crossVectors(No,la);let a=this.direction.dot(Fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);const l=o*this.direction.dot(la.crossVectors(Ri,la));if(l<0)return null;const c=o*this.direction.dot(No.cross(Ri));if(c<0||l+c>a)return null;const d=-o*Ri.dot(Fo);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,i,s,r,a,o,l,c,d,u,h,m,_,g,f){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,u,h,m,_,g,f)}set(e,t,i,s,r,a,o,l,c,d,u,h,m,_,g,f){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=m,p[7]=_,p[11]=g,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,m=a*u,_=o*d,g=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=m+_*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,m=l*u,_=c*d,g=c*u;t[0]=h+g*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=m*o-_,t[6]=g+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,m=l*u,_=c*d,g=c*u;t[0]=h-g*o,t[4]=-a*u,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*d,t[9]=g-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,m=a*u,_=o*d,g=o*u;t[0]=l*d,t[4]=_*c-m,t[8]=h*c+g,t[1]=l*u,t[5]=g*c+h,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,m=a*c,_=o*l,g=o*c;t[0]=l*d,t[4]=g-h*u,t[8]=_*u+m,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=m*u+_,t[10]=h-g*u}else if(e.order==="XZY"){const h=a*l,m=a*c,_=o*l,g=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+g,t[5]=a*d,t[9]=m*u-_,t[2]=_*u-m,t[6]=o*d,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,jp)}lookAt(e,t,i){const s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Pi.crossVectors(i,bn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Pi.crossVectors(i,bn)),Pi.normalize(),ca.crossVectors(bn,Pi),s[0]=Pi.x,s[4]=ca.x,s[8]=bn.x,s[1]=Pi.y,s[5]=ca.y,s[9]=bn.y,s[2]=Pi.z,s[6]=ca.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],m=i[13],_=i[2],g=i[6],f=i[10],p=i[14],y=i[3],E=i[7],b=i[11],L=i[15],C=s[0],I=s[4],U=s[8],w=s[12],M=s[1],N=s[5],H=s[9],X=s[13],K=s[2],te=s[6],J=s[10],le=s[14],Y=s[3],me=s[7],Se=s[11],ze=s[15];return r[0]=a*C+o*M+l*K+c*Y,r[4]=a*I+o*N+l*te+c*me,r[8]=a*U+o*H+l*J+c*Se,r[12]=a*w+o*X+l*le+c*ze,r[1]=d*C+u*M+h*K+m*Y,r[5]=d*I+u*N+h*te+m*me,r[9]=d*U+u*H+h*J+m*Se,r[13]=d*w+u*X+h*le+m*ze,r[2]=_*C+g*M+f*K+p*Y,r[6]=_*I+g*N+f*te+p*me,r[10]=_*U+g*H+f*J+p*Se,r[14]=_*w+g*X+f*le+p*ze,r[3]=y*C+E*M+b*K+L*Y,r[7]=y*I+E*N+b*te+L*me,r[11]=y*U+E*H+b*J+L*Se,r[15]=y*w+E*X+b*le+L*ze,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],m=e[14],_=e[3],g=e[7],f=e[11],p=e[15];return _*(+r*l*u-s*c*u-r*o*h+i*c*h+s*o*m-i*l*m)+g*(+t*l*m-t*c*h+r*a*h-s*a*m+s*c*d-r*l*d)+f*(+t*c*u-t*o*m-r*a*u+i*a*m+r*o*d-i*c*d)+p*(-s*o*d-t*l*u+t*o*h+s*a*u-i*a*h+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],m=e[11],_=e[12],g=e[13],f=e[14],p=e[15],y=u*f*c-g*h*c+g*l*m-o*f*m-u*l*p+o*h*p,E=_*h*c-d*f*c-_*l*m+a*f*m+d*l*p-a*h*p,b=d*g*c-_*u*c+_*o*m-a*g*m-d*o*p+a*u*p,L=_*u*l-d*g*l-_*o*h+a*g*h+d*o*f-a*u*f,C=t*y+i*E+s*b+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/C;return e[0]=y*I,e[1]=(g*h*r-u*f*r-g*s*m+i*f*m+u*s*p-i*h*p)*I,e[2]=(o*f*r-g*l*r+g*s*c-i*f*c-o*s*p+i*l*p)*I,e[3]=(u*l*r-o*h*r-u*s*c+i*h*c+o*s*m-i*l*m)*I,e[4]=E*I,e[5]=(d*f*r-_*h*r+_*s*m-t*f*m-d*s*p+t*h*p)*I,e[6]=(_*l*r-a*f*r-_*s*c+t*f*c+a*s*p-t*l*p)*I,e[7]=(a*h*r-d*l*r+d*s*c-t*h*c-a*s*m+t*l*m)*I,e[8]=b*I,e[9]=(_*u*r-d*g*r-_*i*m+t*g*m+d*i*p-t*u*p)*I,e[10]=(a*g*r-_*o*r+_*i*c-t*g*c-a*i*p+t*o*p)*I,e[11]=(d*o*r-a*u*r-d*i*c+t*u*c+a*i*m-t*o*m)*I,e[12]=L*I,e[13]=(d*g*s-_*u*s+_*i*h-t*g*h-d*i*f+t*u*f)*I,e[14]=(_*o*s-a*g*s-_*i*l+t*g*l+a*i*f-t*o*f)*I,e[15]=(a*u*s-d*o*s+d*i*l-t*u*l-a*i*h+t*o*h)*I,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,m=r*d,_=r*u,g=a*d,f=a*u,p=o*u,y=l*c,E=l*d,b=l*u,L=i.x,C=i.y,I=i.z;return s[0]=(1-(g+p))*L,s[1]=(m+b)*L,s[2]=(_-E)*L,s[3]=0,s[4]=(m-b)*C,s[5]=(1-(h+p))*C,s[6]=(f+y)*C,s[7]=0,s[8]=(_+E)*I,s[9]=(f-y)*I,s[10]=(1-(h+g))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Rs.set(s[0],s[1],s[2]).length();const a=Rs.set(s[4],s[5],s[6]).length(),o=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);const c=1/r,d=1/a,u=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=d,zn.elements[5]*=d,zn.elements[6]*=d,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ai,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s);let _,g;if(l)_=r/(a-r),g=a*r/(a-r);else if(o===ai)_=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ya)_=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ai,l=!1){const c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s);let _,g;if(l)_=1/(a-r),g=a/(a-r);else if(o===ai)_=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ya)_=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Rs=new F,zn=new Mt,Yp=new F(0,0,0),jp=new F(1,1,1),Pi=new F,ca=new F,bn=new F,wf=new Mt,Ef=new xs;class Kn{constructor(e=0,t=0,i=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class fu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kp=0;const Tf=new F,Ps=new xs,pi=new Mt,fa=new F,Mr=new F,Zp=new F,Jp=new xs,Af=new F(1,0,0),Cf=new F(0,1,0),Rf=new F(0,0,1),Pf={type:"added"},Qp={type:"removed"},Ls={type:"childadded",child:null},Oo={type:"childremoved",child:null};class Vt extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new F,t=new Kn,i=new xs,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new it}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Mr,fa,this.up):pi.lookAt(fa,Mr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(pi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qp),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Vt.DEFAULT_UP=new F(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new F,mi=new F,ko=new F,gi=new F,Ds=new F,Is=new F,Lf=new F,Bo=new F,zo=new F,Go=new F,Ho=new bt,Vo=new bt,Wo=new bt;class Nn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),mi.subVectors(i,t),ko.subVectors(e,t);const a=Gn.dot(Gn),o=Gn.dot(mi),l=Gn.dot(ko),c=mi.dot(mi),d=mi.dot(ko),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,m=(c*l-o*d)*h,_=(a*d-o*l)*h;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ho.setScalar(0),Vo.setScalar(0),Wo.setScalar(0),Ho.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,i),Wo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Vo,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),mi.subVectors(e,t),Gn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Gn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Nn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ds.subVectors(s,i),Is.subVectors(r,i),Bo.subVectors(e,i);const l=Ds.dot(Bo),c=Is.dot(Bo);if(l<=0&&c<=0)return t.copy(i);zo.subVectors(e,s);const d=Ds.dot(zo),u=Is.dot(zo);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(Ds,a);Go.subVectors(e,r);const m=Ds.dot(Go),_=Is.dot(Go);if(_>=0&&m<=_)return t.copy(r);const g=m*c-l*_;if(g<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Is,o);const f=d*_-m*u;if(f<=0&&u-d>=0&&m-_>=0)return Lf.subVectors(r,s),o=(u-d)/(u-d+(m-_)),t.copy(s).addScaledVector(Lf,o);const p=1/(f+g+h);return a=g*p,o=h*p,t.copy(i).addScaledVector(Ds,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},da={h:0,s:0,l:0};function Xo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Lc(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xo(a,r,e+1/3),this.g=Xo(a,r,e),this.b=Xo(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const i=du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ht.workingToColorSpace(nn.copy(this),e),Math.round(lt(nn.r*255,0,255))*65536+Math.round(lt(nn.g*255,0,255))*256+Math.round(lt(nn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(nn.copy(this),t);const i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Wt){ht.workingToColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,s=nn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(da);const i=Nr(Li.h,da.h,t),s=Nr(Li.s,da.s,t),r=Nr(Li.l,da.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new et;et.NAMES=du;let e0=0;class ys extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=ki,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=bl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yl&&(i.blendSrc=this.blendSrc),this.blendDst!==bl&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_f&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fn extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new F,ua=new Ze;let t0=0;class Jt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ac,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}}class uu extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class hu extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Pt extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let n0=0;const Dn=new Mt,qo=new Vt,Us=new F,Mn=new vs,Sr=new vs,jt=new F;class $t extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ou(e)?hu:uu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Mn.min,Sr.min),Mn.expandByPoint(jt),jt.addVectors(Mn.max,Sr.max),Mn.expandByPoint(jt)):(Mn.expandByPoint(Sr.min),Mn.expandByPoint(Sr.max))}Mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)jt.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(e,c),jt.add(Us)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new F,l[U]=new F;const c=new F,d=new F,u=new F,h=new Ze,m=new Ze,_=new Ze,g=new F,f=new F;function p(U,w,M){c.fromBufferAttribute(i,U),d.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),h.fromBufferAttribute(r,U),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,M),d.sub(c),u.sub(c),m.sub(h),_.sub(h);const N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(N),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(N),o[U].add(g),o[w].add(g),o[M].add(g),l[U].add(f),l[w].add(f),l[M].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,w=y.length;U<w;++U){const M=y[U],N=M.start,H=M.count;for(let X=N,K=N+H;X<K;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const E=new F,b=new F,L=new F,C=new F;function I(U){L.fromBufferAttribute(s,U),C.copy(L);const w=o[U];E.copy(w),E.sub(L.multiplyScalar(L.dot(w))).normalize(),b.crossVectors(C,w);const N=b.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,N)}for(let U=0,w=y.length;U<w;++U){const M=y[U],N=M.start,H=M.count;for(let X=N,K=N+H;X<K;X+=3)I(e.getX(X+0)),I(e.getX(X+1)),I(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,d=new F,u=new F;if(e)for(let h=0,m=e.count;h<m;h+=3){const _=e.getX(h+0),g=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let m=0,_=0;for(let g=0,f=l.length;g<f;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*d;for(let p=0;p<d;p++)h[_++]=c[m++]}return new Jt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const m=c[u];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,m=u.length;h<m;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Df=new Mt,Yi=new cu,ha=new gr,If=new F,pa=new F,ma=new F,ga=new F,$o=new F,_a=new F,Uf=new F,xa=new F;class xe extends Vt{constructor(e=new $t,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],u=r[l];d!==0&&($o.fromBufferAttribute(u,e),a?_a.addScaledVector($o,d):_a.addScaledVector($o.sub(t),d))}t.add(_a)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ha.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ha,If)===null||Yi.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Df.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Df),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=h.length;_<g;_++){const f=h[_],p=a[f.materialIndex],y=Math.max(f.start,m.start),E=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=y,L=E;b<L;b+=3){const C=o.getX(b),I=o.getX(b+1),U=o.getX(b+2);s=va(this,p,e,i,c,d,u,C,I,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let f=_,p=g;f<p;f+=3){const y=o.getX(f),E=o.getX(f+1),b=o.getX(f+2);s=va(this,a,e,i,c,d,u,y,E,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=h.length;_<g;_++){const f=h[_],p=a[f.materialIndex],y=Math.max(f.start,m.start),E=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let b=y,L=E;b<L;b+=3){const C=b,I=b+1,U=b+2;s=va(this,p,e,i,c,d,u,C,I,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let f=_,p=g;f<p;f+=3){const y=f,E=f+1,b=f+2;s=va(this,a,e,i,c,d,u,y,E,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function i0(n,e,t,i,s,r,a,o){let l;if(e.side===hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;xa.copy(o),xa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:n}}function va(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,pa),n.getVertexPosition(l,ma),n.getVertexPosition(c,ga);const d=i0(n,e,t,i,pa,ma,ga,Uf);if(d){const u=new F;Nn.getBarycoord(Uf,pa,ma,ga,u),s&&(d.uv=Nn.getInterpolatedAttribute(s,o,l,c,u,new Ze)),r&&(d.uv1=Nn.getInterpolatedAttribute(r,o,l,c,u,new Ze)),a&&(d.normal=Nn.getInterpolatedAttribute(a,o,l,c,u,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new F,materialIndex:0};Nn.getNormal(pa,ma,ga,h.normal),d.face=h,d.barycoord=u}return d}class wt extends $t{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,m=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(u,2));function _(g,f,p,y,E,b,L,C,I,U,w){const M=b/I,N=L/U,H=b/2,X=L/2,K=C/2,te=I+1,J=U+1;let le=0,Y=0;const me=new F;for(let Se=0;Se<J;Se++){const ze=Se*N-X;for(let rt=0;rt<te;rt++){const xt=rt*M-H;me[g]=xt*y,me[f]=ze*E,me[p]=K,c.push(me.x,me.y,me.z),me[g]=0,me[f]=0,me[p]=C>0?1:-1,d.push(me.x,me.y,me.z),u.push(rt/I),u.push(1-Se/U),le+=1}}for(let Se=0;Se<U;Se++)for(let ze=0;ze<I;ze++){const rt=h+ze+te*Se,xt=h+ze+te*(Se+1),ct=h+(ze+1)+te*(Se+1),B=h+(ze+1)+te*Se;l.push(rt,xt,B),l.push(xt,ct,B),Y+=6}o.addGroup(m,Y,w),m+=Y,h+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function or(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fn(n){const e={};for(let t=0;t<n.length;t++){const i=or(n[t]);for(const s in i)e[s]=i[s]}return e}function s0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const r0={clone:or,merge:fn};var a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class mu extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new F,Nf=new Ze,Ff=new Ze;class gn extends mu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Ff),t.subVectors(Ff,Nf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ns=-90,Fs=1;class l0 extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(Ns,Fs,e,t);s.layers=this.layers,this.add(s);const r=new gn(Ns,Fs,e,t);r.layers=this.layers,this.add(r);const a=new gn(Ns,Fs,e,t);a.layers=this.layers,this.add(a);const o=new gn(Ns,Fs,e,t);o.layers=this.layers,this.add(o);const l=new gn(Ns,Fs,e,t);l.layers=this.layers,this.add(l);const c=new gn(Ns,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,h,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class gu extends on{constructor(e=[],t=sr,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class c0 extends ps{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Oi});r.uniforms.tEquirect.value=t;const a=new xe(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=si),new l0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class mt extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const f0={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const f=t.getJointPose(g,i),p=this._getHandJoint(c,g);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ic{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=i}clone(){return new Ic(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _u extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class d0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new F;class Ka{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ka(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class It extends ys{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Os;const wr=new F,ks=new F,Bs=new F,zs=new Ze,Er=new Ze,xu=new Mt,ya=new F,Tr=new F,ba=new F,Of=new Ze,jo=new Ze,kf=new Ze;class Ot extends Vt{constructor(e=new It){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new $t;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new d0(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Ka(i,3,0,!1)),Os.setAttribute("uv",new Ka(i,2,3,!1))}this.geometry=Os,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),xu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Bs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Ma(ya.set(-.5,-.5,0),Bs,a,ks,s,r),Ma(Tr.set(.5,-.5,0),Bs,a,ks,s,r),Ma(ba.set(.5,.5,0),Bs,a,ks,s,r),Of.set(0,0),jo.set(1,0),kf.set(1,1);let o=e.ray.intersectTriangle(ya,Tr,ba,!1,wr);if(o===null&&(Ma(Tr.set(-.5,.5,0),Bs,a,ks,s,r),jo.set(0,1),o=e.ray.intersectTriangle(ya,ba,Tr,!1,wr),o===null))return;const l=e.ray.origin.distanceTo(wr);l<e.near||l>e.far||t.push({distance:l,point:wr.clone(),uv:Nn.getInterpolation(wr,ya,Tr,ba,Of,jo,kf,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ma(n,e,t,i,s,r){zs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Er.x=r*zs.x-s*zs.y,Er.y=s*zs.x+r*zs.y):Er.copy(zs),n.copy(e),n.x+=Er.x,n.y+=Er.y,n.applyMatrix4(xu)}class u0 extends on{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Rn,d=Rn,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bf extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new Mt,zf=new Mt,Sa=[],Gf=new vs,h0=new Mt,Ar=new xe,Cr=new gr;class Hf extends xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),Gf.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Gf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),Cr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(i),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),zf.multiplyMatrices(i,Gs),Ar.matrixWorld=zf,Ar.raycast(e,Sa);for(let a=0,o=Sa.length;a<o;a++){const l=Sa[a];l.instanceId=r,l.object=this,t.push(l)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new u0(new Float32Array(s*this.count),s,this.count,Ac,ri));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ko=new F,p0=new F,m0=new it;class es{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ko.subVectors(i,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ko),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||m0.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new gr,g0=new Ze(.5,.5),wa=new F;class Uc{constructor(e=new es,t=new es,i=new es,s=new es,r=new es,a=new es){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],m=r[7],_=r[8],g=r[9],f=r[10],p=r[11],y=r[12],E=r[13],b=r[14],L=r[15];if(s[0].setComponents(c-a,m-d,p-_,L-y).normalize(),s[1].setComponents(c+a,m+d,p+_,L+y).normalize(),s[2].setComponents(c+o,m+u,p+g,L+E).normalize(),s[3].setComponents(c-o,m-u,p-g,L-E).normalize(),i)s[4].setComponents(l,h,f,b).normalize(),s[5].setComponents(c-l,m-h,p-f,L-b).normalize();else if(s[4].setComponents(c-l,m-h,p-f,L-b).normalize(),t===ai)s[5].setComponents(c+l,m+h,p+f,L+b).normalize();else if(t===Ya)s[5].setComponents(l,h,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);const t=g0.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vu extends ys{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vf=new Mt,oc=new cu,Ea=new gr,Ta=new F;class yu extends Vt{constructor(e=new $t,t=new vu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Vf.copy(s).invert(),oc.copy(e.ray).applyMatrix4(Vf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=h,g=m;_<g;_++){const f=c.getX(_);Ta.fromBufferAttribute(u,f),Wf(Ta,f,l,s,e,t,this)}}else{const h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=h,g=m;_<g;_++)Ta.fromBufferAttribute(u,_),Wf(Ta,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wf(n,e,t,i,s,r,a){const o=oc.distanceSqToPoint(n);if(o<t){const l=new F;oc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wi extends on{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bu extends on{constructor(e,t,i=hs,s,r,a,o=Rn,l=Rn,c,d=Hr,u=1){if(d!==Hr&&d!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mu extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nc extends $t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,d=new Ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const m=i+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zt extends $t{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],m=[];let _=0;const g=[],f=i/2;let p=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(m,2));function y(){const b=new F,L=new F;let C=0;const I=(t-e)/i;for(let U=0;U<=r;U++){const w=[],M=U/r,N=M*(t-e)+e;for(let H=0;H<=s;H++){const X=H/s,K=X*l+o,te=Math.sin(K),J=Math.cos(K);L.x=N*te,L.y=-M*i+f,L.z=N*J,u.push(L.x,L.y,L.z),b.set(te,I,J).normalize(),h.push(b.x,b.y,b.z),m.push(X,1-M),w.push(_++)}g.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){const M=g[w][U],N=g[w+1][U],H=g[w+1][U+1],X=g[w][U+1];(e>0||w!==0)&&(d.push(M,N,X),C+=3),(t>0||w!==r-1)&&(d.push(N,H,X),C+=3)}c.addGroup(p,C,0),p+=C}function E(b){const L=_,C=new Ze,I=new F;let U=0;const w=b===!0?e:t,M=b===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,f*M,0),h.push(0,M,0),m.push(.5,.5),_++;const N=_;for(let H=0;H<=s;H++){const K=H/s*l+o,te=Math.cos(K),J=Math.sin(K);I.x=w*J,I.y=f*M,I.z=w*te,u.push(I.x,I.y,I.z),h.push(0,M,0),C.x=te*.5+.5,C.y=J*.5*M+.5,m.push(C.x,C.y),_++}for(let H=0;H<s;H++){const X=L+H,K=N+H;b===!0?d.push(K,K+1,X):d.push(K+1,K,X),U+=3}c.addGroup(p,U,b===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends zt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ls(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zr extends $t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const E=new F,b=new F,L=new F;for(let C=0;C<t.length;C+=3)m(t[C+0],E),m(t[C+1],b),m(t[C+2],L),l(E,b,L,y)}function l(y,E,b,L){const C=L+1,I=[];for(let U=0;U<=C;U++){I[U]=[];const w=y.clone().lerp(b,U/C),M=E.clone().lerp(b,U/C),N=C-U;for(let H=0;H<=N;H++)H===0&&U===C?I[U][H]=w:I[U][H]=w.clone().lerp(M,H/N)}for(let U=0;U<C;U++)for(let w=0;w<2*(C-U)-1;w++){const M=Math.floor(w/2);w%2===0?(h(I[U][M+1]),h(I[U+1][M]),h(I[U][M])):(h(I[U][M+1]),h(I[U+1][M+1]),h(I[U+1][M]))}}function c(y){const E=new F;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(y),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function d(){const y=new F;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const b=f(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(b,1-L)}_(),u()}function u(){for(let y=0;y<a.length;y+=6){const E=a[y+0],b=a[y+2],L=a[y+4],C=Math.max(E,b,L),I=Math.min(E,b,L);C>.9&&I<.1&&(E<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function m(y,E){const b=y*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function _(){const y=new F,E=new F,b=new F,L=new F,C=new Ze,I=new Ze,U=new Ze;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),C.set(a[M+0],a[M+1]),I.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),L.copy(y).add(E).add(b).divideScalar(3);const N=f(L);g(C,M+0,y,N),g(I,M+2,E,N),g(U,M+4,b,N)}}function g(y,E,b,L){L<0&&y.x===1&&(a[E]=y.x-1),b.x===0&&b.z===0&&(a[E]=L/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.vertices,e.indices,e.radius,e.details)}}class Jr extends Zr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jr(e.radius,e.detail)}}class co extends Zr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new co(e.radius,e.detail)}}class fo extends Zr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fo(e.radius,e.detail)}}class Si extends $t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,m=[],_=[],g=[],f=[];for(let p=0;p<d;p++){const y=p*h-a;for(let E=0;E<c;E++){const b=E*u-r;_.push(b,-y,0),g.push(0,0,1),f.push(E/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const E=y+c*p,b=y+c*(p+1),L=y+1+c*(p+1),C=y+1+c*p;m.push(E,b,C),m.push(b,L,C)}this.setIndex(m),this.setAttribute("position",new Pt(_,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.widthSegments,e.heightSegments)}}class uo extends $t{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=e;const h=(t-e)/s,m=new F,_=new Ze;for(let g=0;g<=s;g++){for(let f=0;f<=i;f++){const p=r+f/i*a;m.x=u*Math.cos(p),m.y=u*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,d.push(_.x,_.y)}u+=h}for(let g=0;g<s;g++){const f=g*(i+1);for(let p=0;p<i;p++){const y=p+f,E=y,b=y+i+1,L=y+i+2,C=y+1;o.push(E,b,C),o.push(b,L,C)}}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kn extends $t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new F,h=new F,m=[],_=[],g=[],f=[];for(let p=0;p<=i;p++){const y=[],E=p/i;let b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let L=0;L<=t;L++){const C=L/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+E*o),_.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),f.push(C+b,1-E),y.push(c++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const E=d[p][y+1],b=d[p][y],L=d[p+1][y],C=d[p+1][y+1];(p!==0||a>0)&&m.push(E,b,C),(p!==i-1||l<Math.PI)&&m.push(b,L,C)}this.setIndex(m),this.setAttribute("position",new Pt(_,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qr extends $t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],d=new F,u=new F,h=new F;for(let m=0;m<=i;m++)for(let _=0;_<=s;_++){const g=_/s*r,f=m/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(_/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=s;_++){const g=(s+1)*m+_-1,f=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,y=(s+1)*m+_;a.push(g,f,y),a.push(f,p,y)}this.setIndex(a),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class An extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _0 extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class x0 extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fc extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Su extends Fc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Zo=new Mt,Xf=new F,qf=new F;class wu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),Zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $f=new Mt,Rr=new F,Jo=new F;class v0 extends wu{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Rr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Rr),Jo.copy(i.position),Jo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Jo),i.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),$f.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($f,i.coordinateSystem,i.reversedDepth)}}class y0 extends Fc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new v0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Eu extends mu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class b0 extends wu{constructor(){super(new Eu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tu extends Fc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new b0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class M0 extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class S0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yf(n,e,t,i){const s=w0(i);switch(t){case nu:return n*e;case Ac:return n*e/s.components*s.byteLength;case Cc:return n*e/s.components*s.byteLength;case su:return n*e*2/s.components*s.byteLength;case Rc:return n*e*2/s.components*s.byteLength;case iu:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case Pc:return n*e*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ka:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case Nl:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case Ul:return Math.max(n,8)*Math.max(e,8)/2;case Fl:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ql:case ec:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(n){switch(n){case ci:case Jd:return{byteLength:1,components:1};case zr:case Qd:case Kr:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case hs:case wc:case ri:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);function Au(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function E0(n){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const d=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,d);else{u.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<u.length;m++){const _=u[h],g=u[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++h,u[h]=g)}u.length=h+1;for(let m=0,_=u.length;m<_;m++){const g=u[m];n.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Em=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:C0,alphamap_pars_fragment:R0,alphatest_fragment:P0,alphatest_pars_fragment:L0,aomap_fragment:D0,aomap_pars_fragment:I0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:k0,iridescence_fragment:B0,bumpmap_pars_fragment:z0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:$0,color_vertex:Y0,common:j0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:Q0,emissivemap_fragment:em,emissivemap_pars_fragment:tm,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:fm,fog_fragment:dm,fog_pars_fragment:um,gradientmap_pars_fragment:hm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:_m,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:bm,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Em,lights_fragment_maps:Tm,lights_fragment_end:Am,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Im,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:km,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Hm,normal_fragment_begin:Vm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:$m,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:Qm,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:ug,skinning_vertex:hg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:_g,tonemapping_pars_fragment:xg,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:bg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Eg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Cg,cube_vert:Rg,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distanceRGBA_vert:Ig,distanceRGBA_frag:Ug,equirect_vert:Ng,equirect_frag:Fg,linedashed_vert:Og,linedashed_frag:kg,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:Gg,meshlambert_frag:Hg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:$g,meshphong_frag:Yg,meshphysical_vert:jg,meshphysical_frag:Kg,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:Qg,points_frag:e_,shadow_vert:t_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},_e={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ti={basic:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new et(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:fn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:fn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new et(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:fn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:fn([_e.points,_e.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:fn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:fn([_e.common,_e.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:fn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:fn([_e.sprite,_e.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:fn([_e.common,_e.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:fn([_e.lights,_e.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ti.physical={uniforms:fn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Aa={r:0,b:0,g:0},Ki=new Kn,r_=new Mt;function a_(n,e,t,i,s,r,a){const o=new et(0);let l=r===!0?0:1,c,d,u=null,h=0,m=null;function _(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?t:e).get(b)),b}function g(E){let b=!1;const L=_(E);L===null?p(o,l):L&&L.isColor&&(p(L,1),b=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(E,b){const L=_(b);L&&(L.isCubeTexture||L.mapping===lo)?(d===void 0&&(d=new xe(new wt(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:or(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ki.copy(b.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),d.material.uniforms.envMap.value=L,d.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Ki)),d.material.toneMapped=ht.getTransfer(L.colorSpace)!==yt,(u!==L||h!==L.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,u=L,h=L.version,m=n.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new xe(new Si(2,2),new fi({name:"BackgroundMaterial",uniforms:or(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ht.getTransfer(L.colorSpace)!==yt,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||h!==L.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=L,h=L.version,m=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,b){E.getRGB(Aa,pu(n)),i.buffers.color.setClear(Aa.r,Aa.g,Aa.b,b,a)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:g,addToRenderList:f,dispose:y}}function o_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(M,N,H,X,K){let te=!1;const J=u(X,H,N);r!==J&&(r=J,c(r.object)),te=m(M,X,H,K),te&&_(M,X,H,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,b(M,N,H,X),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function u(M,N,H){const X=H.wireframe===!0;let K=i[M.id];K===void 0&&(K={},i[M.id]=K);let te=K[N.id];te===void 0&&(te={},K[N.id]=te);let J=te[X];return J===void 0&&(J=h(l()),te[X]=J),J}function h(M){const N=[],H=[],X=[];for(let K=0;K<t;K++)N[K]=0,H[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:X,object:M,attributes:{},index:null}}function m(M,N,H,X){const K=r.attributes,te=N.attributes;let J=0;const le=H.getAttributes();for(const Y in le)if(le[Y].location>=0){const Se=K[Y];let ze=te[Y];if(ze===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ze=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ze=M.instanceColor)),Se===void 0||Se.attribute!==ze||ze&&Se.data!==ze.data)return!0;J++}return r.attributesNum!==J||r.index!==X}function _(M,N,H,X){const K={},te=N.attributes;let J=0;const le=H.getAttributes();for(const Y in le)if(le[Y].location>=0){let Se=te[Y];Se===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor));const ze={};ze.attribute=Se,Se&&Se.data&&(ze.data=Se.data),K[Y]=ze,J++}r.attributes=K,r.attributesNum=J,r.index=X}function g(){const M=r.newAttributes;for(let N=0,H=M.length;N<H;N++)M[N]=0}function f(M){p(M,0)}function p(M,N){const H=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;H[M]=1,X[M]===0&&(n.enableVertexAttribArray(M),X[M]=1),K[M]!==N&&(n.vertexAttribDivisor(M,N),K[M]=N)}function y(){const M=r.newAttributes,N=r.enabledAttributes;for(let H=0,X=N.length;H<X;H++)N[H]!==M[H]&&(n.disableVertexAttribArray(H),N[H]=0)}function E(M,N,H,X,K,te,J){J===!0?n.vertexAttribIPointer(M,N,H,K,te):n.vertexAttribPointer(M,N,H,X,K,te)}function b(M,N,H,X){g();const K=X.attributes,te=H.getAttributes(),J=N.defaultAttributeValues;for(const le in te){const Y=te[le];if(Y.location>=0){let me=K[le];if(me===void 0&&(le==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),le==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){const Se=me.normalized,ze=me.itemSize,rt=e.get(me);if(rt===void 0)continue;const xt=rt.buffer,ct=rt.type,B=rt.bytesPerElement,D=ct===n.INT||ct===n.UNSIGNED_INT||me.gpuType===wc;if(me.isInterleavedBufferAttribute){const z=me.data,Q=z.stride,se=me.offset;if(z.isInstancedInterleavedBuffer){for(let oe=0;oe<Y.locationSize;oe++)p(Y.location+oe,z.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let oe=0;oe<Y.locationSize;oe++)f(Y.location+oe);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let oe=0;oe<Y.locationSize;oe++)E(Y.location+oe,ze/Y.locationSize,ct,Se,Q*B,(se+ze/Y.locationSize*oe)*B,D)}else{if(me.isInstancedBufferAttribute){for(let z=0;z<Y.locationSize;z++)p(Y.location+z,me.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let z=0;z<Y.locationSize;z++)f(Y.location+z);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let z=0;z<Y.locationSize;z++)E(Y.location+z,ze/Y.locationSize,ct,Se,ze*B,ze/Y.locationSize*z*B,D)}}else if(J!==void 0){const Se=J[le];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(Y.location,Se);break;case 3:n.vertexAttrib3fv(Y.location,Se);break;case 4:n.vertexAttrib4fv(Y.location,Se);break;default:n.vertexAttrib1fv(Y.location,Se)}}}}y()}function L(){U();for(const M in i){const N=i[M];for(const H in N){const X=N[H];for(const K in X)d(X[K].object),delete X[K];delete N[H]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;const N=i[M.id];for(const H in N){const X=N[H];for(const K in X)d(X[K].object),delete X[K];delete N[H]}delete i[M.id]}function I(M){for(const N in i){const H=i[N];if(H[M.id]===void 0)continue;const X=H[M.id];for(const K in X)d(X[K].object),delete X[K];delete H[M.id]}}function U(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:f,disableUnusedAttributes:y}}function l_(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=d[_];t.update(m,i,1)}function l(c,d,u,h){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],d[_],h[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g]*h[g];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==jn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const U=I===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ci&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ri&&!U)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:L,maxSamples:C}}function f_(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new es,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const m=u.length!==0||h||i!==0||s;return s=h,i=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,m){const _=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,p=n.get(u);if(!s||_===null||_.length===0||r&&!f)r?d(null):c();else{const y=r?0:i,E=y*4;let b=p.clippingState||null;l.value=b,b=d(_,h,E,m);for(let L=0;L!==E;++L)b[L]=t[L];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,m,_){const g=u!==null?u.length:0;let f=null;if(g!==0){if(f=l.value,_!==!0||f===null){const p=m+g*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let E=0,b=m;E!==g;++E,b+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}}function d_(n){let e=new WeakMap;function t(a,o){return o===qa?a.mapping=sr:o===Rl&&(a.mapping=rr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===qa||o===Rl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new c0(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const js=4,jf=[.125,.215,.35,.446,.526,.582],is=20,Qo=new Eu,Kf=new et;let el=null,tl=0,nl=0,il=!1;const ts=(1+Math.sqrt(5))/2,Hs=1/ts,Zf=[new F(-ts,Hs,0),new F(ts,Hs,0),new F(-Hs,0,ts),new F(Hs,0,ts),new F(0,ts,-Hs),new F(0,ts,Hs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],u_=new F;class Jf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=u_}=r;el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(el,tl,nl),this._renderer.xr.enabled=il,e.scissorTest=!1,Ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Kr,format:jn,colorSpace:ar,depthBuffer:!1},s=Qf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qf(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h_(r)),this._blurMaterial=p_(r,e,t)}return s}_compileMaterial(e){const t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,Qo)}_sceneToCubeUV(e,t,i,s,r){const l=new gn(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(Kf),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const g=new Fn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),f=new xe(new wt,g);let p=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(Kf),p=!0);for(let E=0;E<6;E++){const b=E%3;b===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[E],r.y,r.z)):b===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[E]));const L=this._cubeSize;Ca(s,b*L,E>2?L:0,L,L),u.setRenderTarget(s),p&&u.render(f,l),u.render(e,l)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=m,u.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ca(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Qo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zf[(s-r-1)%Zf.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new xe(this._lodPlanes[s],c),h=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*is-1),g=r/_,f=isFinite(r)?1+Math.floor(d*g):is;f>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${is}`);const p=[];let y=0;for(let I=0;I<is;++I){const U=I/g,w=Math.exp(-U*U/2);p.push(w),I===0?y+=w:I<f&&(y+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:E}=this;h.dTheta.value=_,h.mipInt.value=E-i;const b=this._sizeLods[s],L=3*b*(s>E-js?s-E+js:0),C=4*(this._cubeSize-b);Ca(t,L,C,3*b,2*b),l.setRenderTarget(t),l.render(u,Qo)}}function h_(n){const e=[],t=[],i=[];let s=n;const r=n-js+1+jf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-js?l=jf[a-n+js-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,_=6,g=3,f=2,p=1,y=new Float32Array(g*_*m),E=new Float32Array(f*_*m),b=new Float32Array(p*_*m);for(let C=0;C<m;C++){const I=C%3*2/3-1,U=C>2?0:-1,w=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];y.set(w,g*_*C),E.set(h,f*_*C);const M=[C,C,C,C,C,C];b.set(M,p*_*C)}const L=new $t;L.setAttribute("position",new Jt(y,g)),L.setAttribute("uv",new Jt(E,f)),L.setAttribute("faceIndex",new Jt(b,p)),e.push(L),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qf(n,e,t){const i=new ps(n,e,t);return i.texture.mapping=lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ca(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function p_(n,e,t){const i=new Float32Array(is),s=new F(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function ed(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function td(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function m_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===qa||l===Rl,d=l===sr||l===rr;if(c||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Jf(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new Jf(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function g_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function __(n,e,t,i){const s={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER)}function c(u){const h=[],m=u.index,_=u.attributes.position;let g=0;if(m!==null){const y=m.array;g=m.version;for(let E=0,b=y.length;E<b;E+=3){const L=y[E+0],C=y[E+1],I=y[E+2];h.push(L,C,C,I,I,L)}}else if(_!==void 0){const y=_.array;g=_.version;for(let E=0,b=y.length/3-1;E<b;E+=3){const L=E+0,C=E+1,I=E+2;h.push(L,C,C,I,I,L)}}else return;const f=new(ou(h)?hu:uu)(h,1);f.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,f)}function d(u){const h=r.get(u);if(h){const m=u.index;m!==null&&h.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function x_(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,m){n.drawElements(i,m,r,h*a),t.update(m,i,1)}function c(h,m,_){_!==0&&(n.drawElementsInstanced(i,m,r,h*a,_),t.update(m,i,_))}function d(h,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,h,0,_);let f=0;for(let p=0;p<_;p++)f+=m[p];t.update(f,i,1)}function u(h,m,_,g){if(_===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<h.length;p++)c(h[p]/a,m[p],g[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,h,0,g,0,_);let p=0;for(let y=0;y<_;y++)p+=m[y]*g[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function v_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function y_(n,e,t){const i=new WeakMap,s=new bt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let E=0;m===!0&&(E=1),_===!0&&(E=2),g===!0&&(E=3);let b=o.attributes.position.count*E,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const C=new Float32Array(b*L*4*u),I=new lu(C,b,L,u);I.type=ri,I.needsUpdate=!0;const U=E*4;for(let M=0;M<u;M++){const N=f[M],H=p[M],X=y[M],K=b*L*4*M;for(let te=0;te<N.count;te++){const J=te*U;m===!0&&(s.fromBufferAttribute(N,te),C[K+J+0]=s.x,C[K+J+1]=s.y,C[K+J+2]=s.z,C[K+J+3]=0),_===!0&&(s.fromBufferAttribute(H,te),C[K+J+4]=s.x,C[K+J+5]=s.y,C[K+J+6]=s.z,C[K+J+7]=0),g===!0&&(s.fromBufferAttribute(X,te),C[K+J+8]=s.x,C[K+J+9]=s.y,C[K+J+10]=s.z,C[K+J+11]=X.itemSize===4?s.w:1)}}h={count:u,texture:I,size:new Ze(b,L)},i.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function b_(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Cu=new on,nd=new bu(1,1),Ru=new lu,Pu=new qp,Lu=new gu,id=[],sd=[],rd=new Float32Array(16),ad=new Float32Array(9),od=new Float32Array(4);function _r(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ho(n,e){let t=sd[e];t===void 0&&(t=new Int32Array(e),sd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function M_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function S_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function w_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function E_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function T_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;od.set(i),n.uniformMatrix2fv(this.addr,!1,od),qt(t,i)}}function A_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;ad.set(i),n.uniformMatrix3fv(this.addr,!1,ad),qt(t,i)}}function C_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;rd.set(i),n.uniformMatrix4fv(this.addr,!1,rd),qt(t,i)}}function R_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function P_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function L_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function D_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function I_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function U_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function N_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function F_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function O_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(nd.compareFunction=au,r=nd):r=Cu,t.setTexture2D(e||r,s)}function k_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Pu,s)}function B_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Lu,s)}function z_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ru,s)}function G_(n){switch(n){case 5126:return M_;case 35664:return S_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return C_;case 5124:case 35670:return R_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return I_;case 36294:return U_;case 36295:return N_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}function H_(n,e){n.uniform1fv(this.addr,e)}function V_(n,e){const t=_r(e,this.size,2);n.uniform2fv(this.addr,t)}function W_(n,e){const t=_r(e,this.size,3);n.uniform3fv(this.addr,t)}function X_(n,e){const t=_r(e,this.size,4);n.uniform4fv(this.addr,t)}function q_(n,e){const t=_r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $_(n,e){const t=_r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Y_(n,e){const t=_r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j_(n,e){n.uniform1iv(this.addr,e)}function K_(n,e){n.uniform2iv(this.addr,e)}function Z_(n,e){n.uniform3iv(this.addr,e)}function J_(n,e){n.uniform4iv(this.addr,e)}function Q_(n,e){n.uniform1uiv(this.addr,e)}function ex(n,e){n.uniform2uiv(this.addr,e)}function tx(n,e){n.uniform3uiv(this.addr,e)}function nx(n,e){n.uniform4uiv(this.addr,e)}function ix(n,e,t){const i=this.cache,s=e.length,r=ho(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Cu,r[a])}function sx(n,e,t){const i=this.cache,s=e.length,r=ho(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Pu,r[a])}function rx(n,e,t){const i=this.cache,s=e.length,r=ho(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Lu,r[a])}function ax(n,e,t){const i=this.cache,s=e.length,r=ho(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ru,r[a])}function ox(n){switch(n){case 5126:return H_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return $_;case 35676:return Y_;case 5124:case 35670:return j_;case 35667:case 35671:return K_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return Q_;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}class lx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G_(t.type)}}class cx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ox(t.type)}}class fx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const sl=/(\w+)(\])?(\[|\.)?/g;function ld(n,e){n.seq.push(e),n.map[e.id]=e}function dx(n,e,t){const i=n.name,s=i.length;for(sl.lastIndex=0;;){const r=sl.exec(i),a=sl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ld(t,c===void 0?new lx(o,n,e):new cx(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new fx(o),ld(t,u)),t=u}}}class za{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);dx(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function cd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ux=37297;let hx=0;function px(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const fd=new it;function mx(n){ht._getMatrix(fd,ht.workingColorSpace,n);const e=`mat3( ${fd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case $a:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+px(n.getShaderSource(e),o)}else return r}function gx(n,e){const t=mx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _x(n,e){let t;switch(e){case rp:t="Linear";break;case ap:t="Reinhard";break;case op:t="Cineon";break;case lp:t="ACESFilmic";break;case fp:t="AgX";break;case dp:t="Neutral";break;case cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ra=new F;function xx(){ht.getLuminanceCoefficients(Ra);const n=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function yx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Dr(n){return n!==""}function ud(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(n){return n.replace(Mx,wx)}const Sx=new Map;function wx(n,e){let t=st[e];if(t===void 0){const i=Sx.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lc(t)}const Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(n){return n.replace(Ex,Tx)}function Tx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function md(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ax(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function Cx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rr&&(e="ENVMAP_MODE_REFRACTION"),e}function Px(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kd:e="ENVMAP_BLENDING_MULTIPLY";break;case ip:e="ENVMAP_BLENDING_MIX";break;case sp:e="ENVMAP_BLENDING_ADD";break}return e}function Lx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Dx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ax(t),c=Cx(t),d=Rx(t),u=Px(t),h=Lx(t),m=vx(t),_=yx(r),g=s.createProgram();let f,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Dr).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(f=[md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?st.tonemapping_pars_fragment:"",t.toneMapping!==Bi?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,gx("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=lc(a),a=ud(a,t),a=hd(a,t),o=lc(o),o=ud(o,t),o=hd(o,t),a=pd(a),o=pd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+f+a,b=y+p+o,L=cd(s,s.VERTEX_SHADER,E),C=cd(s,s.FRAGMENT_SHADER,b);s.attachShader(g,L),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(N){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(L)||"",K=s.getShaderInfoLog(C)||"",te=H.trim(),J=X.trim(),le=K.trim();let Y=!0,me=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,L,C);else{const Se=dd(s,L,"vertex"),ze=dd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+te+`
`+Se+`
`+ze)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(J===""||le==="")&&(me=!1);me&&(N.diagnostics={runnable:Y,programLog:te,vertexShader:{log:J,prefix:f},fragmentShader:{log:le,prefix:p}})}s.deleteShader(L),s.deleteShader(C),U=new za(s,g),w=bx(s,g)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,ux)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=C,this}let Ix=0;class Ux{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Nx(e),t.set(e,i)),i}}class Nx{constructor(e){this.id=Ix++,this.code=e,this.usedTimes=0}}function Fx(n,e,t,i,s,r,a){const o=new fu,l=new Ux,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,M,N,H,X){const K=H.fog,te=X.geometry,J=w.isMeshStandardMaterial?H.environment:null,le=(w.isMeshStandardMaterial?t:e).get(w.envMap||J),Y=le&&le.mapping===lo?le.image.height:null,me=_[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const Se=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ze=Se!==void 0?Se.length:0;let rt=0;te.morphAttributes.position!==void 0&&(rt=1),te.morphAttributes.normal!==void 0&&(rt=2),te.morphAttributes.color!==void 0&&(rt=3);let xt,ct,B,D;if(me){const gt=ti[me];xt=gt.vertexShader,ct=gt.fragmentShader}else xt=w.vertexShader,ct=w.fragmentShader,l.update(w),B=l.getVertexShaderID(w),D=l.getFragmentShaderID(w);const z=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),se=X.isInstancedMesh===!0,oe=X.isBatchedMesh===!0,Ne=!!w.map,We=!!w.matcap,P=!!le,qe=!!w.aoMap,Fe=!!w.lightMap,Pe=!!w.bumpMap,ve=!!w.normalMap,pt=!!w.displacementMap,Ee=!!w.emissiveMap,tt=!!w.metalnessMap,Yt=!!w.roughnessMap,kt=w.anisotropy>0,R=w.clearcoat>0,v=w.dispersion>0,W=w.iridescence>0,ne=w.sheen>0,ae=w.transmission>0,ee=kt&&!!w.anisotropyMap,Ge=R&&!!w.clearcoatMap,he=R&&!!w.clearcoatNormalMap,Ue=R&&!!w.clearcoatRoughnessMap,Oe=W&&!!w.iridescenceMap,de=W&&!!w.iridescenceThicknessMap,Me=ne&&!!w.sheenColorMap,$e=ne&&!!w.sheenRoughnessMap,ke=!!w.specularMap,ye=!!w.specularColorMap,nt=!!w.specularIntensityMap,O=ae&&!!w.transmissionMap,ue=ae&&!!w.thicknessMap,pe=!!w.gradientMap,Ce=!!w.alphaMap,ce=w.alphaTest>0,ie=!!w.alphaHash,De=!!w.extensions;let Je=Bi;w.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Je=n.toneMapping);const Et={shaderID:me,shaderType:w.type,shaderName:w.name,vertexShader:xt,fragmentShader:ct,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:D,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:oe,batchingColor:oe&&X._colorsTexture!==null,instancing:se,instancingColor:se&&X.instanceColor!==null,instancingMorph:se&&X.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ar,alphaToCoverage:!!w.alphaToCoverage,map:Ne,matcap:We,envMap:P,envMapMode:P&&le.mapping,envMapCubeUVHeight:Y,aoMap:qe,lightMap:Fe,bumpMap:Pe,normalMap:ve,displacementMap:h&&pt,emissiveMap:Ee,normalMapObjectSpace:ve&&w.normalMapType===mp,normalMapTangentSpace:ve&&w.normalMapType===ru,metalnessMap:tt,roughnessMap:Yt,anisotropy:kt,anisotropyMap:ee,clearcoat:R,clearcoatMap:Ge,clearcoatNormalMap:he,clearcoatRoughnessMap:Ue,dispersion:v,iridescence:W,iridescenceMap:Oe,iridescenceThicknessMap:de,sheen:ne,sheenColorMap:Me,sheenRoughnessMap:$e,specularMap:ke,specularColorMap:ye,specularIntensityMap:nt,transmission:ae,transmissionMap:O,thicknessMap:ue,gradientMap:pe,opaque:w.transparent===!1&&w.blending===ki&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ce,alphaHash:ie,combine:w.combine,mapUv:Ne&&g(w.map.channel),aoMapUv:qe&&g(w.aoMap.channel),lightMapUv:Fe&&g(w.lightMap.channel),bumpMapUv:Pe&&g(w.bumpMap.channel),normalMapUv:ve&&g(w.normalMap.channel),displacementMapUv:pt&&g(w.displacementMap.channel),emissiveMapUv:Ee&&g(w.emissiveMap.channel),metalnessMapUv:tt&&g(w.metalnessMap.channel),roughnessMapUv:Yt&&g(w.roughnessMap.channel),anisotropyMapUv:ee&&g(w.anisotropyMap.channel),clearcoatMapUv:Ge&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:$e&&g(w.sheenRoughnessMap.channel),specularMapUv:ke&&g(w.specularMap.channel),specularColorMapUv:ye&&g(w.specularColorMap.channel),specularIntensityMapUv:nt&&g(w.specularIntensityMap.channel),transmissionMapUv:O&&g(w.transmissionMap.channel),thicknessMapUv:ue&&g(w.thicknessMap.channel),alphaMapUv:Ce&&g(w.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(ve||kt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!te.attributes.uv&&(Ne||Ce),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:X.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:Ne&&w.map.isVideoTexture===!0&&ht.getTransfer(w.map.colorSpace)===yt,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&ht.getTransfer(w.emissiveMap.colorSpace)===yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_n,flipSided:w.side===hn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)M.push(N),M.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(y(M,w),E(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function E(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function b(w){const M=_[w.type];let N;if(M){const H=ti[M];N=r0.clone(H.uniforms)}else N=w.uniforms;return N}function L(w,M){let N;for(let H=0,X=d.length;H<X;H++){const K=d[H];if(K.cacheKey===M){N=K,++N.usedTimes;break}}return N===void 0&&(N=new Dx(n,M,w,r),d.push(N)),N}function C(w){if(--w.usedTimes===0){const M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function I(w){l.remove(w)}function U(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:b,acquireProgram:L,releaseProgram:C,releaseShaderCache:I,programs:d,dispose:U}}function Ox(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function kx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function gd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _d(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,h,m,_,g,f){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:m,groupOrder:_,renderOrder:u.renderOrder,z:g,group:f},n[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=m,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=f),e++,p}function o(u,h,m,_,g,f){const p=a(u,h,m,_,g,f);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function l(u,h,m,_,g,f){const p=a(u,h,m,_,g,f);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||kx),i.length>1&&i.sort(h||gd),s.length>1&&s.sort(h||gd)}function d(){for(let u=e,h=n.length;u<h;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function Bx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new _d,n.set(i,[a])):s>=r.length?(a=new _d,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function zx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new et};break;case"SpotLight":t={position:new F,direction:new F,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Gx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Hx=0;function Vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wx(n){const e=new zx,t=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,r=new Mt,a=new Mt;function o(c){let d=0,u=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,_=0,g=0,f=0,p=0,y=0,E=0,b=0,L=0,C=0,I=0;c.sort(Vx);for(let w=0,M=c.length;w<M;w++){const N=c[w],H=N.color,X=N.intensity,K=N.distance,te=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=H.r*X,u+=H.g*X,h+=H.b*X;else if(N.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(N.sh.coefficients[J],X);I++}else if(N.isDirectionalLight){const J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const le=N.shadow,Y=t.get(N);Y.shadowIntensity=le.intensity,Y.shadowBias=le.bias,Y.shadowNormalBias=le.normalBias,Y.shadowRadius=le.radius,Y.shadowMapSize=le.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=N.shadow.matrix,y++}i.directional[m]=J,m++}else if(N.isSpotLight){const J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(H).multiplyScalar(X),J.distance=K,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[g]=J;const le=N.shadow;if(N.map&&(i.spotLightMap[L]=N.map,L++,le.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[g]=le.matrix,N.castShadow){const Y=t.get(N);Y.shadowIntensity=le.intensity,Y.shadowBias=le.bias,Y.shadowNormalBias=le.normalBias,Y.shadowRadius=le.radius,Y.shadowMapSize=le.mapSize,i.spotShadow[g]=Y,i.spotShadowMap[g]=te,b++}g++}else if(N.isRectAreaLight){const J=e.get(N);J.color.copy(H).multiplyScalar(X),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[f]=J,f++}else if(N.isPointLight){const J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){const le=N.shadow,Y=t.get(N);Y.shadowIntensity=le.intensity,Y.shadowBias=le.bias,Y.shadowNormalBias=le.normalBias,Y.shadowRadius=le.radius,Y.shadowMapSize=le.mapSize,Y.shadowCameraNear=le.camera.near,Y.shadowCameraFar=le.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=te,i.pointShadowMatrix[_]=N.shadow.matrix,E++}i.point[_]=J,_++}else if(N.isHemisphereLight){const J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(X),J.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[p]=J,p++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const U=i.hash;(U.directionalLength!==m||U.pointLength!==_||U.spotLength!==g||U.rectAreaLength!==f||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==E||U.numSpotShadows!==b||U.numSpotMaps!==L||U.numLightProbes!==I)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=f,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=b+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,U.directionalLength=m,U.pointLength=_,U.spotLength=g,U.rectAreaLength=f,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=E,U.numSpotShadows=b,U.numSpotMaps=L,U.numLightProbes=I,i.version=Hx++)}function l(c,d){let u=0,h=0,m=0,_=0,g=0;const f=d.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const E=c[p];if(E.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),u++}else if(E.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),m++}else if(E.isRectAreaLight){const b=i.rectArea[_];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(f),h++}else if(E.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function xd(n){const e=new Wx(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Xx(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new xd(n),e.set(s,[o])):r>=a.length?(o=new xd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`;function Yx(n,e,t){let i=new Uc;const s=new Ze,r=new Ze,a=new bt,o=new _0({depthPacking:pp}),l=new x0,c={},d=t.maxTextureSize,u={[Gi]:hn,[hn]:Gi,[_n]:_n},h=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:qx,fragmentShader:$x}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new $t;_.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new xe(_,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yd;let p=this.type;this.render=function(C,I,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;const w=n.getRenderTarget(),M=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Oi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const X=p!==_i&&this.type===_i,K=p===_i&&this.type!==_i;for(let te=0,J=C.length;te<J;te++){const le=C[te],Y=le.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const me=Y.getFrameExtents();if(s.multiply(me),r.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/me.x),s.x=r.x*me.x,Y.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/me.y),s.y=r.y*me.y,Y.mapSize.y=r.y)),Y.map===null||X===!0||K===!0){const ze=this.type!==_i?{minFilter:Rn,magFilter:Rn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ps(s.x,s.y,ze),Y.map.texture.name=le.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const Se=Y.getViewportCount();for(let ze=0;ze<Se;ze++){const rt=Y.getViewport(ze);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),H.viewport(a),Y.updateMatrices(le,ze),i=Y.getFrustum(),b(I,U,Y.camera,le,this.type)}Y.isPointLightShadow!==!0&&this.type===_i&&y(Y,U),Y.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(w,M,N)};function y(C,I){const U=e.update(g);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ps(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,U,h,g,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,U,m,g,null)}function E(C,I,U,w){let M=null;const N=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)M=N;else if(M=U.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const H=M.uuid,X=I.uuid;let K=c[H];K===void 0&&(K={},c[H]=K);let te=K[X];te===void 0&&(te=M.clone(),K[X]=te,I.addEventListener("dispose",L)),M=te}if(M.visible=I.visible,M.wireframe=I.wireframe,w===_i?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=n.properties.get(M);H.light=U}return M}function b(C,I,U,w,M){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===_i)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const X=e.update(C),K=C.material;if(Array.isArray(K)){const te=X.groups;for(let J=0,le=te.length;J<le;J++){const Y=te[J],me=K[Y.materialIndex];if(me&&me.visible){const Se=E(C,me,w,M);C.onBeforeShadow(n,C,I,U,X,Se,Y),n.renderBufferDirect(U,null,X,Se,C,Y),C.onAfterShadow(n,C,I,U,X,Se,Y)}}}else if(K.visible){const te=E(C,K,w,M);C.onBeforeShadow(n,C,I,U,X,te,null),n.renderBufferDirect(U,null,X,te,C,null),C.onAfterShadow(n,C,I,U,X,te,null)}}const H=C.children;for(let X=0,K=H.length;X<K;X++)b(H[X],I,U,w,M)}function L(C){C.target.removeEventListener("dispose",L);for(const U in c){const w=c[U],M=C.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const jx={[Ml]:Sl,[wl]:Al,[El]:Cl,[ir]:Tl,[Sl]:Ml,[Al]:wl,[Cl]:El,[Tl]:ir};function Kx(n,e){function t(){let O=!1;const ue=new bt;let pe=null;const Ce=new bt(0,0,0,0);return{setMask:function(ce){pe!==ce&&!O&&(n.colorMask(ce,ce,ce,ce),pe=ce)},setLocked:function(ce){O=ce},setClear:function(ce,ie,De,Je,Et){Et===!0&&(ce*=Je,ie*=Je,De*=Je),ue.set(ce,ie,De,Je),Ce.equals(ue)===!1&&(n.clearColor(ce,ie,De,Je),Ce.copy(ue))},reset:function(){O=!1,pe=null,Ce.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,pe=null,Ce=null,ce=null;return{setReversed:function(ie){if(ue!==ie){const De=e.get("EXT_clip_control");ie?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ue=ie;const Je=ce;ce=null,this.setClear(Je)}},getReversed:function(){return ue},setTest:function(ie){ie?z(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(ie){pe!==ie&&!O&&(n.depthMask(ie),pe=ie)},setFunc:function(ie){if(ue&&(ie=jx[ie]),Ce!==ie){switch(ie){case Ml:n.depthFunc(n.NEVER);break;case Sl:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case El:n.depthFunc(n.EQUAL);break;case Tl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ie}},setLocked:function(ie){O=ie},setClear:function(ie){ce!==ie&&(ue&&(ie=1-ie),n.clearDepth(ie),ce=ie)},reset:function(){O=!1,pe=null,Ce=null,ce=null,ue=!1}}}function s(){let O=!1,ue=null,pe=null,Ce=null,ce=null,ie=null,De=null,Je=null,Et=null;return{setTest:function(gt){O||(gt?z(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(gt){ue!==gt&&!O&&(n.stencilMask(gt),ue=gt)},setFunc:function(gt,di,Jn){(pe!==gt||Ce!==di||ce!==Jn)&&(n.stencilFunc(gt,di,Jn),pe=gt,Ce=di,ce=Jn)},setOp:function(gt,di,Jn){(ie!==gt||De!==di||Je!==Jn)&&(n.stencilOp(gt,di,Jn),ie=gt,De=di,Je=Jn)},setLocked:function(gt){O=gt},setClear:function(gt){Et!==gt&&(n.clearStencil(gt),Et=gt)},reset:function(){O=!1,ue=null,pe=null,Ce=null,ce=null,ie=null,De=null,Je=null,Et=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,m=[],_=null,g=!1,f=null,p=null,y=null,E=null,b=null,L=null,C=null,I=new et(0,0,0),U=0,w=!1,M=null,N=null,H=null,X=null,K=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,le=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=le>=1):Y.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=le>=2);let me=null,Se={};const ze=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),xt=new bt().fromArray(ze),ct=new bt().fromArray(rt);function B(O,ue,pe,Ce){const ce=new Uint8Array(4),ie=n.createTexture();n.bindTexture(O,ie),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<pe;De++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ue+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ie}const D={};D[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(n.DEPTH_TEST),a.setFunc(ir),Pe(!1),ve(pf),z(n.CULL_FACE),qe(Oi);function z(O){d[O]!==!0&&(n.enable(O),d[O]=!0)}function Q(O){d[O]!==!1&&(n.disable(O),d[O]=!1)}function se(O,ue){return u[O]!==ue?(n.bindFramebuffer(O,ue),u[O]=ue,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function oe(O,ue){let pe=m,Ce=!1;if(O){pe=h.get(ue),pe===void 0&&(pe=[],h.set(ue,pe));const ce=O.textures;if(pe.length!==ce.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,De=ce.length;ie<De;ie++)pe[ie]=n.COLOR_ATTACHMENT0+ie;pe.length=ce.length,Ce=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(pe)}function Ne(O){return _!==O?(n.useProgram(O),_=O,!0):!1}const We={[ns]:n.FUNC_ADD,[zh]:n.FUNC_SUBTRACT,[Gh]:n.FUNC_REVERSE_SUBTRACT};We[Hh]=n.MIN,We[Vh]=n.MAX;const P={[Wh]:n.ZERO,[Xh]:n.ONE,[qh]:n.SRC_COLOR,[yl]:n.SRC_ALPHA,[Jh]:n.SRC_ALPHA_SATURATE,[Kh]:n.DST_COLOR,[Yh]:n.DST_ALPHA,[$h]:n.ONE_MINUS_SRC_COLOR,[bl]:n.ONE_MINUS_SRC_ALPHA,[Zh]:n.ONE_MINUS_DST_COLOR,[jh]:n.ONE_MINUS_DST_ALPHA,[Qh]:n.CONSTANT_COLOR,[ep]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[np]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(O,ue,pe,Ce,ce,ie,De,Je,Et,gt){if(O===Oi){g===!0&&(Q(n.BLEND),g=!1);return}if(g===!1&&(z(n.BLEND),g=!0),O!==Bh){if(O!==f||gt!==w){if((p!==ns||b!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,b=ns),gt)switch(O){case ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFunc(n.ONE,n.ONE);break;case mf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,E=null,L=null,C=null,I.set(0,0,0),U=0,f=O,w=gt}return}ce=ce||ue,ie=ie||pe,De=De||Ce,(ue!==p||ce!==b)&&(n.blendEquationSeparate(We[ue],We[ce]),p=ue,b=ce),(pe!==y||Ce!==E||ie!==L||De!==C)&&(n.blendFuncSeparate(P[pe],P[Ce],P[ie],P[De]),y=pe,E=Ce,L=ie,C=De),(Je.equals(I)===!1||Et!==U)&&(n.blendColor(Je.r,Je.g,Je.b,Et),I.copy(Je),U=Et),f=O,w=!1}function Fe(O,ue){O.side===_n?Q(n.CULL_FACE):z(n.CULL_FACE);let pe=O.side===hn;ue&&(pe=!pe),Pe(pe),O.blending===ki&&O.transparent===!1?qe(Oi):qe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Ce=O.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ee(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function ve(O){O!==Oh?(z(n.CULL_FACE),O!==N&&(O===pf?n.cullFace(n.BACK):O===kh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),N=O}function pt(O){O!==H&&(J&&n.lineWidth(O),H=O)}function Ee(O,ue,pe){O?(z(n.POLYGON_OFFSET_FILL),(X!==ue||K!==pe)&&(n.polygonOffset(ue,pe),X=ue,K=pe)):Q(n.POLYGON_OFFSET_FILL)}function tt(O){O?z(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Yt(O){O===void 0&&(O=n.TEXTURE0+te-1),me!==O&&(n.activeTexture(O),me=O)}function kt(O,ue,pe){pe===void 0&&(me===null?pe=n.TEXTURE0+te-1:pe=me);let Ce=Se[pe];Ce===void 0&&(Ce={type:void 0,texture:void 0},Se[pe]=Ce),(Ce.type!==O||Ce.texture!==ue)&&(me!==pe&&(n.activeTexture(pe),me=pe),n.bindTexture(O,ue||D[O]),Ce.type=O,Ce.texture=ue)}function R(){const O=Se[me];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(O){xt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),xt.copy(O))}function $e(O){ct.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),ct.copy(O))}function ke(O,ue){let pe=c.get(ue);pe===void 0&&(pe=new WeakMap,c.set(ue,pe));let Ce=pe.get(O);Ce===void 0&&(Ce=n.getUniformBlockIndex(ue,O.name),pe.set(O,Ce))}function ye(O,ue){const Ce=c.get(ue).get(O);l.get(ue)!==Ce&&(n.uniformBlockBinding(ue,Ce,O.__bindingPointIndex),l.set(ue,Ce))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},me=null,Se={},u={},h=new WeakMap,m=[],_=null,g=!1,f=null,p=null,y=null,E=null,b=null,L=null,C=null,I=new et(0,0,0),U=0,w=!1,M=null,N=null,H=null,X=null,K=null,xt.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:Q,bindFramebuffer:se,drawBuffers:oe,useProgram:Ne,setBlending:qe,setMaterial:Fe,setFlipSided:Pe,setCullFace:ve,setLineWidth:pt,setPolygonOffset:Ee,setScissorTest:tt,activeTexture:Yt,bindTexture:kt,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:W,texImage2D:Oe,texImage3D:de,updateUBOMapping:ke,uniformBlockBinding:ye,texStorage2D:he,texStorage3D:Ue,texSubImage2D:ne,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ge,scissor:Me,viewport:$e,reset:nt}}function Zx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,d=new WeakMap;let u;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,v){return m?new OffscreenCanvas(R,v):ja("canvas")}function g(R,v,W){let ne=1;const ae=kt(R);if((ae.width>W||ae.height>W)&&(ne=W/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ee=Math.floor(ne*ae.width),Ge=Math.floor(ne*ae.height);u===void 0&&(u=_(ee,Ge));const he=v?_(ee,Ge):u;return he.width=ee,he.height=Ge,he.getContext("2d").drawImage(R,0,0,ee,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ge+")."),he}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function f(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,v,W,ne,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ee=v;if(v===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8)),v===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),v===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8)),v===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),v===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),v===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),v===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),v===n.RGBA){const Ge=ae?$a:ht.getTransfer(ne);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=Ge===yt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(R,v){let W;return R?v===null||v===hs||v===Gr?W=n.DEPTH24_STENCIL8:v===ri?W=n.DEPTH32F_STENCIL8:v===zr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hs||v===Gr?W=n.DEPTH_COMPONENT24:v===ri?W=n.DEPTH_COMPONENT32F:v===zr&&(W=n.DEPTH_COMPONENT16),W}function L(R,v){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Rn&&R.minFilter!==si?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function C(R){const v=R.target;v.removeEventListener("dispose",C),U(v),v.isVideoTexture&&d.delete(v)}function I(R){const v=R.target;v.removeEventListener("dispose",I),M(v)}function U(R){const v=i.get(R);if(v.__webglInit===void 0)return;const W=R.source,ne=h.get(W);if(ne){const ae=ne[v.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&w(R),Object.keys(ne).length===0&&h.delete(W)}i.remove(R)}function w(R){const v=i.get(R);n.deleteTexture(v.__webglTexture);const W=R.source,ne=h.get(W);delete ne[v.__cacheKey],a.memory.textures--}function M(R){const v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let ae=0;ae<v.__webglFramebuffer[ne].length;ae++)n.deleteFramebuffer(v.__webglFramebuffer[ne][ae]);else n.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[ne]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const W=R.textures;for(let ne=0,ae=W.length;ne<ae;ne++){const ee=i.get(W[ne]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(W[ne])}i.remove(R)}let N=0;function H(){N=0}function X(){const R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function K(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function te(R,v){const W=i.get(R);if(R.isVideoTexture&&tt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const ne=R.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(W,R,v);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+v)}function J(R,v){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){D(W,R,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+v)}function le(R,v){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){D(W,R,v);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+v)}function Y(R,v){const W=i.get(R);if(R.version>0&&W.__version!==R.version){z(W,R,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+v)}const me={[Pl]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[Ll]:n.MIRRORED_REPEAT},Se={[Rn]:n.NEAREST,[up]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Ao]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},ze={[gp]:n.NEVER,[Mp]:n.ALWAYS,[_p]:n.LESS,[au]:n.LEQUAL,[xp]:n.EQUAL,[bp]:n.GEQUAL,[vp]:n.GREATER,[yp]:n.NOTEQUAL};function rt(R,v){if(v.type===ri&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===si||v.magFilter===Ao||v.magFilter===ia||v.magFilter===rs||v.minFilter===si||v.minFilter===Ao||v.minFilter===ia||v.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,me[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,me[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,me[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Se[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Se[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ze[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Rn||v.minFilter!==ia&&v.minFilter!==rs||v.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function xt(R,v){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",C));const ne=v.source;let ae=h.get(ne);ae===void 0&&(ae={},h.set(ne,ae));const ee=K(v);if(ee!==R.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ae[ee].usedTimes++;const Ge=ae[R.__cacheKey];Ge!==void 0&&(ae[R.__cacheKey].usedTimes--,Ge.usedTimes===0&&w(v)),R.__cacheKey=ee,R.__webglTexture=ae[ee].texture}return W}function ct(R,v,W){return Math.floor(Math.floor(R/W)/v)}function B(R,v,W,ne){const ee=R.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,W,ne,v.data);else{ee.sort((de,Me)=>de.start-Me.start);let Ge=0;for(let de=1;de<ee.length;de++){const Me=ee[Ge],$e=ee[de],ke=Me.start+Me.count,ye=ct($e.start,v.width,4),nt=ct(Me.start,v.width,4);$e.start<=ke+1&&ye===nt&&ct($e.start+$e.count-1,v.width,4)===ye?Me.count=Math.max(Me.count,$e.start+$e.count-Me.start):(++Ge,ee[Ge]=$e)}ee.length=Ge+1;const he=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let de=0,Me=ee.length;de<Me;de++){const $e=ee[de],ke=Math.floor($e.start/4),ye=Math.ceil($e.count/4),nt=ke%v.width,O=Math.floor(ke/v.width),ue=ye,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,nt,O,ue,pe,W,ne,v.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function D(R,v,W){let ne=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=n.TEXTURE_3D);const ae=xt(R,v),ee=v.source;t.bindTexture(ne,R.__webglTexture,n.TEXTURE0+W);const Ge=i.get(ee);if(ee.version!==Ge.__version||ae===!0){t.activeTexture(n.TEXTURE0+W);const he=ht.getPrimaries(ht.workingColorSpace),Ue=v.colorSpace===Ii?null:ht.getPrimaries(v.colorSpace),Oe=v.colorSpace===Ii||he===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let de=g(v.image,!1,s.maxTextureSize);de=Yt(v,de);const Me=r.convert(v.format,v.colorSpace),$e=r.convert(v.type);let ke=E(v.internalFormat,Me,$e,v.colorSpace,v.isVideoTexture);rt(ne,v);let ye;const nt=v.mipmaps,O=v.isVideoTexture!==!0,ue=Ge.__version===void 0||ae===!0,pe=ee.dataReady,Ce=L(v,de);if(v.isDepthTexture)ke=b(v.format===Vr,v.type),ue&&(O?t.texStorage2D(n.TEXTURE_2D,1,ke,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,ke,de.width,de.height,0,Me,$e,null));else if(v.isDataTexture)if(nt.length>0){O&&ue&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,nt[0].width,nt[0].height);for(let ce=0,ie=nt.length;ce<ie;ce++)ye=nt[ce],O?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ye.width,ye.height,Me,$e,ye.data):t.texImage2D(n.TEXTURE_2D,ce,ke,ye.width,ye.height,0,Me,$e,ye.data);v.generateMipmaps=!1}else O?(ue&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,de.width,de.height),pe&&B(v,de,Me,$e)):t.texImage2D(n.TEXTURE_2D,0,ke,de.width,de.height,0,Me,$e,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,nt[0].width,nt[0].height,de.depth);for(let ce=0,ie=nt.length;ce<ie;ce++)if(ye=nt[ce],v.format!==jn)if(Me!==null)if(O){if(pe)if(v.layerUpdates.size>0){const De=Yf(ye.width,ye.height,v.format,v.type);for(const Je of v.layerUpdates){const Et=ye.data.subarray(Je*De/ye.data.BYTES_PER_ELEMENT,(Je+1)*De/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Je,ye.width,ye.height,1,Me,Et)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,de.depth,Me,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ke,ye.width,ye.height,de.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,de.depth,Me,$e,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ke,ye.width,ye.height,de.depth,0,Me,$e,ye.data)}else{O&&ue&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,nt[0].width,nt[0].height);for(let ce=0,ie=nt.length;ce<ie;ce++)ye=nt[ce],v.format!==jn?Me!==null?O?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ye.width,ye.height,Me,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ke,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ye.width,ye.height,Me,$e,ye.data):t.texImage2D(n.TEXTURE_2D,ce,ke,ye.width,ye.height,0,Me,$e,ye.data)}else if(v.isDataArrayTexture)if(O){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,de.width,de.height,de.depth),pe)if(v.layerUpdates.size>0){const ce=Yf(de.width,de.height,v.format,v.type);for(const ie of v.layerUpdates){const De=de.data.subarray(ie*ce/de.data.BYTES_PER_ELEMENT,(ie+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,de.width,de.height,1,Me,$e,De)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Me,$e,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,de.width,de.height,de.depth,0,Me,$e,de.data);else if(v.isData3DTexture)O?(ue&&t.texStorage3D(n.TEXTURE_3D,Ce,ke,de.width,de.height,de.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Me,$e,de.data)):t.texImage3D(n.TEXTURE_3D,0,ke,de.width,de.height,de.depth,0,Me,$e,de.data);else if(v.isFramebufferTexture){if(ue)if(O)t.texStorage2D(n.TEXTURE_2D,Ce,ke,de.width,de.height);else{let ce=de.width,ie=de.height;for(let De=0;De<Ce;De++)t.texImage2D(n.TEXTURE_2D,De,ke,ce,ie,0,Me,$e,null),ce>>=1,ie>>=1}}else if(nt.length>0){if(O&&ue){const ce=kt(nt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,ke,ce.width,ce.height)}for(let ce=0,ie=nt.length;ce<ie;ce++)ye=nt[ce],O?pe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Me,$e,ye):t.texImage2D(n.TEXTURE_2D,ce,ke,Me,$e,ye);v.generateMipmaps=!1}else if(O){if(ue){const ce=kt(de);t.texStorage2D(n.TEXTURE_2D,Ce,ke,ce.width,ce.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,$e,de)}else t.texImage2D(n.TEXTURE_2D,0,ke,Me,$e,de);f(v)&&p(ne),Ge.__version=ee.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function z(R,v,W){if(v.image.length!==6)return;const ne=xt(R,v),ae=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);const ee=i.get(ae);if(ae.version!==ee.__version||ne===!0){t.activeTexture(n.TEXTURE0+W);const Ge=ht.getPrimaries(ht.workingColorSpace),he=v.colorSpace===Ii?null:ht.getPrimaries(v.colorSpace),Ue=v.colorSpace===Ii||Ge===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Oe=v.isCompressedTexture||v.image[0].isCompressedTexture,de=v.image[0]&&v.image[0].isDataTexture,Me=[];for(let ie=0;ie<6;ie++)!Oe&&!de?Me[ie]=g(v.image[ie],!0,s.maxCubemapSize):Me[ie]=de?v.image[ie].image:v.image[ie],Me[ie]=Yt(v,Me[ie]);const $e=Me[0],ke=r.convert(v.format,v.colorSpace),ye=r.convert(v.type),nt=E(v.internalFormat,ke,ye,v.colorSpace),O=v.isVideoTexture!==!0,ue=ee.__version===void 0||ne===!0,pe=ae.dataReady;let Ce=L(v,$e);rt(n.TEXTURE_CUBE_MAP,v);let ce;if(Oe){O&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,$e.width,$e.height);for(let ie=0;ie<6;ie++){ce=Me[ie].mipmaps;for(let De=0;De<ce.length;De++){const Je=ce[De];v.format!==jn?ke!==null?O?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,Je.width,Je.height,ke,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,nt,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,0,0,Je.width,Je.height,ke,ye,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De,nt,Je.width,Je.height,0,ke,ye,Je.data)}}}else{if(ce=v.mipmaps,O&&ue){ce.length>0&&Ce++;const ie=kt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(de){O?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Me[ie].width,Me[ie].height,ke,ye,Me[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,nt,Me[ie].width,Me[ie].height,0,ke,ye,Me[ie].data);for(let De=0;De<ce.length;De++){const Et=ce[De].image[ie].image;O?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,Et.width,Et.height,ke,ye,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,nt,Et.width,Et.height,0,ke,ye,Et.data)}}else{O?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ke,ye,Me[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,nt,ke,ye,Me[ie]);for(let De=0;De<ce.length;De++){const Je=ce[De];O?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,0,0,ke,ye,Je.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De+1,nt,ke,ye,Je.image[ie])}}}f(v)&&p(n.TEXTURE_CUBE_MAP),ee.__version=ae.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Q(R,v,W,ne,ae,ee){const Ge=r.convert(W.format,W.colorSpace),he=r.convert(W.type),Ue=E(W.internalFormat,Ge,he,W.colorSpace),Oe=i.get(v),de=i.get(W);if(de.__renderTarget=v,!Oe.__hasExternalTextures){const Me=Math.max(1,v.width>>ee),$e=Math.max(1,v.height>>ee);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,Ue,Me,$e,v.depth,0,Ge,he,null):t.texImage2D(ae,ee,Ue,Me,$e,0,Ge,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ee(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ae,de.__webglTexture,0,pt(v)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ae,de.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(R,v,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){const ne=v.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,ee=b(v.stencilBuffer,ae),Ge=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=pt(v);Ee(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,ee,v.width,v.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,R)}else{const ne=v.textures;for(let ae=0;ae<ne.length;ae++){const ee=ne[ae],Ge=r.convert(ee.format,ee.colorSpace),he=r.convert(ee.type),Ue=E(ee.internalFormat,Ge,he,ee.colorSpace),Oe=pt(v);W&&Ee(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Ue,v.width,v.height):Ee(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Ue,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(v.depthTexture);ne.__renderTarget=v,(!ne.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),te(v.depthTexture,0);const ae=ne.__webglTexture,ee=pt(v);if(v.depthTexture.format===Hr)Ee(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(v.depthTexture.format===Vr)Ee(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ne(R){const v=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const ne=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){const ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=ne}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const ne=R.texture.mipmaps;ne&&ne.length>0?oe(v.__webglFramebuffer[0],R):oe(v.__webglFramebuffer,R)}else if(W){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=n.createRenderbuffer(),se(v.__webglDepthbuffer[ne],R,!1);else{const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}else{const ne=R.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),se(v.__webglDepthbuffer,R,!1);else{const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(R,v,W){const ne=i.get(R);v!==void 0&&Q(ne.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ne(R)}function P(R){const v=R.texture,W=i.get(R),ne=i.get(v);R.addEventListener("dispose",I);const ae=R.textures,ee=R.isWebGLCubeRenderTarget===!0,Ge=ae.length>1;if(Ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=v.version,a.memory.textures++),ee){W.__webglFramebuffer=[];for(let he=0;he<6;he++)if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer[he]=[];for(let Ue=0;Ue<v.mipmaps.length;Ue++)W.__webglFramebuffer[he][Ue]=n.createFramebuffer()}else W.__webglFramebuffer[he]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){W.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)W.__webglFramebuffer[he]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let he=0,Ue=ae.length;he<Ue;he++){const Oe=i.get(ae[he]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ee(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let he=0;he<ae.length;he++){const Ue=ae[he];W.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[he]);const Oe=r.convert(Ue.format,Ue.colorSpace),de=r.convert(Ue.type),Me=E(Ue.internalFormat,Oe,de,Ue.colorSpace,R.isXRRenderTarget===!0),$e=pt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,W.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),se(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),rt(n.TEXTURE_CUBE_MAP,v);for(let he=0;he<6;he++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ue=0;Ue<v.mipmaps.length;Ue++)Q(W.__webglFramebuffer[he][Ue],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ue);else Q(W.__webglFramebuffer[he],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);f(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let he=0,Ue=ae.length;he<Ue;he++){const Oe=ae[he],de=i.get(Oe);let Me=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,de.__webglTexture),rt(Me,Oe),Q(W.__webglFramebuffer,R,Oe,n.COLOR_ATTACHMENT0+he,Me,0),f(Oe)&&p(Me)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,ne.__webglTexture),rt(he,v),v.mipmaps&&v.mipmaps.length>0)for(let Ue=0;Ue<v.mipmaps.length;Ue++)Q(W.__webglFramebuffer[Ue],R,v,n.COLOR_ATTACHMENT0,he,Ue);else Q(W.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,he,0);f(v)&&p(he),t.unbindTexture()}R.depthBuffer&&Ne(R)}function qe(R){const v=R.textures;for(let W=0,ne=v.length;W<ne;W++){const ae=v[W];if(f(ae)){const ee=y(R),Ge=i.get(ae).__webglTexture;t.bindTexture(ee,Ge),p(ee),t.unbindTexture()}}}const Fe=[],Pe=[];function ve(R){if(R.samples>0){if(Ee(R)===!1){const v=R.textures,W=R.width,ne=R.height;let ae=n.COLOR_BUFFER_BIT;const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(R),he=v.length>1;if(he)for(let Oe=0;Oe<v.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);const Ue=R.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Oe=0;Oe<v.length;Oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);const de=i.get(v[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,W,ne,0,0,W,ne,ae,n.NEAREST),l===!0&&(Fe.length=0,Pe.length=0,Fe.push(n.COLOR_ATTACHMENT0+Oe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Fe.push(ee),Pe.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Oe=0;Oe<v.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);const de=i.get(v[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function pt(R){return Math.min(s.maxSamples,R.samples)}function Ee(R){const v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function tt(R){const v=a.render.frame;d.get(R)!==v&&(d.set(R,v),R.update())}function Yt(R,v){const W=R.colorSpace,ne=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ar&&W!==Ii&&(ht.getTransfer(W)===yt?(ne!==jn||ae!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),v}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=H,this.setTexture2D=te,this.setTexture2DArray=J,this.setTexture3D=le,this.setTextureCube=Y,this.rebindTextures=We,this.setupRenderTarget=P,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ee}function Jx(n,e){function t(i,s=Ii){let r;const a=ht.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jd)return n.BYTE;if(i===Qd)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===jn)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===su)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===Fa||i===Oa||i===ka||i===Ba)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Il||i===Ul||i===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ol||i===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ol)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===zl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===jl||i===Kl||i===Zl||i===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===ec||i===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ql)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nc||i===ic||i===sc||i===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`;class tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new fi({vertexShader:Qx,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new Si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nv extends mr{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,m=null,_=null;const g=typeof XRWebGLBinding<"u",f=new tv,p={},y=t.getContextAttributes();let E=null,b=null;const L=[],C=[],I=new Ze;let U=null;const w=new gn;w.viewport=new bt;const M=new gn;M.viewport=new bt;const N=[w,M],H=new M0;let X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let z=L[D];return z===void 0&&(z=new Yo,L[D]=z),z.getTargetRaySpace()},this.getControllerGrip=function(D){let z=L[D];return z===void 0&&(z=new Yo,L[D]=z),z.getGripSpace()},this.getHand=function(D){let z=L[D];return z===void 0&&(z=new Yo,L[D]=z),z.getHandSpace()};function te(D){const z=C.indexOf(D.inputSource);if(z===-1)return;const Q=L[z];Q!==void 0&&(Q.update(D.inputSource,D.frame,c||a),Q.dispatchEvent({type:D.type,data:D.inputSource}))}function J(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",le);for(let D=0;D<L.length;D++){const z=C[D];z!==null&&(C[D]=null,L[D].disconnect(z))}X=null,K=null,f.reset();for(const D in p)delete p[D];e.setRenderTarget(E),m=null,h=null,u=null,s=null,b=null,B.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",J),s.addEventListener("inputsourceschange",le),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,se=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=y.stencil?Vr:Hr,se=y.stencil?Gr:hs);const Ne={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new ps(h.textureWidth,h.textureHeight,{format:jn,type:ci,depthTexture:new bu(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new ps(m.framebufferWidth,m.framebufferHeight,{format:jn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function le(D){for(let z=0;z<D.removed.length;z++){const Q=D.removed[z],se=C.indexOf(Q);se>=0&&(C[se]=null,L[se].disconnect(Q))}for(let z=0;z<D.added.length;z++){const Q=D.added[z];let se=C.indexOf(Q);if(se===-1){for(let Ne=0;Ne<L.length;Ne++)if(Ne>=C.length){C.push(Q),se=Ne;break}else if(C[Ne]===null){C[Ne]=Q,se=Ne;break}if(se===-1)break}const oe=L[se];oe&&oe.connect(Q)}}const Y=new F,me=new F;function Se(D,z,Q){Y.setFromMatrixPosition(z.matrixWorld),me.setFromMatrixPosition(Q.matrixWorld);const se=Y.distanceTo(me),oe=z.projectionMatrix.elements,Ne=Q.projectionMatrix.elements,We=oe[14]/(oe[10]-1),P=oe[14]/(oe[10]+1),qe=(oe[9]+1)/oe[5],Fe=(oe[9]-1)/oe[5],Pe=(oe[8]-1)/oe[0],ve=(Ne[8]+1)/Ne[0],pt=We*Pe,Ee=We*ve,tt=se/(-Pe+ve),Yt=tt*-Pe;if(z.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Yt),D.translateZ(tt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),oe[10]===-1)D.projectionMatrix.copy(z.projectionMatrix),D.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const kt=We+tt,R=P+tt,v=pt-Yt,W=Ee+(se-Yt),ne=qe*P/R*kt,ae=Fe*P/R*kt;D.projectionMatrix.makePerspective(v,W,ne,ae,kt,R),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ze(D,z){z===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(z.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let z=D.near,Q=D.far;f.texture!==null&&(f.depthNear>0&&(z=f.depthNear),f.depthFar>0&&(Q=f.depthFar)),H.near=M.near=w.near=z,H.far=M.far=w.far=Q,(X!==H.near||K!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),X=H.near,K=H.far),H.layers.mask=D.layers.mask|6,w.layers.mask=H.layers.mask&3,M.layers.mask=H.layers.mask&5;const se=D.parent,oe=H.cameras;ze(H,se);for(let Ne=0;Ne<oe.length;Ne++)ze(oe[Ne],se);oe.length===2?Se(H,w,M):H.projectionMatrix.copy(w.projectionMatrix),rt(D,H,se)};function rt(D,z,Q){Q===null?D.matrix.copy(z.matrixWorld):(D.matrix.copy(Q.matrixWorld),D.matrix.invert(),D.matrix.multiply(z.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(z.projectionMatrix),D.projectionMatrixInverse.copy(z.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Xr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(D){l=D,h!==null&&(h.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(D){return p[D]};let xt=null;function ct(D,z){if(d=z.getViewerPose(c||a),_=z,d!==null){const Q=d.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let se=!1;Q.length!==H.cameras.length&&(H.cameras.length=0,se=!0);for(let P=0;P<Q.length;P++){const qe=Q[P];let Fe=null;if(m!==null)Fe=m.getViewport(qe);else{const ve=u.getViewSubImage(h,qe);Fe=ve.viewport,P===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let Pe=N[P];Pe===void 0&&(Pe=new gn,Pe.layers.enable(P),Pe.viewport=new bt,N[P]=Pe),Pe.matrix.fromArray(qe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(qe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),P===0&&(H.matrix.copy(Pe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),se===!0&&H.cameras.push(Pe)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();const P=u.getDepthInformation(Q[0]);P&&P.isValid&&P.texture&&f.init(P,s.renderState)}if(oe&&oe.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<Q.length;P++){const qe=Q[P].camera;if(qe){let Fe=p[qe];Fe||(Fe=new Mu,p[qe]=Fe);const Pe=u.getCameraImage(qe);Fe.sourceTexture=Pe}}}}for(let Q=0;Q<L.length;Q++){const se=C[Q],oe=L[Q];se!==null&&oe!==void 0&&oe.update(se,z,c||a)}xt&&xt(D,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),_=null}const B=new Au;B.setAnimationLoop(ct),this.setAnimationLoop=function(D){xt=D},this.dispose=function(){}}}const Zi=new Kn,iv=new Mt;function sv(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,pu(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,y,E,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),d(f,p)):p.isMeshStandardMaterial?(r(f,p),h(f,p),p.isMeshPhysicalMaterial&&m(f,p,b)):p.isMeshMatcapMaterial?(r(f,p),_(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),g(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,y,E):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===hn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===hn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,b=y.envMapRotation;E&&(f.envMap.value=E,Zi.copy(b),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),f.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(Zi)),f.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,E){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=E*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function d(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function g(f,p){const y=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){const b=E.program;i.uniformBlockBinding(y,b)}function c(y,E){let b=s[y.id];b===void 0&&(_(y),b=d(y),s[y.id]=b,y.addEventListener("dispose",f));const L=E.program;i.updateUBOMapping(y,L);const C=e.render.frame;r[y.id]!==C&&(h(y),r[y.id]=C)}function d(y){const E=u();y.__bindingPointIndex=E;const b=n.createBuffer(),L=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const E=s[y.id],b=y.uniforms,L=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,I=b.length;C<I;C++){const U=Array.isArray(b[C])?b[C]:[b[C]];for(let w=0,M=U.length;w<M;w++){const N=U[w];if(m(N,C,w,L)===!0){const H=N.__offset,X=Array.isArray(N.value)?N.value:[N.value];let K=0;for(let te=0;te<X.length;te++){const J=X[te],le=g(J);typeof J=="number"||typeof J=="boolean"?(N.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,H+K,N.__data)):J.isMatrix3?(N.__data[0]=J.elements[0],N.__data[1]=J.elements[1],N.__data[2]=J.elements[2],N.__data[3]=0,N.__data[4]=J.elements[3],N.__data[5]=J.elements[4],N.__data[6]=J.elements[5],N.__data[7]=0,N.__data[8]=J.elements[6],N.__data[9]=J.elements[7],N.__data[10]=J.elements[8],N.__data[11]=0):(J.toArray(N.__data,K),K+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,E,b,L){const C=y.value,I=E+"_"+b;if(L[I]===void 0)return typeof C=="number"||typeof C=="boolean"?L[I]=C:L[I]=C.clone(),!0;{const U=L[I];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return L[I]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function _(y){const E=y.uniforms;let b=0;const L=16;for(let I=0,U=E.length;I<U;I++){const w=Array.isArray(E[I])?E[I]:[E[I]];for(let M=0,N=w.length;M<N;M++){const H=w[M],X=Array.isArray(H.value)?H.value:[H.value];for(let K=0,te=X.length;K<te;K++){const J=X[K],le=g(J),Y=b%L,me=Y%le.boundary,Se=Y+me;b+=me,Se!==0&&L-Se<le.storage&&(b+=L-Se),H.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=le.storage}}}const C=b%L;return C>0&&(b+=L-C),y.__size=b,y.__cache={},this}function g(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function f(y){const E=y.target;E.removeEventListener("dispose",f);const b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Du{constructor(e={}){const{canvas:t=Bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let f=null,p=null;const y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1;this._outputColorSpace=Wt;let C=0,I=0,U=null,w=-1,M=null;const N=new bt,H=new bt;let X=null;const K=new et(0);let te=0,J=t.width,le=t.height,Y=1,me=null,Se=null;const ze=new bt(0,0,J,le),rt=new bt(0,0,J,le);let xt=!1;const ct=new Uc;let B=!1,D=!1;const z=new Mt,Q=new F,se=new bt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function We(){return U===null?Y:1}let P=i;function qe(S,G){return t.getContext(S,G)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sc}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ce,!1),P===null){const G="webgl2";if(P=qe(G,S),P===null)throw qe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Fe,Pe,ve,pt,Ee,tt,Yt,kt,R,v,W,ne,ae,ee,Ge,he,Ue,Oe,de,Me,$e,ke,ye,nt;function O(){Fe=new g_(P),Fe.init(),ke=new Jx(P,Fe),Pe=new c_(P,Fe,e,ke),ve=new Kx(P,Fe),Pe.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),pt=new v_(P),Ee=new Ox,tt=new Zx(P,Fe,ve,Ee,Pe,ke,pt),Yt=new d_(b),kt=new m_(b),R=new E0(P),ye=new o_(P,R),v=new __(P,R,pt,ye),W=new b_(P,v,R,pt),de=new y_(P,Pe,tt),he=new f_(Ee),ne=new Fx(b,Yt,kt,Fe,Pe,ye,he),ae=new sv(b,Ee),ee=new Bx,Ge=new Xx(Fe),Oe=new a_(b,Yt,kt,ve,W,m,l),Ue=new Yx(b,W,Pe),nt=new rv(P,pt,Pe,ve),Me=new l_(P,Fe,pt),$e=new x_(P,Fe,pt),pt.programs=ne.programs,b.capabilities=Pe,b.extensions=Fe,b.properties=Ee,b.renderLists=ee,b.shadowMap=Ue,b.state=ve,b.info=pt}O();const ue=new nv(b,P);this.xr=ue,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=Fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(J,le,!1))},this.getSize=function(S){return S.set(J,le)},this.setSize=function(S,G,q=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,le=G,t.width=Math.floor(S*Y),t.height=Math.floor(G*Y),q===!0&&(t.style.width=S+"px",t.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(J*Y,le*Y).floor()},this.setDrawingBufferSize=function(S,G,q){J=S,le=G,Y=q,t.width=Math.floor(S*q),t.height=Math.floor(G*q),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(N)},this.getViewport=function(S){return S.copy(ze)},this.setViewport=function(S,G,q,$){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,G,q,$),ve.viewport(N.copy(ze).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy(rt)},this.setScissor=function(S,G,q,$){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,G,q,$),ve.scissor(H.copy(rt).multiplyScalar(Y).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(S){ve.setScissorTest(xt=S)},this.setOpaqueSort=function(S){me=S},this.setTransparentSort=function(S){Se=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(S=!0,G=!0,q=!0){let $=0;if(S){let V=!1;if(U!==null){const fe=U.texture.format;V=fe===Pc||fe===Rc||fe===Cc}if(V){const fe=U.texture.type,be=fe===ci||fe===hs||fe===zr||fe===Gr||fe===Ec||fe===Tc,Le=Oe.getClearColor(),Ae=Oe.getClearAlpha(),Xe=Le.r,Ye=Le.g,He=Le.b;be?(_[0]=Xe,_[1]=Ye,_[2]=He,_[3]=Ae,P.clearBufferuiv(P.COLOR,0,_)):(g[0]=Xe,g[1]=Ye,g[2]=He,g[3]=Ae,P.clearBufferiv(P.COLOR,0,g))}else $|=P.COLOR_BUFFER_BIT}G&&($|=P.DEPTH_BUFFER_BIT),q&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Oe.dispose(),ee.dispose(),Ge.dispose(),Ee.dispose(),Yt.dispose(),kt.dispose(),W.dispose(),ye.dispose(),nt.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Jn),ue.removeEventListener("sessionend",lf),Wi.stop()};function pe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const S=pt.autoReset,G=Ue.enabled,q=Ue.autoUpdate,$=Ue.needsUpdate,V=Ue.type;O(),pt.autoReset=S,Ue.enabled=G,Ue.autoUpdate=q,Ue.needsUpdate=$,Ue.type=V}function ce(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ie(S){const G=S.target;G.removeEventListener("dispose",ie),De(G)}function De(S){Je(S),Ee.remove(S)}function Je(S){const G=Ee.get(S).programs;G!==void 0&&(G.forEach(function(q){ne.releaseProgram(q)}),S.isShaderMaterial&&ne.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,q,$,V,fe){G===null&&(G=oe);const be=V.isMesh&&V.matrixWorld.determinant()<0,Le=Lh(S,G,q,$,V);ve.setMaterial($,be);let Ae=q.index,Xe=1;if($.wireframe===!0){if(Ae=v.getWireframeAttribute(q),Ae===void 0)return;Xe=2}const Ye=q.drawRange,He=q.attributes.position;let ot=Ye.start*Xe,vt=(Ye.start+Ye.count)*Xe;fe!==null&&(ot=Math.max(ot,fe.start*Xe),vt=Math.min(vt,(fe.start+fe.count)*Xe)),Ae!==null?(ot=Math.max(ot,0),vt=Math.min(vt,Ae.count)):He!=null&&(ot=Math.max(ot,0),vt=Math.min(vt,He.count));const Ft=vt-ot;if(Ft<0||Ft===1/0)return;ye.setup(V,$,Le,q,Ae);let Rt,St=Me;if(Ae!==null&&(Rt=R.get(Ae),St=$e,St.setIndex(Rt)),V.isMesh)$.wireframe===!0?(ve.setLineWidth($.wireframeLinewidth*We()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(V.isLine){let Ve=$.linewidth;Ve===void 0&&(Ve=1),ve.setLineWidth(Ve*We()),V.isLineSegments?St.setMode(P.LINES):V.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else V.isPoints?St.setMode(P.POINTS):V.isSprite&&St.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))St.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ve=V._multiDrawStarts,Lt=V._multiDrawCounts,ut=V._multiDrawCount,vn=Ae?R.get(Ae).bytesPerElement:1,Ss=Ee.get($).currentProgram.getUniforms();for(let yn=0;yn<ut;yn++)Ss.setValue(P,"_gl_DrawID",yn),St.render(Ve[yn]/vn,Lt[yn])}else if(V.isInstancedMesh)St.renderInstances(ot,Ft,V.count);else if(q.isInstancedBufferGeometry){const Ve=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Lt=Math.min(q.instanceCount,Ve);St.renderInstances(ot,Ft,Lt)}else St.render(ot,Ft)};function Et(S,G,q){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=hn,S.needsUpdate=!0,na(S,G,q),S.side=Gi,S.needsUpdate=!0,na(S,G,q),S.side=_n):na(S,G,q)}this.compile=function(S,G,q=null){q===null&&(q=S),p=Ge.get(q),p.init(G),E.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),S!==q&&S.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const $=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const fe=V.material;if(fe)if(Array.isArray(fe))for(let be=0;be<fe.length;be++){const Le=fe[be];Et(Le,q,V),$.add(Le)}else Et(fe,q,V),$.add(fe)}),p=E.pop(),$},this.compileAsync=function(S,G,q=null){const $=this.compile(S,G,q);return new Promise(V=>{function fe(){if($.forEach(function(be){Ee.get(be).currentProgram.isReady()&&$.delete(be)}),$.size===0){V(S);return}setTimeout(fe,10)}Fe.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let gt=null;function di(S){gt&&gt(S)}function Jn(){Wi.stop()}function lf(){Wi.start()}const Wi=new Au;Wi.setAnimationLoop(di),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(S){gt=S,ue.setAnimationLoop(S),S===null?Wi.stop():Wi.start()},ue.addEventListener("sessionstart",Jn),ue.addEventListener("sessionend",lf),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,G,U),p=Ge.get(S,E.length),p.init(G),E.push(p),z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ct.setFromProjectionMatrix(z,ai,G.reversedDepth),D=this.localClippingEnabled,B=he.init(this.clippingPlanes,D),f=ee.get(S,y.length),f.init(),y.push(f),ue.enabled===!0&&ue.isPresenting===!0){const fe=b.xr.getDepthSensingMesh();fe!==null&&Eo(fe,G,-1/0,b.sortObjects)}Eo(S,G,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(me,Se),Ne=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ne&&Oe.addToRenderList(f,S),this.info.render.frame++,B===!0&&he.beginShadows();const q=p.state.shadowsArray;Ue.render(q,S,G),B===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=f.opaque,V=f.transmissive;if(p.setupLights(),G.isArrayCamera){const fe=G.cameras;if(V.length>0)for(let be=0,Le=fe.length;be<Le;be++){const Ae=fe[be];ff($,V,S,Ae)}Ne&&Oe.render(S);for(let be=0,Le=fe.length;be<Le;be++){const Ae=fe[be];cf(f,S,Ae,Ae.viewport)}}else V.length>0&&ff($,V,S,G),Ne&&Oe.render(S),cf(f,S,G);U!==null&&I===0&&(tt.updateMultisampleRenderTarget(U),tt.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(b,S,G),ye.resetDefaultState(),w=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],B===!0&&he.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function Eo(S,G,q,$){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ct.intersectsSprite(S)){$&&se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(z);const be=W.update(S),Le=S.material;Le.visible&&f.push(S,be,Le,q,se.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ct.intersectsObject(S))){const be=W.update(S),Le=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),se.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),se.copy(be.boundingSphere.center)),se.applyMatrix4(S.matrixWorld).applyMatrix4(z)),Array.isArray(Le)){const Ae=be.groups;for(let Xe=0,Ye=Ae.length;Xe<Ye;Xe++){const He=Ae[Xe],ot=Le[He.materialIndex];ot&&ot.visible&&f.push(S,be,ot,q,se.z,He)}}else Le.visible&&f.push(S,be,Le,q,se.z,null)}}const fe=S.children;for(let be=0,Le=fe.length;be<Le;be++)Eo(fe[be],G,q,$)}function cf(S,G,q,$){const V=S.opaque,fe=S.transmissive,be=S.transparent;p.setupLightsView(q),B===!0&&he.setGlobalState(b.clippingPlanes,q),$&&ve.viewport(N.copy($)),V.length>0&&ta(V,G,q),fe.length>0&&ta(fe,G,q),be.length>0&&ta(be,G,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ff(S,G,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ps(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Kr:ci,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const fe=p.state.transmissionRenderTarget[$.id],be=$.viewport||N;fe.setSize(be.z*b.transmissionResolutionScale,be.w*b.transmissionResolutionScale);const Le=b.getRenderTarget(),Ae=b.getActiveCubeFace(),Xe=b.getActiveMipmapLevel();b.setRenderTarget(fe),b.getClearColor(K),te=b.getClearAlpha(),te<1&&b.setClearColor(16777215,.5),b.clear(),Ne&&Oe.render(q);const Ye=b.toneMapping;b.toneMapping=Bi;const He=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),B===!0&&he.setGlobalState(b.clippingPlanes,$),ta(S,q,$),tt.updateMultisampleRenderTarget(fe),tt.updateRenderTargetMipmap(fe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let vt=0,Ft=G.length;vt<Ft;vt++){const Rt=G[vt],St=Rt.object,Ve=Rt.geometry,Lt=Rt.material,ut=Rt.group;if(Lt.side===_n&&St.layers.test($.layers)){const vn=Lt.side;Lt.side=hn,Lt.needsUpdate=!0,df(St,q,$,Ve,Lt,ut),Lt.side=vn,Lt.needsUpdate=!0,ot=!0}}ot===!0&&(tt.updateMultisampleRenderTarget(fe),tt.updateRenderTargetMipmap(fe))}b.setRenderTarget(Le,Ae,Xe),b.setClearColor(K,te),He!==void 0&&($.viewport=He),b.toneMapping=Ye}function ta(S,G,q){const $=G.isScene===!0?G.overrideMaterial:null;for(let V=0,fe=S.length;V<fe;V++){const be=S[V],Le=be.object,Ae=be.geometry,Xe=be.group;let Ye=be.material;Ye.allowOverride===!0&&$!==null&&(Ye=$),Le.layers.test(q.layers)&&df(Le,G,q,Ae,Ye,Xe)}}function df(S,G,q,$,V,fe){S.onBeforeRender(b,G,q,$,V,fe),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(b,G,q,$,S,fe),V.transparent===!0&&V.side===_n&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,b.renderBufferDirect(q,G,$,V,S,fe),V.side=Gi,V.needsUpdate=!0,b.renderBufferDirect(q,G,$,V,S,fe),V.side=_n):b.renderBufferDirect(q,G,$,V,S,fe),S.onAfterRender(b,G,q,$,V,fe)}function na(S,G,q){G.isScene!==!0&&(G=oe);const $=Ee.get(S),V=p.state.lights,fe=p.state.shadowsArray,be=V.state.version,Le=ne.getParameters(S,V.state,fe,G,q),Ae=ne.getProgramCacheKey(Le);let Xe=$.programs;$.environment=S.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(S.isMeshStandardMaterial?kt:Yt).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,Xe===void 0&&(S.addEventListener("dispose",ie),Xe=new Map,$.programs=Xe);let Ye=Xe.get(Ae);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===be)return hf(S,Le),Ye}else Le.uniforms=ne.getUniforms(S),S.onBeforeCompile(Le,b),Ye=ne.acquireProgram(Le,Ae),Xe.set(Ae,Ye),$.uniforms=Le.uniforms;const He=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(He.clippingPlanes=he.uniform),hf(S,Le),$.needsLights=Ih(S),$.lightsStateVersion=be,$.needsLights&&(He.ambientLightColor.value=V.state.ambient,He.lightProbe.value=V.state.probe,He.directionalLights.value=V.state.directional,He.directionalLightShadows.value=V.state.directionalShadow,He.spotLights.value=V.state.spot,He.spotLightShadows.value=V.state.spotShadow,He.rectAreaLights.value=V.state.rectArea,He.ltc_1.value=V.state.rectAreaLTC1,He.ltc_2.value=V.state.rectAreaLTC2,He.pointLights.value=V.state.point,He.pointLightShadows.value=V.state.pointShadow,He.hemisphereLights.value=V.state.hemi,He.directionalShadowMap.value=V.state.directionalShadowMap,He.directionalShadowMatrix.value=V.state.directionalShadowMatrix,He.spotShadowMap.value=V.state.spotShadowMap,He.spotLightMatrix.value=V.state.spotLightMatrix,He.spotLightMap.value=V.state.spotLightMap,He.pointShadowMap.value=V.state.pointShadowMap,He.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function uf(S){if(S.uniformsList===null){const G=S.currentProgram.getUniforms();S.uniformsList=za.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function hf(S,G){const q=Ee.get(S);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Lh(S,G,q,$,V){G.isScene!==!0&&(G=oe),tt.resetTextureUnits();const fe=G.fog,be=$.isMeshStandardMaterial?G.environment:null,Le=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ar,Ae=($.isMeshStandardMaterial?kt:Yt).get($.envMap||be),Xe=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,vt=!!q.morphAttributes.color;let Ft=Bi;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ft=b.toneMapping);const Rt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=Rt!==void 0?Rt.length:0,Ve=Ee.get($),Lt=p.state.lights;if(B===!0&&(D===!0||S!==M)){const ln=S===M&&$.id===w;he.setState($,S,ln)}let ut=!1;$.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Lt.state.version||Ve.outputColorSpace!==Le||V.isBatchedMesh&&Ve.batching===!1||!V.isBatchedMesh&&Ve.batching===!0||V.isBatchedMesh&&Ve.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ve.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ve.instancing===!1||!V.isInstancedMesh&&Ve.instancing===!0||V.isSkinnedMesh&&Ve.skinning===!1||!V.isSkinnedMesh&&Ve.skinning===!0||V.isInstancedMesh&&Ve.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ve.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ve.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ve.instancingMorph===!1&&V.morphTexture!==null||Ve.envMap!==Ae||$.fog===!0&&Ve.fog!==fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==he.numPlanes||Ve.numIntersection!==he.numIntersection)||Ve.vertexAlphas!==Xe||Ve.vertexTangents!==Ye||Ve.morphTargets!==He||Ve.morphNormals!==ot||Ve.morphColors!==vt||Ve.toneMapping!==Ft||Ve.morphTargetsCount!==St)&&(ut=!0):(ut=!0,Ve.__version=$.version);let vn=Ve.currentProgram;ut===!0&&(vn=na($,G,V));let Ss=!1,yn=!1,vr=!1;const Dt=vn.getUniforms(),Pn=Ve.uniforms;if(ve.useProgram(vn.program)&&(Ss=!0,yn=!0,vr=!0),$.id!==w&&(w=$.id,yn=!0),Ss||M!==S){ve.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Dt.setValue(P,"projectionMatrix",S.projectionMatrix),Dt.setValue(P,"viewMatrix",S.matrixWorldInverse);const pn=Dt.map.cameraPosition;pn!==void 0&&pn.setValue(P,Q.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&Dt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Dt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,yn=!0,vr=!0)}if(V.isSkinnedMesh){Dt.setOptional(P,V,"bindMatrix"),Dt.setOptional(P,V,"bindMatrixInverse");const ln=V.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Dt.setValue(P,"boneTexture",ln.boneTexture,tt))}V.isBatchedMesh&&(Dt.setOptional(P,V,"batchingTexture"),Dt.setValue(P,"batchingTexture",V._matricesTexture,tt),Dt.setOptional(P,V,"batchingIdTexture"),Dt.setValue(P,"batchingIdTexture",V._indirectTexture,tt),Dt.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Dt.setValue(P,"batchingColorTexture",V._colorsTexture,tt));const Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&de.update(V,q,vn),(yn||Ve.receiveShadow!==V.receiveShadow)&&(Ve.receiveShadow=V.receiveShadow,Dt.setValue(P,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pn.envMap.value=Ae,Pn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Pn.envMapIntensity.value=G.environmentIntensity),yn&&(Dt.setValue(P,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&Dh(Pn,vr),fe&&$.fog===!0&&ae.refreshFogUniforms(Pn,fe),ae.refreshMaterialUniforms(Pn,$,Y,le,p.state.transmissionRenderTarget[S.id]),za.upload(P,uf(Ve),Pn,tt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(za.upload(P,uf(Ve),Pn,tt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Dt.setValue(P,"center",V.center),Dt.setValue(P,"modelViewMatrix",V.modelViewMatrix),Dt.setValue(P,"normalMatrix",V.normalMatrix),Dt.setValue(P,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const ln=$.uniformsGroups;for(let pn=0,To=ln.length;pn<To;pn++){const Xi=ln[pn];nt.update(Xi,vn),nt.bind(Xi,vn)}}return vn}function Dh(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Ih(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,G,q){const $=Ee.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ee.get(S.texture).__webglTexture=G,Ee.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,G){const q=Ee.get(S);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};const Uh=P.createFramebuffer();this.setRenderTarget=function(S,G=0,q=0){U=S,C=G,I=q;let $=!0,V=null,fe=!1,be=!1;if(S){const Ae=Ee.get(S);if(Ae.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)tt.setupRenderTarget(S);else if(Ae.__hasExternalTextures)tt.rebindTextures(S,Ee.get(S.texture).__webglTexture,Ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const He=S.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&Ee.has(He)&&(S.width!==He.image.width||S.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(S)}}const Xe=S.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(be=!0);const Ye=Ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[G])?V=Ye[G][q]:V=Ye[G],fe=!0):S.samples>0&&tt.useMultisampledRTT(S)===!1?V=Ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?V=Ye[q]:V=Ye,N.copy(S.viewport),H.copy(S.scissor),X=S.scissorTest}else N.copy(ze).multiplyScalar(Y).floor(),H.copy(rt).multiplyScalar(Y).floor(),X=xt;if(q!==0&&(V=Uh),ve.bindFramebuffer(P.FRAMEBUFFER,V)&&$&&ve.drawBuffers(S,V),ve.viewport(N),ve.scissor(H),ve.setScissorTest(X),fe){const Ae=Ee.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,q)}else if(be){const Ae=G;for(let Xe=0;Xe<S.textures.length;Xe++){const Ye=Ee.get(S.textures[Xe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,q,Ae)}}else if(S!==null&&q!==0){const Ae=Ee.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ae.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(S,G,q,$,V,fe,be,Le=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){ve.bindFramebuffer(P.FRAMEBUFFER,Ae);try{const Xe=S.textures[Le],Ye=Xe.format,He=Xe.type;if(!Pe.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-$&&q>=0&&q<=S.height-V&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le),P.readPixels(G,q,$,V,ke.convert(Ye),ke.convert(He),fe))}finally{const Xe=U!==null?Ee.get(U).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(S,G,q,$,V,fe,be,Le=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae)if(G>=0&&G<=S.width-$&&q>=0&&q<=S.height-V){ve.bindFramebuffer(P.FRAMEBUFFER,Ae);const Xe=S.textures[Le],Ye=Xe.format,He=Xe.type;if(!Pe.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.bufferData(P.PIXEL_PACK_BUFFER,fe.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le),P.readPixels(G,q,$,V,ke.convert(Ye),ke.convert(He),0);const vt=U!==null?Ee.get(U).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,vt);const Ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await zp(P,Ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,fe),P.deleteBuffer(ot),P.deleteSync(Ft),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,G=null,q=0){const $=Math.pow(2,-q),V=Math.floor(S.image.width*$),fe=Math.floor(S.image.height*$),be=G!==null?G.x:0,Le=G!==null?G.y:0;tt.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,be,Le,V,fe),ve.unbindTexture()};const Nh=P.createFramebuffer(),Fh=P.createFramebuffer();this.copyTextureToTexture=function(S,G,q=null,$=null,V=0,fe=null){fe===null&&(V!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=V,V=0):fe=0);let be,Le,Ae,Xe,Ye,He,ot,vt,Ft;const Rt=S.isCompressedTexture?S.mipmaps[fe]:S.image;if(q!==null)be=q.max.x-q.min.x,Le=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Xe=q.min.x,Ye=q.min.y,He=q.isBox3?q.min.z:0;else{const Ln=Math.pow(2,-V);be=Math.floor(Rt.width*Ln),Le=Math.floor(Rt.height*Ln),S.isDataArrayTexture?Ae=Rt.depth:S.isData3DTexture?Ae=Math.floor(Rt.depth*Ln):Ae=1,Xe=0,Ye=0,He=0}$!==null?(ot=$.x,vt=$.y,Ft=$.z):(ot=0,vt=0,Ft=0);const St=ke.convert(G.format),Ve=ke.convert(G.type);let Lt;G.isData3DTexture?(tt.setTexture3D(G,0),Lt=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(tt.setTexture2DArray(G,0),Lt=P.TEXTURE_2D_ARRAY):(tt.setTexture2D(G,0),Lt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);const ut=P.getParameter(P.UNPACK_ROW_LENGTH),vn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ss=P.getParameter(P.UNPACK_SKIP_PIXELS),yn=P.getParameter(P.UNPACK_SKIP_ROWS),vr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Rt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,He);const Dt=S.isDataArrayTexture||S.isData3DTexture,Pn=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){const Ln=Ee.get(S),ln=Ee.get(G),pn=Ee.get(Ln.__renderTarget),To=Ee.get(ln.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,pn.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,To.__webglFramebuffer);for(let Xi=0;Xi<Ae;Xi++)Dt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(S).__webglTexture,V,He+Xi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(G).__webglTexture,fe,Ft+Xi)),P.blitFramebuffer(Xe,Ye,be,Le,ot,vt,be,Le,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ee.has(S)){const Ln=Ee.get(S),ln=Ee.get(G);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Nh),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fh);for(let pn=0;pn<Ae;pn++)Dt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ln.__webglTexture,V,He+pn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ln.__webglTexture,V),Pn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,fe,Ft+pn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,fe),V!==0?P.blitFramebuffer(Xe,Ye,be,Le,ot,vt,be,Le,P.COLOR_BUFFER_BIT,P.NEAREST):Pn?P.copyTexSubImage3D(Lt,fe,ot,vt,Ft+pn,Xe,Ye,be,Le):P.copyTexSubImage2D(Lt,fe,ot,vt,Xe,Ye,be,Le);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Pn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Lt,fe,ot,vt,Ft,be,Le,Ae,St,Ve,Rt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,fe,ot,vt,Ft,be,Le,Ae,St,Rt.data):P.texSubImage3D(Lt,fe,ot,vt,Ft,be,Le,Ae,St,Ve,Rt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,fe,ot,vt,be,Le,St,Ve,Rt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,fe,ot,vt,Rt.width,Rt.height,St,Rt.data):P.texSubImage2D(P.TEXTURE_2D,fe,ot,vt,be,Le,St,Ve,Rt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ut),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ss),P.pixelStorei(P.UNPACK_SKIP_ROWS,yn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,vr),fe===0&&G.generateMipmaps&&P.generateMipmap(Lt),ve.unbindTexture()},this.initRenderTarget=function(S){Ee.get(S).__webglFramebuffer===void 0&&tt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?tt.setTextureCube(S,0):S.isData3DTexture?tt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?tt.setTexture2DArray(S,0):tt.setTexture2D(S,0),ve.unbindTexture()},this.resetState=function(){C=0,I=0,U=null,ve.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const Cn={name:"Marblo",subtitle:"Island Roll",version:"3.2.0",appId:"com.arifulislam50.marblo",privacyUrl:"https://arifulislam50.github.io/3d-ball-adventure/privacy-policy.html",storeUrl:"https://arifulislam50.github.io/3d-ball-adventure/",contactUrl:"https://github.com/arifulislam50/3d-ball-adventure/issues"},Zn=6,Qt=[{id:"meadow",price:0,icon:"🌿",name:{en:"Green Meadow",bn:"সবুজ মাঠ"}},{id:"desert",price:0,icon:"🏜️",name:{en:"Sunset Desert",bn:"মরুভূমি"}},{id:"village",price:250,icon:"🌾",name:{en:"Bangla Village",bn:"বাংলার গ্রাম"}},{id:"ice",price:400,icon:"❄️",name:{en:"Frozen Peaks",bn:"বরফের পাহাড়"}},{id:"beach",price:550,icon:"🏖️",name:{en:"Cox's Bazar Beach",bn:"কক্সবাজার সৈকত"}},{id:"city",price:700,icon:"🌃",name:{en:"Neon City",bn:"নিয়ন শহর"}},{id:"candy",price:850,icon:"🍬",name:{en:"Candy Land",bn:"ক্যান্ডি ল্যান্ড"}},{id:"sundarbans",price:1e3,icon:"🐅",name:{en:"Sundarbans",bn:"সুন্দরবন"}},{id:"ocean",price:1200,icon:"🌊",name:{en:"Under the Sea",bn:"সমুদ্রের নিচে"}},{id:"autumn",price:1400,icon:"🍁",name:{en:"Autumn Hills",bn:"শরতের পাহাড়"}},{id:"volcano",price:1600,icon:"🌋",name:{en:"Volcano",bn:"আগ্নেয়গিরি"}},{id:"pirate",price:1800,icon:"🏴‍☠️",name:{en:"Pirate Island",bn:"জলদস্যুর দ্বীপ"}},{id:"cherry",price:2e3,icon:"🌸",name:{en:"Cherry Garden",bn:"চেরি বাগান"}},{id:"jungle",price:2300,icon:"🌴",name:{en:"Deep Jungle",bn:"গভীর জঙ্গল"}},{id:"forest",price:2600,icon:"🍄",name:{en:"Magic Forest",bn:"জাদুর বন"}},{id:"dino",price:3e3,icon:"🦖",name:{en:"Dino Valley",bn:"ডাইনোসর উপত্যকা"}},{id:"halloween",price:3400,icon:"🎃",name:{en:"Spooky Night",bn:"ভূতুড়ে রাত"}},{id:"crystal",price:3800,icon:"💎",name:{en:"Crystal Caves",bn:"ক্রিস্টাল গুহা"}},{id:"festive",price:4300,icon:"🎄",name:{en:"Winter Festival",bn:"শীতের উৎসব"}},{id:"sky",price:4800,icon:"☁️",name:{en:"Sky Kingdom",bn:"মেঘের রাজ্য"}},{id:"factory",price:5400,icon:"🤖",name:{en:"Robot Factory",bn:"রোবট কারখানা"}},{id:"arctic",price:6e3,icon:"🌌",name:{en:"Aurora Arctic",bn:"মেরুজ্যোতি"}},{id:"rainbow",price:7e3,icon:"🌈",name:{en:"Rainbow Land",bn:"রংধনুর দেশ"}},{id:"moon",price:8500,icon:"🌕",name:{en:"Moon Base",bn:"চাঁদের ঘাঁটি"}},{id:"space",price:1e4,icon:"🚀",name:{en:"Outer Space",bn:"মহাকাশ"}}],kc=n=>Math.max(0,Qt.findIndex(e=>e.id===n)),Bc=n=>Qt[kc(n)],av=(n,e)=>Math.min(1,.7*(n/(Qt.length-1))+.3*((e-1)/(Zn-1))),xn=(n=new Date)=>`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`,Iu=(n=xn())=>[...n].reduce((e,t)=>e*31+t.charCodeAt(0)>>>0,7),Ct={gameId:"800460224",testMode:!1,interstitial:"BP_Interstitial_Android",rewarded:"BP_Rewarded_Android",everyLevels:3,everyRuns:3,maxContinues:3,freeCoins:50,freeCoinsPerDay:5},Pa=Qt.map(n=>n.id),Uu="marblo-save-v2",ov=()=>(navigator.language||"").toLowerCase().startsWith("bn")?"bn":"en",Nu=()=>({coins:0,worlds:["meadow","desert"],progress:{},owned:{ball:["classic"],trail:["basic"],style:[],pet:[]},equip:{ball:"classic",trail:"basic",eyes:null,hat:null,face:null,back:null,pet:null},upgrades:{shield:0,magnet:0,speed:0,double:0,combo:0,lives:0,coinValue:0,freeShield:0},items:{tickets:1,startShield:0,skip:0},daily:{last:"",streak:0,best:0},spin:{last:""},missions:{date:"",list:[]},achievements:{},seen:{},chests:{},profile:{name:"",xp:0,level:1,title:"rookie",frame:"none",claimedLevel:1},worldPlays:{},ads:{levels:0,runs:0,coinsDay:"",coinsCount:0},stats:{time:0,coins:0,jumps:0,falls:0,hits:0,levels:0,bosses:0,threeStars:0,endlessBest:0,powerups:0,nodeath:0,chests:0,bestCombo:0,bestLevelCoins:0,fastest:0,purchases:0},lastWorld:"meadow",tutorialDone:!1,settings:{music:!0,sfx:!0,musicVol:.7,sfxVol:.8,vibe:!0,vibeStrength:"normal",control:"drag",sens:9,jump:"tap",difficulty:"normal",ballSpeed:"normal",quality:"auto",fps:60,shadows:!0,trailFx:!0,particles:!0,camera:"normal",shake:!0,showFps:!1,battery:!1,bigText:!1,lang:ov()}});function Fu(n,e){for(const t in e)e[t]&&typeof e[t]=="object"&&!Array.isArray(e[t])&&n[t]&&typeof n[t]=="object"&&!Array.isArray(n[t])?Fu(n[t],e[t]):n[t]=e[t];return n}function lv(){const n=Nu();try{const e=localStorage.getItem(Uu);if(e){const i=Fu(n,JSON.parse(e));for(const s in i.progress)i.progress[s].unlocked=Math.min(6,i.progress[s].unlocked||1);for(let s=0;s+1<Pa.length;s++){const r=i.progress[Pa[s]];r&&r.stars&&r.stars[6]&&!i.worlds.includes(Pa[s+1])&&i.worlds.push(Pa[s+1])}return i}const t=JSON.parse(localStorage.getItem("marblo-save-v1")||"null");if(t){n.coins=t.coins||0,n.owned.ball=Array.from(new Set(["classic",...t.owned||[]])),n.equip.ball=t.skin||"classic",n.tutorialDone=!!t.tutorialDone,Object.assign(n.settings,{music:t.settings?.music??!0,sfx:t.settings?.sfx??!0,vibe:t.settings?.vibe??!0,control:t.settings?.control||"drag"});const i={};for(let s=1;s<=12;s++)t.stars?.[s]&&(i[s]=t.stars[s]);n.progress.meadow={unlocked:Math.min(12,t.unlocked||1),stars:i,best:{}}}else{const i=Number(localStorage.getItem("ba-score")||0);i>0&&(n.coins=i)}}catch{}return n}const T=lv();function at(){try{localStorage.setItem(Uu,JSON.stringify(T))}catch{}}function cv(){const n={...T.settings},e=Nu();for(const t of Object.keys(T))delete T[t];Object.assign(T,e,{settings:n}),at()}function xr(n){return T.progress[n]||(T.progress[n]={unlocked:1,stars:{},best:{}}),T.progress[n]}let ft=null,Pr,Qs,cs,cc,vd=null,Ga=0,$s=0,Wn=null;const Ou=()=>T.settings.sfx?.65*(T.settings.sfxVol??.8):0,ku=()=>T.settings.music?.24*(T.settings.musicVol??.7):0;function po(){if(ft){ft.state==="suspended"&&ft.resume();return}const n=window.AudioContext||window.webkitAudioContext;if(!n)return;ft=new n,Pr=ft.createGain(),Pr.gain.value=.9,Pr.connect(ft.destination),Qs=ft.createGain(),Qs.gain.value=Ou(),Qs.connect(Pr),cs=ft.createGain(),cs.gain.value=ku(),cs.connect(Pr),Wn&&Gu(),cc=ft.createBuffer(1,ft.sampleRate*.5,ft.sampleRate);const e=cc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}function fv(){ft&&(Qs.gain.setTargetAtTime(Ou(),ft.currentTime,.05),cs.gain.setTargetAtTime(ku(),ft.currentTime,.05))}function Bu(){ft&&ft.state==="running"&&ft.suspend()}function zu(){ft&&ft.state==="suspended"&&ft.resume()}function Tt(n,e,{type:t="sine",vol:i=.4,slide:s=0,delay:r=0,out:a=Qs,attack:o=.005}={}){if(!ft)return;const l=ft.currentTime+r,c=ft.createOscillator(),d=ft.createGain();c.type=t,c.frequency.setValueAtTime(n,l),s&&c.frequency.exponentialRampToValueAtTime(Math.max(30,n+s),l+e),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(i,l+o),d.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(d),d.connect(a),c.start(l),c.stop(l+e+.02)}function Vs(n,{vol:e=.3,freq:t=1200,delay:i=0}={}){if(!ft)return;const s=ft.currentTime+i,r=ft.createBufferSource();r.buffer=cc;const a=ft.createBiquadFilter();a.type="lowpass",a.frequency.value=t;const o=ft.createGain();o.gain.setValueAtTime(e,s),o.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(a),a.connect(o),o.connect(Qs),r.start(s),r.stop(s+n)}const Ht={coin:()=>{Tt(988,.08,{type:"square",vol:.18}),Tt(1319,.14,{type:"square",vol:.18,delay:.06})},gem:()=>[784,988,1175,1568].forEach((n,e)=>Tt(n,.16,{type:"triangle",vol:.3,delay:e*.06})),jump:()=>Tt(320,.18,{type:"sine",vol:.35,slide:420}),land:()=>Vs(.08,{vol:.25,freq:500}),hit:()=>{Vs(.3,{vol:.5,freq:900}),Tt(140,.35,{type:"sawtooth",vol:.25,slide:-80})},fall:()=>Tt(600,.6,{type:"triangle",vol:.3,slide:-480}),power:()=>[523,659,784,1047].forEach((n,e)=>Tt(n,.12,{type:"square",vol:.15,delay:e*.05})),shieldBreak:()=>{Tt(1200,.2,{type:"triangle",vol:.25,slide:-700}),Vs(.15,{vol:.2,freq:3e3})},checkpoint:()=>{Tt(660,.12,{type:"triangle",vol:.3}),Tt(990,.2,{type:"triangle",vol:.3,delay:.1})},win:()=>[523,659,784,1047,784,1047].forEach((n,e)=>Tt(n,e>3?.35:.15,{type:"square",vol:.18,delay:e*.11})),lose:()=>[392,330,262,196].forEach((n,e)=>Tt(n,.25,{type:"triangle",vol:.3,delay:e*.16})),click:()=>Tt(1500,.04,{type:"square",vol:.08}),buy:()=>[880,1109,1319].forEach((n,e)=>Tt(n,.12,{type:"triangle",vol:.3,delay:e*.07})),star:n=>Tt(880+n*220,.2,{type:"triangle",vol:.3}),boost:()=>{Tt(400,.25,{type:"sawtooth",vol:.15,slide:900}),Vs(.2,{vol:.15,freq:4e3})},pad:()=>{Tt(200,.35,{type:"square",vol:.18,slide:900}),Tt(500,.3,{type:"sine",vol:.2,slide:1200,delay:.05})},crumble:()=>Vs(.35,{vol:.3,freq:700}),meteor:()=>{Vs(.5,{vol:.5,freq:500}),Tt(90,.5,{type:"sawtooth",vol:.3,slide:-50})},double:()=>Tt(520,.15,{type:"triangle",vol:.3,slide:600}),tick:()=>Tt(1800,.025,{type:"square",vol:.06}),gift:()=>[659,784,988,1319,1568].forEach((n,e)=>Tt(n,.18,{type:"triangle",vol:.25,delay:e*.08})),error:()=>Tt(180,.18,{type:"square",vol:.15})},yd={meadow:{bpm:112,root:60,scale:[0,2,4,7,9],wave:"triangle",melody:[0,2,4,2,3,4,2,-1,0,2,4,5,4,2,1,-1],bass:[0,0,5,5,3,3,4,4]},desert:{bpm:100,root:57,scale:[0,1,4,5,7,8,10],wave:"sawtooth",melody:[0,1,2,-1,3,2,1,0,4,-1,3,2,1,2,0,-1],bass:[0,0,3,3,4,4,0,0]},ice:{bpm:92,root:64,scale:[0,2,3,7,9],wave:"sine",melody:[4,-1,3,2,-1,0,1,-1,2,3,4,-1,3,1,0,-1],bass:[0,0,2,2,3,3,1,1]},candy:{bpm:128,root:67,scale:[0,2,4,5,7,9,11],wave:"square",melody:[0,2,4,2,4,6,4,-1,5,4,2,0,1,2,0,-1],bass:[0,0,3,3,4,4,0,0]},ocean:{bpm:84,root:62,scale:[0,2,3,5,7,9,10],wave:"sine",melody:[0,-1,2,4,-1,3,2,-1,4,-1,6,5,-1,4,2,-1],bass:[0,0,5,5,3,3,4,4]},volcano:{bpm:132,root:52,scale:[0,1,3,5,7,8,10],wave:"sawtooth",melody:[0,0,1,0,3,2,1,0,4,4,5,4,3,1,0,-1],bass:[0,0,0,0,5,5,3,3]},cherry:{bpm:96,root:69,scale:[0,2,3,7,8],wave:"triangle",melody:[0,1,2,-1,4,3,2,-1,1,2,3,4,2,-1,0,-1],bass:[0,0,2,2,3,3,1,1]},forest:{bpm:90,root:57,scale:[0,2,3,5,7,8,11],wave:"sine",melody:[4,2,0,-1,3,1,-1,2,4,5,4,2,0,-1,1,-1],bass:[0,0,3,3,5,5,4,4]},space:{bpm:104,root:60,scale:[0,2,4,6,7,9,11],wave:"sine",melody:[0,4,7,4,6,4,2,-1,0,4,8,7,6,4,2,-1],bass:[0,0,4,4,5,5,3,3]},city:{bpm:124,root:55,scale:[0,3,5,7,10],wave:"square",melody:[0,0,2,3,4,3,2,0,1,1,3,4,5,4,3,1],bass:[0,0,0,0,3,3,2,2]}},dv=n=>440*Math.pow(2,(n-69)/12),bd=(n,e,t=0)=>{const i=n.scale.length,s=Math.floor(e/i),r=(e%i+i)%i;return dv(n.root+n.scale[r]+12*(s+t))},Md=[[0,2,4,7,9],[0,2,3,5,7,9,10],[0,2,4,5,7,9,11],[0,3,5,7,10],[0,1,4,5,7,8,10],[0,2,3,7,8]],Sd=["triangle","square","sine","sawtooth"];function uv(n){let e=7;for(const o of n)e=e*31+o.charCodeAt(0)>>>0;const t=()=>(e=e*1103515245+12345>>>0)/4294967296,i=Md[Math.floor(t()*Md.length)],s=i.length,r=Array.from({length:16},(o,l)=>l%4===3&&t()<.5?-1:Math.floor(t()*(s+2))),a=Array.from({length:8},(o,l)=>[0,0,3,3,4,4,0,2][l]%s);return{bpm:92+Math.floor(t()*40),root:55+Math.floor(t()*12),scale:i,wave:Sd[Math.floor(t()*Sd.length)],melody:r,bass:a}}function zc(n,e=!1){const t=yd[n]||(yd[n]=uv(n));Wn=e?{...t,bpm:Math.round(t.bpm*1.2),wave:"sawtooth",root:t.root-2}:t,ft&&Gu()}function Gu(){vd||(Ga=ft.currentTime+.1,$s=0,vd=setInterval(hv,60))}function hv(){if(!ft||!Wn)return;const n=60/Wn.bpm/2;for(;Ga<ft.currentTime+.25;){const e=Ga-ft.currentTime,t=Wn.melody[$s%Wn.melody.length];if(t>=0&&Tt(bd(Wn,t,1),n*.9,{type:Wn.wave,vol:.18,delay:e,out:cs,attack:.01}),$s%2===0){const i=Wn.bass[$s/2%Wn.bass.length];Tt(bd(Wn,i,-1),n*1.8,{type:"triangle",vol:.32,delay:e,out:cs,attack:.01})}$s%4===2&&Tt(90,.06,{type:"sine",vol:.18,delay:e,out:cs,slide:-40}),Ga+=n,$s++}}var lr;(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(lr||(lr={}));class rl extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}}const pv=n=>{var e,t;return n?.androidBridge?"android":!((t=(e=n?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},mv=n=>{const e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},i=t.Plugins=t.Plugins||{},s=()=>e!==null?e.name:pv(n),r=()=>s()!=="web",a=u=>{const h=c.get(u);return!!(h?.platforms.has(s())||o(u))},o=u=>{var h;return(h=t.PluginHeaders)===null||h===void 0?void 0:h.find(m=>m.name===u)},l=u=>n.console.error(u),c=new Map,d=(u,h={})=>{const m=c.get(u);if(m)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),m.proxy;const _=s(),g=o(u);let f;const p=async()=>(!f&&_ in h?f=typeof h[_]=="function"?f=await h[_]():f=h[_]:e!==null&&!f&&"web"in h&&(f=typeof h.web=="function"?f=await h.web():f=h.web),f),y=(U,w)=>{var M,N;if(g){const H=g?.methods.find(X=>w===X.name);if(H)return H.rtype==="promise"?X=>t.nativePromise(u,w.toString(),X):(X,K)=>t.nativeCallback(u,w.toString(),X,K);if(U)return(M=U[w])===null||M===void 0?void 0:M.bind(U)}else{if(U)return(N=U[w])===null||N===void 0?void 0:N.bind(U);throw new rl(`"${u}" plugin is not implemented on ${_}`,lr.Unimplemented)}},E=U=>{let w;const M=(...N)=>{const H=p().then(X=>{const K=y(X,U);if(K){const te=K(...N);return w=te?.remove,te}else throw new rl(`"${u}.${U}()" is not implemented on ${_}`,lr.Unimplemented)});return U==="addListener"&&(H.remove=async()=>w()),H};return M.toString=()=>`${U.toString()}() { [capacitor code] }`,Object.defineProperty(M,"name",{value:U,writable:!1,configurable:!1}),M},b=E("addListener"),L=E("removeListener"),C=(U,w)=>{const M=b({eventName:U},w).then(X=>X),N=async()=>{const X=await M;await L({eventName:U,callbackId:X})},H=new Promise(X=>M.then(()=>X({remove:N})));return H.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await N()},H},I=new Proxy({},{get(U,w){switch(w){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return g?C:b;case"removeListener":return L;default:return E(w)}}});return i[u]=I,c.set(u,{name:u,proxy:I,platforms:new Set([...Object.keys(h),...g?[_]:[]])}),I};return t.convertFileSrc||(t.convertFileSrc=u=>u),t.getPlatform=s,t.handleError=l,t.isNativePlatform=r,t.isPluginAvailable=a,t.registerPlugin=d,t.Exception=rl,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},gv=n=>n.Capacitor=mv(n),cr=gv(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),bs=cr.registerPlugin;class Gc{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(e);const a=async()=>this.removeListener(e,t);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){const s=this.listeners[e];if(!s){if(i){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}s.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:i=>{this.notifyListeners(t,i)}}}unimplemented(e="not implemented"){return new cr.Exception(e,lr.Unimplemented)}unavailable(e="not available"){return new cr.Exception(e,lr.Unavailable)}async removeListener(e,t){const i=this.listeners[e];if(!i)return;const s=i.indexOf(t);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(i=>{this.notifyListeners(e,i)}))}}const wd=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ed=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class _v extends Gc{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Ed(s).trim(),r=Ed(r).trim(),t[s]=r}),t}async setCookie(e){try{const t=wd(e.key),i=wd(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${s}; path=${r}; ${a};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}bs("CapacitorCookies",{web:()=>new _v});const xv=async n=>new Promise((e,t)=>{const i=new FileReader;i.onload=()=>{const s=i.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>t(s),i.readAsDataURL(n)}),vv=(n={})=>{const e=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[e[a]],s),{})},yv=(n,e=!0)=>n?Object.entries(n).reduce((i,s)=>{const[r,a]=s;let o,l;return Array.isArray(a)?(l="",a.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${r}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(a):a,l=`${r}=${o}`),`${i}&${l}`},"").substr(1):null,bv=(n,e={})=>{const t=Object.assign({method:n.method||"GET",headers:n.headers},e),s=vv(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[a,o]of Object.entries(n.data||{}))r.set(a,o);t.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){const r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,l)=>{r.append(l,o)});else for(const o of Object.keys(n.data))r.append(o,n.data[o]);t.body=r;const a=new Headers(t.headers);a.delete("content-type"),t.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t};class Mv extends Gc{async request(e){const t=bv(e,e.webFetchExtra),i=yv(e.params,e.shouldEncodeUrlParams),s=i?`${e.url}?${i}`:e.url,r=await fetch(s,t),a=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};a.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await r.blob(),l=await xv(c);break;case"json":l=await r.json();break;default:l=await r.text()}const d={};return r.headers.forEach((u,h)=>{d[h]=u}),{data:l,headers:d,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}bs("CapacitorHttp",{web:()=>new Mv});var Td;(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Td||(Td={}));var Ad;(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Ad||(Ad={}));class Sv extends Gc{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}bs("SystemBars",{web:()=>new Sv});const wv="modulepreload",Ev=function(n,e){return new URL(n,e).href},Cd={},Hc=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(d=>{if(d=Ev(d,i),d in Cd)return;Cd[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(i)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===d&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":wv,u||(m.as="script"),m.crossOrigin="",m.href=d,l&&m.setAttribute("nonce",l),document.head.appendChild(m),u)return new Promise((_,g)=>{m.addEventListener("load",_),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};var Za;(function(n){n.Heavy="HEAVY",n.Medium="MEDIUM",n.Light="LIGHT"})(Za||(Za={}));var Rd;(function(n){n.Success="SUCCESS",n.Warning="WARNING",n.Error="ERROR"})(Rd||(Rd={}));const Pd=bs("Haptics",{web:()=>Hc(()=>import("./web-BsJt1hAx.js"),[],import.meta.url).then(n=>new n.HapticsWeb)}),Ja=bs("App",{web:()=>Hc(()=>import("./web-DMA1ezDW.js"),[],import.meta.url).then(n=>new n.AppWeb)}),Tv=bs("Share",{web:()=>Hc(()=>import("./web-CnN5Xgej.js"),[],import.meta.url).then(n=>new n.ShareWeb)}),ea=cr.isNativePlatform();function xi(n="light"){if(!T.settings.vibe)return;const e=T.settings.vibeStrength||"normal",t={light:0,medium:1,heavy:2}[n]+(e==="light"?-1:e==="strong"?1:0);try{ea?t>=2?Pd.vibrate({duration:t>=3?320:200}):t>=0&&Pd.impact({style:t===1?Za.Medium:Za.Light}):navigator.vibrate&&t>=0&&navigator.vibrate([20,50,180,320][t])}catch{}}function Av(n){ea&&Ja.addListener("backButton",n)}function Cv(n,e){ea&&(Ja.addListener("pause",n),Ja.addListener("resume",e)),document.addEventListener("visibilitychange",()=>document.hidden?n():e())}function Rv(){ea&&Ja.exitApp()}async function Hu(n,e,t){try{return ea?(await Tv.share({title:n,text:e,url:t,dialogTitle:n}),!0):navigator.share?(await navigator.share({title:n,text:e,url:t}),!0):(await navigator.clipboard?.writeText(`${e} ${t}`),"copied")}catch{return!1}}function al(n){window.open(n,"_blank")}const fr=cr.isNativePlatform(),Fr=fr?bs("UnityAdsBridge"):null;function Pv(){T.ads||(T.ads={levels:0,runs:0,coinsDay:"",coinsCount:0}),T.ads.spinDay||(T.ads.spinDay=""),T.ads.giftDay||(T.ads.giftDay=""),fr&&Ct.gameId&&(Fr.addListener("adsReady",n=>{Or.init=n.ok?"OK":"FAIL "+(n.error||"")}),Fr.addListener("adLoad",n=>{Or[n.placement]=n.ok?"ready":n.error||"fail"})),fr&&Ct.gameId&&Fr.init({gameId:Ct.gameId,testMode:Ct.testMode,placements:[Ct.interstitial,Ct.rewarded]}).catch(()=>{})}const Or={init:fr?"starting…":"demo (browser)"};function ms(){const n=e=>(e||"waiting…").toString().slice(0,70);return`Ads ${Ct.gameId} · init: ${n(Or.init)} · video: ${n(Or[Ct.rewarded])} · full: ${n(Or[Ct.interstitial])}`}let Ld=0;function Lv(){!fr||Date.now()-Ld<5e3||(Ld=Date.now(),Fr.preload({placements:[Ct.interstitial,Ct.rewarded]}).catch(()=>{}))}let ol=!1;async function Vc(n){if(ol)return{shown:!1,completed:!1};ol=!0,Bu();try{return fr?await Fr.show({placement:n}):await Uv(n===Ct.rewarded)}catch{return{shown:!1,completed:!1}}finally{ol=!1,zu()}}async function dr(){const n=await Vc(Ct.rewarded);return!!(n&&n.completed)}async function Dv(){T.ads.levels=(T.ads.levels||0)+1,at(),T.ads.levels%Ct.everyLevels===0&&await Vc(Ct.interstitial)}async function Iv(){T.ads.runs=(T.ads.runs||0)+1,at(),T.ads.runs%Ct.everyRuns===0&&await Vc(Ct.interstitial)}function mo(){return T.ads.coinsDay!==xn()&&(T.ads.coinsDay=xn(),T.ads.coinsCount=0),Ct.freeCoinsPerDay-T.ads.coinsCount}function Vu(){mo(),T.ads.coinsCount++,at()}function Uv(n){return new Promise(e=>{const t=document.createElement("div");t.style.cssText="position:fixed;inset:0;z-index:99;background:#000d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px sans-serif;gap:14px";let i=3;t.innerHTML=`<div>📺 AD (demo)</div><div id="adN">${i}</div>`,document.body.appendChild(t);const s=setInterval(()=>{i--,t.querySelector("#adN").textContent=i,i<=0&&(clearInterval(s),t.remove(),e({shown:!0,completed:!0}))},700);n||t.addEventListener("click",()=>{clearInterval(s),t.remove(),e({shown:!0,completed:!1})})})}const Nv="https://marblogame.goatcounter.com/count";function Dd(n,e,t){try{const i=new URLSearchParams({p:n,t:e||n,e:t?"true":"false",s:`${screen.width},${screen.height},${devicePixelRatio||1}`,rnd:Math.random().toString(36).slice(2)}),s=new Image;s.src=`${Nv}?${i}`}catch{}}function Fv(){if(cr.isNativePlatform()){try{localStorage.getItem("marblo-installed")||(localStorage.setItem("marblo-installed","1"),Dd("/app/install","New install",!0))}catch{}Dd("/app/open",`Marblo app ${Cn.version}`)}}function Ov(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Kt=(n,e,t)=>n+(e-n)*t;function At(n,e){const t=(n.z0-e)/(n.z0-n.z1);return{t,x:Kt(n.cx0,n.cx1,t),y:Kt(n.y0,n.y1,t)}}const kv=n=>["speed","shield","magnet","x2","coinrain",...n>=.06?["double"]:[],...n>=.12?["fly"]:[],...n>=.18?["slow"]:[],...n>=.25?["ghost","star"]:[]];class Wu{constructor(e,t,i,s=!1){this.r=Ov(e),this.theme=t,this.d=i,this.boss=s,this.icy=t==="ice",this.z=10,this.x=0,this.y=0,this.sincePower=0,this.out=this.fresh()}fresh(){return{segs:[],coins:[],gems:[],powerups:[],obstacles:[],pads:[],deco:[],checkpoints:[],chests:[]}}take(){this.decorate(this.out);const e=this.out;return this.out=this.fresh(),e}pick(e){return e[Math.floor(this.r()*e.length)]}add(e,t={}){const i={z0:this.z,z1:this.z-e,cx0:this.x,cx1:this.x+(t.dx||0),y0:this.y,y1:this.y+(t.dy||0),w:t.w||4.5,type:t.type||(this.icy?"ice":"normal"),amp:t.amp||0,freq:t.freq||0,phase:this.r()*6.28,wind:t.wind||0};return this.out.segs.push(i),this.z-=e,this.x+=t.dx||0,this.y+=t.dy||0,i}coinLine(e,t,i=0){for(let s=0;s<t;s++){const r=Kt(e.z0-1.5,e.z1+1.5,t===1?.5:s/(t-1)),a=At(e,r);this.out.coins.push({x:a.x+i,y:a.y+1,z:r,seg:e.type==="moving"?e:null})}}coinArc(e,t=1.8,i=4){for(let s=1;s<=i;s++){const r=s/(i+1);this.out.coins.push({x:this.x,y:this.y+1+Math.sin(r*Math.PI)*t,z:this.z-e*r})}}width(){return Kt(5.2,3.4,this.d)+this.r()*.8}lane(e){return this.pick([-1,0,1])*(e/2-1)}power(e,t){const i=At(e,t);this.out.powerups.push({kind:this.pick(kv(this.d)),x:i.x,y:i.y+1.3,z:t})}start(){const e=this.add(18,{w:6,type:"normal"});this.coinLine(e,3,0)}pieces(){const e=this.d,t=()=>this.r(),i=this.out.obstacles,s=this.boss?.25:0;return[{min:0,w:3,fn:()=>{const r=this.width(),a=this.add(12+t()*6,{w:r});this.coinLine(a,5,this.lane(r));const o=t();if(o<.45+e*.3+s)i.push({type:"bumper",seg:a,z:Kt(a.z0,a.z1,.5),range:r/2-.7,speed:1.2+e*1.6,phase:t()*6});else if(e>=.06&&o<.85){const l=Kt(a.z0,a.z1,.6),c=At(a,l),d=this.pick([-1,0,1]);[-1,0,1].filter(u=>u!==d).forEach(u=>i.push({type:"spike",x:c.x+u*(r/3),y:c.y,z:l}))}else{const l=Kt(a.z0,a.z1,.3),c=At(a,l);this.out.pads.push({type:"boost",x:c.x,y:c.y,z:l})}}},{min:.03,w:2,fn:()=>{const r=this.add(9+t()*5,{w:2.3,type:"bridge"});this.coinLine(r,4,0)}},{min:.03,w:2,fn:()=>{const r=2.2+e*1.8+t()*.6;this.coinArc(r),this.z-=r;const a=this.add(9,{w:4.5});this.coinLine(a,3,0)}},{min:.08,w:2,fn:()=>{const r=this.width()-.3,a=(t()<.5?-1:1)*(1.5+t()*1.8);this.coinLine(this.add(11,{w:r,dx:a}),4,0),this.coinLine(this.add(11,{w:r,dx:-a}),4,0)}},{min:.1,w:1.5,fn:()=>{const r=this.add(9,{w:4.2}),a=r.z1+3,o=At(r,a),l=6+t()*2.5;this.out.pads.push({type:"jump",x:o.x,y:o.y,z:a,gap:l+3}),this.coinLine(r,2,0),this.coinArc(l,4.2,6),this.z-=l,this.coinLine(this.add(10,{w:4.8}),3,0)}},{min:.12,w:1.5,fn:()=>{const r=this.width(),a=1.4+t()*1.2;this.coinLine(this.add(9,{w:r,dy:a}),3,0);const o=this.add(7,{w:r});this.coinLine(o,3,this.lane(r)),t()<.5&&this.power(o,Kt(o.z0,o.z1,.5)),this.coinLine(this.add(9,{w:r,dy:-a}),3,0)}},{min:.15,w:1.3,fn:()=>{const r=this.add(14,{w:4.4});this.coinLine(r,5,0);const a=Kt(r.z0,r.z1,.5),o=At(r,a);i.push({type:"laser",x:o.x,y:o.y,z:a,w:r.w,period:2.6-e*.6,phase:t()*3})}},{min:.18,w:1.5,fn:()=>{const r=this.add(15,{w:4.2});this.coinLine(r,5,0);const a=Kt(r.z0,r.z1,.5),o=At(r,a);i.push({type:"hammer",x:o.x,y:o.y,z:a,speed:1.6+e*1.3,phase:t()*6})}},{min:.2,w:1.3,fn:()=>{const r=4+Math.floor(t()*3);for(let a=0;a<r;a++){const o=this.add(3,{w:3.6,type:"crumble"});this.coinLine(o,1,0),this.z-=.12}this.add(6,{w:4.5})}},{min:.25,w:1.4,fn:()=>{const r=.9+e*.8,a=1.1+e*.7,o=t()*6.28;for(let l=0;l<3;l++){this.z-=.8;const c=this.add(4.5,{w:3.2,type:"moving",amp:r,freq:a});c.phase=o,this.coinLine(c,2,0)}this.z-=.8,this.add(8,{w:4.5})}},{min:.3,w:1.2,fn:()=>{const a=this.add(26,{w:4.4});this.coinLine(a,6,this.lane(4.4)),i.push({type:"boulder",seg:a,x:At(a,a.z1+2).x+this.lane(4.4)*.6,z:a.z1+2,speed:5+e*3})}},{min:.1,w:1.3,fn:()=>{const r=this.width(),a=this.add(13,{w:r});this.coinLine(a,4,this.lane(r)),i.push({type:"saw",seg:a,z:Kt(a.z0,a.z1,.55),range:r/2-.6,speed:1.4+e*1.8,phase:t()*6})}},{min:.12,w:1.2,fn:()=>{const r=this.add(14,{w:4.6});this.coinLine(r,4,0);const a=Kt(r.z0,r.z1,.5),o=At(r,a);i.push({type:"sweeper",x:o.x,y:o.y,z:a,len:2.1,speed:(t()<.5?-1:1)*(1.4+e*1.4),phase:t()*6})}},{min:.15,w:1.2,fn:()=>{const a=this.add(13,{w:4.6}),o=Kt(a.z0,a.z1,.55),l=At(a,o),c=this.pick([-1,0,1]);this.coinLine(a,4,c*(4.6/3)),i.push({type:"wall",x:l.x,y:l.y,z:o,w:4.6,hole:c*(4.6/3)})}},{min:.18,w:1.2,fn:()=>{const r=this.add(14,{w:4.4});this.coinLine(r,5,0);const a=Kt(r.z0,r.z1,.5),o=At(r,a);i.push({type:"popspikes",x:o.x,y:o.y,z:a,w:r.w,period:2.4-e*.5,phase:t()*3})}},{min:.22,w:1.1,fn:()=>{const a=this.add(14,{w:4.2});this.coinLine(a,5,0);const o=Kt(a.z0,a.z1,.5),l=At(a,o),c=this.pick([-1,0,1])*1.2;i.push({type:"crusher",x:l.x+c,y:l.y,z:o,period:2.6-e*.6,phase:t()*3})}},{min:.28,w:1.1,fn:()=>{const a=this.add(15,{w:4.4});this.coinLine(a,5,0);const o=Kt(a.z0,a.z1,.5),l=At(a,o),c=t()<.5?-1:1;i.push({type:"cannon",x:l.x,y:l.y,z:o,w:4.4,side:c,period:2.2-e*.5,phase:t()*2})}},{min:.35,w:1.2,fn:()=>{const r=t()<.5?-1:1,a=this.add(16,{w:4.8,wind:r*(2.2+e*2)});this.coinLine(a,6,-r*1.2)}}]}run(e){const t=this.z-e,i=this.pieces();for(;this.z>t;){const s=i.filter(l=>this.d>=l.min),r=s.reduce((l,c)=>l+c.w,0);let a=this.r()*r,o=s[0];for(const l of s)if(a-=l.w,a<=0){o=l;break}if(o.fn(),this.sincePower++,this.sincePower>=4&&this.r()<.5){const l=this.add(8,{w:4.5});this.power(l,Kt(l.z0,l.z1,.5)),this.sincePower=0}}}decorate(e){const t=this.r;for(const i of e.segs)for(let s=i.z0;s>i.z1;s-=7){const r=At(i,s);for(const a of[-1,1])t()<.75&&e.deco.push({x:r.x+a*(i.w/2+3+t()*4),y:r.y-.6-t()*1.5,z:s+t()*3,r:t(),side:a})}}}const Id=(n,e)=>8.3+n*6+(e?.4:0);function Bv(n,e){const t=Qt.findIndex(u=>u.id===n),i=e===Zn,s=av(t,e),r=new Wu((t+1)*7919+e*131,n,s,i);r.start(),r.run(Id(s,i)*(40+18*s)*(i?1.3:1));const a=r.add(16,{w:7,type:"normal"});r.out.gems.push({x:a.cx0,y:r.y+1.2,z:a.z0-3});const o=a.z0-8;for(const u of[.25,.5,.75]){const h=10-(10-o)*u;let m=null;for(const _ of r.out.segs)_.type!=="moving"&&_.type!=="crumble"&&!_.wind&&_.w>=3.5&&_.y0===_.y1&&_.z0<0&&(!m||Math.abs(_.z0-h)<Math.abs(m.z0-h))&&(m=_);m&&!r.out.checkpoints.find(_=>_.seg===m)&&r.out.checkpoints.push({seg:m,x:m.cx0,y:m.y0,z:m.z0-1.5})}const l=r.out.segs.filter(u=>(u.type==="normal"||u.type==="ice")&&u.z0<-40&&u.z1>o+30&&u.cx0===u.cx1&&u.y0===u.y1&&!u.wind&&u.z0-u.z1>10);if(l.length){const u=l[Math.floor(r.r()*l.length)],h=Kt(u.z0,u.z1,.5);r.out.chests.push({x:u.cx0+r.pick([-1,1])*(u.w/2-.9),y:u.y0+2.4,z:h})}const c=[2,3,5];for(let u=2;u>0;u--){const h=Math.floor(r.r()*(u+1));[c[u],c[h]]=[c[h],c[u]]}return r.out.gates=c,{...r.take(),gates:c,worldId:n,lvl:e,boss:i,d:s,theme:n,speed:Id(s,i),finishZ:o,icy:n==="ice"||n==="arctic",length:10-o}}function zv(n){const e=new Wu((Date.now()&65535)+99,n,.08,!1);return e.start(),e}function Gv(n,e){return n.d=Math.min(1,.08+e/3e3),n.run(70),n.take()}function Hv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new $t;let c=0;for(let d=0;d<n.length;++d){const u=n[d];let h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,d),c+=m}}if(t){let d=0;const u=[];for(let h=0;h<n.length;++h){const m=n[h].index;for(let _=0;_<m.count;++_)u.push(m.getX(_)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(const d in r){const u=Ud(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in a){const u=a[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){const m=[];for(let g=0;g<a[d].length;++g)m.push(a[d][g][h]);const _=Ud(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(_)}}return l}function Ud(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),o=new Jt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const u=l/t;for(let h=0,m=d.count;h<m;h++)for(let _=0;_<t;_++){const g=d.getComponent(h,_);o.setComponent(h+u,_,g)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}function fc(n="#ffffff",e=!0){const t=document.createElement("canvas");t.width=t.height=64;const i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,n),s.addColorStop(e?.4:.8,n),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new wi(t)}const wn=fc(),ll=new Map;function $n(n,e=96){const t=n+e;if(ll.has(t))return ll.get(t);const i=document.createElement("canvas");i.width=i.height=e;const s=i.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.font=`${Math.floor(e*.8)}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`,s.fillText(n,e/2,e/2+e*.05);const r=new wi(i);return r.colorSpace=Wt,ll.set(t,r),r}const Vv=`attribute float size; attribute float alpha; attribute vec3 color; uniform float scale;
varying float vA; varying vec3 vC;
void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0);
 gl_PointSize = size * scale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,Wv=`uniform sampler2D map; varying float vA; varying vec3 vC;
void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(t.rgb * vC, t.a * vA); if (gl_FragColor.a < 0.01) discard; }`;class Xu{constructor(e,{map:t=wn,additive:i=!0,max:s=500}={}){this.max=s,this.i=0,this.pos=new Float32Array(s*3),this.col=new Float32Array(s*3),this.size=new Float32Array(s),this.alpha=new Float32Array(s),this.vel=new Float32Array(s*3),this.life=new Float32Array(s),this.maxLife=new Float32Array(s),this.grav=new Float32Array(s),this.size0=new Float32Array(s),this.grow=new Float32Array(s);const r=new $t,a=(o,l)=>new Jt(o,l).setUsage(Wr);r.setAttribute("position",a(this.pos,3)),r.setAttribute("color",a(this.col,3)),r.setAttribute("size",a(this.size,1)),r.setAttribute("alpha",a(this.alpha,1)),this.mat=new fi({uniforms:{map:{value:t},scale:{value:400}},vertexShader:Vv,fragmentShader:Wv,transparent:!0,depthWrite:!1,blending:i?Tn:ki}),this.points=new yu(r,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,e.add(this.points),this.enabled=!0}setScale(e){this.mat.uniforms.scale.value=e}emit(e,t,i=12,s=3,r=.7,a=6,o=1,l=.35,c=0){if(!this.enabled)return;const d=t instanceof et?t:new et(t);for(let u=0;u<i;u++){const h=this.i;this.i=(this.i+1)%this.max,this.pos[h*3]=e.x,this.pos[h*3+1]=e.y,this.pos[h*3+2]=e.z;const m=Math.random()*Math.PI*2,_=Math.random()*o;this.vel[h*3]=Math.cos(m)*s*(.4+Math.random()*.6),this.vel[h*3+1]=_*s,this.vel[h*3+2]=Math.sin(m)*s*(.4+Math.random()*.6),this.col[h*3]=d.r,this.col[h*3+1]=d.g,this.col[h*3+2]=d.b,this.life[h]=this.maxLife[h]=r*(.6+Math.random()*.6),this.grav[h]=a,this.size0[h]=l*(.7+Math.random()*.6),this.grow[h]=c}}update(e){for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0;continue}this.life[i]-=e,this.vel[i*3+1]-=this.grav[i]*e;for(let r=0;r<3;r++)this.pos[i*3+r]+=this.vel[i*3+r]*e;const s=Math.max(0,this.life[i]/this.maxLife[i]);this.alpha[i]=Math.min(1,s*1.6),this.size[i]=this.size0[i]*(1+this.grow[i]*(1-s))}const t=this.points.geometry.attributes;t.position.needsUpdate=t.alpha.needsUpdate=t.size.needsUpdate=t.color.needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0)}}class Xv{constructor(e,t=26){this.n=t,this.hist=Array.from({length:t},()=>new F),this.geo=new $t,this.posArr=new Float32Array(t*2*3),this.colArr=new Float32Array(t*2*3);const i=[];for(let s=0;s<t-1;s++){const r=s*2;i.push(r,r+1,r+2,r+1,r+3,r+2)}this.geo.setIndex(i),this.geo.setAttribute("position",new Jt(this.posArr,3).setUsage(Wr)),this.geo.setAttribute("color",new Jt(this.colArr,3).setUsage(Wr)),this.mesh=new xe(this.geo,new Fn({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Tn,side:_n})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.color=new et(16758062),this.strength=.3,this.look="ball",this.tmp=new et}reset(e){this.hist.forEach(t=>t.copy(e))}colorAt(e,t){const i=e/this.n,s=this.tmp;switch(this.look){case"rainbow":return s.setHSL((i*1.2+t*.6)%1,1,.55);case"fire":return s.setRGB(1,.85-i*.75,.2-i*.2);case"ice":return s.setRGB(.75-i*.5,.95-i*.2,1);case"gold":return s.setRGB(1,.82-i*.25,.25);case"neon":return s.setHSL(.5+Math.sin(t*4+i*6)*.08,1,.55);case"ocean":return s.setRGB(.1,.6+i*.2,1-i*.3);case"toxic":return s.setRGB(.5-i*.4,1,.1);case"sunset":return s.setRGB(1,.55-i*.3,.3+i*.4);case"candy":return Math.floor(e/3)%2?s.setRGB(1,1,1):s.setRGB(1,.3,.6);case"bd":return e%6<2?s.setRGB(.95,.15,.25):s.setRGB(0,.65,.32);case"galaxy":return s.setHSL(.72+Math.sin(t*2+i*5)*.08,.9,.55);default:return s.copy(this.color)}}update(e,t,i){for(let r=this.n-1;r>0;r--)this.hist[r].copy(this.hist[r-1]);this.hist[0].copy(e);const s=this.look==="ball"?1:1.6;for(let r=0;r<this.n;r++){const a=this.hist[r],o=1-r/this.n,l=t*.6*o;this.posArr.set([a.x-l,a.y-t*.9,a.z,a.x+l,a.y-t*.9,a.z],r*6);const c=this.strength*s*o*o,d=this.colorAt(r,i);this.colArr.set([d.r*c,d.g*c,d.b*c,d.r*c,d.g*c,d.b*c],r*6)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}}const gs={meadow:{skyTop:4172287,skyBottom:14349055,fog:12904703,fogFar:150,hemi:[15399167,5208645,1.9],sun:2.3,top:8313175,side:10119738,bridge:13145434,water:3120870,island:6080602,clouds:!0,birds:!0,below:"water"},desert:{skyTop:16747088,skyBottom:16770229,fog:16766624,fogFar:150,hemi:[16773336,10119738,1.8],sun:2.4,sunColor:16773552,top:15910779,side:12154687,bridge:10185534,water:15250542,island:15250542,clouds:!0,birds:!0,below:"dunes"},ice:{skyTop:8372223,skyBottom:15923711,fog:15135743,fogFar:130,hemi:[16777215,8365768,2],sun:2,top:15398911,side:8370396,bridge:10999023,water:7324392,island:16055295,clouds:!0,ambient:"snow",below:"water"},city:{skyTop:329500,skyBottom:3875696,fog:2300493,fogFar:120,hemi:[9076223,1708080,1.1],sun:.7,top:3093328,side:1776947,bridge:4009830,water:855850,island:2764106,ambient:"stars",neon:16732120,edge:3143679,night:!0,below:"water"},candy:{skyTop:16748495,skyBottom:16773370,fog:16766702,fogFar:140,hemi:[16773370,11561610,1.9],sun:2.2,top:16757721,side:8011294,bridge:16769162,water:7027230,island:16762595,clouds:!0,cloudColor:16771830,below:"water"},ocean:{skyTop:406106,skyBottom:2795465,fog:1933224,fogNear:12,fogFar:85,hemi:[10479871,1722986,1.7],sun:1.6,sunColor:12580095,top:15784352,side:16744298,bridge:13145434,water:14270858,island:15257493,ambient:"bubbles",fish:!0,below:"dunes"},volcano:{skyTop:1705221,skyBottom:16734751,fog:6955024,fogFar:110,hemi:[16757642,3805200,1.5],sun:1.8,sunColor:16756848,top:4865084,side:2760736,bridge:5913130,water:16730624,lava:!0,island:4865084,ambient:"embers",neon:16734720,edge:16747034,below:"water"},cherry:{skyTop:9423103,skyBottom:16771312,fog:16769258,fogFar:140,hemi:[16774392,6982234,1.9],sun:2.2,top:16238297,side:9067066,bridge:13777466,water:8374504,island:9426026,clouds:!0,birds:!0,ambient:"petals",below:"water"},forest:{skyTop:662058,skyBottom:2054746,fog:1457989,fogFar:110,hemi:[9109464,1056810,1.3],sun:.8,top:4155978,side:3811871,bridge:5917226,water:993840,island:3103290,ambient:"fireflies",stars:!0,night:!0,edge:9109464,below:"water"},village:{skyTop:6273279,skyBottom:16773576,fog:15266e3,fogFar:150,hemi:[16775400,5208629,1.9],sun:2.3,sunColor:16773312,top:10212954,side:9067050,bridge:11567176,water:4890824,island:8177738,clouds:!0,birds:!0,below:"water",kit:"village"},beach:{skyTop:3123455,skyBottom:15268095,fog:13496063,fogFar:160,hemi:[16777215,14268282,1.9],sun:2.5,top:16113322,side:14198880,bridge:11041354,water:2077912,island:16113322,clouds:!0,birds:!0,below:"water",kit:"beach"},sundarbans:{skyTop:6990008,skyBottom:14215376,fog:12112048,fogNear:20,fogFar:110,hemi:[15268064,3099178,1.7],sun:1.8,top:6986314,side:5914664,bridge:8018488,water:5929562,island:4880954,birds:!0,ambient:"rain",below:"water",kit:"sundarbans"},autumn:{skyTop:8040680,skyBottom:16769720,fog:16308400,fogFar:140,hemi:[16773344,9067050,1.9],sun:2.2,sunColor:16769184,top:14196800,side:9062946,bridge:10115626,water:4886720,island:13142586,clouds:!0,birds:!0,ambient:"leaves",below:"water",kit:"autumn"},pirate:{skyTop:2788064,skyBottom:16773328,fog:14216952,fogFar:150,hemi:[16777215,9071162,1.9],sun:2.4,top:12094034,side:6965802,bridge:9067050,water:1739448,island:15784096,clouds:!0,birds:!0,below:"water",kit:"pirate"},jungle:{skyTop:4889296,skyBottom:14217408,fog:10145930,fogNear:20,fogFar:110,hemi:[15269856,2775594,1.8],sun:2,top:5941322,side:6965802,bridge:9071162,water:3836522,island:3840570,birds:!0,below:"water",kit:"jungle"},dino:{skyTop:15239754,skyBottom:16773312,fog:15779984,fogFar:140,hemi:[16773336,6969898,1.8],sun:2.3,sunColor:16767120,top:10139738,side:8018482,bridge:9071162,water:6987944,island:8034890,clouds:!0,birds:!0,below:"water",kit:"dino"},halloween:{skyTop:1706538,skyBottom:16742954,fog:3807802,fogFar:110,hemi:[16756874,1706538,1.3],sun:1,sunColor:16773312,top:4864586,side:2759210,bridge:5913130,water:1706528,island:3811898,ambient:"stars",neon:16742938,edge:16747034,night:!0,below:"water",kit:"halloween"},crystal:{skyTop:657962,skyBottom:3807850,fog:1708096,fogFar:110,hemi:[12101887,1708096,1.3],sun:.9,top:4868730,side:2763338,bridge:5917322,water:2759258,island:3816042,ambient:"sparkle",neon:11565823,edge:5951999,night:!0,below:"water",kit:"crystal"},festive:{skyTop:1714778,skyBottom:9087192,fog:11059424,fogFar:130,hemi:[15792383,4876938,1.6],sun:1.2,top:16055295,side:9067066,bridge:13777466,water:6983864,island:16055295,ambient:"snow",night:!0,edge:16765498,below:"water",kit:"festive"},sky:{skyTop:5945599,skyBottom:16775423,fog:16777215,fogFar:160,hemi:[16777215,12110079,2],sun:2.4,top:16777215,side:14214399,bridge:16767216,water:16777215,island:16777215,clouds:!0,cloudColor:16777215,birds:!0,below:"cloud",kit:"sky",edge:16757721},factory:{skyTop:3820122,skyBottom:12101776,fog:9079424,fogFar:120,hemi:[15788248,3815994,1.6],sun:1.8,top:6975616,side:3817032,bridge:9071162,water:2764856,island:5922922,below:"water",kit:"factory",edge:16762880,neon:16747008},arctic:{skyTop:133144,skyBottom:1727082,fog:1060922,fogFar:130,hemi:[10551272,1056826,1.4],sun:.8,top:14742783,side:6986424,bridge:10143968,water:666170,island:15792383,ambient:"snow",stars:!0,aurora:!0,night:!0,below:"water",kit:"arctic",edge:5963720},rainbow:{skyTop:10124031,skyBottom:16771322,fog:16769272,fogFar:150,hemi:[16777215,12094168,2],sun:2.3,top:16773280,side:16747208,bridge:9099519,water:9099519,island:12124088,clouds:!0,cloudColor:16773375,ambient:"sparkle",below:"water",kit:"rainbow",edge:16777215},moon:{skyTop:5,skyBottom:1052704,fog:328976,fogFar:170,hemi:[13687039,2105384,1.4],sun:1.9,top:12106952,side:6975098,bridge:9082544,water:0,island:10133160,ambient:"stars",planets:!0,night:!0,below:"none",kit:"moon",gravity:.5,edge:9099519},space:{skyTop:131338,skyBottom:1707834,fog:657440,fogFar:170,hemi:[10529023,1052704,1.3],sun:1.7,top:8030376,side:2764872,bridge:4872826,water:0,island:5921382,ambient:"stars",planets:!0,neon:5951999,edge:5951999,night:!0,below:"none",gravity:.62}},Te=(n,e={})=>new An({color:n,roughness:.8,...e}),A=(n,e,t)=>new F(n,e,t),Z=(n=0,e=0,t=0)=>new Kn(n,e,t);class qv{constructor(){this.map=new Map}add(e,t,i,s=Z(),r=A(1,1,1)){const a=e.index?e.toNonIndexed():e.clone();a.applyMatrix4(new Mt().compose(i,new xs().setFromEuler(s),r)),this.map.has(t)||this.map.set(t,[]),this.map.get(t).push(a)}build(e){const t=[];for(const[i,s]of this.map){const r=Hv(s,!1);s.forEach(a=>a.dispose()),e.add(new xe(r,i)),t.push(r)}return t}}const j={cyl:new zt(1,1,1,10),cone:new ls(1,1,10),ico:new co(1,1),dodec:new Jr(1,0),sph:new kn(1,12,10),box:new wt(1,1,1),octa:new fo(1,0),pyr:new ls(1,1,4),torus:new Qr(1,.28,6,14),half:new kn(1,12,6,0,Math.PI*2,0,Math.PI/2),disc:new zt(1,1,1,18)},qu=new Set(Object.values(j));function $v(){const n=document.createElement("canvas");n.width=64,n.height=128;const e=n.getContext("2d");e.fillStyle="#141632",e.fillRect(0,0,64,128);for(let i=6;i<128;i+=12)for(let s=6;s<64;s+=12)Math.random()<.55&&(e.fillStyle=["#ffe28a","#7ff6ff","#ff9bf0"][Math.floor(Math.random()*3)],e.fillRect(s,i,6,7));const t=new wi(n);return t.colorSpace=Wt,t}let Ws=null,Xs=null;function Yv(){if(Ws)return Ws;const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d"),t=128;let i=e.createRadialGradient(t-30,t-30,10,t,t,128);i.addColorStop(0,"#fff6c0"),i.addColorStop(.45,"#ffd23a"),i.addColorStop(1,"#d48a00"),e.fillStyle=i,e.fillRect(0,0,256,256),e.lineWidth=16,e.strokeStyle="#b97800",e.beginPath(),e.arc(t,t,118,0,7),e.stroke(),e.lineWidth=5,e.strokeStyle="#fff0a0",e.beginPath(),e.arc(t,t,102,0,7),e.stroke(),e.fillStyle="#c98a00";for(let r=0;r<24;r++){const a=r/24*Math.PI*2;e.beginPath(),e.arc(t+Math.cos(a)*92,t+Math.sin(a)*92,3,0,7),e.fill()}const s=(r,a)=>{e.beginPath();for(let o=0;o<10;o++){const l=o%2?a:r,c=o*Math.PI/5-Math.PI/2;e.lineTo(t+Math.cos(c)*l,t+6+Math.sin(c)*l)}e.closePath()};return s(66,28),e.fillStyle="rgba(120,70,0,0.55)",e.save(),e.translate(4,5),e.fill(),e.restore(),i=e.createLinearGradient(t-60,t-60,t+60,t+60),i.addColorStop(0,"#fffbe0"),i.addColorStop(.5,"#ffd84a"),i.addColorStop(1,"#e09400"),s(66,28),e.fillStyle=i,e.fill(),e.lineWidth=5,e.strokeStyle="#a86e00",e.stroke(),e.globalCompositeOperation="lighter",i=e.createLinearGradient(40,40,140,140),i.addColorStop(0,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.beginPath(),e.ellipse(95,85,70,34,-.7,0,7),e.fill(),Ws=new wi(n),Ws.colorSpace=Wt,Ws.anisotropy=4,Ws}function jv(){if(Xs)return Xs;const n=document.createElement("canvas");n.width=256,n.height=128;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#ffffff"),t.addColorStop(.35,"#bfe4ff"),t.addColorStop(.5,"#fff4d6"),t.addColorStop(.65,"#6b5a3a"),t.addColorStop(1,"#2a2418"),e.fillStyle=t,e.fillRect(0,0,256,128),e.fillStyle="#ffffff";for(let i=0;i<4;i++)e.fillRect(20+i*62,18,26,22);return Xs=new wi(n),Xs.mapping=qa,Xs.colorSpace=Wt,Xs}function Kv(n,e,t){const i=gs[e]||gs.meadow,s=new mt;n.add(s);const r=[],a=[],o=t==="low";n.background=new et(i.skyBottom),n.fog=new Ic(i.fog,i.fogNear||30,i.fogFar);const l=new fi({side:hn,depthWrite:!1,fog:!1,uniforms:{top:{value:new et(i.skyTop)},bottom:{value:new et(i.skyBottom)}},vertexShader:"varying vec3 vp; void main(){ vp = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vp; void main(){ float h = clamp(vp.y*1.4+0.15,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.8)),1.0); }"}),c=new xe(new kn(400,24,12),l);if(c.renderOrder=-1,s.add(c),a.push(c.geometry,l),r.push((u,h,m)=>c.position.copy(m)),e!=="ocean"){const u=new Ot(new It({map:fc(i.night?"#f4f1ff":"#fff6c8",!i.night),color:i.sunColor||16777215,fog:!1,depthWrite:!1}));u.scale.set(i.night?22:46,i.night?22:46,1),s.add(u),a.push(u.material),r.push((h,m,_)=>u.position.set(_.x-60,_.y+70,_.z-260))}if(i.planets&&[[16751194,26,-90,60,!0],[5951999,14,80,40,!1],[12614655,9,40,90,!1]].forEach(([u,h,m,_,g])=>{const f=new mt,p=new xe(new kn(h,32,16),new An({color:u,roughness:.8,fog:!1,emissive:u,emissiveIntensity:.15}));if(f.add(p),a.push(p.geometry,p.material),g){const y=new xe(new uo(h*1.4,h*2.1,48),new Fn({color:16767392,side:_n,transparent:!0,opacity:.6,fog:!1}));y.rotation.x=1.2,f.add(y),a.push(y.geometry,y.material)}s.add(f),r.push((y,E,b)=>{f.position.set(b.x+m,b.y+_,b.z-280),p.rotation.y+=y*.05})}),i.below!=="none"){const u=o?20:40,h=new Si(360,360,u,u);h.rotateX(-Math.PI/2);const m=new An({color:i.water,roughness:i.below==="dunes"||i.below==="cloud"?1:.25,metalness:i.night?.6:.1,flatShading:!0,emissive:i.lava?16726528:0,emissiveIntensity:i.lava?.8:0}),_=new xe(h,m);_.position.y=-9,s.add(_),a.push(h,m);const g=h.attributes.position,f=Float32Array.from(g.array),p=i.below==="dunes";r.push((y,E,b)=>{_.position.x=Math.round(b.x/9)*9,_.position.z=Math.round(b.z/9)*9;for(let L=0;L<g.count;L++){const C=f[L*3]+_.position.x,I=f[L*3+2]+_.position.z;g.array[L*3+1]=p?Math.sin(C*.05)*Math.cos(I*.04)*3.6:Math.sin(C*.18+E*1.3)*Math.cos(I*.15+E*1.1)*(i.lava?.7:.45)}g.needsUpdate=!0})}if(i.clouds){const u=new An({color:i.cloudColor||16777215,roughness:1,transparent:!0,opacity:.92}),h=new co(1,1);a.push(u,h);for(let m=0;m<(o?8:14);m++){const _=new mt;for(let f=0;f<4;f++){const p=new xe(h,u);p.scale.setScalar(2+Math.random()*2.2),p.position.set(f*2.6-4,Math.random()*1.2,Math.random()*2),_.add(p)}_.position.set((Math.random()-.5)*140,10+Math.random()*18,10-Math.random()*200);const g=.6+Math.random();s.add(_),r.push((f,p,y)=>{_.position.x+=g*f,_.position.x>y.x+80&&(_.position.x=y.x-80),_.position.z>y.z+30&&(_.position.z-=200)})}}if(i.birds||i.fish)for(let u=0;u<(o?4:8);u++){const h=new mt;let m;if(i.birds){const f=Te(e==="desert"?5913130:2829114,{roughness:1}),p=new wt(1.1,.06,.35);a.push(f,p);const y=new mt,E=new mt,b=new xe(p,f),L=new xe(p,f);b.position.x=-.5,L.position.x=.5,y.add(b),E.add(L),h.add(y,E),m=(C,I)=>{const U=Math.sin(C*9+I)*.6;y.rotation.z=U,E.rotation.z=-U}}else{const f=Te([16754234,16734858,5951999,16769354][u%4],{roughness:.5});a.push(f);const p=new xe(j.sph,f);p.scale.set(.6,.35,.22);const y=new xe(j.cone,f);y.scale.set(.25,.35,.1),y.rotation.z=Math.PI/2,y.position.x=-.7,h.add(p,y),m=(E,b)=>{y.rotation.y=Math.sin(E*8+b)*.5}}h.position.set((Math.random()-.5)*60,(i.fish?2:8)+Math.random()*8,-20-Math.random()*120);const _=3+Math.random()*2,g=Math.random()*6;s.add(h),r.push((f,p,y)=>{m(p,g),h.position.x+=_*f,h.position.x>y.x+50&&(h.position.x=y.x-50),h.position.z>y.z+20&&(h.position.z-=150)})}i.aurora&&[3866544,5951999,11565823].forEach((h,m)=>{const _=new Si(260,26,40,1),g=new Fn({color:h,transparent:!0,opacity:.28,blending:Tn,side:_n,depthWrite:!1,fog:!1}),f=new xe(_,g);s.add(f),a.push(_,g);const p=_.attributes.position,y=Float32Array.from(p.array);r.push((E,b,L)=>{f.position.set(L.x,L.y+55+m*8,L.z-200-m*20);for(let C=0;C<p.count;C++)p.array[C*3+2]=y[C*3+2]+Math.sin(y[C*3]*.03+b*.5+m)*18;p.needsUpdate=!0,g.opacity=.2+Math.sin(b*.7+m)*.08})});const d=[i.ambient,i.stars&&i.ambient!=="stars"?"stars":null].filter(Boolean);for(const u of d){const h=o?220:u==="stars"?500:420,m=new $t,_=new Float32Array(h*3),g=u==="stars";for(let E=0;E<h;E++)_[E*3]=(Math.random()-.5)*(g?400:80),_[E*3+1]=g?40+Math.random()*120:Math.random()*30-6,_[E*3+2]=g?-Math.random()*300:-Math.random()*80;m.setAttribute("position",new Jt(_,3));const f={snow:[16777215,.35,wn,!1],stars:[16777215,1.4,wn,!1],bubbles:[14678271,.4,fc("rgba(230,250,255,0.9)",!1),!1],embers:[16747050,.3,wn,!0],petals:[16777215,.55,$n("🌸",64),!1],fireflies:[16773754,.45,wn,!0],rain:[11061503,.18,wn,!1],leaves:[16777215,.6,$n("🍁",64),!1],sparkle:[16773375,.35,wn,!0]}[u],p=new vu({color:f[0],size:f[1],map:f[2],transparent:!0,depthWrite:!1,fog:!g,blending:f[3]?Tn:ki,alphaTest:u==="petals"||u==="leaves"?.1:0}),y=new yu(m,p);s.add(y),a.push(m,p),r.push((E,b,L)=>{if(y.position.set(L.x,g?0:L.y,L.z+(g?60:20)),!g){for(let C=0;C<h;C++){const I=C*3;u==="snow"||u==="petals"||u==="leaves"||u==="rain"?(_[I+1]-=E*(u==="rain"?18:u==="snow"?2.2:1.4),u!=="rain"&&(_[I]+=Math.sin(b+C)*E*.6),_[I+1]<-6&&(_[I+1]=25)):u==="bubbles"||u==="embers"?(_[I+1]+=E*(u==="bubbles"?1.6:2.4),_[I]+=Math.sin(b*2+C)*E*.3,_[I+1]>25&&(_[I+1]=-6)):(_[I]+=Math.sin(b*.8+C)*E*.8,_[I+1]+=Math.cos(b*.7+C*1.3)*E*.5)}m.attributes.position.needsUpdate=!0,(u==="fireflies"||u==="sparkle")&&(p.opacity=.6+Math.sin(b*3)*.3)}})}return{root:s,anim:r,theme:i,themeId:e,dispose(){n.remove(s),s.traverse(u=>{(u.isMesh||u.isPoints)&&!qu.has(u.geometry)&&u.geometry?.dispose()}),a.forEach(u=>u.dispose&&u.dispose())}}}const cl=new Map;function Zv(n){if(cl.has(n))return cl.get(n);const e=gs[n],t={side:Te(e.side,e.neon?{emissive:e.neon,emissiveIntensity:.3}:{}),normal:Te(e.top,{roughness:.75}),ice:Te(e.top,{roughness:.08,metalness:.2}),bridge:Te(e.bridge,{roughness:.9}),moving:Te(e.night?3143679:16764746,{roughness:.6,emissive:e.night?3143679:0,emissiveIntensity:.4}),crumble:Te(13214570,{roughness:1}),edge:Te(e.edge||16777215,e.edge?{emissive:e.edge,emissiveIntensity:.9}:{roughness:.5}),island:Te(e.island),dirt:Te(e.side),trunk:Te(9131831),leafA:Te(4174698),leafB:Te(7066474),flowerR:Te(16739210),flowerY:Te(16769354),cactus:Te(4169295),rock:Te(n==="desert"?13933146:10134445),pyramid:Te(14725226),snow:Te(16777215,{roughness:.6}),pine:Te(3112282),crystal:Te(10414335,{emissive:5820671,emissiveIntensity:.6,roughness:.2}),carrot:Te(16747034),building:new An({map:$v(),emissive:16777215,roughness:.7,emissiveIntensity:.9}),stick:Te(16777215,{roughness:.4}),candyA:Te(16732058,{roughness:.3}),candyB:Te(4904703,{roughness:.3}),candyC:Te(16769354,{roughness:.3}),candyD:Te(8315770,{roughness:.3}),cupcake:Te(16765416),cream:Te(16774896),cherryR:Te(13898794,{roughness:.3}),coral:Te(16744298),coralB:Te(16756810),weed:Te(3124842),shell:Te(16771286),darkrock:Te(2761250),glow:Te(16734720,{emissive:16734720,emissiveIntensity:1.2}),deadtree:Te(3811874),pinkA:Te(16757713),pinkB:Te(16748479),torii:Te(13777466),lantern:Te(16765562,{emissive:16752698,emissiveIntensity:.9}),mushStem:Te(15919832),mushA:Te(9109464,{emissive:3866560,emissiveIntensity:.9}),mushB:Te(13798143,{emissive:10500863,emissiveIntensity:.9}),darkPine:Te(1522218),asteroid:Te(6974072,{roughness:1})};return t.building.emissiveMap=t.building.map,cl.set(n,t),t}const fl=new Map,we=(n,e={})=>{const t=n+JSON.stringify(e);return fl.has(t)||fl.set(t,Te(n,e)),fl.get(t)},Ji=(n,e=.9)=>we(n,{emissive:n,emissiveIntensity:e,roughness:.4});function Jv(n,e,t,i,s,r,a){const o=(g,f,p,y=1.3,E=.95)=>{n.add(j.cyl,we(g),A(t,i+y/2,s),Z(),A(.16,y,.16)),n.add(j.ico,we(f),A(t,i+y+.4,s),Z(),A(E,E*.9,E)),p&&n.add(j.ico,we(p),A(t+.35,i+y+.15,s+.2),Z(),A(E*.55,E*.5,E*.55))},l=(g=2.2)=>{for(let f=0;f<4;f++)n.add(j.cyl,we(10119738),A(t+f*.08,i+f*g/4+g/8,s),Z(0,0,-.08*f),A(.12,g/4+.05,.12));for(let f=0;f<6;f++){const p=f/6*Math.PI*2;n.add(j.cone,we(3123274),A(t+.3+Math.cos(p)*.55,i+g+.05,s+Math.sin(p)*.55),Z(Math.sin(p)*1.2,0,-Math.cos(p)*1.2),A(.18,1.1,.05))}},c=(g,f)=>{n.add(j.box,we(g),A(t,i+.4,s),Z(),A(1.1,.8,.9)),n.add(j.pyr,we(f),A(t,i+1.05,s),Z(0,Math.PI/4,0),A(.95,.6,.95)),n.add(j.box,we(5913114),A(t,i+.25,s+.46),Z(),A(.25,.45,.02))},d=(g,f=.6)=>n.add(j.dodec,we(g,{roughness:1}),A(t,i+f*.6,s),Z(r*3,r*5,0),A(f,f*.8,f*.9)),u=(g,f=.5)=>{n.add(j.octa,Ji(g,.7),A(t,i+f*1.4,s),Z(0,r*6,.2),A(f*.6,f*1.6,f*.6)),n.add(j.octa,Ji(g,.7),A(t+.35,i+f*.8,s+.2),Z(0,r*3,-.4),A(f*.35,f,f*.35))},h=()=>{n.add(j.sph,we(16747034,{roughness:.6}),A(t,i+.35,s),Z(),A(.5,.38,.5)),n.add(j.cyl,we(3828266),A(t,i+.78,s),Z(),A(.05,.18,.05))},m=(g,f)=>{n.add(j.box,we(g,{roughness:.4}),A(t,i+.3,s),Z(0,r*3,0),A(.6,.6,.6)),n.add(j.box,we(f),A(t,i+.3,s),Z(0,r*3,0),A(.64,.62,.12)),n.add(j.box,we(f),A(t,i+.3,s),Z(0,r*3,0),A(.12,.62,.64))},_=(g,f)=>{n.add(j.cyl,we(6965802),A(t,i+.3,s),Z(),A(.13,.6,.13)),n.add(j.cone,we(g),A(t,i+1.2,s),Z(),A(.8,1.6,.8)),n.add(j.cone,we(16777215),A(t,i+1.8,s),Z(),A(.45,.6,.45))};switch(e){case"village":if(r<.3)c(14200952,9067050);else if(r<.55)o(8014370,4168250,5945418,1.5);else if(r<.8)for(let g=0;g<5;g++)n.add(j.cone,we(g%2?10147418:8177738),A(t+(g-2)*.28,i+.3,s+g%2*.25),Z(),A(.1,.6,.1));else n.add(j.box,we(9067050),A(t+a*2,-8.4,s),Z(),A(.8,.3,2.4)),n.add(j.cyl,we(6965802),A(t+a*2,-7.6,s),Z(),A(.05,1.4,.05)),n.add(j.box,we(16774360),A(t+a*2,-7.4,s+.3),Z(),A(.04,.8,.6));break;case"beach":r<.45?l():r<.65?(n.add(j.cyl,we(16734810),A(t,i+.9,s),Z(),A(.04,1.8,.04)),n.add(j.cone,we(16769354),A(t,i+1.7,s),Z(),A(.9,.35,.9))):r<.85?(n.add(j.half,we(16771286),A(t,i,s),Z(),A(.4,.25,.3)),n.add(j.sph,we(16747098),A(t+.5,i+.15,s),Z(),A(.18,.08,.18))):n.add(j.sph,we(16777215),A(t,i+.25,s),Z(),A(.25,.25,.25));break;case"sundarbans":if(r<.6){for(let g=0;g<4;g++)n.add(j.cyl,we(5913122),A(t+Math.cos(g*1.6)*.3,i+.25,s+Math.sin(g*1.6)*.3),Z(Math.sin(g*1.6)*.5,0,-Math.cos(g*1.6)*.5),A(.05,.6,.05));o(4861984,2779690,3832378,1.2,1.05)}else if(r<.85)for(let g=0;g<4;g++)n.add(j.cone,we(3836474),A(t+(g-1.5)*.3,i+.4,s),Z(0,0,(g-1.5)*.2),A(.08,.8,.08));else d(5921354);break;case"autumn":r<.65?o(6961690,r<.3?15227418:16754218,14170138,1.4):r<.85?n.add(j.ico,we(14191146),A(t,i+.3,s),Z(),A(.55,.35,.55)):h();break;case"pirate":if(r<.4)l(2);else if(r<.65)n.add(j.cyl,we(9067050),A(t,i+.35,s),Z(),A(.3,.7,.3)),n.add(j.torus,we(4864554),A(t,i+.2,s),Z(Math.PI/2),A(.3,.3,.3));else if(r<.85)n.add(j.box,we(8014362),A(t,i+.25,s),Z(),A(.7,.45,.45)),n.add(j.box,we(16765498,{metalness:.7,roughness:.3}),A(t,i+.36,s),Z(),A(.72,.08,.47));else{const g=t+a*6;n.add(j.box,we(6961690),A(g,-8,s),Z(),A(1.6,1,5)),n.add(j.cyl,we(4860434),A(g,-5.5,s),Z(),A(.1,4,.1)),n.add(j.box,we(1710618),A(g,-5,s+.1),Z(),A(.05,2,2.2))}break;case"jungle":if(r<.45)o(5913114,2067002,3124810,2,1.2);else if(r<.8)for(let g=0;g<5;g++){const f=g/5*Math.PI*2;n.add(j.cone,we(3124810),A(t+Math.cos(f)*.3,i+.5,s+Math.sin(f)*.3),Z(Math.sin(f)*.7,0,-Math.cos(f)*.7),A(.15,1.2,.05))}else n.add(j.sph,we(16730762),A(t,i+.3,s),Z(),A(.2,.2,.2)),n.add(j.sph,we(16765498),A(t+.3,i+.25,s+.1),Z(),A(.18,.18,.18));break;case"dino":if(r<.35)for(let g=0;g<5;g++){const f=g/5*Math.PI*2;n.add(j.cone,we(4885034),A(t+Math.cos(f)*.25,i+.5,s+Math.sin(f)*.25),Z(Math.sin(f)*.9,0,-Math.cos(f)*.9),A(.18,1.1,.05))}else if(r<.6)n.add(j.sph,we(15788232),A(t,i+.35,s),Z(),A(.28,.38,.28)),n.add(j.sph,we(14215336),A(t+.4,i+.3,s+.1),Z(),A(.22,.3,.22));else if(r<.85)d(9075290,.7);else{const g=t+a*16;n.add(j.cone,we(5917242),A(g,-4,s-18),Z(),A(8,10,8)),n.add(j.sph,Ji(16734720,1),A(g,1,s-18),Z(),A(1.5,.6,1.5))}break;case"halloween":r<.4?h():r<.6?(n.add(j.box,we(9079440),A(t,i+.4,s),Z(0,0,(r-.5)*.6),A(.5,.8,.15)),n.add(j.cyl,we(9079440),A(t,i+.8,s),Z(Math.PI/2),A(.25,.15,.25))):r<.85?(n.add(j.cyl,we(2759194),A(t,i+.8,s),Z(),A(.1,1.6,.1)),n.add(j.cyl,we(2759194),A(t+.3,i+1.2,s),Z(0,0,-.9),A(.05,.7,.05)),n.add(j.cyl,we(2759194),A(t-.25,i+1.4,s),Z(0,0,.8),A(.05,.6,.05))):c(3811898,1706522);break;case"crystal":u([5951999,11565823,16743128,8060848][Math.floor(r*40)%4],.6+r*.4);break;case"festive":r<.45?(_(2062906),n.add(j.sph,Ji(16765498,1),A(t,i+2.3,s),Z(),A(.12,.12,.12)),n.add(j.sph,Ji(16726586,.9),A(t+.3,i+1.2,s+.3),Z(),A(.08,.08,.08))):r<.75?m([16726618,3836671,4906624][Math.floor(r*30)%3],16765498):(n.add(j.sph,we(16777215),A(t,i+.45,s),Z(),A(.45,.45,.45)),n.add(j.sph,we(16777215),A(t,i+1.05,s),Z(),A(.3,.3,.3)),n.add(j.cone,we(13898794),A(t,i+1.45,s),Z(),A(.22,.4,.22)));break;case"sky":for(let g=0;g<3;g++)n.add(j.ico,we(16777215,{roughness:1}),A(t+(g-1)*.7,i+.2+g%2*.2,s),Z(),A(.6,.5,.6));r>.7&&n.add(j.torus,we([16743034,16765498,8050943][Math.floor(r*30)%3],{emissive:16777215,emissiveIntensity:.15}),A(t+a*3,i+1,s),Z(0,Math.PI/2,0),A(1.4,1.4,1.4));break;case"factory":if(r<.4){n.add(j.disc,we(9080472,{metalness:.7,roughness:.35}),A(t,i+.7,s),Z(Math.PI/2,0,0),A(.6,.15,.6));for(let g=0;g<8;g++){const f=g/8*Math.PI*2;n.add(j.box,we(9080472,{metalness:.7}),A(t+Math.cos(f)*.68,i+.7+Math.sin(f)*.68,s),Z(0,0,f),A(.18,.15,.15))}}else r<.7?(n.add(j.cyl,we(5922922,{metalness:.5}),A(t,i+1.2,s),Z(),A(.3,2.4,.3)),n.add(j.cyl,Ji(16762880,.6),A(t,i+2.45,s),Z(),A(.32,.1,.32))):(n.add(j.box,we(16762880),A(t,i+.3,s),Z(),A(.6,.6,.6)),n.add(j.box,we(1710618),A(t,i+.3,s),Z(),A(.62,.15,.62)));break;case"arctic":r<.45?n.add(j.octa,we(14218495,{roughness:.2}),A(t,i+.6,s),Z(0,r*5,0),A(.6,.9,.6)):r<.75?_(2775626):(n.add(j.sph,we(1710634),A(t,i+.35,s),Z(),A(.25,.35,.22)),n.add(j.sph,we(16777215),A(t,i+.33,s+.08),Z(),A(.18,.28,.16)),n.add(j.cone,we(16752672),A(t,i+.55,s+.25),Z(Math.PI/2),A(.05,.12,.05)));break;case"rainbow":r<.4?o(16777215,[16747224,9099519,16773258,12124042][Math.floor(r*40)%4],16777215,1.2):r<.7?(n.add(j.cyl,we(16777215),A(t,i+.6,s),Z(),A(.05,1.2,.05)),n.add(j.disc,we([16732058,4904703,16769354][Math.floor(r*30)%3]),A(t,i+1.3,s),Z(Math.PI/2,0,0),A(.45,.1,.45))):u(16751344,.5);break;case"moon":r<.6?d(10133160,.5+r*.6):r<.8?(n.add(j.cyl,we(14540253),A(t,i+.7,s),Z(),A(.03,1.4,.03)),n.add(j.box,we(3828479),A(t+.25,i+1.2,s),Z(),A(.5,.3,.02))):(n.add(j.half,we(15265012,{metalness:.4,roughness:.4}),A(t,i,s),Z(),A(.8,.6,.8)),n.add(j.sph,Ji(5951999,.8),A(t,i+.65,s),Z(),A(.08,.08,.08)));break}}function Qv(n,e,t,i){const{x:s,y:r,z:a,r:o}=i,l=gs[t].kit;if(l){l!=="moon"&&l!=="sky"?(n.add(j.cyl,e.island,A(s,r,a),Z(),A(1.6,.35,1.6)),n.add(j.cone,e.dirt,A(s,r-1.1,a),Z(Math.PI,0,0),A(1.55,1.9,1.55))):l==="moon"&&n.add(j.dodec,e.island,A(s,r-.4,a),Z(o,o*2,0),A(1.5,.7,1.4)),Jv(n,l,s,r+.17,a,o,i.side);return}if(t==="city"){const d=6+o*22,u=2.5+o*2.5;n.add(j.box,e.building,A(s+i.side*(4+o*8),-9+d/2+r,a),Z(),A(u,d,u));return}if(t==="space"){n.add(j.dodec,e.asteroid,A(s+i.side*o*4,r+o*3,a),Z(o*5,o*3,o),A(.6+o*1.4,.5+o,.6+o*1.2));return}n.add(j.cyl,e.island,A(s,r,a),Z(),A(1.6,.35,1.6)),n.add(j.cone,e.dirt,A(s,r-1.1,a),Z(Math.PI,0,0),A(1.55,1.9,1.55));const c=r+.17;switch(t){case"meadow":if(o<.55)n.add(j.cyl,e.trunk,A(s,c+.65,a),Z(),A(.18,1.3,.18)),n.add(j.ico,o<.3?e.leafA:e.leafB,A(s,c+1.75,a),Z(),A(.95,.95,.95));else if(o<.8)for(let d=0;d<3;d++)n.add(j.cyl,e.leafA,A(s+d*.4-.4,c+.25,a),Z(),A(.04,.5,.04)),n.add(j.sph,d%2?e.flowerR:e.flowerY,A(s+d*.4-.4,c+.55,a),Z(),A(.17,.17,.17));else n.add(j.ico,e.leafB,A(s,c+.4,a),Z(),A(.7,.55,.7));break;case"desert":o<.5?(n.add(j.cyl,e.cactus,A(s,c+.9,a),Z(),A(.28,1.8,.28)),n.add(j.cyl,e.cactus,A(s+.45,c+1.1,a),Z(),A(.16,.7,.16)),n.add(j.cyl,e.cactus,A(s-.4,c+1.3,a),Z(),A(.15,.6,.15))):o<.85?n.add(j.dodec,e.rock,A(s,c+.4,a),Z(o*3,o*5,0),A(.7,.55,.6)):n.add(j.cone,e.pyramid,A(s+i.side*18,-6,a-20),Z(0,Math.PI/4,0),A(9,12,9));break;case"ice":o<.55?(n.add(j.cyl,e.trunk,A(s,c+.3,a),Z(),A(.14,.6,.14)),n.add(j.cone,e.pine,A(s,c+1.2,a),Z(),A(.8,1.4,.8)),n.add(j.cone,e.snow,A(s,c+1.75,a),Z(),A(.5,.7,.5))):o<.75?(n.add(j.sph,e.snow,A(s,c+.45,a),Z(),A(.48,.48,.48)),n.add(j.sph,e.snow,A(s,c+1.1,a),Z(),A(.32,.32,.32)),n.add(j.cone,e.carrot,A(s,c+1.1,a+.4),Z(Math.PI/2),A(.06,.3,.06))):n.add(j.octa,e.crystal,A(s,c+.7,a),Z(0,o*6,0),A(.4,.8,.4));break;case"candy":{const d=[e.candyA,e.candyB,e.candyC,e.candyD],u=d[Math.floor(o*40)%4];if(o<.45)n.add(j.cyl,e.stick,A(s,c+.8,a),Z(),A(.06,1.6,.06)),n.add(j.disc,u,A(s,c+1.7,a),Z(Math.PI/2,0,0),A(.6,.12,.6));else if(o<.75)n.add(j.cyl,e.cupcake,A(s,c+.3,a),Z(),A(.45,.6,.45)),n.add(j.half,e.cream,A(s,c+.6,a),Z(),A(.5,.45,.5)),n.add(j.sph,e.cherryR,A(s,c+1.1,a),Z(),A(.13,.13,.13));else for(let h=0;h<3;h++)n.add(j.half,d[h%4],A(s+h*.5-.5,c,a+h%2*.3),Z(),A(.28,.35,.28));break}case"ocean":if(o<.45)for(let d=0;d<3;d++)n.add(j.cyl,d%2?e.coralB:e.coral,A(s+(d-1)*.3,c+.6,a),Z(0,0,(d-1)*.4),A(.09,1.2+d*.2,.09));else if(o<.8)for(let d=0;d<3;d++)n.add(j.cone,e.weed,A(s+(d-1)*.35,c+1,a+d%2*.2),Z(0,0,(d-1)*.15),A(.12,2+d*.3,.12));else n.add(j.half,e.shell,A(s,c,a),Z(),A(.45,.3,.35));break;case"volcano":o<.4?n.add(j.dodec,e.darkrock,A(s,c+.4,a),Z(o*3,o*5,0),A(.7,.55,.6)):o<.7?(n.add(j.cyl,e.deadtree,A(s,c+.8,a),Z(0,0,.1),A(.1,1.6,.1)),n.add(j.cyl,e.deadtree,A(s+.3,c+1.2,a),Z(0,0,-.8),A(.06,.7,.06))):(n.add(j.cone,e.darkrock,A(s+i.side*14,-5,a-15),Z(),A(7,10,7)),n.add(j.sph,e.glow,A(s+i.side*14,.2,a-15),Z(),A(1.6,.8,1.6)));break;case"cherry":if(o<.6)n.add(j.cyl,e.trunk,A(s,c+.65,a),Z(),A(.15,1.3,.15)),n.add(j.ico,e.pinkA,A(s,c+1.7,a),Z(),A(.95,.8,.95)),n.add(j.ico,e.pinkB,A(s+.4,c+1.5,a+.2),Z(),A(.55,.5,.55));else if(o<.85)n.add(j.cyl,e.trunk,A(s,c+.4,a),Z(),A(.05,.8,.05)),n.add(j.box,e.lantern,A(s,c+.95,a),Z(),A(.35,.45,.35));else{const d=s+i.side*3;n.add(j.cyl,e.torii,A(d-1,c+1.3,a),Z(),A(.12,2.6,.12)),n.add(j.cyl,e.torii,A(d+1,c+1.3,a),Z(),A(.12,2.6,.12)),n.add(j.box,e.torii,A(d,c+2.6,a),Z(),A(2.8,.18,.25)),n.add(j.box,e.torii,A(d,c+2.2,a),Z(),A(2.3,.12,.18))}break;case"forest":if(o<.5){const d=o<.25?e.mushA:e.mushB;n.add(j.cyl,e.mushStem,A(s,c+.35,a),Z(),A(.12,.7,.12)),n.add(j.half,d,A(s,c+.7,a),Z(),A(.5,.35,.5)),n.add(j.cyl,e.mushStem,A(s+.5,c+.2,a+.2),Z(),A(.07,.4,.07)),n.add(j.half,d,A(s+.5,c+.4,a+.2),Z(),A(.26,.2,.26))}else o<.85?(n.add(j.cyl,e.trunk,A(s,c+.4,a),Z(),A(.14,.8,.14)),n.add(j.cone,e.darkPine,A(s,c+1.6,a),Z(),A(.8,2.2,.8))):n.add(j.octa,e.mushA,A(s,c+.6,a),Z(0,o*6,0),A(.3,.6,.3));break}}function $u(n,e,t,i){const s=gs[t],r=Zv(t),a=i==="high",o=new mt;n.add(o);const l=[],c=[],d=1.2,u=[];for(const B of e.segs){const D=B.z0-B.z1,z=B.cx0!==B.cx1||B.y0!==B.y1,Q=new wt(B.w,d,D,1,1,z?8:1);Q.translate(0,-d/2,0);const se=Q.attributes.position,oe=(B.z0+B.z1)/2;for(let P=0;P<se.count;P++){const qe=se.getZ(P)+oe,Fe=At(B,qe);se.setXYZ(P,se.getX(P)+Fe.x,se.getY(P)+Fe.y,qe)}Q.computeVertexNormals();const Ne=r[B.type]||r.normal,We=new xe(Q,[r.side,r.side,Ne,r.side,r.side,r.side]);if(We.receiveShadow=a,o.add(We),c.push(Q),B.type!=="crumble")for(const P of[-1,1]){const qe=new wt(.14,.12,D,1,1,z?8:1);qe.translate(0,.02,0);const Fe=qe.attributes.position;for(let Pe=0;Pe<Fe.count;Pe++){const ve=Fe.getZ(Pe)+oe,pt=At(B,ve);Fe.setXYZ(Pe,Fe.getX(Pe)+pt.x+P*(B.w/2-.07),Fe.getY(Pe)+pt.y,ve)}qe.computeVertexNormals(),We.add(new xe(qe,r.edge)),c.push(qe)}if(B.mesh=We,u.push(B),B.wind)for(let P=0;P<5;P++){const qe=new Ot(new It({map:$n("💨",64),transparent:!0,opacity:.85,depthWrite:!1}));qe.scale.set(.9,.9,1),B.wind<0&&(qe.material.rotation=Math.PI),o.add(qe),c.push(qe.material);const Fe=B.z0-(P+.5)*D/5,Pe=At(B,Fe),ve=P/5;l.push((pt,Ee)=>{const tt=(Ee*.5+ve)%1;qe.position.set(Pe.x+Math.sign(B.wind)*(tt-.5)*B.w,Pe.y+.8+Math.sin(Ee*3+P)*.2,Fe)})}}l.push((B,D)=>{for(const z of u)if(z.type==="moving"){const Q=Math.sin(D*z.freq+z.phase)*z.amp;z.delta=Q-(z.offset||0),z.offset=Q,z.mesh.position.x=Q}else z.type==="crumble"&&(z.fallen?(z.fallV=(z.fallV||0)+25*B,z.mesh.position.y-=z.fallV*B,z.mesh.visible=z.mesh.position.y>-20):z.triggered?z.mesh.position.x=Math.sin(D*60)*.05:(z.mesh.position.set(0,0,0),z.mesh.visible=!0,z.fallV=0))});const h=new qv;for(const B of e.deco)Qv(h,r,t,B);c.push(...h.build(o));const m=new zt(.36,.36,.09,32,1);m.rotateX(Math.PI/2);const _=jv(),g=new An({color:16763176,metalness:.9,roughness:.22,envMap:_,envMapIntensity:1.1,emissive:6963712,emissiveIntensity:.12}),f=new An({map:Yv(),metalness:.65,roughness:.28,envMap:_,envMapIntensity:1,emissive:8016384,emissiveIntensity:.1}),p=Math.max(1,e.coins.length),y=new Hf(m,[g,f,f],p);y.instanceMatrix.setUsage(Wr),y.castShadow=a,y.frustumCulled=!1;const E=new Si(1.05,1.05),b=new Fn({map:wn,color:s.night?16761402:16769658,transparent:!0,opacity:s.night?.16:.1,blending:Tn,depthWrite:!1}),L=new Hf(E,b,p);L.instanceMatrix.setUsage(Wr),L.frustumCulled=!1,o.add(y,L),c.push(m,g,f,E,b);const C=e.coins.map(B=>({...B,home:A(B.x,B.y,B.z),pos:A(B.x,B.y,B.z),taken:!1,pop:0})),I=new fo(.45),U=Te(3532511,{roughness:.15,metalness:.2,emissive:1746592,emissiveIntensity:.6});c.push(I,U);const w=e.gems.map(B=>{const D=new xe(I,U);return D.position.set(B.x,B.y,B.z),o.add(D),{mesh:D,taken:!1}}),M={speed:16765770,shield:5951999,magnet:16734826,double:16777215,slow:8315770,ghost:13154559,x2:16758062},N={speed:"⚡",shield:"🛡️",magnet:"🧲",double:"🪽",slow:"🐢",ghost:"👻",x2:"✖️"},H=new kn(.55,20,14);c.push(H);const X=e.powerups.map(B=>{const D=new mt,z=new An({color:M[B.kind],transparent:!0,opacity:.35,roughness:.1,emissive:M[B.kind],emissiveIntensity:.5,depthWrite:!1}),Q=new Ot(new It({map:$n(N[B.kind],96),depthWrite:!1}));Q.scale.set(.75,.75,1);const se=new Ot(new It({map:wn,color:M[B.kind],transparent:!0,opacity:.5,depthWrite:!1,blending:Tn}));return se.scale.set(2,2,1),D.add(new xe(H,z),se,Q),c.push(z,Q.material,se.material),D.position.set(B.x,B.y,B.z),o.add(D),{...B,mesh:D,taken:!1}}),K=e.pads.map(B=>{let D;if(B.type==="jump"){D=new mt;const Q=new xe(new zt(.75,.85,.16,20),Te(2787898));Q.position.y=.08;const se=new xe(new zt(.6,.6,.06,20),Te(8322922,{emissive:3866426,emissiveIntensity:.7}));se.position.y=.18;const oe=new Ot(new It({map:$n("⏫",64),depthWrite:!1}));oe.scale.set(.7,.7,1),oe.position.y=.8,D.add(Q,se,oe),c.push(Q.geometry,Q.material,se.geometry,se.material,oe.material),l.push((Ne,We)=>{oe.position.y=.8+Math.sin(We*6)*.15})}else{const Q=document.createElement("canvas");Q.width=64,Q.height=128;const se=Q.getContext("2d");se.fillStyle="#2a2a2a",se.fillRect(0,0,64,128),se.fillStyle="#ffd23a";for(let We=0;We<3;We++)se.beginPath(),se.moveTo(8,40+We*36),se.lineTo(32,16+We*36),se.lineTo(56,40+We*36),se.lineTo(56,52+We*36),se.lineTo(32,28+We*36),se.lineTo(8,52+We*36),se.fill();const oe=new wi(Q);oe.colorSpace=Wt;const Ne=new An({map:oe,emissive:16777215,emissiveMap:oe,emissiveIntensity:.6,roughness:.6});D=new xe(new Si(1.6,3),Ne),D.rotation.x=-Math.PI/2,D.position.y=.03,c.push(D.geometry,Ne,oe)}const z=new mt;return z.add(D),z.position.set(B.x,B.y,B.z),o.add(z),{...B,mesh:z}}),te=Te(16734810,{roughness:.5}),J=Te(16777215),le=Te(9081766,{metalness:.7,roughness:.35}),Y=Te(3817295),me=Te(9206635,{roughness:1}),Se=new Fn({color:16722490,transparent:!0,opacity:.9});c.push(te,J,le,Y,me,Se);const ze=e.obstacles.map(B=>{const D={...B};if(B.type==="bumper"){D.mesh=new xe(new wt(1.2,.8,.9),te),D.mesh.add(new xe(new wt(1.22,.16,.92),J));const z=At(B.seg,B.z);D.mesh.position.set(z.x,z.y+.4,B.z)}else if(B.type==="spike"){D.mesh=new xe(new ls(.38,.9,8),le),D.mesh.position.set(B.x,B.y+.45,B.z);const z=new xe(new zt(.45,.45,.1,10),Y);z.position.y=-.45,D.mesh.add(z)}else if(B.type==="hammer"){D.len=3.6,D.mesh=new mt;const z=new xe(new zt(.12,.12,4.6,8),Y);z.position.set(-2.6,2.3,0);const Q=z.clone();Q.position.x=2.6;const se=new xe(new wt(5.4,.25,.25),Y);se.position.y=4.6,D.pivot=new mt,D.pivot.position.y=4.6;const oe=new xe(new zt(.07,.07,D.len,6),le);oe.position.y=-D.len/2;const Ne=new xe(new zt(.45,.45,1.3,14),te);Ne.rotation.x=Math.PI/2,Ne.position.y=-D.len,D.pivot.add(oe,Ne),D.mesh.add(z,Q,se,D.pivot),D.mesh.position.set(B.x,B.y,B.z)}else if(B.type==="boulder")D.mesh=new xe(new Jr(.85,1),me),D.home=B.z,D.cur=B.z,D.active=!1,D.mesh.visible=!1,D.mesh.position.set(B.x,At(B.seg,B.z).y+.85,B.z);else if(B.type==="laser"){D.mesh=new mt;for(const z of[-1,1]){const Q=new xe(new wt(.25,1.2,.25),Y);Q.position.set(z*(B.w/2+.05),.6,0);const se=new xe(new kn(.14,8,6),Se);se.position.set(z*(B.w/2+.05),1.25,0),D.mesh.add(Q,se)}D.beam=new xe(new zt(.06,.06,B.w,8),Se),D.beam.rotation.z=Math.PI/2,D.beam.position.y=.45,D.glow=new Ot(new It({map:wn,color:16726586,transparent:!0,opacity:.6,blending:Tn,depthWrite:!1})),D.glow.scale.set(B.w,.8,1),D.glow.position.y=.45,D.mesh.add(D.beam,D.glow),c.push(D.glow.material),D.mesh.position.set(B.x,B.y,B.z)}else if(B.type==="saw"){D.mesh=new mt;const z=new xe(new zt(.55,.55,.08,16),le);z.rotation.x=Math.PI/2;for(let oe=0;oe<10;oe++){const Ne=oe/10*Math.PI*2,We=new xe(new ls(.1,.22,4),le);We.position.set(Math.cos(Ne)*.6,Math.sin(Ne)*.6,0),We.rotation.z=Ne-Math.PI/2,z.add(We)}const Q=new xe(new zt(.15,.15,.12,10),te);Q.rotation.x=Math.PI/2,D.blade=new mt,D.blade.add(z,Q),D.blade.position.y=.5,D.mesh.add(D.blade);const se=At(B.seg,B.z);D.mesh.position.set(se.x,se.y,B.z)}else if(B.type==="sweeper"){D.mesh=new mt;const z=new xe(new zt(.18,.22,.6,10),Y);z.position.y=.3,D.bar=new mt,D.bar.position.y=.38;const Q=new xe(new wt(B.len*2,.22,.22),te);Q.add(new xe(new wt(B.len*2+.02,.08,.24),J)),D.bar.add(Q),D.mesh.add(z,D.bar),D.mesh.position.set(B.x,B.y,B.z)}else if(B.type==="wall"){D.mesh=new mt;const z=1.6,Q=B.hole-z/2+B.w/2,se=B.w/2-(B.hole+z/2),oe=Te(13129802,{roughness:.9}),Ne=Te(16777215);if(Q>.05){const qe=new xe(new wt(Q,1.4,.4),oe);qe.position.set(-B.w/2+Q/2,.7,0),D.mesh.add(qe)}if(se>.05){const qe=new xe(new wt(se,1.4,.4),oe);qe.position.set(B.w/2-se/2,.7,0),D.mesh.add(qe)}const We=new xe(new wt(B.w,.3,.44),Ne);We.position.y=2.1,D.mesh.add(We);const P=new Ot(new It({map:$n("⬇️",64),depthWrite:!1}));P.scale.set(.6,.6,1),P.position.set(B.hole,1.6,0),D.mesh.add(P),c.push(oe,Ne,P.material),D.mesh.position.set(B.x,B.y,B.z)}else if(B.type==="popspikes"){D.mesh=new mt;const z=new xe(new wt(B.w-.2,.06,1.2),Y);z.position.y=.03,D.mesh.add(z),D.spikes=new mt;for(let Q=0;Q<Math.floor(B.w/.6);Q++)for(const se of[-.3,.3]){const oe=new xe(new ls(.16,.6,6),le);oe.position.set(-B.w/2+.4+Q*.6,.3,se),D.spikes.add(oe)}D.mesh.add(D.spikes),D.mesh.position.set(B.x,B.y,B.z)}else if(B.type==="crusher"){D.mesh=new mt;const z=Y;for(const oe of[-.9,.9]){const Ne=new xe(new wt(.15,4,.15),z);Ne.position.set(oe,2,0),D.mesh.add(Ne)}const Q=new xe(new wt(2,.2,.3),z);Q.position.y=4,D.mesh.add(Q),D.block=new xe(new wt(1.5,1,1.3),Te(8027786,{metalness:.5,roughness:.5}));const se=new Ot(new It({map:$n("😠",64),depthWrite:!1}));se.scale.set(.7,.7,1),se.position.z=.7,D.block.add(se),c.push(se.material),D.block.position.y=3.3,D.mesh.add(D.block),D.shadow=new xe(new Nc(.8,16),new Fn({color:0,transparent:!0,opacity:.3,depthWrite:!1})),D.shadow.rotation.x=-Math.PI/2,D.shadow.position.y=.03,D.mesh.add(D.shadow),D.mesh.position.set(B.x,B.y,B.z)}else if(B.type==="cannon"){D.mesh=new mt;const z=new xe(new wt(.6,.4,.6),Y);z.position.set(B.side*(B.w/2+.5),.2,0);const Q=new xe(new zt(.22,.28,.9,12),Te(2763306,{metalness:.6}));Q.rotation.z=Math.PI/2,Q.position.set(B.side*(B.w/2+.3),.55,0),D.ball=new xe(new kn(.32,12,10),Te(1710618,{metalness:.5,roughness:.4})),D.ball.visible=!1,D.mesh.add(z,Q,D.ball),D.mesh.position.set(B.x,B.y,B.z)}return D.mesh.traverse(z=>{z.isMesh&&(z.castShadow=a)}),o.add(D.mesh),D}),rt=(e.chests||[]).map(B=>{const D=new mt,z=new xe(new wt(.7,.45,.5),Te(9062938,{roughness:.7})),Q=new xe(new zt(.25,.25,.7,12,1,!1,0,Math.PI),Te(10115618,{roughness:.7}));Q.rotation.z=Math.PI/2,Q.position.y=.22;const se=new xe(new wt(.72,.08,.52),Te(16765498,{metalness:.8,roughness:.3}));se.position.y=.05;const oe=new Ot(new It({map:wn,color:16769658,transparent:!0,opacity:.35,blending:Tn,depthWrite:!1}));return oe.scale.set(1.6,1.6,1),D.add(z,Q,se,oe),c.push(z.geometry,z.material,Q.geometry,Q.material,se.geometry,se.material,oe.material),D.position.set(B.x,B.y,B.z),o.add(D),{...B,mesh:D,taken:!1}}),xt=e.checkpoints.map(B=>{const D=new mt,z=Te(4906624,{emissive:1483594,emissiveIntensity:.3});c.push(z);for(const Q of[-1,1]){const se=new xe(new zt(.07,.07,2.4,6),J);se.position.set(Q*(B.seg.w/2-.2),1.2,0);const oe=new xe(new wt(.7,.45,.04),z);oe.position.set(Q*(B.seg.w/2-.2)-Q*.38,2.1,0),D.add(se,oe)}return D.position.set(B.x,B.y,B.z),o.add(D),{...B,mesh:D,reached:!1,flagMat:z}});let ct=null;if(e.finishZ!==void 0){ct=new mt;const B=e.segs[e.segs.length-1],D=Te(e.boss?16765498:9266687,{emissive:e.boss?16751104:5974783,emissiveIntensity:.4}),z=new Fn({color:16773792,transparent:!0,opacity:.35,side:_n,depthWrite:!1}),Q=Te(16769883,{emissive:16756736,emissiveIntensity:.5});c.push(D,z,Q);const se=e.gates||[2,5,3],oe={2:4906624,3:4175871,5:16758062};for(const We of[-3.45,-1.15,1.15,3.45]){const P=new xe(new zt(.14,.14,3,10),D);P.position.set(We,1.5,0),ct.add(P)}const Ne=new xe(new wt(7.1,.3,.3),Q);if(Ne.position.y=3,ct.add(Ne),se.forEach((We,P)=>{const qe=new Fn({color:oe[We]||16777215,transparent:!0,opacity:.32,side:_n,depthWrite:!1}),Fe=new xe(new Si(2.1,2.8),qe);Fe.position.set((P-1)*2.3,1.45,0),ct.add(Fe);const Pe=document.createElement("canvas");Pe.width=128,Pe.height=64;const ve=Pe.getContext("2d");ve.fillStyle="#fff",ve.font="bold 52px sans-serif",ve.textAlign="center",ve.textBaseline="middle",ve.lineWidth=6,ve.strokeStyle="rgba(0,0,0,.45)",ve.strokeText("×"+We,64,34),ve.fillText("×"+We,64,34);const pt=new wi(Pe),Ee=new Ot(new It({map:pt,depthWrite:!1}));Ee.scale.set(1.3,.65,1),Ee.position.set((P-1)*2.3,2.4,.1),ct.add(Ee),c.push(qe,pt,Ee.material)}),e.boss){const We=new Ot(new It({map:$n("👑",96)}));We.scale.set(1.4,1.4,1),We.position.y=4.2,ct.add(We),c.push(We.material)}ct.position.set(B.cx1,B.y1,e.finishZ),o.add(ct)}return{root:o,anim:l,segs:e.segs,coins:C,coinMesh:y,coinGlow:L,gems:w,powerups:X,pads:K,obstacles:ze,checkpoints:xt,finish:ct,chests:rt,gates:e.gates||[2,5,3],minZ:e.segs.length?e.segs[e.segs.length-1].z1:0,dispose(){n.remove(o),o.traverse(B=>{(B.isMesh||B.isPoints)&&!qu.has(B.geometry)&&B.geometry?.dispose()}),c.forEach(B=>B.dispose&&B.dispose())}}}const dl=new Map;function Qe(n,e,t=512,i=256){if(dl.has(n))return dl.get(n);const s=document.createElement("canvas");s.width=t,s.height=i,e(s.getContext("2d"),t,i);const r=new wi(s);return r.colorSpace=Wt,r.anisotropy=4,dl.set(n,r),r}const Be=(()=>{let n=12345;return()=>(n=n*16807%2147483647)/2147483647})(),Ie=n=>new An({roughness:.4,...n}),La=(n,e,t,i)=>{n.beginPath();for(let s=0;s<=12;s++){const r=s/12*Math.PI*2,a=i*(.7+Be()*.5);n.lineTo(e+Math.cos(r)*a,t+Math.sin(r)*a*.8)}n.fill()},Yu=(n,e,t,i,s)=>{n.beginPath();for(let r=0;r<10;r++){const a=r%2?s:i,o=r*Math.PI/5-Math.PI/2;n.lineTo(e+Math.cos(o)*a,t+Math.sin(o)*a)}n.closePath(),n.fill()},dc={classic:()=>Ie({color:16758062,roughness:.35}),ocean:()=>Ie({color:4175871,roughness:.25,metalness:.1}),tennis:()=>Ie({roughness:.9,map:Qe("tennis",(n,e,t)=>{n.fillStyle="#d4f53c",n.fillRect(0,0,e,t),n.strokeStyle="#fff",n.lineWidth=9;for(const i of[0,Math.PI]){n.beginPath();for(let s=0;s<=e;s+=4)n.lineTo(s,t/2+Math.sin(s/e*Math.PI*4+i)*t*.28);n.stroke()}})}),melon:()=>Ie({roughness:.45,map:Qe("melon",(n,e,t)=>{n.fillStyle="#9be37f",n.fillRect(0,0,e,t),n.fillStyle="#2e8b3a";for(let i=0;i<12;i++){n.beginPath();const s=i*e/12;n.moveTo(s,0);for(let r=0;r<=t;r+=16)n.lineTo(s+Math.sin(r*.08+i)*6,r);n.lineTo(s+18,t),n.lineTo(s+18,0),n.fill()}})}),soccer:()=>Ie({roughness:.5,map:Qe("soccer",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#1b1b1b";const i=(s,r,a)=>{n.beginPath();for(let o=0;o<5;o++){const l=o*Math.PI*2/5-Math.PI/2;n.lineTo(s+Math.cos(l)*a,r+Math.sin(l)*a)}n.fill()};for(let s=0;s<3;s++)for(let r=0;r<6;r++)i(r*e/6+s%2*e/12+40,45+s*85,26)})}),basket:()=>Ie({roughness:.75,map:Qe("basket",(n,e,t)=>{n.fillStyle="#e8732a",n.fillRect(0,0,e,t),n.strokeStyle="#2a1206",n.lineWidth=6,[e/4,e*3/4].forEach(i=>{n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke()}),n.beginPath(),n.moveTo(0,t/2),n.lineTo(e,t/2),n.stroke();for(const i of[0,e/2,e])n.beginPath(),n.ellipse(i,t/2,e/8,t/2.3,0,0,7),n.stroke()})}),bowling:()=>Ie({roughness:.08,metalness:.2,map:Qe("bowling",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#2a3cff"),i.addColorStop(1,"#5a1aa8"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#0a0a18",[[220,70],[262,64],[244,108]].forEach(([s,r])=>{n.beginPath(),n.arc(s,r,12,0,7),n.fill()})})}),candy:()=>Ie({roughness:.25,map:Qe("candy",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#ff4f9a";for(let i=-8;i<16;i++)n.beginPath(),n.moveTo(i*40,0),n.lineTo(i*40+20,0),n.lineTo(i*40+20+t,t),n.lineTo(i*40+t,t),n.fill()})}),lava:()=>Ie({roughness:.7,emissive:16777215,emissiveIntensity:.9,map:Qe("lavaBase",(n,e,t)=>{n.fillStyle="#2a0800",n.fillRect(0,0,e,t)}),emissiveMap:Qe("lavaGlow",(n,e,t)=>{n.fillStyle="#000",n.fillRect(0,0,e,t),n.strokeStyle="#ff6a1a",n.lineWidth=5,n.shadowColor="#ffcc33",n.shadowBlur=10;for(let i=0;i<40;i++){n.beginPath();let s=Be()*e,r=Be()*t;n.moveTo(s,r);for(let a=0;a<5;a++)s+=(Be()-.5)*70,r+=(Be()-.5)*50,n.lineTo(s,r);n.stroke()}})}),donut:()=>Ie({roughness:.5,map:Qe("donut",(n,e,t)=>{n.fillStyle="#e0a45a",n.fillRect(0,0,e,t),n.fillStyle="#ff8fc8",n.beginPath(),n.moveTo(0,0);for(let s=0;s<=e;s+=8)n.lineTo(s,t*.55+Math.sin(s*.07)*10);n.lineTo(e,0),n.fill();const i=["#fff","#ffe14a","#4ad6ff","#7ee37a","#ff5a5a"];for(let s=0;s<140;s++)n.save(),n.translate(Be()*e,Be()*t*.5),n.rotate(Be()*3),n.fillStyle=i[s%5],n.fillRect(-5,-1.5,10,3),n.restore()})}),icy:()=>Ie({color:12580095,roughness:.05,metalness:.1,transparent:!0,opacity:.82,emissive:2779776,emissiveIntensity:.3}),zebra:()=>Ie({roughness:.6,map:Qe("zebra",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#111";for(let i=0;i<18;i++){const s=i*e/18;n.beginPath(),n.moveTo(s,0);for(let r=0;r<=t;r+=10)n.lineTo(s+Math.sin(r*.05+i*1.7)*9,r);for(let r=t;r>=0;r-=10)n.lineTo(s+10+Math.sin(r*.05+i)*7,r);n.fill()}})}),galaxy:()=>Ie({roughness:.3,emissive:16777215,emissiveIntensity:.6,map:Qe("galaxyBase",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#1a0b3a"),i.addColorStop(.5,"#5b2a9e"),i.addColorStop(1,"#0e1a4a"),n.fillStyle=i,n.fillRect(0,0,e,t)}),emissiveMap:Qe("galaxyStars",(n,e,t)=>{n.fillStyle="#000",n.fillRect(0,0,e,t);for(let i=0;i<260;i++)n.fillStyle=`hsl(${200+Be()*100},100%,${70+Be()*30}%)`,n.beginPath(),n.arc(Be()*e,Be()*t,Be()*2.2,0,7),n.fill()})}),camo:()=>Ie({roughness:.85,map:Qe("camo",(n,e,t)=>{n.fillStyle="#7a8a4a",n.fillRect(0,0,e,t),["#4f5f2a","#a89a6a","#3a2f1f","#6a7a3a"].forEach(i=>{n.fillStyle=i;for(let s=0;s<26;s++)La(n,Be()*e,Be()*t,14+Be()*20)})})}),moon:()=>Ie({roughness:.95,map:Qe("moon",(n,e,t)=>{n.fillStyle="#c9ccd4",n.fillRect(0,0,e,t);for(let i=0;i<60;i++){const s=Be()*e,r=Be()*t,a=3+Be()*16;n.fillStyle="rgba(90,95,110,.45)",n.beginPath(),n.arc(s,r,a,0,7),n.fill(),n.strokeStyle="rgba(255,255,255,.35)",n.lineWidth=2,n.beginPath(),n.arc(s-1,r-1,a,3.6,5.6),n.stroke()}})}),earth:()=>Ie({roughness:.6,map:Qe("earth",(n,e,t)=>{n.fillStyle="#1f6fd6",n.fillRect(0,0,e,t),n.fillStyle="#3fae55";for(let i=0;i<14;i++)La(n,Be()*e,30+Be()*(t-60),18+Be()*30);n.fillStyle="#b98a4a";for(let i=0;i<6;i++)La(n,Be()*e,60+Be()*(t-120),10+Be()*12);n.fillStyle="#fff",n.fillRect(0,0,e,14),n.fillRect(0,t-14,e,14),n.fillStyle="rgba(255,255,255,.7)";for(let i=0;i<18;i++)La(n,Be()*e,Be()*t,6+Be()*10)})}),bubble:()=>Ie({roughness:0,metalness:.3,transparent:!0,opacity:.5,emissive:3364198,emissiveIntensity:.4,map:Qe("bubble",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,0);["#ff9af0","#9adfff","#b5ff9a","#fff59a","#ff9af0"].forEach((s,r)=>i.addColorStop(r/4,s)),n.fillStyle=i,n.fillRect(0,0,e,t)})}),pumpkin:()=>Ie({roughness:.6,map:Qe("pumpkin",(n,e,t)=>{n.fillStyle="#ff8a1a",n.fillRect(0,0,e,t),n.strokeStyle="#c85a00",n.lineWidth=8;for(let i=0;i<10;i++)n.beginPath(),n.moveTo(i*e/10,0),n.lineTo(i*e/10,t),n.stroke()})}),gold:()=>Ie({color:16765498,roughness:.18,metalness:.9}),disco:()=>Ie({roughness:.15,metalness:.85,map:Qe("disco",(n,e,t)=>{for(let i=0;i<t;i+=16)for(let s=0;s<e;s+=16){const r=150+Be()*105;n.fillStyle=`rgb(${r},${r},${r+Be()*30})`,n.fillRect(s,i,15,15)}}),emissive:5579349,emissiveIntensity:.3}),bd:()=>Ie({roughness:.5,map:Qe("bd",(n,e,t)=>{n.fillStyle="#006a4e",n.fillRect(0,0,e,t),n.fillStyle="#f42a41",n.beginPath(),n.arc(e*.45,t/2,55,0,7),n.fill(),n.beginPath(),n.arc(e*.95,t/2,55,0,7),n.fill()})}),rainbow:()=>Ie({roughness:.3,map:Qe("rainbow",(n,e,t)=>{["#ff4f4f","#ff9a3a","#ffe14a","#5ad65a","#3fb7ff","#5a5aff","#b05aff"].forEach((s,r)=>{n.fillStyle=s,n.fillRect(0,r*t/7,e,t/7+1)})})}),neon:()=>Ie({color:670298,roughness:.2,emissive:3143679,emissiveIntensity:1.1}),diamond:()=>Ie({color:14220287,roughness:.04,metalness:.95,flatShading:!0,emissive:3828346,emissiveIntensity:.35}),crystal:()=>Ie({color:12614655,roughness:.05,metalness:.3,flatShading:!0,transparent:!0,opacity:.85,emissive:4856442,emissiveIntensity:.6}),fire:()=>Ie({roughness:.6,emissive:16777215,emissiveIntensity:1,map:Qe("fireBase",(n,e,t)=>{n.fillStyle="#5a0a00",n.fillRect(0,0,e,t)}),emissiveMap:Qe("fireGlow",(n,e,t)=>{const i=n.createLinearGradient(0,t,0,0);i.addColorStop(0,"#ffef6a"),i.addColorStop(.5,"#ff7a1a"),i.addColorStop(1,"#a81a00"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,240,140,.6)";for(let s=0;s<30;s++){const r=Be()*e;n.beginPath(),n.moveTo(r-10,t),n.quadraticCurveTo(r+(Be()-.5)*30,t*.4,r,t*(.1+Be()*.3)),n.quadraticCurveTo(r+8,t*.5,r+12,t),n.fill()}})}),cyber:()=>Ie({roughness:.3,metalness:.5,emissive:16777215,emissiveIntensity:1,map:Qe("cyberBase",(n,e,t)=>{n.fillStyle="#0a1418",n.fillRect(0,0,e,t)}),emissiveMap:Qe("cyberGlow",(n,e,t)=>{n.fillStyle="#000",n.fillRect(0,0,e,t),n.strokeStyle="#2fff9a",n.lineWidth=3;for(let i=0;i<e;i+=32)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke();for(let i=0;i<t;i+=32)n.beginPath(),n.moveTo(0,i),n.lineTo(e,i),n.stroke();n.fillStyle="#2fff9a";for(let i=0;i<40;i++)n.fillRect(Math.floor(Be()*16)*32-3,Math.floor(Be()*8)*32-3,7,7)})}),robot:()=>Ie({roughness:.35,metalness:.8,map:Qe("robot",(n,e,t)=>{n.fillStyle="#9aa8ba",n.fillRect(0,0,e,t),n.strokeStyle="#5a6678",n.lineWidth=4;for(let i=0;i<e;i+=64)for(let s=0;s<t;s+=64)n.strokeRect(i+2,s+2,60,60),n.fillStyle="#4a5466",[[8,8],[56,8],[8,56],[56,56]].forEach(([r,a])=>{n.beginPath(),n.arc(i+r,s+a,3,0,7),n.fill()});n.fillStyle="#1a2a3a",n.fillRect(180,100,150,40),n.fillStyle="#2ff7ff",n.fillRect(195,112,40,16),n.fillRect(275,112,40,16)})}),champion:()=>Ie({color:16765498,metalness:.9,roughness:.2,map:Qe("champ",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),["#ff3a5a","#3ad1ff","#4ade80"].forEach((i,s)=>{n.fillStyle=i;for(let r=0;r<6;r++)n.beginPath(),n.arc(r*e/6+s*28+20,t/2+(s-1)*40,12,0,7),n.fill()})}),emissive:5913088,emissiveIntensity:.4}),phoenix:()=>Ie({roughness:.4,emissive:16777215,emissiveIntensity:.7,map:Qe("phx",(n,e,t)=>{n.fillStyle="#a81a00",n.fillRect(0,0,e,t)}),emissiveMap:Qe("phxGlow",(n,e,t)=>{n.fillStyle="#3a0500",n.fillRect(0,0,e,t);for(let i=0;i<80;i++){const s=Be()*e,r=Be()*t,a=n.createLinearGradient(s,r,s+30,r-30);a.addColorStop(0,"#ff3a1a"),a.addColorStop(1,"#ffd23a"),n.fillStyle=a,n.beginPath(),n.ellipse(s,r,26,9,-.8,0,7),n.fill()}})}),streak:()=>Ie({roughness:.4,map:Qe("streak",(n,e,t)=>{n.fillStyle="#22a85a",n.fillRect(0,0,e,t),n.fillStyle="#fff",n.font="bold 70px sans-serif",n.textAlign="center";for(let i=0;i<4;i++)n.fillText("7",64+i*128,t/2+25)})}),starball:()=>Ie({roughness:.3,emissive:5917184,emissiveIntensity:.6,map:Qe("starb",(n,e,t)=>{n.fillStyle="#ffd23a",n.fillRect(0,0,e,t),n.fillStyle="#fff6c0";for(let i=0;i<26;i++)Yu(n,Be()*e,Be()*t,16,7)})}),comet:()=>Ie({roughness:.2,emissive:16777215,emissiveIntensity:.8,map:Qe("cometB",(n,e,t)=>{n.fillStyle="#123a6a",n.fillRect(0,0,e,t)}),emissiveMap:Qe("cometG",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#000"),i.addColorStop(.5,"#8ad8ff"),i.addColorStop(1,"#000"),n.fillStyle=i,n.fillRect(0,t*.3,e,t*.4)})})},ul=(n,e,t=!0)=>Qe(n,(i,s,r)=>{const a=e.length*2;for(let o=0;o<a;o++)i.fillStyle=e[o%e.length],t?i.fillRect(o*s/a,0,s/a+1,r):i.fillRect(0,o*r/a,s,r/a+1)}),hl=(n,e,t,i=14,s=40)=>Qe(n,(r,a,o)=>{r.fillStyle=e,r.fillRect(0,0,a,o),r.fillStyle=t;for(let l=0;l<s;l++)r.beginPath(),r.arc(l*97%a,(l*53+l%3*30)%o,i,0,7),r.fill()}),Hn=(n,e,t)=>({map:Qe(n+"B",(i,s,r)=>{i.fillStyle=e,i.fillRect(0,0,s,r)}),emissiveMap:Qe(n+"G",(i,s,r)=>{i.fillStyle="#000",i.fillRect(0,0,s,r),t(i,s,r)})});Object.assign(dc,{cricket:()=>Ie({roughness:.5,map:Qe("cricket",(n,e,t)=>{n.fillStyle="#b8141e",n.fillRect(0,0,e,t),n.strokeStyle="#fff",n.lineWidth=4,n.setLineDash([8,6]);for(const i of[t/2-8,t/2+8])n.beginPath(),n.moveTo(0,i),n.lineTo(e,i),n.stroke()})}),beachball:()=>Ie({roughness:.35,map:ul("beach",["#ff4a4a","#ffffff","#3fb7ff","#ffe14a","#4ade80","#ffffff"])}),smiley:()=>Ie({roughness:.4,map:Qe("smiley",(n,e,t)=>{n.fillStyle="#ffd23a",n.fillRect(0,0,e,t),n.fillStyle="#2a1a0a";for(const i of[e*.25,e*.75])n.beginPath(),n.ellipse(i-22,t*.42,9,15,0,0,7),n.fill(),n.beginPath(),n.ellipse(i+22,t*.42,9,15,0,0,7),n.fill(),n.lineWidth=8,n.strokeStyle="#2a1a0a",n.beginPath(),n.arc(i,t*.5,40,.3,Math.PI-.3),n.stroke()})}),volley:()=>Ie({roughness:.5,map:ul("volley",["#ffffff","#3a8aff","#ffd23a"],!1)}),eightball:()=>Ie({roughness:.08,metalness:.1,map:Qe("eight",(n,e,t)=>{n.fillStyle="#111",n.fillRect(0,0,e,t),n.fillStyle="#fff",n.beginPath(),n.arc(e/2,t/2,34,0,7),n.fill(),n.fillStyle="#111",n.font="bold 44px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("8",e/2,t/2+2)})}),polka:()=>Ie({roughness:.4,map:hl("polka","#ff5a8a","#ffffff",12,60)}),ladybug:()=>Ie({roughness:.3,map:Qe("lady",(n,e,t)=>{n.fillStyle="#e8141e",n.fillRect(0,0,e,t),n.fillStyle="#111",n.fillRect(e/2-4,0,8,t);for(let i=0;i<14;i++)n.beginPath(),n.arc(i*83%e,i*41%t,16,0,7),n.fill()})}),cookie:()=>Ie({roughness:.9,map:hl("cookie","#d8a05a","#4a2a12",10,50)}),checker:()=>Ie({roughness:.4,map:Qe("checker",(n,e,t)=>{for(let i=0;i<8;i++)for(let s=0;s<16;s++)n.fillStyle=(s+i)%2?"#111":"#fff",n.fillRect(s*e/16,i*t/8,e/16+1,t/8+1)})}),jelly:()=>Ie({color:7012234,roughness:.05,transparent:!0,opacity:.7,emissive:1739322,emissiveIntensity:.4}),marble:()=>Ie({roughness:.03,metalness:.1,transparent:!0,opacity:.85,map:Qe("marble",(n,e,t)=>{n.fillStyle="#dff6ff",n.fillRect(0,0,e,t),n.strokeStyle="#2a8aff",n.lineWidth=14,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t/2+Math.sin(i*.03)*60);n.stroke(),n.strokeStyle="#ff4a8a",n.lineWidth=8,n.beginPath();for(let i=0;i<=e;i+=8)n.lineTo(i,t/2+Math.cos(i*.025)*50);n.stroke()})}),copper:()=>Ie({color:14189130,metalness:.9,roughness:.25}),sunball:()=>Ie({roughness:.5,emissive:16777215,emissiveIntensity:.8,...Hn("sun","#c86a00",(n,e,t)=>{const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#ffe14a"),i.addColorStop(.5,"#ff9a1a"),i.addColorStop(1,"#ffe14a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,200,.5)";for(let s=0;s<40;s++)n.beginPath(),n.arc(Be()*e,Be()*t,6+Be()*14,0,7),n.fill()})}),plasma:()=>Ie({roughness:.2,emissive:16777215,emissiveIntensity:1,...Hn("plasma","#1a0a2a",(n,e,t)=>{for(let i=0;i<30;i++){n.strokeStyle=`hsl(${280+Be()*80},100%,65%)`,n.lineWidth=3,n.beginPath();let s=Be()*e,r=Be()*t;n.moveTo(s,r);for(let a=0;a<6;a++)s+=(Be()-.5)*80,r+=(Be()-.5)*60,n.lineTo(s,r);n.stroke()}})}),dragonscale:()=>Ie({roughness:.3,metalness:.5,emissive:16777215,emissiveIntensity:.5,...Hn("dragon","#0a4a2a",(n,e,t)=>{for(let i=0;i<t+20;i+=20)for(let s=0;s<e+20;s+=24)n.strokeStyle="#3aff8a",n.lineWidth=2.5,n.beginPath(),n.arc(s+i/20%2*12,i,12,0,Math.PI),n.stroke()})}),aurora:()=>Ie({roughness:.15,emissive:16777215,emissiveIntensity:.9,...Hn("aurora","#06121a",(n,e,t)=>{["#3affb0","#5ad1ff","#b07aff"].forEach((i,s)=>{n.strokeStyle=i,n.lineWidth=18,n.globalAlpha=.7,n.beginPath();for(let r=0;r<=e;r+=8)n.lineTo(r,t*(.3+s*.2)+Math.sin(r*.02+s)*30);n.stroke()}),n.globalAlpha=1})}),royal:()=>Ie({roughness:.2,metalness:.6,emissive:16777215,emissiveIntensity:.5,...Hn("royal","#3a0a5a",(n,e,t)=>{n.strokeStyle="#ffd23a",n.lineWidth=3;for(let i=0;i<e;i+=32)for(let s=0;s<t;s+=32)n.beginPath(),n.moveTo(i+16,s+4),n.lineTo(i+28,s+16),n.lineTo(i+16,s+28),n.lineTo(i+4,s+16),n.closePath(),n.stroke()})}),kingdiamond:()=>Ie({color:15269119,roughness:.02,metalness:1,flatShading:!0,emissive:5951999,emissiveIntensity:.45}),blackhole:()=>Ie({roughness:.1,emissive:16777215,emissiveIntensity:1,...Hn("bh","#000000",(n,e,t)=>{for(let i=0;i<6;i++)n.strokeStyle=`rgba(${150+i*15},${80+i*10},255,${.9-i*.12})`,n.lineWidth=10-i,n.beginPath(),n.ellipse(e/2,t/2,60+i*30,14+i*8,.2,0,7),n.stroke()})}),phoenixfire:()=>Ie({roughness:.4,emissive:16777215,emissiveIntensity:1.1,...Hn("pfire","#5a0a00",(n,e,t)=>{for(let i=0;i<70;i++){const s=Be()*e,r=Be()*t,a=n.createLinearGradient(s,r+20,s,r-30);a.addColorStop(0,"#ff2a00"),a.addColorStop(1,"#ffe14a"),n.fillStyle=a,n.beginPath(),n.moveTo(s-10,r+20),n.quadraticCurveTo(s,r-40,s+10,r+20),n.fill()}})}),thunder:()=>Ie({roughness:.2,metalness:.4,emissive:16777215,emissiveIntensity:1,...Hn("thunder","#0a1a3a",(n,e,t)=>{n.strokeStyle="#bff4ff",n.lineWidth=4,n.shadowColor="#7ad8ff",n.shadowBlur=10;for(let i=0;i<14;i++){let s=Be()*e,r=0;for(n.beginPath(),n.moveTo(s,r);r<t;)s+=(Be()-.5)*40,r+=20,n.lineTo(s,r);n.stroke()}})}),goldcrown:()=>Ie({color:16765498,metalness:1,roughness:.12,emissive:6965760,emissiveIntensity:.5,map:Qe("gcrown",(n,e,t)=>{n.fillStyle="#fff",n.fillRect(0,0,e,t),n.fillStyle="#d4142a";for(let i=0;i<8;i++)n.beginPath(),n.arc(i*e/8+32,t/2,10,0,7),n.fill();n.fillStyle="#2a8aff";for(let i=0;i<8;i++)n.beginPath(),n.arc(i*e/8,t/2-50,7,0,7),n.fill(),n.beginPath(),n.arc(i*e/8,t/2+50,7,0,7),n.fill()})}),nebula:()=>Ie({roughness:.25,emissive:16777215,emissiveIntensity:.9,...Hn("nebula","#0a0420",(n,e,t)=>{["#ff7ad8","#7a5aff","#3ad1ff"].forEach(i=>{for(let s=0;s<14;s++){const r=n.createRadialGradient(0,0,0,0,0,50);r.addColorStop(0,i),r.addColorStop(1,"rgba(0,0,0,0)"),n.save(),n.translate(Be()*e,Be()*t),n.fillStyle=r,n.fillRect(-50,-50,100,100),n.restore()}}),n.fillStyle="#fff";for(let i=0;i<120;i++)n.fillRect(Be()*e,Be()*t,1.5,1.5)})}),rainbowstar:()=>Ie({roughness:.2,emissive:16777215,emissiveIntensity:.8,...Hn("rstar","#222",(n,e,t)=>{const i=n.createLinearGradient(0,0,e,0);["#ff4f4f","#ffb52e","#ffe14a","#5ad65a","#3fb7ff","#b05aff","#ff4f4f"].forEach((s,r)=>i.addColorStop(r/6,s)),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#fff";for(let s=0;s<24;s++)Yu(n,Be()*e,Be()*t,12,5)})}),treasure:()=>Ie({color:16765498,metalness:.9,roughness:.25,map:hl("treasure","#ffffff","#ffb52e",8,70)}),veteran:()=>Ie({roughness:.4,map:ul("veteran",["#1a3a8a","#ffd23a","#1a3a8a","#ffffff"],!1)}),combo:()=>Ie({roughness:.3,emissive:16777215,emissiveIntensity:.7,...Hn("combo","#3a0a00",(n,e,t)=>{n.fillStyle="#ff8a1a",n.font="bold 46px sans-serif",n.textAlign="center";for(let i=0;i<4;i++)n.fillText("×3",64+i*128,t/2+16)})})});function go(n){return(dc[n]||dc.classic)()}const ju=n=>n==="classic"||n==="ocean",Ei=[{id:"classic",name:"Classic",price:0,trail:16758062},{id:"ocean",name:"Ocean",price:60,trail:4175871},{id:"tennis",name:"Tennis",price:90,trail:14221130},{id:"cricket",name:"Cricket",price:100,trail:16730698},{id:"melon",name:"Melon",price:120,trail:7068762},{id:"beachball",name:"Beach Ball",price:140,trail:16747066},{id:"soccer",name:"Soccer",price:180,trail:16777215},{id:"smiley",name:"Smiley",price:190,trail:16769354},{id:"basket",name:"Basketball",price:200,trail:16747066},{id:"volley",name:"Volleyball",price:210,trail:3836671},{id:"bowling",name:"Bowling",price:220,trail:4877055},{id:"eightball",name:"8-Ball",price:240,trail:16777215},{id:"candy",name:"Candy Swirl",price:250,trail:16743112},{id:"lava",name:"Lava",price:260,trail:16734751},{id:"polka",name:"Polka Dots",price:270,trail:16734858},{id:"donut",name:"Donut",price:280,trail:16751317},{id:"ladybug",name:"Ladybug",price:290,trail:16726586},{id:"icy",name:"Ice",price:300,trail:12580095},{id:"cookie",name:"Cookie",price:310,trail:14196826},{id:"zebra",name:"Zebra",price:320,trail:16777215},{id:"checker",name:"Checker",price:330,trail:16777215},{id:"galaxy",name:"Galaxy",price:340,trail:11893759},{id:"camo",name:"Camo",price:350,trail:8034890},{id:"jelly",name:"Jelly",price:360,trail:7012234},{id:"moon",name:"Moon",price:380,trail:14673134},{id:"earth",name:"Earth",price:400,trail:4895743},{id:"pumpkin",name:"Pumpkin",price:400,trail:16747034},{id:"bubble",name:"Bubble",price:420,trail:13168895},{id:"marble",name:"Glass Marble",price:440,trail:5951999},{id:"gold",name:"Gold",price:450,trail:16769126},{id:"disco",name:"Disco",price:450,trail:16732120},{id:"copper",name:"Copper",price:480,trail:16751194},{id:"bd",name:"Bangladesh",price:500,trail:42577},{id:"rainbow",name:"Rainbow",price:500,trail:16731983},{id:"sunball",name:"Sun",price:550,trail:16762938},{id:"neon",name:"Neon",price:600,trail:3143679},{id:"diamond",name:"Diamond",price:1e3,trail:13170431},{id:"crystal",name:"Crystal",price:1100,trail:12614655},{id:"fire",name:"Fire",price:1200,trail:16738816},{id:"cyber",name:"Cyber",price:1300,trail:3145626},{id:"robot",name:"Robot",price:1500,trail:10137800},{id:"plasma",name:"Plasma",price:2e3,trail:16732120},{id:"dragonscale",name:"Dragon Scale",price:3e3,trail:3866506,legendary:!0},{id:"aurora",name:"Aurora",price:3500,trail:5963720,legendary:!0},{id:"royal",name:"Royal Purple",price:4e3,trail:11557631,legendary:!0},{id:"kingdiamond",name:"Diamond King",price:5e3,trail:13170431,legendary:!0},{id:"blackhole",name:"Black Hole",price:6e3,trail:10115839,legendary:!0},{id:"phoenixfire",name:"Phoenix Flame",price:7e3,trail:16734746,legendary:!0},{id:"thunder",name:"Thunder God",price:7500,trail:8050943,legendary:!0},{id:"goldcrown",name:"Golden Crown",price:8e3,trail:16765498,legendary:!0},{id:"nebula",name:"Nebula",price:9e3,trail:16743128,legendary:!0},{id:"rainbowstar",name:"Rainbow Star",price:1e4,trail:16777215,legendary:!0},{id:"champion",name:"Champion",price:0,rare:"boss1",trail:16765498},{id:"phoenix",name:"Phoenix",price:0,rare:"boss5",trail:16726554},{id:"streak",name:"Lucky Seven",price:0,rare:"streak7",trail:4906624},{id:"starball",name:"Superstar",price:0,rare:"star",trail:16773754},{id:"comet",name:"Comet",price:0,rare:"endless",trail:9099519},{id:"treasure",name:"Treasure",price:0,rare:"chests",trail:16765498},{id:"veteran",name:"Veteran",price:0,rare:"level20",trail:5951999},{id:"combo",name:"Combo Master",price:0,rare:"combo",trail:16747034}],Hi=[{id:"basic",name:"Classic",price:0,mode:"ribbon",look:"ball"},{id:"rainbow",name:"Rainbow",price:150,mode:"ribbon",look:"rainbow"},{id:"firetrail",name:"Fire",price:200,mode:"ribbon",look:"fire",spark:16742938},{id:"frost",name:"Frost",price:200,mode:"ribbon",look:"ice",spark:12580095},{id:"oceantrail",name:"Ocean",price:220,mode:"ribbon",look:"ocean"},{id:"toxic",name:"Toxic",price:240,mode:"ribbon",look:"toxic",spark:8060730},{id:"goldtrail",name:"Gold",price:250,mode:"ribbon",look:"gold",spark:16765498},{id:"sunset",name:"Sunset",price:260,mode:"ribbon",look:"sunset"},{id:"candytrail",name:"Candy",price:280,mode:"ribbon",look:"candy"},{id:"bdtrail",name:"Bangladesh",price:300,mode:"ribbon",look:"bd"},{id:"neontrail",name:"Neon",price:300,mode:"ribbon",look:"neon"},{id:"galaxytrail",name:"Galaxy",price:320,mode:"ribbon",look:"galaxy",spark:11565823},{id:"stars",name:"Stars",price:300,mode:"emoji",emoji:"⭐"},{id:"hearts",name:"Hearts",price:300,mode:"emoji",emoji:"❤️"},{id:"bubbles",name:"Bubbles",price:350,mode:"emoji",emoji:"🫧"},{id:"notes",name:"Music",price:400,mode:"emoji",emoji:"🎵"},{id:"snowflakes",name:"Snowflakes",price:420,mode:"emoji",emoji:"❄️"},{id:"petals",name:"Petals",price:450,mode:"emoji",emoji:"🌸"},{id:"coinsTrail",name:"Coins",price:600,mode:"emoji",emoji:"🪙"},{id:"lightning",name:"Lightning",price:800,mode:"spark",spark:8050943},{id:"diamonds",name:"Diamonds",price:1500,mode:"emoji",emoji:"💎"},{id:"butterflies",name:"Butterflies",price:2e3,mode:"emoji",emoji:"🦋"},{id:"money",name:"Money Rain",price:3e3,mode:"emoji",emoji:"💸"},{id:"cometTrail",name:"Comet",price:4e3,mode:"emoji",emoji:"🌠",spark:9099519},{id:"dragonfire",name:"Dragon Fire",price:5e3,mode:"emoji",emoji:"🔥",spark:16734746}],_o=[{id:"eyes_cute",slot:"eyes",name:"Cute eyes",price:80,icon:"🥺"},{id:"eyes_angry",slot:"eyes",name:"Angry eyes",price:120,icon:"😠"},{id:"eyes_sleepy",slot:"eyes",name:"Sleepy eyes",price:120,icon:"😴"},{id:"eyes_wink",slot:"eyes",name:"Wink",price:150,icon:"😉"},{id:"eyes_cool",slot:"eyes",name:"Cool eyes",price:180,icon:"😏"},{id:"eyes_star",slot:"eyes",name:"Star eyes",price:200,icon:"🤩"},{id:"eyes_heart",slot:"eyes",name:"Heart eyes",price:250,icon:"😍"},{id:"eyes_robot",slot:"eyes",name:"Robot visor",price:600,icon:"🤖"},{id:"hat_cap",slot:"hat",name:"Cap",price:180,icon:"🧢",emojiHat:!0},{id:"hat_bow",slot:"hat",name:"Bow",price:200,icon:"🎀",emojiHat:!0},{id:"hat_flower",slot:"hat",name:"Flower",price:220,icon:"🌼",emojiHat:!0},{id:"hat_top",slot:"hat",name:"Top hat",price:250,icon:"🎩",emojiHat:!0},{id:"hat_sun",slot:"hat",name:"Sun hat",price:280,icon:"👒",emojiHat:!0},{id:"hat_grad",slot:"hat",name:"Graduate",price:300,icon:"🎓",emojiHat:!0},{id:"hat_helmet",slot:"hat",name:"Helmet",price:320,icon:"🪖",emojiHat:!0},{id:"hat_phones",slot:"hat",name:"Headphones",price:350,icon:"🎧",emojiHat:!0},{id:"hat_horns",slot:"hat",name:"Devil horns",price:400,icon:"😈"},{id:"hat_crown",slot:"hat",name:"Crown",price:600,icon:"👑",emojiHat:!0},{id:"hat_halo",slot:"hat",name:"Halo",price:1500,icon:"😇"},{id:"hat_diamond",slot:"hat",name:"Diamond crown",price:4e3,icon:"💎"},{id:"face_blush",slot:"face",name:"Blush",price:100,icon:"☺️"},{id:"face_stache",slot:"face",name:"Mustache",price:140,icon:"🥸"},{id:"face_nerd",slot:"face",name:"Glasses",price:160,icon:"🤓"},{id:"face_shades",slot:"face",name:"Sunglasses",price:220,icon:"😎"},{id:"face_beard",slot:"face",name:"Beard",price:260,icon:"🧔"},{id:"face_monocle",slot:"face",name:"Monocle",price:500,icon:"🧐"},{id:"back_cape",slot:"back",name:"Hero cape",price:1200,icon:"🦸"},{id:"back_jet",slot:"back",name:"Jetpack",price:2500,icon:"🚀"},{id:"back_wings",slot:"back",name:"Angel wings",price:3500,icon:"🪽"},{id:"eyes_laser",slot:"eyes",name:"Laser eyes",price:900,icon:"🔴"}],xo=[{id:"pet_chick",name:"Chick",price:800,icon:"🐤"},{id:"pet_cat",name:"Cat",price:1e3,icon:"🐱"},{id:"pet_dog",name:"Puppy",price:1e3,icon:"🐶"},{id:"pet_penguin",name:"Penguin",price:1200,icon:"🐧"},{id:"pet_fly",name:"Butterfly",price:1300,icon:"🦋"},{id:"pet_panda",name:"Panda",price:1500,icon:"🐼"},{id:"pet_fox",name:"Fox",price:1500,icon:"🦊"},{id:"pet_dragon",name:"Dragon",price:2e3,icon:"🐲"},{id:"pet_unicorn",name:"Unicorn",price:3e3,icon:"🦄"},{id:"pet_robot",name:"Robo Buddy",price:3500,icon:"🤖"},{id:"pet_owl",name:"Magic Owl",price:4e3,icon:"🦉"},{id:"pet_golddragon",name:"Golden Dragon",price:6e3,icon:"🐉"}],ey=[{id:"shield",costs:[100,250,500,1e3,2e3]},{id:"magnet",costs:[100,250,500,1e3,2e3]},{id:"speed",costs:[100,250,500,1e3,2e3]},{id:"double",costs:[150,400,900]},{id:"combo",costs:[300,800,2e3]},{id:"lives",costs:[800,2e3,5e3]},{id:"coinValue",costs:[1e3,2500,8e3]},{id:"freeShield",costs:[6e3]}],Qa=n=>{const e=T.upgrades;return{speed:4+e.speed,shield:10+3*e.shield,magnet:8+2*e.magnet,double:8+3*(e.double||0),slow:5,ghost:5,x2:10,star:6,fly:4,coinrain:0}[n]},ty=()=>6+.6*T.upgrades.magnet,kr=()=>[1,1.5,2,3][T.upgrades.coinValue||0],Ku=()=>1+.3*(T.upgrades.combo||0),Sn={startShield:150,skip:200,mystery:300,spin:50,legendPack:15e3},ni={ball:"aurora",trail:"cometTrail",pet:"pet_golddragon"},uc=[50,75,100,150,200,300,500],zi=[{type:"coins",n:20,w:22,label:"20"},{type:"coins",n:50,w:20,label:"50"},{type:"coins",n:100,w:14,label:"100"},{type:"ticket",n:1,w:12,label:"🎟️"},{type:"coins",n:200,w:8,label:"200"},{type:"box",n:1,w:8,label:"📦"},{type:"shield",n:1,w:12,label:"🛡️"},{type:"coins",n:500,w:4,label:"500"}],ny=n=>{const e=T.stats;return{boss1:e.bosses>=1,boss5:e.bosses>=5,streak7:T.daily.best>=7,star:e.threeStars>=30,endless:e.endlessBest>=2e3,chests:(e.chests||0)>=20,level20:(T.profile?.level||1)>=20,combo:(e.bestCombo||0)>=30}[n]};function vo(){const n=[];for(const e of Ei)e.rare&&ny(e.rare)&&!T.owned.ball.includes(e.id)&&(T.owned.ball.push(e.id),n.push(e));return n}const Nd=n=>Ei.find(e=>e.id===n)||Ei[0],Zu=n=>Hi.find(e=>e.id===n)||Hi[0],Wc=n=>_o.find(e=>e.id===n),Fd=n=>xo.find(e=>e.id===n),iy=[{id:"coins",targets:[100,200,350],reward:[60,100,150]},{id:"levels",targets:[2,3,5],reward:[60,100,150]},{id:"jumps",targets:[30,60,100],reward:[50,80,120]},{id:"power",targets:[3,5,8],reward:[60,90,130]},{id:"nodeath",targets:[1,2,3],reward:[80,130,180]},{id:"endless",targets:[400,800,1500],reward:[70,110,160]},{id:"stars3",targets:[1,2,3],reward:[80,120,170]},{id:"combo",targets:[10,20,30],reward:[70,110,160]},{id:"chest",targets:[1,2,3],reward:[80,130,200]},{id:"boss",targets:[1,1,2],reward:[120,120,250]}];function Xc(){const n=xn();if(T.missions.date===n&&T.missions.list.length>=5)return;let e=Iu(n);const t=()=>(e=e*1103515245+12345>>>0)/4294967296,i=[...iy],s=[];for(;s.length<5;){const r=i.splice(Math.floor(t()*i.length),1)[0],a=Math.floor(t()*3);s.push({id:r.id,target:r.targets[a],reward:r.reward[a],progress:0,claimed:!1})}T.missions={date:n,list:s},at()}function On(n,e=1){Xc();for(const t of T.missions.list)t.claimed||t.id!==n||(t.progress=n==="endless"||n==="combo"?Math.max(t.progress,e):Math.min(t.target,t.progress+e))}const sn=(n,e,t,i,s)=>i.map((r,a)=>({id:`${n}${a}`,key:e,n:r,stat:t,reward:s[a]})),an=()=>T.stats,Ju=[...sn("coins","a_coins",()=>an().coins,[500,2500,1e4,25e3,6e4,15e4],[100,250,500,900,1500,3e3]),...sn("levels","a_levels",()=>an().levels,[10,30,60,100,150],[100,250,500,900,2e3]),...sn("stars","a_stars",()=>an().threeStars,[10,30,60,100,150],[150,300,600,1e3,2500]),...sn("boss","a_bosses",()=>an().bosses,[1,5,10,18,25],[150,400,800,1500,3e3]),...sn("endless","a_endless",()=>an().endlessBest,[500,1500,3e3,6e3,1e4],[100,300,600,1200,2500]),...sn("jumps","a_jumps",()=>an().jumps,[300,1500,5e3,15e3],[100,300,700,1500]),...sn("worlds","a_worlds",()=>T.worlds.length,[4,8,14,20,25],[200,500,1e3,2e3,5e3]),...sn("balls","a_balls",()=>T.owned.ball.length,[5,15,30,45,60],[100,300,700,1500,4e3]),...sn("trails","a_trails",()=>T.owned.trail.length,[3,10,25],[100,400,1500]),...sn("pets","a_pets",()=>T.owned.pet.length,[1,5,12],[150,500,2e3]),...sn("streak","a_streak",()=>T.daily.best,[3,7,14,30],[100,250,600,1500]),...sn("perfect","a_nodeath",()=>an().nodeath,[5,20,50,100],[150,400,900,2e3]),...sn("chests","a_chests",()=>an().chests||0,[1,10,40,100],[100,300,800,2e3]),...sn("combo","a_combo",()=>an().bestCombo||0,[10,25,50],[100,300,800]),...sn("plevel","a_plevel",()=>T.profile.level,[5,10,20,35,50],[200,400,800,1500,3e3]),...sn("power","a_power",()=>an().powerups,[25,100,300],[100,300,800])],eo=n=>100+40*n;function sy(n){const e=T.profile,t=[];for(e.xp+=n;e.xp>=eo(e.level);)e.xp-=eo(e.level),e.level++,t.push(e.level),T.coins+=25*e.level;return t.length&&(vo(),at()),t}const hc=[{id:"rookie",key:"ti_rookie",ok:()=>!0},{id:"roller",key:"ti_roller",ok:()=>an().levels>=10},{id:"coinking",key:"ti_coinking",ok:()=>an().coins>=5e3},{id:"jumper",key:"ti_jumper",ok:()=>an().jumps>=1500},{id:"hunter",key:"ti_hunter",ok:()=>an().bosses>=5},{id:"runner",key:"ti_runner",ok:()=>an().endlessBest>=2e3},{id:"explorer",key:"ti_explorer",ok:()=>T.worlds.length>=10},{id:"collector",key:"ti_collector",ok:()=>T.owned.ball.length>=20},{id:"treasure",key:"ti_treasure",ok:()=>(an().chests||0)>=20},{id:"legend",key:"ti_legend",ok:()=>T.profile.level>=40}],pl=[{id:"none",lvl:1,css:"rgba(255,255,255,.35)"},{id:"silver",lvl:5,css:"linear-gradient(135deg,#f4f4f4,#9aa4b0,#f4f4f4)"},{id:"gold",lvl:10,css:"linear-gradient(135deg,#fff3b0,#ffb52e,#c87a00)"},{id:"fire",lvl:20,css:"linear-gradient(135deg,#ffe14a,#ff5a1a,#a81a00)"},{id:"ocean",lvl:25,css:"linear-gradient(135deg,#bff4ff,#3fb7ff,#1a4aa8)"},{id:"rainbow",lvl:30,css:"conic-gradient(#ff4f4f,#ffe14a,#5ad65a,#3fb7ff,#b05aff,#ff4f4f)"},{id:"galaxy",lvl:40,css:"conic-gradient(#1a0b3a,#b07aff,#3fb7ff,#ff7ad8,#1a0b3a)"}];function ry(){Xc();let n=T.missions.list.filter(e=>!e.claimed&&e.progress>=e.target).length;return n+=Ju.filter(e=>!T.achievements[e.id]&&e.stat()>=e.n).length,n}const Qu=()=>{const n=new Date;return n.setDate(n.getDate()-1),xn(n)},Ui=()=>T.daily.last!==xn();function ay(){return((T.daily.last===Qu()?T.daily.streak+1:T.daily.last===xn()?T.daily.streak:1)-1)%7+1}function oy(){if(!Ui())return null;const n=T.daily.last===Qu()?T.daily.streak+1:1,e=(n-1)%7+1,t=uc[e-1];T.daily={last:xn(),streak:n,best:Math.max(T.daily.best||0,n)},T.coins+=t;let i=null;return e===7&&(i=qc(!0)),vo(),at(),{coins:t,day:e,box:i}}const fs=()=>T.spin.last!==xn();function ly(){const n=zi.reduce((i,s)=>i+s.w,0);let e=Math.random()*n,t=0;for(let i=0;i<zi.length;i++)if(e-=zi[i].w,e<=0){t=i;break}return t}function cy(n){if(n.type==="coins")T.coins+=n.n;else if(n.type==="ticket")T.items.tickets+=n.n;else if(n.type==="shield")T.items.startShield+=n.n;else if(n.type==="box")return qc(!0);return at(),null}function qc(n=!1){const e=[...Ei.filter(i=>!i.rare&&i.price&&i.price<=1500&&!T.owned.ball.includes(i.id)).map(i=>({cat:"ball",item:i})),...Hi.filter(i=>i.price&&!T.owned.trail.includes(i.id)).map(i=>({cat:"trail",item:i})),..._o.filter(i=>!T.owned.style.includes(i.id)).map(i=>({cat:"style",item:i})),...xo.filter(i=>i.price<=1300&&!T.owned.pet.includes(i.id)).map(i=>({cat:"pet",item:i}))];if(!e.length)return T.coins+=300,at(),{cat:"coins",n:300};const t=e[Math.floor(Math.random()*e.length)];return T.owned[t.cat].push(t.item.id),at(),t}function fy(){const n=[...Ei.filter(t=>!t.rare&&t.price>=200&&!T.owned.ball.includes(t.id)).map(t=>({cat:"ball",item:t})),...Hi.filter(t=>t.price>=200&&!T.owned.trail.includes(t.id)).map(t=>({cat:"trail",item:t}))];if(!n.length)return null;const e=n[Iu()%n.length];return{...e,price:Math.round(e.item.price*.7/10)*10}}const oi=n=>T.worlds.includes(n)||Qt.find(e=>e.id===n)?.price===0,Ha=()=>T.owned.ball.includes(ni.ball)&&T.owned.trail.includes(ni.trail)&&T.owned.pet.includes(ni.pet);function dy(){if(Ha()||T.coins<Sn.legendPack)return!1;T.coins-=Sn.legendPack;for(const[n,e]of[["ball",ni.ball],["trail",ni.trail],["pet",ni.pet]])T.owned[n].includes(e)||T.owned[n].push(e);return Object.assign(T.equip,{ball:ni.ball,trail:ni.trail,pet:ni.pet}),at(),!0}function uy(){return[...Ei.filter(e=>!e.rare&&e.price&&!T.owned.ball.includes(e.id)),...Hi.filter(e=>e.price&&!T.owned.trail.includes(e.id))].some(e=>e.price<=T.coins&&!T.seen[e.id])}function hy(){for(const n of[...Ei,...Hi])n.price<=T.coins&&(T.seen[n.id]=!0);at()}const Od={en:{play:"PLAY",levels:"LEVELS",shop:"SHOP",settings:"SETTINGS",endless:"ENDLESS",missions:"MISSIONS",back:"◀ BACK",offline:"3D OFFLINE GAME",paused:"PAUSED",resume:"RESUME",restart:"RESTART LEVEL",mainMenu:"MAIN MENU",levelComplete:"LEVEL COMPLETE!",bossDefeated:"BOSS DEFEATED!",nextLevel:"NEXT LEVEL",playAgain:"PLAY AGAIN",share:"📤 SHARE",outOfLives:"OUT OF LIVES",tryAgain:"TRY AGAIN",dontGiveUp:"Don't give up!",keepCoins:"You keep {n} coins.",continueTicket:"🎟️ CONTINUE ({n} left)",continueCoins:"CONTINUE · {n}",skipLevel:"⏭️ SKIP LEVEL ({n})",level:"LEVEL {n}",bossLevel:"👑 BOSS LEVEL",lv:"LV",checkpoint:"🚩 CHECKPOINT",livesLeft:"{n} LIVES LEFT",lastLife:"LAST LIFE!",shieldSaved:"🛡️ SHIELD SAVED YOU!",newRecord:"🏅 NEW RECORD!",time:"Time {t}s",best:"Best {t}s",coinsGained:"+{n} coins ({c}/{t} collected)",allDone:"World complete! +{n} coins",tapStart:"Tap to start",tutSteer:"<b>Drag left / right</b> to steer",tutJump:"<b>Tap</b> to jump",p_speed:"⚡ SPEED",p_shield:"🛡️ SHIELD",p_magnet:"🧲 MAGNET",p_double:"🪽 DOUBLE JUMP",p_slow:"🐢 SLOW-MO",p_ghost:"👻 GHOST",p_x2:"✖️2 COINS",world:"WORLD",locked:"LOCKED",buyWorld:"Unlock {w}",boss:"BOSS",orFinish:"Finish level 6 of {w} to open it free, or unlock now:",worldOpened:"New world opened!",adDouble:"▶ ×2 COINS (video)",adContinue:"▶ CONTINUE (video)",adCoins:"📺 Free coins",adCoinsSub:"Watch a video · {n} left today",adGift:"📺 Double today's gift",adGiftSub:"Watch a video for +{n}",adSpin:"▶ EXTRA SPIN (video)",adWatch:"▶ WATCH",adNotReady:"Video not ready, try again soon",adThanks:"Thanks for watching!",t_balls:"BALLS",t_worlds:"WORLDS",t_trails:"TRAILS",t_style:"STYLE",t_upgrades:"UPGRADES",t_special:"SPECIAL",equip:"EQUIP",equipped:"EQUIPPED",remove:"REMOVE",owned:"OWNED",max:"MAX",rare:"RARE",offer:"🔥 TODAY'S OFFER",offerEnds:"ends in {t}",new:"NEW",notEnough:"Not enough coins",bought:"Unlocked!",eyes:"Eyes",hats:"Hats",face:"Face",pets:"Pets",u_shield:"🛡️ Shield time",u_magnet:"🧲 Magnet power",u_speed:"⚡ Speed boost time",u_lives:"❤️ Extra life",u_coinValue:"🪙 Coin value",dailyGift:"🎁 DAILY GIFT",claim:"CLAIM",claimed:"CLAIMED",dayN:"Day {n}",comeBack:"Come back tomorrow!",spin:"🎡 LUCKY SPIN",spinFree:"FREE SPIN",spinCost:"SPIN · {n}",mystery:"📦 MYSTERY BOX",tickets:"🎟️ Continue tickets ×3",startShield:"🛡️ Start shield ×3",skipTicket:"⏭️ Level skip",youHave:"You have {n}",youWon:"YOU WON!",ok:"OK",reward:"REWARD",rareHow:"How to get: {h}",rare_boss1:"Beat any boss",rare_boss5:"Beat 5 bosses",rare_streak7:"7-day gift streak",rare_star:"3 stars on 30 levels",rare_endless:"Endless 2000 m",endlessTitle:"ENDLESS RUN",bestDist:"Best: {n} m",chooseWorld:"Choose a world",start:"START",distance:"{n} m",newBest:"🏅 NEW BEST!",runOver:"RUN OVER",t_daily:"DAILY",t_achieve:"ACHIEVEMENTS",resetIn:"New missions in {t}",m_coins:"Collect {n} coins",m_levels:"Complete {n} levels",m_jumps:"Jump {n} times",m_power:"Pick up {n} power-ups",m_nodeath:"Finish {n} levels without losing a life",m_endless:"Run {n} m in Endless",m_stars3:"Get 3 stars {n} times",a_coins:"Collect {n} coins in total",a_levels:"Complete {n} levels",a_stars:"Get 3 stars on {n} levels",a_bosses:"Defeat {n} bosses",a_endless:"Run {n} m in Endless",a_jumps:"Jump {n} times",a_worlds:"Own {n} worlds",a_balls:"Own {n} balls",a_streak:"Daily gift streak of {n}",a_nodeath:"{n} perfect levels (no life lost)",s_sound:"SOUND",s_controls:"CONTROLS",s_graphics:"GRAPHICS",s_language:"LANGUAGE",s_more:"MORE ▾",s_less:"LESS ▴",music:"🎵 Music",sfx:"🔊 Sound effects",musicVol:"Music volume",sfxVol:"Effects volume",vibe:"📳 Vibration",vibeStrength:"Vibration strength",controls:"🎮 Controls",sens:"Drag sensitivity",jumpBy:"Jump with",difficultyLbl:"🎯 Difficulty",quality:"✨ Graphics",fps:"Frame rate",camera:"🎥 Camera",language:"🌐 Language",shadows:"Shadows",trailFx:"Ball trail",particles:"Sparkles & particles",shake:"Screen shake",showFps:"Show FPS",battery:"🔋 Battery saver",bigText:"Bigger text",stats:"📊 STATISTICS",st_time:"Play time",st_coins:"Coins collected",st_jumps:"Jumps",st_falls:"Falls",st_levels:"Levels completed",st_bosses:"Bosses defeated",st_endless:"Best endless run",howTo:"❓ How to play",tutorialAgain:"🔁 Show tutorial again",rate:"⭐ Rate the game",shareGame:"📤 Share with friends",contact:"✉️ Report a problem",privacy:"🔒 Privacy policy",resetProgress:"⚠️ Reset progress",resetConfirm:"Tap again to ERASE everything",resetDone:"Progress reset",credits:"Made by Ariful Islam · v{v}",on:"ON",off:"OFF",drag:"DRAG",joystick:"JOYSTICK",tap:"TAP",swipe:"SWIPE",button:"BUTTON",easy:"EASY",normal:"NORMAL",hard:"HARD",low:"LOW",medium:"MEDIUM",high:"HIGH",auto:"AUTO",near:"NEAR",far:"FAR",light:"LIGHT",strong:"STRONG",howToText:"<p>🟠 The ball rolls by itself. <b>Drag</b> left/right to steer, <b>tap</b> or swipe up to jump.</p><p>🪙 Collect coins and the 💎 gem at the end. More coins = more ⭐ stars.</p><p>🚩 Checkpoints save your place. You have ❤️ 3 lives.</p><p>⚡ Speed · 🛡️ Shield · 🧲 Magnet · 🪽 Double jump · 🐢 Slow-mo · 👻 Ghost · ✖️2 Coins · 🌟 Super star · 🎈 Fly · 🪙 Coin rain</p><p>🔥 Grab coins quickly for a COMBO. 🧰 Each level hides one treasure chest up high. 🚪 Roll through ×2 / ×3 / ×5 gates at the finish.</p><p>🟢 Jump pads launch you high. 🟡 Arrows give a speed boost.</p><p>⚠️ Watch out: bumpers, saws, spikes, sweepers, walls, crushers, cannons, hammers, boulders, lasers, crumbling tiles, wind and meteors (boss levels).</p><p>🛒 Spend coins on balls, worlds, trails, hats, pets and upgrades.</p>",tips:["Tip: a Shield blocks one hit, even a meteor!","Tip: tap with a second finger to jump while steering.","Tip: 3 stars need 80% of coins and no lives lost.","Tip: Lasers turn off and on, wait or jump over them.","Tip: Crumbling tiles fall soon after you touch them. Keep moving!","Tip: Upgrades make power-ups last longer.","Tip: The daily gift gets bigger every day in a row.","Tip: In space you can jump much higher.","Tip: Pets collect coins near them for you."],helpShield:"🛡️ A free shield to help you!",levelUp:"⭐ PROFILE LEVEL {n}!",combo:"🔥 COMBO ×{n}",chestFound:"🧰 TREASURE! +{n}",hintJump:"👆 TAP TO JUMP!",hintDodge:"↔️ DRAG TO DODGE!",hintPower:"⭐ GRAB THE POWER-UP!",p_star:"🌟 SUPER STAR",p_fly:"🎈 FLY",p_coinrain:"🪙 COIN RAIN",u_double:"🪽 Double jump time",u_combo:"🔥 Combo window",u_freeShield:"🛡️ Free shield every level",a_trails:"Own {n} trails",a_pets:"Own {n} pets",a_chests:"Find {n} treasure chests",a_combo:"Reach a {n} coin combo",a_plevel:"Reach profile level {n}",a_power:"Pick up {n} power-ups",m_combo:"Reach a {n} coin combo",m_chest:"Find {n} treasure chests",m_boss:"Defeat {n} boss",rare_chests:"Find 20 treasure chests",rare_level20:"Reach profile level 20",rare_combo:"Reach a 30 coin combo",slow:"SLOW",fast:"FAST",ballSpeed:"⚡ Ball speed",backSlot:"Back",legendary:"LEGENDARY",legendPack:"🏆 LEGEND PACK",legendPackSub:"Aurora ball + Comet trail + Golden Dragon pet",gateBonus:"Bonus gate ×{n}!",bestComboTxt:"Best combo: {n}",profile:"PROFILE",yourName:"Your name",namePh:"Type your name",title:"Title",frame:"Frame",xp:"XP {a} / {b}",records:"🏅 RECORDS",collection:"🎒 COLLECTION",r_combo:"Best combo",r_endless:"Best endless run",r_streak:"Longest daily streak",r_chests:"Chests found",r_levels:"Levels completed",r_plays:"Favourite world",c_balls:"Balls",c_trails:"Trails",c_style:"Style items",c_pets:"Pets",c_worlds:"Worlds",shareProfile:"📤 SHARE PROFILE",locked:"LOCKED",unlockAt:"Level {n}",ti_rookie:"New Roller",ti_roller:"Island Roller",ti_coinking:"Coin King",ti_jumper:"Sky Jumper",ti_hunter:"Boss Hunter",ti_runner:"Endless Runner",ti_explorer:"World Explorer",ti_collector:"Collector",ti_treasure:"Treasure Hunter",ti_legend:"Legend",profileShare:"🟠 {name} · LV {lvl} · {title} — {lv} levels, {coins} coins, best run {run} m in Marblo: Island Roll!",loading:"Loading…",shareText:"I am playing Marblo: Island Roll! 🟠 Can you beat my score of {n}?"},bn:{play:"খেলুন",levels:"লেভেল",shop:"দোকান",settings:"সেটিংস",endless:"অসীম দৌড়",missions:"মিশন",back:"◀ ফিরে যান",offline:"৩ডি অফলাইন গেম",paused:"থামানো আছে",resume:"চালিয়ে যান",restart:"আবার শুরু",mainMenu:"মূল মেনু",levelComplete:"লেভেল শেষ!",bossDefeated:"বস হেরে গেছে!",nextLevel:"পরের লেভেল",playAgain:"আবার খেলুন",share:"📤 শেয়ার",outOfLives:"জীবন শেষ",tryAgain:"আবার চেষ্টা",dontGiveUp:"হাল ছাড়বেন না!",keepCoins:"{n}টা কয়েন আপনার থাকছে।",continueTicket:"🎟️ চালিয়ে যান ({n}টা আছে)",continueCoins:"চালিয়ে যান · {n}",skipLevel:"⏭️ লেভেল বাদ দিন ({n})",level:"লেভেল {n}",bossLevel:"👑 বস লেভেল",lv:"লেভেল",checkpoint:"🚩 চেকপয়েন্ট",livesLeft:"{n}টা জীবন বাকি",lastLife:"শেষ জীবন!",shieldSaved:"🛡️ শিল্ড বাঁচিয়ে দিল!",newRecord:"🏅 নতুন রেকর্ড!",time:"সময় {t} সে.",best:"সেরা {t} সে.",coinsGained:"+{n} কয়েন ({c}/{t} ধরেছেন)",allDone:"জগৎ শেষ! +{n} কয়েন",tapStart:"শুরু করতে ট্যাপ করুন",tutSteer:"<b>আঙুল ডানে-বামে টানুন</b> বল সরাতে",tutJump:"<b>ট্যাপ করুন</b> লাফ দিতে",p_speed:"⚡ গতি",p_shield:"🛡️ শিল্ড",p_magnet:"🧲 চুম্বক",p_double:"🪽 ডাবল লাফ",p_slow:"🐢 ধীর গতি",p_ghost:"👻 ভূত",p_x2:"✖️২ কয়েন",world:"জগৎ",locked:"বন্ধ",buyWorld:"{w} খুলুন",boss:"বস",orFinish:"{w}-এর ৬ নম্বর লেভেল শেষ করলে ফ্রিতে খুলবে, অথবা এখনই খুলুন:",worldOpened:"নতুন জগৎ খুলে গেছে!",adDouble:"▶ কয়েন ×২ (ভিডিও)",adContinue:"▶ চালিয়ে যান (ভিডিও)",adCoins:"📺 ফ্রি কয়েন",adCoinsSub:"ভিডিও দেখুন · আজ আর {n}বার",adGift:"📺 আজকের উপহার দ্বিগুণ",adGiftSub:"ভিডিও দেখে +{n}",adSpin:"▶ বাড়তি স্পিন (ভিডিও)",adWatch:"▶ দেখুন",adNotReady:"ভিডিও এখনো তৈরি নয়, একটু পরে চেষ্টা করুন",adThanks:"দেখার জন্য ধন্যবাদ!",t_balls:"বল",t_worlds:"জগৎ",t_trails:"লেজ",t_style:"সাজ",t_upgrades:"আপগ্রেড",t_special:"বিশেষ",equip:"লাগান",equipped:"লাগানো",remove:"খুলুন",owned:"কেনা",max:"সর্বোচ্চ",rare:"দুর্লভ",offer:"🔥 আজকের অফার",offerEnds:"শেষ হবে {t}",new:"নতুন",notEnough:"যথেষ্ট কয়েন নেই",bought:"খুলে গেছে!",eyes:"চোখ",hats:"টুপি",face:"মুখ",pets:"পোষা প্রাণী",u_shield:"🛡️ শিল্ডের সময়",u_magnet:"🧲 চুম্বকের শক্তি",u_speed:"⚡ গতির সময়",u_lives:"❤️ বাড়তি জীবন",u_coinValue:"🪙 কয়েনের মান",dailyGift:"🎁 দৈনিক উপহার",claim:"নিন",claimed:"নেওয়া হয়েছে",dayN:"দিন {n}",comeBack:"কাল আবার আসুন!",spin:"🎡 লাকি স্পিন",spinFree:"ফ্রি স্পিন",spinCost:"স্পিন · {n}",mystery:"📦 রহস্য বাক্স",tickets:"🎟️ চালিয়ে যাওয়ার টিকিট ×৩",startShield:"🛡️ শুরুতে শিল্ড ×৩",skipTicket:"⏭️ লেভেল বাদের টিকিট",youHave:"আছে {n}টা",youWon:"আপনি জিতেছেন!",ok:"ঠিক আছে",reward:"পুরস্কার",rareHow:"কীভাবে পাবেন: {h}",rare_boss1:"যেকোনো বস হারান",rare_boss5:"৫টা বস হারান",rare_streak7:"টানা ৭ দিন উপহার নিন",rare_star:"৩০টা লেভেলে ৩ স্টার",rare_endless:"অসীম দৌড়ে ২০০০ মি.",endlessTitle:"অসীম দৌড়",bestDist:"সেরা: {n} মি.",chooseWorld:"একটা জগৎ বাছুন",start:"শুরু",distance:"{n} মি.",newBest:"🏅 নতুন সেরা!",runOver:"দৌড় শেষ",t_daily:"দৈনিক",t_achieve:"অর্জন",resetIn:"নতুন মিশন {t} পরে",m_coins:"{n}টা কয়েন ধরুন",m_levels:"{n}টা লেভেল শেষ করুন",m_jumps:"{n} বার লাফ দিন",m_power:"{n}টা পাওয়ার-আপ নিন",m_nodeath:"জীবন না হারিয়ে {n}টা লেভেল শেষ করুন",m_endless:"অসীম দৌড়ে {n} মি. যান",m_stars3:"{n} বার ৩ স্টার পান",a_coins:"মোট {n}টা কয়েন ধরুন",a_levels:"{n}টা লেভেল শেষ করুন",a_stars:"{n}টা লেভেলে ৩ স্টার",a_bosses:"{n}টা বস হারান",a_endless:"অসীম দৌড়ে {n} মি.",a_jumps:"{n} বার লাফ দিন",a_worlds:"{n}টা জগতের মালিক হন",a_balls:"{n}টা বলের মালিক হন",a_streak:"টানা {n} দিন উপহার",a_nodeath:"{n}টা নিখুঁত লেভেল",s_sound:"শব্দ",s_controls:"কন্ট্রোল",s_graphics:"গ্রাফিক্স",s_language:"ভাষা",s_more:"আরো ▾",s_less:"কম ▴",music:"🎵 মিউজিক",sfx:"🔊 সাউন্ড ইফেক্ট",musicVol:"মিউজিকের ভলিউম",sfxVol:"ইফেক্টের ভলিউম",vibe:"📳 ভাইব্রেশন",vibeStrength:"ভাইব্রেশনের জোর",controls:"🎮 কন্ট্রোল",sens:"টানার সংবেদনশীলতা",jumpBy:"লাফ দেবেন",difficultyLbl:"🎯 কঠিনতা",quality:"✨ গ্রাফিক্স",fps:"ফ্রেম রেট",camera:"🎥 ক্যামেরা",language:"🌐 ভাষা",shadows:"ছায়া",trailFx:"বলের লেজ",particles:"ঝিকমিক ও পার্টিকেল",shake:"স্ক্রিন কাঁপা",showFps:"FPS দেখান",battery:"🔋 ব্যাটারি সেভার",bigText:"বড় লেখা",stats:"📊 পরিসংখ্যান",st_time:"খেলার সময়",st_coins:"মোট কয়েন",st_jumps:"লাফ",st_falls:"পড়ে যাওয়া",st_levels:"শেষ করা লেভেল",st_bosses:"হারানো বস",st_endless:"সেরা অসীম দৌড়",howTo:"❓ কীভাবে খেলবেন",tutorialAgain:"🔁 টিউটোরিয়াল আবার দেখুন",rate:"⭐ রেটিং দিন",shareGame:"📤 বন্ধুদের সাথে শেয়ার",contact:"✉️ সমস্যা জানান",privacy:"🔒 প্রাইভেসি পলিসি",resetProgress:"⚠️ সব প্রগ্রেস মুছুন",resetConfirm:"সব মুছতে আবার ট্যাপ করুন",resetDone:"প্রগ্রেস মুছে ফেলা হয়েছে",credits:"বানিয়েছেন আরিফুল ইসলাম · v{v}",on:"চালু",off:"বন্ধ",drag:"টানা",joystick:"জয়স্টিক",tap:"ট্যাপ",swipe:"সোয়াইপ",button:"বাটন",easy:"সহজ",normal:"সাধারণ",hard:"কঠিন",low:"কম",medium:"মাঝারি",high:"বেশি",auto:"অটো",near:"কাছে",far:"দূরে",light:"হালকা",strong:"জোরে",howToText:"<p>🟠 বল নিজেই গড়ায়। আঙুল <b>ডানে-বামে টানুন</b>, লাফ দিতে <b>ট্যাপ</b> করুন বা উপরে সোয়াইপ করুন।</p><p>🪙 কয়েন আর শেষে 💎 রত্ন ধরুন। বেশি কয়েন = বেশি ⭐ স্টার।</p><p>🚩 চেকপয়েন্ট আপনার জায়গা সেভ করে। ❤️ ৩টা জীবন আছে।</p><p>⚡ গতি · 🛡️ শিল্ড · 🧲 চুম্বক · 🪽 ডাবল লাফ · 🐢 ধীর গতি · 👻 ভূত · ✖️২ কয়েন · 🌟 সুপার স্টার · 🎈 উড়ে যাওয়া · 🪙 কয়েন বৃষ্টি</p><p>🔥 দ্রুত পরপর কয়েন ধরলে কম্বো। 🧰 প্রতি লেভেলে উঁচুতে একটা গুপ্তধনের সিন্দুক লুকানো। 🚪 শেষে ×২ / ×৩ / ×৫ গেটের ভেতর দিয়ে যান।</p><p>🟢 জাম্প প্যাড অনেক উঁচুতে ছুড়ে দেয়। 🟡 তীর চিহ্নে গতি বাড়ে।</p><p>⚠️ সাবধান: বাম্পার, করাত, কাঁটা, ঘুরন্ত দণ্ড, দেয়াল, চাপা দেওয়া ব্লক, কামান, হাতুড়ি, পাথর, লেজার, ভাঙা টাইল, বাতাস আর উল্কা (বস লেভেলে)।</p><p>🛒 কয়েন দিয়ে বল, জগৎ, লেজ, টুপি, পোষা প্রাণী আর আপগ্রেড কিনুন।</p>",tips:["টিপস: শিল্ড একটা আঘাত আটকায়, উল্কাও!","টিপস: বল সরানোর সময় অন্য আঙুলে ট্যাপ করে লাফ দিন।","টিপস: ৩ স্টারের জন্য ৮০% কয়েন আর কোনো জীবন না হারানো লাগবে।","টিপস: লেজার জ্বলে-নেভে, অপেক্ষা করুন বা লাফিয়ে পার হন।","টিপস: ভাঙা টাইল ছোঁয়ার একটু পরেই পড়ে যায়, থামবেন না!","টিপস: আপগ্রেড করলে পাওয়ার-আপ বেশিক্ষণ থাকে।","টিপস: টানা প্রতিদিন উপহার নিলে উপহার বড় হয়।","টিপস: মহাকাশে অনেক উঁচুতে লাফানো যায়।","টিপস: পোষা প্রাণী আশেপাশের কয়েন এনে দেয়।"],helpShield:"🛡️ সাহায্যের জন্য একটা ফ্রি শিল্ড!",levelUp:"⭐ প্রোফাইল লেভেল {n}!",combo:"🔥 কম্বো ×{n}",chestFound:"🧰 গুপ্তধন! +{n}",hintJump:"👆 লাফ দিতে ট্যাপ করুন!",hintDodge:"↔️ টেনে সরে যান!",hintPower:"⭐ পাওয়ার-আপটা নিন!",p_star:"🌟 সুপার স্টার",p_fly:"🎈 উড়ে যাওয়া",p_coinrain:"🪙 কয়েন বৃষ্টি",u_double:"🪽 ডাবল লাফের সময়",u_combo:"🔥 কম্বোর সময়",u_freeShield:"🛡️ প্রতি লেভেলে ফ্রি শিল্ড",a_trails:"{n}টা লেজের মালিক হন",a_pets:"{n}টা পোষা প্রাণীর মালিক হন",a_chests:"{n}টা গুপ্তধনের সিন্দুক খুঁজুন",a_combo:"{n} কয়েনের কম্বো করুন",a_plevel:"প্রোফাইল লেভেল {n}-এ পৌঁছান",a_power:"{n}টা পাওয়ার-আপ নিন",m_combo:"{n} কয়েনের কম্বো করুন",m_chest:"{n}টা গুপ্তধনের সিন্দুক খুঁজুন",m_boss:"{n}টা বস হারান",rare_chests:"২০টা গুপ্তধনের সিন্দুক খুঁজুন",rare_level20:"প্রোফাইল লেভেল ২০",rare_combo:"৩০ কয়েনের কম্বো",slow:"ধীর",fast:"দ্রুত",ballSpeed:"⚡ বলের গতি",backSlot:"পিঠে",legendary:"লেজেন্ডারি",legendPack:"🏆 লেজেন্ড প্যাক",legendPackSub:"অরোরা বল + ধূমকেতু লেজ + সোনালি ড্রাগন",gateBonus:"বোনাস গেট ×{n}!",bestComboTxt:"সেরা কম্বো: {n}",profile:"প্রোফাইল",yourName:"আপনার নাম",namePh:"নাম লিখুন",title:"উপাধি",frame:"ফ্রেম",xp:"XP {a} / {b}",records:"🏅 রেকর্ড",collection:"🎒 সংগ্রহ",r_combo:"সেরা কম্বো",r_endless:"সেরা অসীম দৌড়",r_streak:"সবচেয়ে লম্বা স্ট্রিক",r_chests:"পাওয়া সিন্দুক",r_levels:"শেষ করা লেভেল",r_plays:"প্রিয় জগৎ",c_balls:"বল",c_trails:"লেজ",c_style:"সাজ",c_pets:"পোষা প্রাণী",c_worlds:"জগৎ",shareProfile:"📤 প্রোফাইল শেয়ার",locked:"বন্ধ",unlockAt:"লেভেল {n}",ti_rookie:"নতুন খেলোয়াড়",ti_roller:"দ্বীপের গড়ানো",ti_coinking:"কয়েন রাজা",ti_jumper:"আকাশ লাফানো",ti_hunter:"বস শিকারি",ti_runner:"অসীম দৌড়বিদ",ti_explorer:"জগৎ ভ্রমণকারী",ti_collector:"সংগ্রাহক",ti_treasure:"গুপ্তধন শিকারি",ti_legend:"কিংবদন্তি",profileShare:"🟠 {name} · লেভেল {lvl} · {title} — Marblo: Island Roll-এ {lv}টা লেভেল, {coins} কয়েন, সেরা দৌড় {run} মি.!",loading:"লোড হচ্ছে…",shareText:"আমি Marblo: Island Roll খেলছি! 🟠 আমার {n} স্কোর ভাঙতে পারবেন?"}},$c=()=>T.settings.lang==="bn"?"bn":"en";function k(n,e={}){let t=Od[$c()][n]??Od.en[n]??n;if(typeof t=="string")for(const i in e)t=t.split(`{${i}}`).join(e[i]);return t}const vi=n=>n&&typeof n=="object"?n[$c()]||n.en:n;function eh(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=k(e.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(e=>{e.innerHTML=k(e.dataset.i18nHtml)}),document.documentElement.lang=$c()}const re=n=>document.getElementById(n);let ge=null;const py=["menu","levelsPanel","shopPanel","endlessPanel","missionsPanel","settingsPanel","howtoPanel","pausePanel","completePanel","gameoverPanel","profilePanel"];let as="menu",Va="menu";const kd=n=>"#"+n.toString(16).padStart(6,"0"),mn=n=>`<span class="coin-ico"></span>${n}`;function Ut(n){n&&Lv(),py.forEach(e=>re(e).classList.toggle("hidden",e!==n)),as=n,n!=="shopPanel"&&ge?.previewActive(!1)}const Ke=(n,e)=>(typeof n=="string"?re(n):n).addEventListener("click",()=>{ge.initAudio(),ge.sfx.click(),e()});let Bd=null;function dt(n,e=1300){const t=re("message");t.textContent=n,t.classList.remove("hidden"),t.style.animation="none",t.offsetWidth,t.style.animation="",clearTimeout(Bd),Bd=setTimeout(()=>t.classList.add("hidden"),e)}function Yc(n){Ut(null),re("hud").classList.remove("hidden"),re("hudLevel").textContent=n.endless?"♾️":`${n.boss?"👑 ":""}${k("lv")} ${n.lvl}`,re("progress").classList.toggle("hidden",!!n.endless),re("hudDist").classList.toggle("hidden",!n.endless),n.keep||(re("score").textContent=0,re("progressFill").style.width="0%",re("hudDist").textContent=k("distance",{n:0})),Kc(n.lives,n.max),re("powers").innerHTML="",re("controls").classList.toggle("hidden",T.settings.control!=="joystick"),re("jumpBtn2").classList.toggle("hidden",!(T.settings.control==="drag"&&T.settings.jump==="button"))}function jc(){re("hud").classList.add("hidden"),re("controls").classList.add("hidden"),re("jumpBtn2").classList.add("hidden")}function Kc(n,e){re("lives").textContent="❤️".repeat(Math.max(0,n))+"🤍".repeat(Math.max(0,e-n))}function my(n){re("score").textContent=n}function gy(n){re("progressFill").style.width=`${n*100}%`}function _y(n){re("hudDist").textContent=k("distance",{n})}function xy(n,e=0){re("powers").innerHTML=Object.keys(n).filter(i=>n[i]>.05).map(i=>`<span class="power">${k("p_"+i)} ${Math.ceil(n[i])}s</span>`).join("");const t=re("comboPill");t.classList.toggle("hidden",!e),e&&(t.textContent=`🔥 ×${e}`)}function vy(n){const e=re("fps");e.classList.toggle("hidden",!T.settings.showFps),e.textContent=`${n} FPS`}function Zc(n){re("tutorial").classList.toggle("hidden",!n)}function th(n){n?(Ut("pausePanel"),re("controls").classList.add("hidden")):(Ut(null),re("controls").classList.toggle("hidden",T.settings.control!=="joystick"))}let pc=null;function _s(n,e,t,i){re("popupIcon").innerHTML=n,re("popupTitle").textContent=e,re("popupText").innerHTML=t||"",re("popup").classList.remove("hidden"),pc=i||null}function nh(){re("popup").classList.add("hidden");const n=pc;pc=null,n&&n()}function mc(n){if(!n)return;if(n.cat==="coins")return _s("🪙",k("youWon"),mn(n.n));const e=n.cat==="ball"?`<img src="${ge.ballThumb(n.item.id)}" width="90">`:n.item.icon||n.item.emoji||"✨";_s(e,k("youWon"),n.item.name)}function ih(n){n?.length&&setTimeout(()=>_s(`<img src="${ge.ballThumb(n[0].id)}" width="90">`,`${k("rare")}!`,n[0].name),900)}function un(){document.querySelectorAll(".walletAmt").forEach(n=>n.textContent=T.coins)}function Ti(){re("shopDot").classList.toggle("hidden",!(Ui()||fs())),re("missionDot").classList.toggle("hidden",ry()===0),re("shopNew").classList.toggle("hidden",!uy()||!re("shopDot").classList.contains("hidden"))}function Br(){jc(),Zc(!1),un(),Ti(),Ut("menu"),ge.showMenuScene()}let ei="meadow";function to(n){const e=gs[n];return`linear-gradient(180deg, ${kd(e.skyTop)}, ${kd(e.top)})`}function $r(){const n=re("worldTabs");n.innerHTML="",Qt.forEach(r=>{const a=document.createElement("button"),o=oi(r.id);a.className=`wtab${r.id===ei?" on":""}${o?"":" locked"}`,a.style.background=to(r.id),a.innerHTML=`<b>${o?r.icon:"🔒"}</b>${vi(r.name)}`,Ke(a,()=>{ei=r.id,$r()}),n.appendChild(a)});const e=Bc(ei);re("worldTitle").textContent=`${e.icon} ${vi(e.name)}`;const t=re("levelGrid"),i=re("worldLocked");if(t.innerHTML="",!oi(ei)){t.classList.add("hidden"),i.classList.remove("hidden");const r=Qt[Qt.findIndex(o=>o.id===e.id)-1];i.innerHTML=`<div class="big-emoji">${e.icon}</div><b>${k("buyWorld",{w:vi(e.name)})}</b>`+(r?`<p class="small">${k("orFinish",{w:r.icon+" "+vi(r.name)})}</p>`:"");const a=document.createElement("button");a.className="main-btn small-btn",a.innerHTML=mn(e.price),a.disabled=T.coins<e.price,Ke(a,()=>Xn(e.price,()=>{T.worlds.push(e.id)},()=>$r())),i.appendChild(a);return}t.classList.remove("hidden"),i.classList.add("hidden");const s=xr(ei);for(let r=1;r<=Zn;r++){const a=document.createElement("button"),o=r>s.unlocked,l=s.stars[r]||0;a.className=`lvl${o?" locked":""}${r===Zn?" boss":""}`,a.style.background=to(ei),a.innerHTML=o?"🔒":`${r}<small>${"★".repeat(l)}${"☆".repeat(3-l)}</small>`,o||Ke(a,()=>ge.startLevel(ei,r)),t.appendChild(a)}setTimeout(()=>n.querySelector(".on")?.scrollIntoView({inline:"center",block:"nearest"}),0)}let Qn="balls";function Xn(n,e,t){return T.coins<n?(ge.sfx.error(),dt(k("notEnough")),!1):(T.coins-=n,e(),at(),ge.sfx.buy(),ge.vibrate("light"),un(),t&&t(),!0)}function ml(n={}){ge.previewSet({ball:T.equip.ball,eyes:T.equip.eyes,hat:T.equip.hat,face:T.equip.face,back:T.equip.back,...n})}function yy(n){return n.emoji?`<div class="ico" style="background:rgba(255,255,255,.15)">${n.emoji}</div>`:`<div class="ico" style="background:linear-gradient(135deg,${{ball:"#ffb52e,#ffe28a",rainbow:"#ff4f4f,#ffe14a,#5ad65a,#3fb7ff,#b05aff",fire:"#fff27a,#ff7a1a,#c81a00",ice:"#ffffff,#8ad8ff",gold:"#fff6c0,#ffd23a,#c89400",neon:"#2ff7ff,#ff4fd8"}[n.look]||"#7ad8ff,#ffffff"})">${n.mode==="spark"?"⚡":""}</div>`}function Lr({thumb:n,name:e,owned:t,equipped:i,price:s,rare:r,rareHow:a,onBuy:o,onEquip:l,onPreview:c,removable:d,legend:u}){const h=document.createElement("div");h.className=`item${i?" equipped":""}${u?" legend":""}`,h.innerHTML=`${r?`<span class="rare">${k("rare")}</span>`:""}${u?`<span class="leg">${k("legendary")}</span>`:""}${n}<b>${e}</b>`;const m=document.createElement("button");if(i)m.textContent=k(d?"remove":"equipped"),m.className=d?"equip":"on",d&&Ke(m,l);else if(t)m.textContent=k("equip"),m.className="equip",Ke(m,l);else if(r){m.textContent="🔒",m.disabled=!0;const _=document.createElement("span");_.className="how",_.textContent=a,h.appendChild(_)}else m.innerHTML=mn(s),T.coins<s&&(m.disabled=!0),Ke(m,o);return h.appendChild(m),c&&h.addEventListener("click",_=>{_.target!==m&&c()}),h}function by(){const n=fy(),e=re("offer");if(!n){e.classList.add("hidden");return}e.classList.remove("hidden");const t=new Date,i=new Date(t);i.setHours(24,0,0,0);const s=Math.max(0,i-t),r=Math.floor(s/36e5),a=Math.floor(s/6e4)%60,o=n.cat==="ball"?`<img src="${ge.ballThumb(n.item.id)}">`:`<div class="oi">${n.item.emoji||"✨"}</div>`;e.innerHTML=`${o}<div class="ot">${k("offer")}: ${n.item.name} <s style="opacity:.7">${n.item.price}</s><small>⏱ ${k("offerEnds",{t:`${r}h ${a}m`})}</small></div>`;const l=document.createElement("button");l.innerHTML=mn(n.price),e.appendChild(l),Ke(l,()=>Xn(n.price,()=>{T.owned[n.cat].push(n.item.id),T.equip[n.cat]=n.item.id},()=>{ge.applyLook(),dn()}))}function sh(){const n=re("shopAdCoins");if(!n)return;const e=mo();n.innerHTML=e>0?`📺 +${Ct.freeCoins} <small>(${e})</small>`:"📺 ✔",n.disabled=e<=0}async function My(){if(mo()<=0)return;const n=re("shopAdCoins");n.disabled=!0,await dr()?(Vu(),T.coins+=Ct.freeCoins,at(),ge.sfx.gift(),un(),dt(`+${Ct.freeCoins} 🪙`),dn()):dt(k("adNotReady")+" — "+ms(),6e3),sh()}function dn(){sh(),un(),by(),ml();const n=re("shopTabs");n.innerHTML="",["balls","worlds","trails","style","upgrades","special"].forEach(i=>{const s=document.createElement("button");s.className=`tab${Qn===i?" on":""}`,s.textContent=k("t_"+i)+(i==="special"&&(Ui()||fs())?" 🔴":""),Ke(s,()=>{Qn=i,dn()}),n.appendChild(s)});const e=re("shopGrid");e.innerHTML="",e.classList.toggle("wide",Qn==="upgrades"||Qn==="special");const t=()=>{ge.applyLook(),dn()};if(Qn==="balls")for(const i of Ei){const s=T.owned.ball.includes(i.id);e.appendChild(Lr({thumb:`<img src="${ge.ballThumb(i.id)}" loading="lazy">`,name:i.name,owned:s,equipped:T.equip.ball===i.id,price:i.price,legend:i.legendary,rare:!!i.rare&&!s,rareHow:i.rare?k("rare_"+i.rare):"",onBuy:()=>Xn(i.price,()=>{T.owned.ball.push(i.id),T.equip.ball=i.id},t),onEquip:()=>{T.equip.ball=i.id,at(),t()},onPreview:()=>ml({ball:i.id})}))}else if(Qn==="worlds")for(const i of Qt){const s=oi(i.id);e.appendChild(Lr({thumb:`<div class="ico" style="background:${to(i.id)}">${i.icon}</div>`,name:vi(i.name),owned:s,equipped:!1,price:i.price,onBuy:()=>Xn(i.price,()=>T.worlds.push(i.id),()=>{dn(),dt(`${i.icon} ${k("bought")}`)}),onEquip:()=>{ei=i.id,$r(),Ut("levelsPanel")}})),s&&(e.lastChild.querySelector("button").textContent="▶")}else if(Qn==="trails")for(const i of Hi){const s=T.owned.trail.includes(i.id);e.appendChild(Lr({thumb:yy(i),name:i.name,owned:s,equipped:T.equip.trail===i.id,price:i.price,onBuy:()=>Xn(i.price,()=>{T.owned.trail.push(i.id),T.equip.trail=i.id},t),onEquip:()=>{T.equip.trail=i.id,at(),t()},legend:i.price>=2e3}))}else if(Qn==="style"){const i=[["eyes",k("eyes")],["hat",k("hats")],["face",k("face")],["back",k("backSlot")]];for(const[r,a]of i){const o=document.createElement("div");o.className="subhead",o.textContent=a,e.appendChild(o);for(const l of _o.filter(c=>c.slot===r)){const c=T.owned.style.includes(l.id),d=T.equip[r]===l.id;e.appendChild(Lr({thumb:`<div class="ico" style="background:rgba(255,255,255,.15)">${l.icon}</div>`,name:l.name,owned:c,equipped:d,price:l.price,removable:!0,legend:l.price>=1500,onBuy:()=>Xn(l.price,()=>{T.owned.style.push(l.id),T.equip[r]=l.id},t),onEquip:()=>{T.equip[r]=d?null:l.id,at(),t()},onPreview:()=>ml({[r]:l.id})}))}}const s=document.createElement("div");s.className="subhead",s.textContent=k("pets"),e.appendChild(s);for(const r of xo){const a=T.owned.pet.includes(r.id),o=T.equip.pet===r.id;e.appendChild(Lr({thumb:`<div class="ico" style="background:rgba(255,255,255,.15)">${r.icon}</div>`,name:r.name,owned:a,equipped:o,price:r.price,removable:!0,legend:r.price>=3e3,onBuy:()=>Xn(r.price,()=>{T.owned.pet.push(r.id),T.equip.pet=r.id},t),onEquip:()=>{T.equip.pet=o?null:r.id,at(),t()}}))}}else if(Qn==="upgrades")for(const i of ey){const s=T.upgrades[i.id]||0,r=i.costs.length,a=document.createElement("div");a.className="row",a.innerHTML=`<div class="rt">${k("u_"+i.id)}<div class="pips">${i.costs.map((l,c)=>`<i class="${c<s?"on":""}"></i>`).join("")}</div></div>`;const o=document.createElement("button");if(s>=r)o.textContent=k("max"),o.className="done";else{const l=i.costs[s];o.innerHTML=mn(l),o.disabled=T.coins<l,Ke(o,()=>Xn(l,()=>{T.upgrades[i.id]=s+1},dn))}a.appendChild(o),e.appendChild(a)}else if(Qn==="special"){const i=(a,o,l,c,d,u="",h=!1)=>{const m=document.createElement("div");m.className="row",m.innerHTML=`<div class="ri">${a}</div><div class="rt">${o}<small>${l}</small></div>`;const _=document.createElement("button");_.innerHTML=c,u&&(_.className=u),_.disabled=h,d&&!h&&Ke(_,d),m.appendChild(_),e.appendChild(m)},s=ay();i("🎁",k("dailyGift"),`${k("dayN",{n:s})} · ${mn(uc[s-1])}${s===7?" + 📦":""}`,Ui()?k("claim"):k("claimed"),()=>{const a=oy();a&&(ge.sfx.gift(),_s("🎁",k("dailyGift"),`${k("dayN",{n:a.day})}: ${mn(a.coins)}`,()=>a.box&&mc(a.box)),dn(),Ti())},Ui()?"green":"done",!Ui());const r=mo();if(i("📺",k("adCoins"),k("adCoinsSub",{n:r}),r>0?`${k("adWatch")} +${Ct.freeCoins}`:"✔",async()=>{await dr()?(Vu(),T.coins+=Ct.freeCoins,at(),ge.sfx.gift(),un(),dt(`+${Ct.freeCoins} 🪙`),dn()):dt(k("adNotReady")+" — "+ms(),6e3)},r>0?"green":"done",r<=0),!Ui()&&T.ads.giftDay!==xn()){const a=uc[((T.daily.streak||1)-1)%7];i("🎁",k("adGift"),k("adGiftSub",{n:a}),k("adWatch"),async()=>{await dr()?(T.ads.giftDay=xn(),T.coins+=a,at(),ge.sfx.gift(),un(),dt(`+${a} 🪙`),dn()):dt(k("adNotReady")+" — "+ms(),6e3)},"green")}i("🎡",k("spin"),"",fs()?k("spinFree"):k("spinCost",{n:Sn.spin}),wy,fs()?"green":""),i("🏆",k("legendPack"),`${k("legendPackSub")}`,Ha()?"✔":mn(Sn.legendPack),()=>{dy()?(ge.sfx.buy(),ge.applyLook(),un(),_s(`<img src="${ge.ballThumb(ni.ball)}" width="90">`,k("legendPack"),k("legendPackSub")),dn()):(ge.sfx.error(),dt(k("notEnough")))},Ha()?"done":"",Ha()),i("📦",k("mystery"),"",mn(Sn.mystery),()=>Xn(Sn.mystery,()=>{},()=>{const a=qc();mc(a),ge.applyLook(),dn()})),i("🛡️",k("startShield"),k("youHave",{n:T.items.startShield}),mn(Sn.startShield),()=>Xn(Sn.startShield,()=>{T.items.startShield+=3},dn)),i("⏭️",k("skipTicket"),k("youHave",{n:T.items.skip}),mn(Sn.skip),()=>Xn(Sn.skip,()=>{T.items.skip+=1},dn))}}let er=!1,gl=0;function Sy(){const n=zi.length,e=["#ff5a8a","#ffb52e","#5ad1ff","#7ee37a","#b05aff","#ff7a3a","#3fb7ff","#ffd23a"],t=re("wheel");t.style.background=`conic-gradient(${zi.map((i,s)=>`${e[s%e.length]} ${s*360/n}deg ${(s+1)*360/n}deg`).join(",")})`,t.innerHTML=zi.map((i,s)=>{const r=(s+.5)*360/n;return`<span style="transform:translate(-50%,-50%) rotate(${r}deg) translateY(-84px) rotate(${-r}deg)">${i.type==="coins"?"🪙"+i.label:i.label}</span>`}).join("")}function wy(){Sy(),Jc(),re("spinPop").classList.remove("hidden")}function Jc(){re("spinGo").innerHTML=fs()?k("spinFree"):k("spinCost",{n:Sn.spin});const n=re("spinAd");n.textContent=k("adSpin"),n.classList.toggle("hidden",fs()||T.ads.spinDay===xn())}function zd(n){if(er)return;if(n!==!0)if(fs())T.spin.last=xn();else{if(T.coins<Sn.spin){ge.sfx.error(),dt(k("notEnough"));return}T.coins-=Sn.spin}at(),un(),er=!0;const e=ly(),t=zi.length,i=360/t,s=360-(e+.5)*i;gl+=360*5+(s-gl%360+360)%360,re("wheel").style.transform=`rotate(${gl}deg)`;let r=0;const a=setInterval(()=>{ge.sfx.tick(),++r>24&&clearInterval(a)},120);setTimeout(()=>{er=!1;const o=zi[e],l=cy(o);at(),un(),Jc(),ge.sfx.gift(),l?mc(l):_s(o.type==="coins"?"🪙":o.label,k("youWon"),o.type==="coins"?mn(o.n):o.type==="ticket"?k("tickets").replace("×3","×1"):k("startShield").replace("×3","×1")),as==="shopPanel"&&dn(),Ti()},3300)}let Ys=null;function rh(){re("endlessBest").textContent=k("bestDist",{n:T.stats.endlessBest}),(!Ys||!oi(Ys))&&(Ys=oi(T.lastWorld)?T.lastWorld:"meadow");const n=re("endlessWorlds");n.innerHTML="",Qt.filter(e=>oi(e.id)).forEach(e=>{const t=document.createElement("button");t.className=`chip${e.id===Ys?" on":""}`,t.style.background=to(e.id),t.innerHTML=`${e.icon} ${vi(e.name)}`,Ke(t,()=>{Ys=e.id,rh()}),n.appendChild(t)})}let Wa="daily";function gc(){Xc(),document.querySelectorAll("[data-mtab]").forEach(a=>a.classList.toggle("on",a.dataset.mtab===Wa));const n=re("missionList");n.innerHTML="";const e=new Date,t=new Date(e);t.setHours(24,0,0,0);const i=t-e;re("missionReset").textContent=Wa==="daily"?k("resetIn",{t:`${Math.floor(i/36e5)}h ${Math.floor(i/6e4)%60}m`}):"";const s=(a,o,l,c,d,u)=>{const h=document.createElement("div");h.className="row";const m=Math.min(1,o/l);h.innerHTML=`<div class="rt">${a}<small>${Math.min(o,l)} / ${l}</small><div class="bar"><i style="width:${m*100}%"></i></div></div>`;const _=document.createElement("button");d?(_.textContent="✔",_.className="done"):o>=l?(_.innerHTML=`${k("claim")} ${mn(c)}`,_.className="green",Ke(_,u)):(_.innerHTML=mn(c),_.className="done"),h.appendChild(_),n.appendChild(h)},r=a=>{T.coins+=a,at(),ge.sfx.gift(),ge.vibrate("light"),un(),Ti(),gc(),dt(`+${a} 🪙`)};Wa==="daily"?T.missions.list.forEach(a=>s(k("m_"+a.id,{n:a.target}),a.progress,a.target,a.reward,a.claimed,()=>{a.claimed=!0,r(a.reward)})):Ju.forEach(a=>s(k(a.key,{n:a.n}),a.stat(),a.n,a.reward,!!T.achievements[a.id],()=>{T.achievements[a.id]=!0,r(a.reward)}))}let Da=!1,qs=0;function Ks(){const n=re("settingsBody"),e=T.settings;n.innerHTML="";const t=d=>{const u=document.createElement("div");u.className="sec",u.textContent=k(d),n.appendChild(u)},i=(d,u)=>{const h=document.createElement("div");h.className="setting",h.innerHTML=`<span>${d}</span>`,h.appendChild(u),n.appendChild(h)},s=d=>{at(),["music","sfx","musicVol","sfxVol"].includes(d)&&ge.applyAudioSettings(),["quality","shadows","particles","trailFx","battery"].includes(d)&&(ge.applyGraphics(),(d==="quality"||d==="battery")&&ge.reloadScene()),d==="vibe"&&e.vibe&&ge.vibrate("medium"),d==="lang"&&(eh(),oh()),d==="bigText"&&document.body.classList.toggle("big",e.bigText),d==="showFps"&&re("fps").classList.toggle("hidden",!e.showFps)},r=(d,u)=>{const h=document.createElement("button");h.className=`toggle${e[d]?" on":""}`,h.textContent=e[d]?k("on"):k("off"),Ke(h,()=>{e[d]=!e[d],s(d),Ks()}),i(u,h)},a=(d,u,h,m)=>{const _=document.createElement("button");_.className="choice",_.textContent=m?m[h.indexOf(e[d])]??e[d]:k(String(e[d])),Ke(_,()=>{e[d]=h[(h.indexOf(e[d])+1)%h.length],s(d),Ks()}),i(u,_)},o=(d,u,h,m,_)=>{const g=document.createElement("input");g.type="range",g.min=h,g.max=m,g.step=_,g.value=e[d],g.addEventListener("input",()=>{e[d]=Number(g.value),s(d)}),i(u,g)},l=(d,u,h="")=>{const m=document.createElement("button");return m.className=`linkbtn ${h}`,m.textContent=d,Ke(m,u),n.appendChild(m),m};t("s_language"),a("lang",k("language"),["en","bn"],["English","বাংলা"]),t("s_sound"),r("music",k("music")),o("musicVol",k("musicVol"),0,1,.05),r("sfx",k("sfx")),o("sfxVol",k("sfxVol"),0,1,.05),r("vibe",k("vibe")),t("s_controls"),a("control",k("controls"),["drag","joystick"]),o("sens",k("sens"),5,14,.5),a("jump",k("jumpBy"),["tap","swipe","button"]),a("difficulty",k("difficultyLbl"),["easy","normal","hard"]),a("ballSpeed",k("ballSpeed"),["slow","normal","fast"]),t("s_graphics"),a("quality",k("quality"),["auto","low","medium","high"]),r("battery",k("battery"));const c=l(k(Da?"s_less":"s_more"),()=>{Da=!Da,Ks()});if(c.style.textAlign="center",Da){a("vibeStrength",k("vibeStrength"),["light","normal","strong"]),a("fps",k("fps"),[60,30],["60","30"]),a("camera",k("camera"),["near","normal","far"]),r("shadows",k("shadows")),r("trailFx",k("trailFx")),r("particles",k("particles")),r("shake",k("shake")),r("showFps",k("showFps")),r("bigText",k("bigText")),t("stats");const d=T.stats,u=document.createElement("div");u.className="statgrid";const h=Math.floor(d.time/3600),m=Math.floor(d.time/60)%60;[[k("st_time"),`${h}h ${m}m`],[k("st_coins"),d.coins],[k("st_jumps"),d.jumps],[k("st_falls"),d.falls],[k("st_levels"),d.levels],[k("st_bosses"),d.bosses],[k("st_endless"),`${d.endlessBest} m`]].forEach(([f,p])=>{u.innerHTML+=`<span>${f}</span><b>${p}</b>`}),n.appendChild(u),l(k("howTo"),()=>Ut("howtoPanel")),l(k("tutorialAgain"),()=>{T.tutorialDone=!1,at(),dt("✔")}),l(k("rate"),()=>al(Cn.storeUrl)),l(k("shareGame"),()=>ah(T.stats.levels)),l(k("contact"),()=>al(Cn.contactUrl)),l(k("privacy"),()=>al(Cn.privacyUrl)),l(qs&&Date.now()-qs<3e3?k("resetConfirm"):k("resetProgress"),()=>{qs&&Date.now()-qs<3e3?(cv(),qs=0,dt(k("resetDone")),ge.applyLook(),un(),Ti()):qs=Date.now(),Ks()},"danger");const _=document.createElement("p");_.className="credits",_.textContent=k("credits",{v:Cn.version}),n.appendChild(_);const g=document.createElement("p");g.className="credits",g.style.fontSize="11px",g.style.opacity=".75",g.textContent=ms(),n.appendChild(g)}}async function Ey(n){await Hu(Cn.name,n,Cn.storeUrl)==="copied"&&dt("📋 ✔")}function _c(){const n=T.profile,e=T.stats;re("profName").value=n.name||"",re("profName").placeholder=k("namePh");const t=pl.find(d=>d.id===n.frame)||pl[0];re("profAvatar").style.background=t.css,re("profAvatar").innerHTML=`<img src="${ge.ballThumb(T.equip.ball)}">`,re("profTitle").textContent="🏷️ "+k(hc.find(d=>d.id===n.title)?.key||"ti_rookie"),re("profLv").textContent=`${k("lv")} ${n.level}`,re("profXpTxt").textContent=k("xp",{a:n.xp,b:eo(n.level)}),re("profXp").style.width=`${Math.min(100,n.xp/eo(n.level)*100)}%`;const i=re("profBody");i.innerHTML="";const s=d=>{const u=document.createElement("div");u.className="sec",u.textContent=k(d),i.appendChild(u)};s("title");let r=document.createElement("div");r.className="opts",i.appendChild(r),hc.forEach(d=>{const u=document.createElement("button"),h=d.ok();u.className=`opt${n.title===d.id?" on":""}`,u.textContent=(h?"":"🔒 ")+k(d.key),u.disabled=!h,Ke(u,()=>{n.title=d.id,at(),_c()}),r.appendChild(u)}),s("frame"),r=document.createElement("div"),r.className="opts",i.appendChild(r),pl.forEach(d=>{const u=document.createElement("button"),h=n.level>=d.lvl;u.className=`opt fr${n.frame===d.id?" on":""}`,u.style.background=d.css,u.title=h?"":k("unlockAt",{n:d.lvl}),u.disabled=!h,h||(u.textContent="🔒"),Ke(u,()=>{n.frame=d.id,at(),_c()}),r.appendChild(u)}),s("records");const a=Object.entries(T.worldPlays||{}).sort((d,u)=>u[1]-d[1])[0],o=a?Bc(a[0]):null,l=document.createElement("div");l.className="statgrid",[[k("r_levels"),e.levels],[k("r_combo"),e.bestCombo||0],[k("r_endless"),`${e.endlessBest} m`],[k("r_streak"),`🔥 ${T.daily.best||0}`],[k("r_chests"),`🧰 ${e.chests||0}`],[k("r_plays"),o?`${o.icon} ${vi(o.name)}`:"—"]].forEach(([d,u])=>{l.innerHTML+=`<span>${d}</span><b>${u}</b>`}),i.appendChild(l),s("collection");const c=document.createElement("div");c.className="statgrid",[[k("c_balls"),`${T.owned.ball.length} / ${Ei.length}`],[k("c_trails"),`${T.owned.trail.length} / ${Hi.length}`],[k("c_style"),`${T.owned.style.length} / ${_o.length}`],[k("c_pets"),`${T.owned.pet.length} / ${xo.length}`],[k("c_worlds"),`${Qt.filter(d=>oi(d.id)).length} / ${Qt.length}`]].forEach(([d,u])=>{c.innerHTML+=`<span>${d}</span><b>${u}</b>`}),i.appendChild(c)}async function ah(n){await Hu(Cn.name,k("shareText",{n}),Cn.storeUrl)==="copied"&&dt("📋 ✔")}let xc=!1,no=!1;async function vc(n){xc&&(xc=!1,await Dv()),n()}async function Gd(n){no&&(no=!1,await Iv()),n()}function Ty(n){re("completeIcon").textContent=n.boss?"👑":"🏆",re("completeTitle").textContent=n.boss?k("bossDefeated"):k("levelComplete");const e=re("starRow").children;[...e].forEach(a=>a.classList.remove("on"));for(let a=0;a<n.stars;a++)setTimeout(()=>{e[a].classList.add("on"),ge.sfx.star(a)},400+a*350);re("completeText").innerHTML=(n.boss?k("allDone",{n:n.earned+n.bonus}):k("coinsGained",{n:n.earned+n.bonus,c:n.earned,t:n.collected}))+(n.gateMult>1?`<br>🚪 ${k("gateBonus",{n:n.gateMult})}`:"")+(n.combo>=5?` · 🔥 ${k("bestComboTxt",{n:n.combo})}`:""),re("completeTime").textContent=`${k("time",{t:n.time})} · ${n.record?k("newRecord"):k("best",{t:n.best})}`;const t=n.lvl>=Zn,i=Qt.findIndex(a=>a.id===n.worldId),s=Qt[i+1];re("nextBtn").textContent=t?s?`${s.icon} ${vi(s.name)}`:k("playAgain"):k("nextLevel");const r=re("adDoubleBtn");if(r.textContent=k("adDouble"),r.disabled=!1,r.classList.toggle("hidden",!(n.earned+n.bonus>0)),r.onclick=async()=>{if(r.disabled=!0,await dr()){const a=n.earned+n.bonus;T.coins+=a,at(),un(),ge.sfx.gift(),dt(`+${a} 🪙 ${k("adThanks")}`,1800),r.classList.add("hidden")}else r.disabled=!1,dt(k("adNotReady")+" — "+ms(),6e3)},xc=!0,n.newWorld){const a=Bc(n.newWorld);setTimeout(()=>_s(a.icon,k("worldOpened"),vi(a.name)),1500)}re("nextBtn").onclick=()=>vc(()=>{if(ge.sfx.click(),!t)return ge.startLevel(n.worldId,n.lvl+1);if(s&&oi(s.id))return ge.startLevel(s.id,xr(s.id).unlocked);if(s){Br(),ei=s.id,$r(),Ut("levelsPanel");return}ge.startLevel(n.worldId,1)}),re("replayBtn").onclick=()=>vc(()=>{ge.sfx.click(),ge.startLevel(n.worldId,n.lvl)}),re("shareBtn").onclick=()=>{ge.sfx.click(),ah(n.earned+n.bonus)},Ut("completePanel"),ih(n.rares),Ti()}function Hd(n){re("goIcon").textContent=n.endless?n.isBest?"🏅":"♾️":"💥",re("goTitle").textContent=n.endless?k("runOver"):k("outOfLives"),re("gameoverText").innerHTML=n.endless?`${k("distance",{n:n.dist})} ${n.isBest?"· "+k("newBest"):""}<br>${k("bestDist",{n:n.best})} · +${n.coins} 🪙`:n.coins?k("keepCoins",{n:n.coins}):k("dontGiveUp");const e=re("contTicket"),t=re("contCoins"),i=re("skipBtn");e.classList.add("hidden"),t.classList.add("hidden"),i.classList.toggle("hidden",n.endless||T.items.skip<=0),i.textContent=k("skipLevel",{n:T.items.skip});const s=ge.state.adConts||0,r=Ct.maxContinues-s,a=re("contAd");a.textContent=`${k("adContinue")} · ${r}/${Ct.maxContinues}`,a.disabled=!1,a.classList.toggle("hidden",r<=0),no=!!n.endless;const o=k("tips");re("goTip").textContent=o[Math.floor(Math.random()*o.length)],Ut("gameoverPanel"),ih(n.rares)}function Ay(){if(!re("popup").classList.contains("hidden"))return nh();if(!re("spinPop").classList.contains("hidden")){er||re("spinPop").classList.add("hidden");return}const n=ge.state;if(n.mode==="playing"||n.mode==="intro")return ge.pauseGame();if(as==="settingsPanel"&&Va==="pausePanel")return Ut("pausePanel");if(n.mode==="paused")return ge.resumeGame();if(n.mode==="tutorial"||n.mode==="complete"||n.mode==="gameover")return Br();if(as==="howtoPanel")return Ut("settingsPanel");if(as&&as!=="menu")return un(),Ti(),Ut("menu");ge.exitApp()}function oh(){re("gameName").textContent=Cn.name.toUpperCase(),re("gameSub").textContent=Cn.subtitle.toUpperCase(),re("menuFoot").textContent=`${k("offline")} · v${Cn.version}`}function Cy(n){ge=n,eh(),oh(),document.body.classList.toggle("big",!!T.settings.bigText);const e=k("tips");re("loadTip").textContent=e[Math.floor(Math.random()*e.length)],re("previewBox").appendChild(ge.previewCanvas()),Ke("playBtn",()=>{const t=oi(T.lastWorld)?T.lastWorld:"meadow";ge.startLevel(t,xr(t).unlocked)}),Ke("levelsBtn",()=>{ei=oi(T.lastWorld)?T.lastWorld:"meadow",$r(),Ut("levelsPanel")}),Ke("shopBtn",()=>{dn(),Ut("shopPanel"),ge.previewActive(!0),hy()}),Ke("profileBtn",()=>{_c(),Ut("profilePanel")}),Ke("profShare",()=>{const t=T.profile;Ey(k("profileShare",{name:t.name||"Player",lvl:t.level,title:k(hc.find(i=>i.id===t.title)?.key||"ti_rookie"),lv:T.stats.levels,coins:T.stats.coins,run:T.stats.endlessBest}))}),re("profName").addEventListener("change",()=>{T.profile.name=re("profName").value.trim().slice(0,16),at()}),re("profName").addEventListener("pointerdown",t=>t.stopPropagation()),Ke("endlessBtn",()=>{rh(),Ut("endlessPanel")}),Ke("missionsBtn",()=>{gc(),Ut("missionsPanel")}),Ke("settingsBtn",()=>{Va="menu",Ks(),Ut("settingsPanel")}),Ke("pauseSettings",()=>{Va="pausePanel",Ks(),Ut("settingsPanel")}),document.querySelectorAll("[data-back]").forEach(t=>t.addEventListener("click",()=>{if(ge.sfx.click(),un(),Ti(),as==="settingsPanel"&&Va==="pausePanel")return Ut("pausePanel");Ut("menu")})),Ke("howtoBack",()=>Ut("settingsPanel")),document.querySelectorAll("[data-mtab]").forEach(t=>Ke(t,()=>{Wa=t.dataset.mtab,gc()})),Ke("endlessStart",()=>ge.startEndless(Ys||"meadow")),Ke("pauseBtn",()=>ge.pauseGame()),Ke("resumeBtn",()=>ge.resumeGame()),Ke("restartBtn",()=>ge.state.endless?ge.startEndless(ge.state.worldId):ge.startLevel(ge.state.worldId,ge.state.lvl)),Ke("homeBtn",Br),Ke("menuBtn",()=>vc(Br)),Ke("retryBtn",()=>Gd(()=>ge.state.endless?ge.startEndless(ge.state.worldId):ge.startLevel(ge.state.worldId,ge.state.lvl))),Ke("goMenuBtn",()=>Gd(Br)),Ke("shopAdCoins",My),Ke("contAd",async()=>{const t=re("contAd");t.disabled=!0,await dr()?(no=!1,ge.state.adConts=(ge.state.adConts||0)+1,ge.continueRun("ad")):(t.disabled=!1,dt(k("adNotReady")+" — "+ms(),6e3))}),Ke("spinAd",async()=>{if(er)return;const t=re("spinAd");t.disabled=!0,await dr()?(T.ads.spinDay=xn(),at(),zd(!0)):dt(k("adNotReady")+" — "+ms(),6e3),t.disabled=!1,Jc()}),Ke("contTicket",()=>{ge.continueRun(!0)||dt(k("notEnough"))}),Ke("contCoins",()=>{ge.continueRun(!1)||dt(k("notEnough"))}),Ke("skipBtn",()=>ge.skipLevel()),Ke("popupOk",nh),Ke("spinGo",zd),Ke("spinClose",()=>{er||re("spinPop").classList.add("hidden")}),re("tutorial").addEventListener("pointerdown",()=>ge.tutorialDone()),re("jumpBtn2").addEventListener("pointerdown",t=>{t.preventDefault(),ge.jump()})}function Ry(){un(),Ti(),setTimeout(()=>{re("loading").classList.add("fade"),Ut("menu"),setTimeout(()=>re("loading").classList.add("hidden"),450),Ui()&&T.stats.levels>0&&setTimeout(()=>dt(k("dailyGift")+" 🎁",2200),800)},1100)}const yo=n=>document.getElementById(n),je=.5,lh=24,Vd=8.6,Py=15;function ch(){return T.settings.battery?"low":T.settings.quality!=="auto"?T.settings.quality:(navigator.hardwareConcurrency||4)>=8?"high":"medium"}let Fi=ch();const Ly=yo("app"),li=new Du({antialias:Fi==="high",powerPreference:"high-performance"});li.setSize(innerWidth,innerHeight);li.shadowMap.type=jd;Ly.prepend(li.domElement);const en=new _u,Gt=new gn(60,innerWidth/innerHeight,.1,900),Xa=new Su(16777215,4478276,1.8);en.add(Xa);const Vi=new Tu(16777215,2.2);Vi.shadow.mapSize.set(1024,1024);Object.assign(Vi.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:50});en.add(Vi,Vi.target);const Qc=new y0(16767392,0,9);en.add(Qc);const Re=new xe(new kn(je,32,24),go("classic"));Re.castShadow=!0;en.add(Re);const ef=new xe(new Qr(je*1.03,.05,8,40),new An({color:16777215,roughness:.3}));ef.rotation.x=Math.PI/2;Re.add(ef);const io=new xe(new kn(je*1.55,24,16),new Fn({color:5951999,transparent:!0,opacity:.28,blending:Tn,depthWrite:!1}));io.visible=!1;en.add(io);const so=new mt;en.add(so);const tr=new Ot(new It({transparent:!0,depthWrite:!1}));tr.scale.set(.78,.39,1);tr.position.set(0,.06,.52);const nr=new Ot(new It({transparent:!0,depthWrite:!1}));nr.scale.set(.8,.4,1);nr.position.set(0,.02,.56);const Ni=new Ot(new It({transparent:!0,depthWrite:!1}));Ni.scale.set(.62,.62,1);Ni.position.set(0,je+.2,.05);const os=new Ot(new It({transparent:!0,depthWrite:!1}));os.scale.set(1.5,.75,1);os.position.set(0,.1,-.1);so.add(tr,nr,Ni,os);const ds=new Ot(new It({map:wn,transparent:!0,opacity:.5,blending:Tn,depthWrite:!1}));ds.scale.set(2.1,2.1,1);en.add(ds);const yi=new Ot(new It({transparent:!0,depthWrite:!1}));yi.scale.set(.75,.75,1);en.add(yi);const Nt=new Xu(en,{max:600});let En=null;const us=new Xv(en),Ia=new Map;function Ir(n){if(Ia.has(n))return Ia.get(n);const e=Wc(n);if(e?.emojiHat){const a=$n(e.icon,128);return Ia.set(n,a),a}const t=document.createElement("canvas");t.width=256,t.height=128;const i=t.getContext("2d"),s=(a,o)=>{i.save(),i.translate(a,64),o(),i.restore()};n==="eyes_cute"||n==="eyes_angry"?[80,176].forEach((a,o)=>s(a,()=>{if(i.fillStyle="#fff",i.beginPath(),i.ellipse(0,0,34,42,0,0,7),i.fill(),i.lineWidth=4,i.strokeStyle="#222",i.stroke(),i.fillStyle="#1b1b2f",i.beginPath(),i.ellipse(4,10,19,23,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(10,2,7,0,7),i.fill(),n==="eyes_angry"){i.fillStyle="#1b1b2f",i.beginPath();const l=o?-1:1;i.moveTo(-40,-48+(l>0?0:22)),i.lineTo(40,-48+(l>0?22:0)),i.lineTo(40,-60),i.lineTo(-40,-60),i.fill()}})):n==="eyes_sleepy"?([80,176].forEach(a=>s(a,()=>{i.lineWidth=9,i.strokeStyle="#1b1b2f",i.lineCap="round",i.beginPath(),i.arc(0,-6,26,.2,Math.PI-.2),i.stroke()})),i.fillStyle="#5ad1ff",i.font="bold 30px sans-serif",i.fillText("z",216,30),i.font="bold 22px sans-serif",i.fillText("z",236,14)):n==="eyes_star"?[80,176].forEach(a=>s(a,()=>{i.fillStyle="#ffd23a",i.strokeStyle="#a86e00",i.lineWidth=4,i.beginPath();for(let o=0;o<10;o++){const l=o%2?16:40,c=o*Math.PI/5-Math.PI/2;i.lineTo(Math.cos(c)*l,Math.sin(c)*l)}i.closePath(),i.fill(),i.stroke()})):n==="face_shades"?(i.fillStyle="#111",[70,186].forEach(a=>{i.beginPath(),i.ellipse(a,60,50,34,0,0,7),i.fill()}),i.fillRect(110,46,36,10),i.fillStyle="rgba(255,255,255,.35)",[55,171].forEach(a=>{i.beginPath(),i.ellipse(a,48,16,8,-.4,0,7),i.fill()})):n==="face_nerd"?(i.strokeStyle="#2a2a2a",i.lineWidth=9,[76,180].forEach(a=>{i.beginPath(),i.arc(a,60,38,0,7),i.stroke()}),i.beginPath(),i.moveTo(114,56),i.lineTo(142,56),i.stroke()):n==="face_stache"?(i.fillStyle="#3a2416",i.beginPath(),i.moveTo(128,70),i.bezierCurveTo(100,60,60,66,40,96),i.bezierCurveTo(80,92,110,100,128,84),i.bezierCurveTo(146,100,176,92,216,96),i.bezierCurveTo(196,66,156,60,128,70),i.fill()):n==="eyes_heart"?[80,176].forEach(a=>s(a,()=>{i.fillStyle="#ff3a6a",i.beginPath(),i.moveTo(0,30),i.bezierCurveTo(-46,-4,-26,-44,0,-18),i.bezierCurveTo(26,-44,46,-4,0,30),i.fill()})):n==="eyes_wink"?(s(80,()=>{i.fillStyle="#fff",i.beginPath(),i.ellipse(0,0,34,42,0,0,7),i.fill(),i.lineWidth=4,i.strokeStyle="#222",i.stroke(),i.fillStyle="#1b1b2f",i.beginPath(),i.ellipse(4,10,19,23,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(10,2,7,0,7),i.fill()}),s(176,()=>{i.lineWidth=9,i.strokeStyle="#1b1b2f",i.lineCap="round",i.beginPath(),i.moveTo(-28,-4),i.lineTo(24,6),i.lineTo(-24,18),i.stroke()})):n==="eyes_cool"?[80,176].forEach((a,o)=>s(a,()=>{i.fillStyle="#fff",i.beginPath(),i.ellipse(0,6,34,26,0,0,7),i.fill(),i.fillStyle="#1b1b2f",i.beginPath(),i.arc(o?-8:8,10,15,0,7),i.fill(),i.fillStyle="#1b1b2f",i.fillRect(-38,-26,76,12)})):n==="eyes_robot"?(i.fillStyle="#1a1a2a",i.beginPath(),i.roundRect(24,34,208,60,30),i.fill(),i.fillStyle="#ff2a3a",i.shadowColor="#ff2a3a",i.shadowBlur=18,i.fillRect(56,56,144,16)):n==="eyes_laser"?[80,176].forEach(a=>s(a,()=>{i.fillStyle="#fff",i.beginPath(),i.ellipse(0,0,32,38,0,0,7),i.fill(),i.shadowColor="#ff0000",i.shadowBlur=24,i.fillStyle="#ff1a1a",i.beginPath(),i.arc(0,6,18,0,7),i.fill(),i.shadowBlur=0})):n==="face_blush"?(i.fillStyle="rgba(255,110,150,.75)",[44,212].forEach(a=>{i.beginPath(),i.ellipse(a,70,30,18,0,0,7),i.fill()})):n==="face_monocle"?(i.strokeStyle="#c8a000",i.lineWidth=8,i.beginPath(),i.arc(176,60,40,0,7),i.stroke(),i.fillStyle="rgba(200,240,255,.35)",i.fill(),i.beginPath(),i.moveTo(206,90),i.quadraticCurveTo(230,120,220,128),i.stroke()):n==="face_beard"?(i.fillStyle="#6a4022",i.beginPath(),i.moveTo(30,20),i.quadraticCurveTo(128,70,226,20),i.quadraticCurveTo(230,128,128,128),i.quadraticCurveTo(26,128,30,20),i.fill()):n==="hat_halo"?(i.strokeStyle="#ffe35b",i.lineWidth=14,i.shadowColor="#fff6a0",i.shadowBlur=20,i.beginPath(),i.ellipse(128,70,90,26,0,0,7),i.stroke()):n==="hat_diamond"?(i.fillStyle="#ffd23a",i.beginPath(),i.moveTo(30,120),i.lineTo(30,50),i.lineTo(80,85),i.lineTo(128,20),i.lineTo(176,85),i.lineTo(226,50),i.lineTo(226,120),i.fill(),[[80,98,"#5ad1ff"],[128,70,"#c8f6ff"],[176,98,"#ff5a8a"]].forEach(([a,o,l])=>{i.fillStyle=l,i.beginPath(),i.moveTo(a,o-18),i.lineTo(a+14,o),i.lineTo(a,o+18),i.lineTo(a-14,o),i.fill()})):n==="back_wings"?[[-1,60],[1,196]].forEach(([a,o])=>{i.fillStyle="#ffffff",i.strokeStyle="#b8d8ff",i.lineWidth=4;for(let l=0;l<3;l++)i.beginPath(),i.ellipse(o+a*l*10,50+l*18,56-l*10,22,a*-.4,0,7),i.fill(),i.stroke()}):n==="back_cape"?(i.fillStyle="#d4142a",i.beginPath(),i.moveTo(60,0),i.lineTo(196,0),i.quadraticCurveTo(230,70,210,128),i.lineTo(46,128),i.quadraticCurveTo(26,70,60,0),i.fill(),i.fillStyle="#ffd23a",i.fillRect(60,0,136,10)):n==="back_jet"?(i.fillStyle="#8a96aa",i.beginPath(),i.roundRect(62,10,52,90,20),i.fill(),i.beginPath(),i.roundRect(142,10,52,90,20),i.fill(),i.fillStyle="#ff8a1a",[88,168].forEach(a=>{i.beginPath(),i.moveTo(a-18,100),i.lineTo(a,128),i.lineTo(a+18,100),i.fill()})):n==="hat_horns"&&(i.fillStyle="#d4142a",[[70,-1],[186,1]].forEach(([a,o])=>{i.beginPath(),i.moveTo(a-30,120),i.quadraticCurveTo(a-o*10,50,a+o*30,6),i.quadraticCurveTo(a+o*10,70,a+30,120),i.fill()}));const r=new wi(t);return r.colorSpace=Wt,Ia.set(n,r),r}function fh(n,e){const t={back_wings:[1.75,.88,.15],back_cape:[1.35,1.35,-.2],back_jet:[1.45,1.1,-.15]}[e]||[1.4,1,0];n.scale.set(t[0],t[1],1),n.position.set(0,t[2],-.2)}function dh(){const n=Re.material;Re.material=go(T.equip.ball),n.dispose(),Re.userData.baseOpacity=Re.material.opacity,Re.userData.baseTransparent=Re.material.transparent,ef.visible=ju(T.equip.ball);const e=Zu(T.equip.trail);us.look=e.look||"ball",us.color.setHex(Nd(T.equip.ball).trail),us.mesh.visible=T.settings.trailFx,En&&(en.remove(En.points),En.points.geometry.dispose(),En.mat.dispose(),En=null),e.emoji&&(En=new Xu(en,{map:$n(e.emoji,96),additive:!1,max:160}));const t=T.equip;if(tr.visible=!!t.eyes,t.eyes&&(tr.material.map=Ir(t.eyes)),nr.visible=!!t.face,t.face&&(nr.material.map=Ir(t.face)),Ni.visible=!!t.hat,t.hat){Ni.material.map=Ir(t.hat);const s=!Wc(t.hat)?.emojiHat;Ni.scale.set(s?.8:.62,s?.4:.62,1),Ni.position.y=s?je+.08:je+.2}if([tr,nr,Ni].forEach(s=>s.material.needsUpdate=!0),yi.visible=!!t.pet,t.pet){yi.material.map=$n(Fd(t.pet).icon,128),yi.material.needsUpdate=!0;const s=Fd(t.pet).price>=3e3;yi.scale.setScalar(s?.95:.75)}os.visible=!!t.back,t.back&&(os.material.map=Ir(t.back),os.material.needsUpdate=!0,fh(os,t.back));const i=Nd(t.ball);ds.visible=!!i.legendary,ds.material.color.setHex(i.trail),wo()}const x={mode:"loading",worldId:"meadow",lvl:1,endless:!1,level:null,env:null,contents:[],gen:null,lives:3,maxLives:3,lostLives:0,coinsF:0,coinTotal:0,gemTaken:!1,vx:0,vy:0,onGround:!0,coyote:0,usedDouble:!1,desiredX:0,seg:null,lastGroundY:0,checkpoint:new F,lastSafe:new F,invuln:0,power:{speed:0,shield:0,magnet:0,double:0,slow:0,ghost:0,x2:0},time:0,wt:0,deadTimer:0,deathReason:"",startZ:6,hudTimer:0,speedNow:7,gravity:lh,introT:0,shake:0,continues:0,meteorT:2,trailT:0,distance:0,combo:0,lastCoinT:-9,bestCombo:0,cullT:0,hints:{},gateMult:1},Yr=[],ro={},ur={x:0,y:0},ii={left:!1,right:!1},Dy=new S0;let Un=0,_l=0;function uh(){x.contents.forEach(n=>n.dispose()),x.contents=[],x.env&&x.env.dispose(),x.env=null,Yr.forEach(n=>{n.active=!1,n.g.visible=!1})}function hh(n){x.env=Kv(en,n,Fi);const e=x.env.theme;Xa.color.setHex(e.hemi[0]),Xa.groundColor.setHex(e.hemi[1]),Xa.intensity=e.hemi[2],Vi.intensity=e.sun,Qc.intensity=e.night?18:0,x.gravity=lh*(e.gravity||1)}function bo(n,e,t){Re.position.set(n,e,t),x.desiredX=n,x.vx=0,x.vy=0,x.onGround=!0,x.lastGroundY=e-je,us.reset(Re.position),yi.position.set(n+.9,e+1,t+.6)}function ao(n,e){uh(),x.worldId=n,x.lvl=e,x.endless=!1,x.level=Bv(n,e),hh(n),x.contents.push($u(en,x.level,n,Fi));const t=x.level.segs[0];bo(t.cx0,t.y0+je,x.startZ),x.checkpoint.copy(Re.position),x.lastSafe.copy(Re.position)}function Mo(){const n=T.settings.difficulty;return{speed:n==="easy"?.85:n==="hard"?1.12:1,lives:n==="easy"?1:n==="hard"?-1:0,coins:n==="hard"?1.2:1}}function ph(){const n=Mo();x.maxLives=x.endless?1:Math.max(1,3+(T.upgrades.lives||0)+n.lives),x.lives=x.maxLives,x.lostLives=0,x.coinsF=0,x.invuln=0,x.time=0,x.wt=0,x.continues=0,x.adConts=0,x.distance=0,x.power={speed:0,shield:0,magnet:0,double:0,slow:0,ghost:0,x2:0,star:0,fly:0},x.meteorT=2.5,Nt.clear(),x.combo=0,x.bestCombo=0,x.hints={},T.upgrades.freeShield&&(x.power.shield=Qa("shield")),T.items.startShield>0&&(T.items.startShield--,x.power.shield=Qa("shield"),at())}function mh(n,e){po(),e=Math.max(1,Math.min(Zn,e)),T.lastWorld=n,T.worldPlays[n]=(T.worldPlays[n]||0)+1,at(),ao(n,e),ph(),x.coinTotal=x.level.coins.length+5*x.level.gems.length;const t=`${n}:${e}`;T.chests[t]&&x.contents[0].chests.forEach(i=>{i.taken=!0,i.mesh.visible=!1}),Yc({endless:!1,lvl:e,boss:x.level.boss,lives:x.lives,max:x.maxLives}),zc(n,x.level.boss),(ro[t]||0)>=3&&(x.power.shield=Math.max(x.power.shield,Qa("shield")),ro[t]=0,setTimeout(()=>dt(k("helpShield"),2e3),1900)),!T.tutorialDone&&T.settings.control==="drag"?(x.mode="tutorial",Zc(!0)):tf()}function tf(){x.mode="intro",x.introT=x.endless?.9:1.7,dt(x.endless?k("endlessTitle"):x.level.boss?k("bossLevel"):k("level",{n:x.lvl}),1500)}function gh(){x.mode==="intro"&&(x.introT=0)}function Iy(){T.tutorialDone=!0,at(),Zc(!1),tf()}function Uy(n){po(),uh(),x.worldId=n,x.endless=!0,x.level={speed:7.5,icy:n==="ice",boss:!1,theme:n},hh(n),x.gen=zv(n),yc(),yc();const e=x.contents[0].segs[0];bo(e.cx0,e.y0+je,x.startZ),x.checkpoint.copy(Re.position),x.lastSafe.copy(Re.position),ph(),Yc({endless:!0,lives:x.lives,max:x.maxLives}),zc(n),tf()}function yc(){const n=Gv(x.gen,Math.max(0,x.startZ-x.gen.z));x.contents.push($u(en,n,x.worldId,Fi))}function nf(){x.mode="menu",ao(T.lastWorld||"meadow",Math.min(xr(T.lastWorld||"meadow").unlocked,Zn)),zc(x.worldId)}function sf(){(x.mode==="playing"||x.mode==="intro")&&(x.prevMode=x.mode,x.mode="paused",th(!0))}function _h(){x.mode==="paused"&&(x.mode=x.prevMode||"playing",th(!1))}function*hr(){for(const n of x.contents)yield*n.segs}function rf(n,e,t){let i=null;for(const s of hr()){if(e>s.z0||e<s.z1||s.fallen)continue;const r=At(s,e),a=r.x+(s.offset||0);Math.abs(n-a)>s.w/2+je*.25||r.y>t+.45||(!i||r.y>i.y)&&(i={y:r.y,seg:s,cx:a})}return i}function Ms(){x.mode==="playing"&&(x.onGround||x.coyote>0?(x.vy=Vd,x.onGround=!1,x.coyote=0,x.usedDouble=!1,Ht.jump(),xi("light"),T.stats.jumps++,On("jumps"),Nt.emit(new F(Re.position.x,Re.position.y-je,Re.position.z),x.env.theme.top,10,2.5,.5,4,.6,.35)):x.power.double>0&&!x.usedDouble&&(x.vy=Math.max(x.vy,Vd*.92),x.usedDouble=!0,Ht.double(),T.stats.jumps++,On("jumps"),Nt.emit(Re.position,16777215,16,3,.5,2,1,.3)))}function xh(){if(!(x.invuln>0||x.power.ghost>0||x.power.star>0)){if(x.power.shield>0){x.power.shield=0,x.invuln=1.2,Ht.shieldBreak(),xi("medium"),Nt.emit(Re.position,5951999,30,5,.7,2),dt(k("shieldSaved"));return}af("hit")}}function af(n){x.lives--,x.lostLives++,Kc(x.lives,x.maxLives),x.mode="dying",x.deathReason=n,x.deadTimer=n==="fall"?1:.9,xi("heavy"),T.settings.shake&&(x.shake=.4),n==="hit"?(Ht.hit(),x.vy=7,T.stats.hits++,Nt.emit(Re.position,16734810,30,6,.8,8)):(Ht.fall(),T.stats.falls++)}function vh(){for(const n of hr())n.type==="crumble"&&(n.triggered=0,n.fallen=!1);for(const n of x.contents)for(const e of n.obstacles)e.type==="boulder"&&(e.active=!1,e.cur=e.home);Yr.forEach(n=>{n.active=!1,n.g.visible=!1})}function Ny(){if(x.lives<=0)return Fy();vh();const n=x.endless?x.lastSafe:x.checkpoint;bo(n.x,n.y,n.z),x.invuln=2,x.power.speed=0,x.mode="playing",dt(x.lives===1?k("lastLife"):k("livesLeft",{n:x.lives}))}function Zs(){return Math.floor(x.coinsF)}function So(n){const e=sy(n);e.length&&(Ht.gift(),setTimeout(()=>dt(k("levelUp",{n:e[e.length-1]}),1800),600))}function Fy(){if(x.mode="gameover",Ht.lose(),jc(),x.endless){const n=Math.floor(x.distance),e=T.stats.endlessBest,t=n>e;T.stats.bestCombo=Math.max(T.stats.bestCombo||0,x.bestCombo),On("combo",x.bestCombo),T.stats.endlessBest=Math.max(e,n),On("endless",n),So(Math.floor(n/10)),T.coins+=Zs(),x.coinsF=0;const i=vo();at(),Hd({endless:!0,dist:n,best:T.stats.endlessBest,isBest:t,coins:Zs(),continues:x.continues,rares:i})}else{const n=`${x.worldId}:${x.lvl}`;ro[n]=(ro[n]||0)+1,T.coins+=Zs();const e=Zs();x.coinsF=0,at(),Hd({endless:!1,coins:e,continues:x.continues})}}function Oy(n){if(x.mode!=="gameover")return!1;const e=50*(x.continues+1);if(n!=="ad")if(n){if(T.items.tickets<=0)return!1;T.items.tickets--}else{if(T.coins<e)return!1;T.coins-=e}x.continues++,at(),x.lives=1,Yc({endless:x.endless,lvl:x.lvl,boss:x.level.boss,lives:1,max:x.maxLives,keep:!0}),Kc(1,x.maxLives),vh();const t=x.endless?x.lastSafe:x.checkpoint;return bo(t.x,t.y,t.z),x.invuln=2.5,x.mode="playing",!0}const ky=()=>50*(x.continues+1);function By(){if(T.items.skip<=0||x.endless)return!1;T.items.skip--;const n=xr(x.worldId);return n.unlocked=Math.max(n.unlocked,Math.min(Zn,x.lvl+1)),at(),mh(x.worldId,Math.min(Zn,x.lvl+1)),!0}function zy(){x.mode="complete",jc(),Ht.win(),xi("medium");const n=x.level,e=Zs(),t=x.coinTotal?e/(x.coinTotal*kr()*Mo().coins):1,i=1+(t>=.5?1:0)+(t>=.8&&x.lostLives===0?1:0),s=x.contents[0].finish,r=s?Re.position.x-s.position.x:0,a=r<-1.15?0:r>1.15?2:1,o=x.contents[0].gates[a]||1,l=(n.boss?150:20)*o,c=xr(x.worldId),d=c.stars[x.lvl]||0;c.stars[x.lvl]=Math.max(d,i);const u=Math.round(x.time*10)/10,h=c.best[x.lvl],m=!h||u<h;m&&(c.best[x.lvl]=u),c.unlocked=Math.max(c.unlocked,Math.min(Zn,x.lvl+1)),T.coins+=e+l,T.stats.levels++,On("levels"),x.lostLives===0&&(T.stats.nodeath++,On("nodeath")),i===3&&(On("stars3"),d<3&&T.stats.threeStars++),n.boss&&(T.stats.bosses++,On("boss")),On("combo",x.bestCombo),T.stats.bestCombo=Math.max(T.stats.bestCombo||0,x.bestCombo),So(n.boss?80:25);const _=vo();let g=null;if(x.lvl>=Zn){const f=Qt[kc(x.worldId)+1];f&&!T.worlds.includes(f.id)&&(T.worlds.push(f.id),g=f.id)}at();for(let f=0;f<4;f++)Nt.emit(new F(Re.position.x+(f-1.5),Re.position.y+2,Re.position.z-2),[16765498,16734858,5951999,8315770][f],25,6,1.2,5,1,.45);x.lastReward=e+l,Ty({stars:i,earned:e,bonus:l,gateMult:o,combo:x.bestCombo,collected:x.coinTotal,boss:n.boss,time:u,best:c.best[x.lvl],record:m&&!!h,worldId:x.worldId,lvl:x.lvl,rares:_,newWorld:g})}const Gy=new Jr(.7,1),Hy=new An({color:5909018,emissive:16734720,emissiveIntensity:.9,roughness:.8}),yh=new uo(.9,1.25,32);yh.rotateX(-Math.PI/2);for(let n=0;n<6;n++){const e=new mt,t=new xe(Gy,Hy),i=new xe(yh,new Fn({color:16722474,transparent:!0,opacity:.7,depthWrite:!1})),s=new Ot(new It({map:wn,color:16742938,transparent:!0,blending:Tn,depthWrite:!1}));s.scale.set(2.4,2.4,1),t.add(s),e.add(t,i),e.visible=!1,en.add(e),Yr.push({g:e,rock:t,ring:i,active:!1,t:0,target:new F})}function Vy(n){if(x.level?.boss){if(x.meteorT-=n,x.meteorT<=0){x.meteorT=1.7-x.level.d*.6+Math.random()*.5;const e=Re.position.z-(x.speedNow*1.3+3);rf(Re.position.x,e,99);let t=null;for(const s of hr())e<=s.z0&&e>=s.z1&&!s.fallen&&(t=s);const i=Yr.find(s=>!s.active);if(t&&i){const s=At(t,e);i.target.set(s.x+(t.offset||0)+(Math.random()-.5)*(t.w-1),s.y,e),Math.random()<.45&&(i.target.x=Re.position.x+(Math.random()-.5)*.6),i.active=!0,i.t=0,i.g.visible=!0,i.ring.position.copy(i.target).y+=.04}}for(const e of Yr){if(!e.active)continue;e.t+=n/1.3;const t=Math.min(1,e.t);if(e.rock.position.set(e.target.x+6*(1-t),e.target.y+.7+26*(1-t)*(1-t),e.target.z-9*(1-t)),e.rock.rotation.x+=n*5,e.ring.material.opacity=.4+Math.sin(e.t*30)*.3,e.ring.scale.setScalar(1.2-t*.3),t>=1){e.active=!1,e.g.visible=!1,Nt.emit(e.target.clone().setY(e.target.y+.5),16742938,30,6,.8,8,1,.5),Ht.meteor();const i=Math.hypot(Re.position.x-e.target.x,Re.position.z-e.target.z);i<6&&T.settings.shake&&(x.shake=Math.max(x.shake,.25*(1-i/6)+.05)),i<1.4&&Re.position.y-je<e.target.y+1.3&&x.mode==="playing"&&xh()}}}}const rn=new F,Wd=new F,Xd=new xs,In=new Vt;function bh(n){Un+=n;const e=x.power.slow>0?.6:1,t=x.mode==="paused"?0:n*e;x.wt+=t,x.env&&x.env.anim.forEach(s=>s(n,Un,Re.position));for(const s of x.contents)s.anim.forEach(r=>r(t,x.wt,Re.position));x.mode==="playing"?(qy(n,e),Vy(n*e)):x.mode==="intro"?(x.introT-=n,x.introT<=0&&(x.mode="playing")):x.mode==="dying"&&(x.vy-=x.gravity*n,Re.position.y+=x.vy*n,x.deathReason==="hit"&&(Re.position.z+=3*n),x.deadTimer-=n,x.deadTimer<=0&&Ny()),Wy(n),Nt.update(n),En&&En.update(n),us.strength=x.power.speed>0?.6:En?.14:.28,us.update(Re.position,je,Un),io.position.copy(Re.position),io.visible=x.power.shield>0&&(x.power.shield>2||Math.sin(Un*20)>0),Re.visible=!(x.invuln>0&&x.mode==="playing"&&Math.sin(Un*30)>.3);const i=x.power.ghost>0;if(Re.material.transparent=i||Re.userData.baseTransparent,Re.material.opacity=i?.4:Re.userData.baseOpacity,so.position.copy(Re.position),so.visible=Re.visible,ds.visible&&(ds.position.copy(Re.position),ds.material.opacity=.35+Math.sin(Un*4)*.15),x.power.star>0&&Math.random()<.5&&Nt.emit(Re.position,new et().setHSL(Math.random(),1,.6),1,2,.4,0,1,.3),x.cullT-=n,x.cullT<=0){x.cullT=.25;const s=Re.position.z;for(const r of x.contents){for(const a of r.segs)a.mesh&&(a.mesh.visible=a.z1<s+25&&a.z0>s-175&&!(a.fallen&&a.mesh.position.y<-20));for(const a of r.obstacles)a.type!=="boulder"&&(a.mesh.visible=Math.abs(a.z-s)<175);for(const a of r.checkpoints)a.mesh.visible=Math.abs(a.z-s)<175;for(const a of r.pads)a.mesh.visible=Math.abs(a.z-s)<175}}rn.set(Re.position.x+.95,Re.position.y+.95+Math.sin(Un*4)*.15,Re.position.z+.5),yi.position.lerp(rn,1-Math.pow(.002,n)),Qc.position.set(Re.position.x,Re.position.y+1.5,Re.position.z+1),Vi.position.set(Re.position.x-6,Re.position.y+14,Re.position.z+8),Vi.target.position.copy(Re.position),jy(n)}function Wy(n){for(const e of x.contents)e.coins.forEach((t,i)=>{let s=1,r=1;In.position.copy(t.pos),t.seg&&!t.taken&&!t.magnet&&(In.position.x=t.home.x+(t.seg.offset||0)),In.position.y+=Math.sin(Un*3+i*.7)*.1;let a=Un*2.6+i*.5;if(t.taken){t.pop=Math.max(0,t.pop-n);const o=1-t.pop/.35;In.position.y+=o*1.2,a+=o*12,s=t.pop>0?o<.5?1+o*.8:(1-o)*2.8:0,r=s*1.6}In.rotation.set(0,a,0),In.scale.setScalar(s),In.updateMatrix(),e.coinMesh.setMatrixAt(i,In.matrix),In.quaternion.copy(Gt.quaternion),In.scale.setScalar(r*(.85+Math.sin(Un*4+i)*.15)),In.updateMatrix(),e.coinGlow.setMatrixAt(i,In.matrix)}),e.coinMesh.instanceMatrix.needsUpdate=!0,e.coinGlow.instanceMatrix.needsUpdate=!0,e.gems.forEach(t=>{t.mesh.rotation.y+=n*2,t.mesh.visible=!t.taken}),e.powerups.forEach((t,i)=>{t.mesh.rotation.y+=n*1.5,t.mesh.position.y=t.y+Math.sin(Un*3+i)*.15,t.mesh.visible=!t.taken});if(_l-=n,_l<=0&&x.contents.length&&T.settings.particles){_l=.4;const e=x.contents[Math.floor(Math.random()*x.contents.length)],t=e.coins[Math.floor(Math.random()*e.coins.length)];t&&!t.taken&&Math.abs(t.pos.z-Re.position.z)<30&&Nt.emit(rn.set(t.pos.x+(Math.random()-.5)*.5,t.pos.y+.25,t.pos.z),16777215,1,.4,.45,0,1,.25)}}function bc(){return x.combo>=20?3:x.combo>=10?2:x.combo>=5?1.5:1}function Xy(n){n.taken=!0,n.pop=.35,x.combo=x.time-x.lastCoinT<Ku()?x.combo+1:1,x.lastCoinT=x.time,x.bestCombo=Math.max(x.bestCombo,x.combo),(x.combo===5||x.combo===10||x.combo===20)&&dt(k("combo",{n:bc()}),900),x.combo%10===0&&So(1);const e=kr()*(x.power.x2>0?2:1)*Mo().coins*bc();x.coinsF+=e,T.stats.coins+=1,On("coins"),Ht.coin(),Nt.emit(n.pos,16765498,7,2.6,.45,4,1,.26),Nt.emit(n.pos,16777215,3,1.6,.3,0,1,.2)}function qy(n,e){const t=x.level,i=Re.position;x.time+=n,T.stats.time+=n;const s=T.settings.control==="joystick";let r=(x.endless?8.5+Math.min(6,x.distance/330):t.speed)*Mo().speed*({slow:.85,normal:1,fast:1.15}[T.settings.ballSpeed]||1);x.power.star>0&&(r*=1.25),x.power.speed>0&&(r*=1.55),s&&(r*=1+ur.y*.35),r*=e===1?1:.7,x.speedNow=r,i.z-=r*n;const a=(t.icy||x.worldId==="ice")&&x.onGround;ii.left&&(x.desiredX-=7*n),ii.right&&(x.desiredX+=7*n),s?(x.vx=Vn.damp(x.vx,ur.x*7,a?2.5:8,n),(ii.left||ii.right)&&(x.vx=(ii.right-ii.left)*7)):(x.desiredX=Vn.clamp(x.desiredX,i.x-4,i.x+4),x.vx=Vn.damp(x.vx,Vn.clamp((x.desiredX-i.x)*14,-13,13),a?3:18,n)),i.x+=x.vx*n,s&&(x.desiredX=i.x);for(const g of hr())g.wind&&i.z<=g.z0&&i.z>=g.z1&&(i.x+=g.wind*n,x.desiredX+=g.wind*n);x.onGround&&x.seg&&x.seg.type==="moving"&&(i.x+=x.seg.delta||0,x.desiredX+=x.seg.delta||0);const o=x.onGround;if(x.power.fly>0){const g=x.lastGroundY+je+1.4;(i.y<g||x.vy<0)&&(x.vy=Math.max(x.vy,0),i.y=Vn.damp(i.y,g,4,n))}x.vy-=x.gravity*n*(x.power.fly>0?.25:1),i.y+=x.vy*n;const l=rf(i.x,i.z,i.y-je),c=i.y-je;if(l&&x.vy<=0&&(c<=l.y||o&&c-l.y<.3)){!o&&x.vy<-5&&(Ht.land(),Nt.emit(new F(i.x,l.y,i.z),x.env.theme.top,8,2,.4,3,.5,.35)),i.y=l.y+je,x.vy=0,x.onGround=!0,x.coyote=.12,x.seg=l.seg,x.lastGroundY=l.y,x.usedDouble=!1;const g=l.seg;g.type==="crumble"&&!g.triggered&&(g.triggered=x.wt),(g.type==="normal"||g.type==="ice"||g.type==="bridge")&&!g.wind&&g.w>=3&&x.lastSafe.set(l.cx,l.y+je,Math.min(g.z0-.5,i.z+1))}else x.onGround=!1,x.coyote-=n;if(i.y<x.lastGroundY-6&&x.power.fly<=0){af("fall");return}for(const g of hr())g.type==="crumble"&&g.triggered&&!g.fallen&&x.wt-g.triggered>.5&&(g.fallen=!0,Ht.crumble(),Nt.emit(rn.set(At(g,(g.z0+g.z1)/2).x,g.y0,(g.z0+g.z1)/2),13214570,14,2,.6,6,.5,.4));rn.set(x.vx,0,-r),Wd.set(rn.z,0,-rn.x).normalize(),Xd.setFromAxisAngle(Wd,rn.length()*n/je),Re.quaternion.premultiply(Xd),x.trailT-=n;const d=Zu(T.equip.trail);if(x.trailT<=0&&T.settings.trailFx){x.trailT=.06;const g=rn.set(i.x+(Math.random()-.5)*.4,i.y-.1,i.z+.6);En&&Math.random()<.6&&En.emit(g.setY(i.y-.25),16777215,1,.4,.7,-.5,.6,.28),d.spark&&Nt.emit(g,d.spark,d.mode==="spark"?4:2,d.mode==="spark"?2.5:1,.4,0,1,.22)}const u=!!T.equip.pet,h=x.power.magnet>0,m=ty();for(const g of x.contents){for(const f of g.coins)f.taken||Math.abs(f.pos.z-i.z)>m+2||(f.seg&&!f.magnet&&(f.pos.x=f.home.x+(f.seg.offset||0)),h&&f.pos.distanceTo(i)<m&&(f.magnet=!0,f.pos.lerp(i,Math.min(1,n*9))),(f.pos.distanceTo(i)<.9||u&&f.pos.distanceTo(yi.position)<1.6)&&Xy(f));for(const f of g.gems)!f.taken&&f.mesh.position.distanceTo(i)<1.1&&(f.taken=!0,x.coinsF+=5*kr(),Ht.gem(),xi("light"),Nt.emit(f.mesh.position,3532511,30,5,.9,3,1,.4),dt("💎 +5"));for(const f of g.powerups)if(!f.taken&&f.mesh.position.distanceTo(i)<1.2){if(f.taken=!0,Ht.power(),xi("light"),f.kind==="coinrain"){const p=Math.round(20*kr());x.coinsF+=p;for(let y=0;y<6;y++)Nt.emit(rn.set(i.x+(Math.random()-.5)*3,i.y+3,i.z-2),16765498,8,2,1.2,6,.3,.4)}else x.power[f.kind]=Qa(f.kind);T.stats.powerups++,On("power"),Nt.emit(f.mesh.position,16777215,26,5,.8,2,1,.35),dt(k("p_"+f.kind)+"!")}for(const f of g.pads)f.type==="jump"&&x.vy<=1&&i.y-je<f.y+1.3&&Math.hypot(f.x-i.x,f.z-i.z)<.95&&(!f.used||x.wt-f.used>1)?(f.used=x.wt,x.vy=Vn.clamp(x.gravity*((f.gap+3)/Math.max(4,r))/2,Py*.8,24),x.onGround=!1,x.coyote=0,Ht.pad(),xi("medium"),Nt.emit(rn.set(f.x,f.y+.3,f.z),8322922,24,4,.6,3,1,.35)):f.type==="boost"&&Math.abs(f.x-i.x)<.95&&Math.abs(f.z-i.z)<1.6&&i.y-je<f.y+.4&&((!f.used||x.wt-f.used>1.5)&&(f.used=x.wt,Ht.boost()),x.power.speed=Math.max(x.power.speed,1.6))}my(Zs()),x.combo&&x.time-x.lastCoinT>Ku()&&(x.combo=0);for(const g of x.contents)for(const f of g.chests)if(!f.taken&&f.mesh.position.distanceTo(i)<1.05){f.taken=!0,f.mesh.visible=!1;const p=Math.round((60+Math.random()*90)*kr());x.coinsF+=p,T.stats.chests=(T.stats.chests||0)+1,T.chests[`${x.worldId}:${x.lvl}`]=!0,On("chest"),at(),Ht.gift(),xi("medium"),Nt.emit(f.mesh.position,16765498,40,6,1,4,1,.45),dt(k("chestFound",{n:p}),1800),So(10)}x.worldId==="meadow"&&x.lvl<=3&&!x.endless&&$y(i);const _=x.wt;for(const g of x.contents)for(const f of g.obstacles){if(Math.abs(f.z-i.z)>40&&f.type!=="boulder")continue;let p=!1;if(f.type==="bumper"){const y=At(f.seg,f.z);f.mesh.position.set(y.x+Math.sin(_*f.speed+f.phase)*f.range,y.y+.4,f.z),p=Math.abs(f.mesh.position.x-i.x)<.6+je*.85&&Math.abs(f.z-i.z)<.45+je*.85&&i.y-je<y.y+.8}else if(f.type==="spike")p=Math.hypot(f.x-i.x,f.z-i.z)<.55+je*.6&&i.y-je<f.y+.75;else if(f.type==="hammer"){const y=Math.sin(_*f.speed+f.phase)*1.15;f.pivot.rotation.z=y,rn.set(f.x+Math.sin(y)*f.len,f.y+4.6-Math.cos(y)*f.len,f.z),p=rn.distanceTo(i)<je+.62}else if(f.type==="boulder"){!f.active&&i.z>f.home&&i.z-f.home<38&&(f.active=!0,f.cur=f.home),f.active&&(f.cur+=f.speed*n*e,f.cur>f.seg.z0+1&&(f.active=!1,f.cur=f.home));const y=At(f.seg,Math.min(f.cur,f.seg.z0));f.mesh.position.set(f.x,y.y+.85,f.cur),f.mesh.rotation.x+=(f.active?f.speed:0)*n/.85,f.mesh.visible=f.active,p=f.active&&f.mesh.position.distanceTo(i)<je+.8}else if(f.type==="saw"){const y=At(f.seg,f.z),E=y.x+Math.sin(_*f.speed+f.phase)*f.range;f.mesh.position.set(E,y.y,f.z),f.blade.rotation.z-=n*14,p=Math.abs(E-i.x)<.55+je*.75&&Math.abs(f.z-i.z)<.15+je*.8&&i.y-je<y.y+1.05}else if(f.type==="sweeper"){const y=_*f.speed+f.phase;f.bar.rotation.y=y;const E=Math.cos(y),b=-Math.sin(y),L=i.x-f.x,C=i.z-f.z,I=Vn.clamp(L*E+C*b,-f.len,f.len);p=Math.hypot(L-I*E,C-I*b)<je*.75+.11&&i.y-je<f.y+.48}else if(f.type==="wall")p=Math.abs(f.z-i.z)<.2+je*.9&&i.y-je<f.y+1.4&&Math.abs(i.x-f.x-f.hole)>.8-je*.55;else if(f.type==="popspikes"){const y=(_+f.phase)%f.period<f.period*.45;f.spikes.position.y=Vn.damp(f.spikes.position.y,y?0:-.62,14,n),p=f.spikes.position.y>-.3&&Math.abs(f.z-i.z)<.6+je*.6&&Math.abs(i.x-f.x)<f.w/2&&i.y-je<f.y+.5}else if(f.type==="crusher"){const y=(_+f.phase)%f.period/f.period,E=y<.45?3.3:y<.53?3.3-(y-.45)/.08*2.8:y<.75?.5:.5+(y-.75)/.25*2.8;y>=.53&&y<.6&&!f.slam&&(f.slam=!0,Math.abs(f.z-i.z)<12&&(Ht.crumble(),T.settings.shake&&Math.abs(f.z-i.z)<6&&(x.shake=Math.max(x.shake,.15)))),y<.5&&(f.slam=!1),f.block.position.y=E,f.shadow.material.opacity=.15+(1-(E-.5)/2.8)*.4,p=E<1.5&&Math.abs(i.x-f.x)<.75+je*.7&&Math.abs(i.z-f.z)<.65+je*.7}else if(f.type==="cannon"){const y=(_+f.phase)%f.period/f.period;if(f.ball.visible=y<.5,f.ball.visible){const E=y/.5,b=f.side*(f.w/2+.6),L=-f.side*(f.w/2+1.2);f.ball.position.set(b+(L-b)*E,.42,0),p=Math.hypot(f.x+f.ball.position.x-i.x,f.z-i.z)<je*.8+.32&&i.y-je<f.y+.75}}else if(f.type==="laser"){const y=(_+f.phase)%f.period<f.period*.55;f.beam.visible=y,f.glow.visible=y,p=y&&Math.abs(f.z-i.z)<.3+je*.6&&i.y-je<f.y+.62&&Math.abs(f.x-i.x)<f.w/2}if(p&&(xh(),x.mode!=="playing"))return}for(const g of x.contents)for(const f of g.checkpoints)!f.reached&&i.z<f.z&&(f.reached=!0,x.checkpoint.set(f.x,f.y+je,f.z),f.flagMat.color.setHex(16765498),f.flagMat.emissive.setHex(16752640),Ht.checkpoint(),dt(k("checkpoint")),Nt.emit(rn.set(f.x,f.y+2,f.z),4906624,24,4,.8,4,1,.35));for(const g in x.power)x.power[g]=Math.max(0,x.power[g]-n);if(x.invuln=Math.max(0,x.invuln-n),x.endless){for(x.distance=Math.max(x.distance,x.startZ-i.z);x.gen.z>i.z-170;)yc();for(;x.contents.length>1&&x.contents[0].minZ>i.z+30;)x.contents.shift().dispose()}x.hudTimer-=n,x.hudTimer<=0&&(x.hudTimer=.2,xy(x.power,x.combo>=5?bc():0),x.endless?_y(Math.floor(x.distance)):gy(Vn.clamp((x.startZ-i.z)/(x.startZ-t.finishZ),0,1))),!x.endless&&i.z<t.finishZ&&zy()}function $y(n){const e=i=>{const s=n.z-i;for(const r of hr())if(s<=r.z0&&s>=r.z1)return!0;return!1},t=i=>{!x.hints[i]&&!T.hintsSeen?.[i+x.lvl]&&(x.hints[i]=!0,dt(k(i),1800))};!e(x.speedNow*.6)&&e(0)&&t("hintJump");for(const i of x.contents){for(const s of i.obstacles)s.z<n.z&&n.z-s.z<x.speedNow*1.1&&t("hintDodge");for(const s of i.powerups)!s.taken&&s.z<n.z&&n.z-s.z<x.speedNow*1.1&&t("hintPower")}}const Qi=new F,qd=new F,Yy=new URLSearchParams(location.search).has("bg"),$d={near:[2.7,6.2],normal:[3.3,7.6],far:[4.3,9.8]};function jy(n){const e=Re.position;if(x.mode==="menu"||x.mode==="loading"){const a=Un*.12;if(Yy){Qi.set(e.x+Math.sin(a)*15,e.y+8.5,e.z+Math.cos(a)*15-6),Gt.position.lerp(Qi,1-Math.pow(.02,n)),Gt.lookAt(e.x,e.y-1.5,e.z-6);return}Qi.set(e.x+Math.sin(a)*10,e.y+4.5,e.z+Math.cos(a)*10-4),Gt.position.lerp(Qi,1-Math.pow(.02,n)),Gt.lookAt(e.x,e.y+.5,e.z-4);return}if(x.mode==="dying"&&x.deathReason==="fall"){Gt.lookAt(e.x*.5+Gt.position.x*.5,e.y,e.z-3);return}const[t,i]=$d[T.settings.camera]||$d.normal,s=Math.max(e.y,x.lastGroundY+je-1);if(Qi.set(e.x*.75,s+t,e.z+i),x.mode==="intro"){const a=1-Math.max(0,x.introT)/(x.endless?.9:1.7),o=a*a*(3-2*a);rn.set(e.x+6,e.y+13,e.z-18).lerp(Qi,o),Gt.position.copy(rn)}else Gt.position.lerp(Qi,1-Math.pow(5e-4,n));if(qd.set(e.x*.9,(x.mode==="dying"?e.y:s)+.3,e.z-5),Gt.lookAt(qd),x.shake>0){x.shake=Math.max(0,x.shake-n);const a=x.shake*.6;Gt.position.x+=(Math.random()-.5)*a,Gt.position.y+=(Math.random()-.5)*a}const r=x.power.speed>0&&x.mode==="playing"?70:60;Math.abs(Gt.fov-r)>.1&&(Gt.fov=Vn.damp(Gt.fov,r,4,n),Gt.updateProjectionMatrix(),wo())}function wo(){const n=li.domElement.height/(2*Math.tan(Vn.degToRad(Gt.fov/2)));Nt.setScale(n),En&&En.setScale(n)}const jr=li.domElement;let Zt=null;addEventListener("pointerdown",()=>po(),!0);jr.addEventListener("pointerdown",n=>{if(x.mode==="intro"){gh();return}if(!(x.mode!=="playing"||T.settings.control!=="drag")){if(Zt){Ms();return}Zt={id:n.pointerId,x0:n.clientX,y0:n.clientY,last:n.clientX,t0:performance.now(),moved:!1,jumped:!1},jr.setPointerCapture(n.pointerId)}});jr.addEventListener("pointermove",n=>{!Zt||n.pointerId!==Zt.id||(x.desiredX+=(n.clientX-Zt.last)*((T.settings.sens||9)/innerWidth),Zt.last=n.clientX,Math.abs(n.clientX-Zt.x0)>12&&(Zt.moved=!0),T.settings.jump!=="button"&&!Zt.jumped&&Zt.y0-n.clientY>55&&(Zt.jumped=!0,Ms()))});const Mh=n=>{!Zt||n.pointerId!==Zt.id||(T.settings.jump==="tap"&&!Zt.moved&&!Zt.jumped&&performance.now()-Zt.t0<280&&Ms(),Zt=null)};jr.addEventListener("pointerup",Mh);jr.addEventListener("pointercancel",Mh);const pr=yo("joystick"),Sh=yo("stick");let oo=null;function wh(n){const e=pr.getBoundingClientRect(),t=e.left+e.width/2,i=e.top+e.height/2;let s=n.clientX-t,r=n.clientY-i;const a=35,o=Math.hypot(s,r)||1;o>a&&(s=s/o*a,r=r/o*a),ur.x=s/a,ur.y=-r/a,Sh.style.transform=`translate(${s}px,${r}px)`}pr.addEventListener("pointerdown",n=>{oo=n.pointerId,pr.setPointerCapture(oo),wh(n)});pr.addEventListener("pointermove",n=>{n.pointerId===oo&&wh(n)});const Eh=()=>{oo=null,ur.x=0,ur.y=0,Sh.style.transform="translate(0,0)"};pr.addEventListener("pointerup",Eh);pr.addEventListener("pointercancel",Eh);yo("jumpBtn").addEventListener("pointerdown",n=>{n.preventDefault(),Ms()});addEventListener("keydown",n=>{(n.key==="ArrowLeft"||n.key==="a")&&(ii.left=!0),(n.key==="ArrowRight"||n.key==="d")&&(ii.right=!0),(n.key===" "||n.key==="ArrowUp"||n.key==="w")&&Ms(),(n.key==="Escape"||n.key==="p")&&(x.mode==="paused"?_h():sf())});addEventListener("keyup",n=>{(n.key==="ArrowLeft"||n.key==="a")&&(ii.left=!1),(n.key==="ArrowRight"||n.key==="d")&&(ii.right=!1)});function Th(){Fi=ch(),li.setPixelRatio(Math.min(devicePixelRatio,Fi==="high"?2:Fi==="medium"?1.5:1));const n=Fi==="high"&&T.settings.shadows;li.shadowMap.enabled=n,Vi.castShadow=n,Nt.enabled=T.settings.particles,us.mesh.visible=T.settings.trailFx,li.setSize(innerWidth,innerHeight),wo()}function Ky(){x.mode==="menu"&&nf()}let qn=null;function of(){if(qn)return qn;const n=new Du({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});n.setPixelRatio(1),n.setSize(160,160);const e=new _u,t=new gn(35,1,.1,20);t.position.set(0,.35,2.4),t.lookAt(0,.05,0),e.add(new Su(16777215,4478310,2.2));const i=new Tu(16777215,2.2);i.position.set(-2,3,3),e.add(i);const s=new xe(new kn(.5,32,24),go("classic")),r=new xe(new Qr(.515,.05,8,40),new An({color:16777215}));r.rotation.x=Math.PI/2,s.add(r);const a=new Ot(new It({transparent:!0}));a.scale.set(.78,.39,1),a.position.set(0,.06,.52);const o=new Ot(new It({transparent:!0}));o.scale.set(.8,.4,1),o.position.set(0,.02,.56);const l=new Ot(new It({transparent:!0}));l.scale.set(.62,.62,1),l.position.set(0,.7,.05);const c=new Ot(new It({transparent:!0}));return c.position.set(0,.1,-.1),e.add(s,a,o,l,c),qn={r:n,sc:e,cam:t,b:s,rg:r,eyes:a,face:o,hat:l,back:c,cfg:null,spin:0},qn}function Mc(n){const e=of();if(!e.cfg||e.cfg.ball!==n.ball){const t=e.b.material;e.b.material=go(n.ball),t.dispose(),e.rg.visible=ju(n.ball)}for(const[t,i]of[["eyes",e.eyes],["face",e.face],["hat",e.hat],["back",e.back]])i.visible=!!n[t],n[t]&&(i.material.map=Ir(n[t]),i.material.needsUpdate=!0);n.hat&&!Wc(n.hat)?.emojiHat?(e.hat.scale.set(.8,.4,1),e.hat.position.y=.58):(e.hat.scale.set(.62,.62,1),e.hat.position.y=.7),n.back&&fh(e.back,n.back),e.cfg={...n}}const xl=new Map;function Zy(n){if(xl.has(n))return xl.get(n);const e=of(),t=e.cfg,i=e.b.rotation.clone();Mc({ball:n}),e.b.rotation.set(.3,.6,0),e.r.render(e.sc,e.cam);const s=e.r.domElement.toDataURL();return xl.set(n,s),t&&Mc(t),e.b.rotation.copy(i),s}let Ah=!1;function Jy(){return of().r.domElement}function Qy(n){Mc(n)}function e1(n){Ah=n}Av(()=>Ay());Cv(()=>{sf(),Bu()},()=>zu());let Ua=0,vl=0,Na=0;function Ch(){requestAnimationFrame(Ch);const n=Dy.getDelta();if(document.hidden)return;const e=T.settings.battery||T.settings.fps===30;if(Ua+=n,e&&Ua<1/31)return;const t=Math.min(Ua,1/20);Ua=0,bh(t),li.render(en,Gt),Ah&&qn&&(qn.spin+=t,qn.b.rotation.set(.25,qn.spin*1.2,0),qn.r.render(qn.sc,qn.cam)),vl++,Na+=t,Na>=.5&&(vy(Math.round(vl/Na)),vl=0,Na=0)}addEventListener("resize",()=>{Gt.aspect=innerWidth/innerHeight,Gt.updateProjectionMatrix(),li.setSize(innerWidth,innerHeight),wo()});const Rh={startLevel:mh,startEndless:Uy,showMenuScene:nf,pauseGame:sf,resumeGame:_h,continueRun:Oy,continueCost:ky,skipLevel:By,skipIntro:gh,tutorialDone:Iy,applyLook:dh,applyGraphics:Th,applyAudioSettings:fv,reloadScene:Ky,ballThumb:Zy,previewCanvas:Jy,previewSet:Qy,previewActive:e1,exitApp:Rv,state:x,initAudio:po,sfx:Ht,vibrate:xi,jump:Ms},Ph=new URLSearchParams(location.search).has("bg");Cy(Rh);Ph||(Pv(),Fv());Th();dh();if(Ph){document.body.classList.add("bgmode");const n=["meadow","candy","beach","sundarbans","space","cherry","ice","volcano","rainbow"];let e=0;x.mode="menu",ao(n[0],1),setInterval(()=>{e=(e+1)%n.length,x.mode="menu",ao(n[e],1)},9e3)}else nf();Ry();Ch();window.__game={S:x,API:Rh,save:T,update:bh,loseLife:af,jump:Ms,groundAt:rf,ball:Re,ballZ:()=>Re.position.z,THEMES:gs,WORLDS:Qt,worldIndex:kc,GAME:Cn};export{Za as I,Rd as N,Gc as W};
