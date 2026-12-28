(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ro="174",Rh=0,Bo=1,Ph=2,_l=1,xl=2,bn=3,Vn=0,Re=1,Oe=2,En=0,Ii=1,an=2,Oo=3,zo=4,Lh=5,ti=100,Dh=101,Ih=102,Uh=103,Nh=104,Fh=200,kh=201,Bh=202,Oh=203,pa=204,ma=205,zh=206,Vh=207,Gh=208,Hh=209,Wh=210,Xh=211,qh=212,Yh=213,$h=214,ga=0,va=1,_a=2,ki=3,xa=4,Ma=5,ya=6,Sa=7,Ml=0,Kh=1,Zh=2,On=0,yl=1,Sl=2,bl=3,ao=4,Tl=5,wl=6,El=7,Al=300,Bi=301,Oi=302,ba=303,Ta=304,yr=306,us=1e3,on=1001,wa=1002,qe=1003,Jh=1004,Ts=1005,dn=1006,Cr=1007,ni=1008,Rn=1009,Cl=1010,Rl=1011,ds=1012,oo=1013,si=1014,fn=1015,An=1016,co=1017,lo=1018,zi=1020,Pl=35902,Ll=1021,Dl=1022,cn=1023,Il=1024,Ul=1025,Ui=1026,Vi=1027,ho=1028,uo=1029,Nl=1030,fo=1031,po=1033,hr=33776,ur=33777,dr=33778,fr=33779,Ea=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,La=37492,Da=37496,Ia=37808,Ua=37809,Na=37810,Fa=37811,ka=37812,Ba=37813,Oa=37814,za=37815,Va=37816,Ga=37817,Ha=37818,Wa=37819,Xa=37820,qa=37821,pr=36492,Ya=36494,$a=36495,Fl=36283,Ka=36284,Za=36285,Ja=36286,jh=3200,Qh=3201,kl=0,tu=1,Tn="",Ne="srgb",Gi="srgb-linear",vr="linear",oe="srgb",fi=7680,Vo=519,eu=512,nu=513,iu=514,Bl=515,su=516,ru=517,au=518,ou=519,Go=35044,ws=35048,Ho="300 es",wn=2e3,_r=2001;class Yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wo=1234567;const as=Math.PI/180,fs=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function mo(i,t){return(i%t+t)%t}function cu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lu(i,t,e){return i!==t?(e-i)/(t-i):0}function os(i,t,e){return(1-e)*i+e*t}function hu(i,t,e,n){return os(i,t,1-Math.exp(-e*n))}function uu(i,t=1){return t-Math.abs(mo(i,t*2)-t)}function du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mu(i,t){return i+Math.random()*(t-i)}function gu(i){return i*(.5-Math.random())}function vu(i){i!==void 0&&(Wo=i);let t=Wo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _u(i){return i*as}function xu(i){return i*fs}function Mu(i){return(i&i-1)===0&&i!==0}function yu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:as,RAD2DEG:fs,generateUUID:oi,clamp:Yt,euclideanModulo:mo,mapLinear:cu,inverseLerp:lu,lerp:os,damp:hu,pingpong:uu,smoothstep:du,smootherstep:fu,randInt:pu,randFloat:mu,randFloatSpread:gu,seededRandom:vu,degToRad:_u,radToDeg:xu,isPowerOfTwo:Mu,ceilPowerOfTwo:yu,floorPowerOfTwo:Su,setQuaternionFromProperEuler:bu,normalize:Ie,denormalize:Pi};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,s,r,a,o,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],S=s[1],x=s[4],v=s[7],w=s[2],b=s[5],A=s[8];return r[0]=a*_+o*S+c*w,r[3]=a*g+o*x+c*b,r[6]=a*p+o*v+c*A,r[1]=l*_+h*S+u*w,r[4]=l*g+h*x+u*b,r[7]=l*p+h*v+u*A,r[2]=d*_+f*S+m*w,r[5]=d*g+f*x+m*b,r[8]=d*p+f*v+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new Wt;function Ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){const i=xr("canvas");return i.style.display="block",i}const Xo={};function Jn(i){i in Xo||(Xo[i]=!0,console.warn(i))}function wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Eu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Au(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qo=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yo=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){const i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?vr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:qo,fromXYZ:Yo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:qo,fromXYZ:Yo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}const jt=Cu();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let pi;class Ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pi===void 0&&(pi=xr("canvas")),pi.width=t.width,pi.height=t.height;const n=pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=pi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pu=0;class go{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pr(s[a].image)):r.push(Pr(s[a]))}else r=Pr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ru.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lu=0;class Pe extends Yi{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=on,s=on,r=dn,a=ni,o=cn,c=Rn,l=Pe.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=oi(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Al;Pe.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(f+1)/2,w=(p+1)/2,b=(h+d)/4,A=(u+_)/4,R=(m+g)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=A/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Du extends Yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new go(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends Du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zl extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iu extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ci{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-o;const p=c*d+l*f+h*m+u*_,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const w=Math.sqrt(x),b=Math.atan2(w,p*S);g=Math.sin(g*b)/w,o=Math.sin(o*b)/w}const v=o*S;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-o){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($o.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($o.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new D,$o=new ci;class li{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),As.subVectors(this.max,Ji),mi.subVectors(t.a,Ji),gi.subVectors(t.b,Ji),vi.subVectors(t.c,Ji),Dn.subVectors(gi,mi),In.subVectors(vi,gi),Xn.subVectors(mi,vi);let e=[0,-Dn.z,Dn.y,0,-In.z,In.y,0,-Xn.z,Xn.y,Dn.z,0,-Dn.x,In.z,0,-In.x,Xn.z,0,-Xn.x,-Dn.y,Dn.x,0,-In.y,In.x,0,-Xn.y,Xn.x,0];return!Dr(e,mi,gi,vi,As)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,mi,gi,vi,As))?!1:(Cs.crossVectors(Dn,In),e=[Cs.x,Cs.y,Cs.z],Dr(e,mi,gi,vi,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vn=[new D,new D,new D,new D,new D,new D,new D,new D],tn=new D,Es=new li,mi=new D,gi=new D,vi=new D,Dn=new D,In=new D,Xn=new D,Ji=new D,As=new D,Cs=new D,qn=new D;function Dr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qn.fromArray(i,r);const o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),c=t.dot(qn),l=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Uu=new li,ji=new D,Ir=new D;class xs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ji,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(Ir)),this.expandByPoint(ji.copy(t.center).sub(Ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _n=new D,Ur=new D,Rs=new D,Un=new D,Nr=new D,Ps=new D,Fr=new D;class Nu{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ur.copy(t).add(e).multiplyScalar(.5),Rs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Ur);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Rs),o=Un.dot(this.direction),c=-Un.dot(Rs),l=Un.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ur).addScaledVector(Rs,d),f}intersectSphere(t,e){_n.subVectors(t.center,this.origin);const n=_n.dot(this.direction),s=_n.dot(_n)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,n,s,r){Nr.subVectors(e,t),Ps.subVectors(n,t),Fr.crossVectors(Nr,Ps);let a=this.direction.dot(Fr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,t);const c=o*this.direction.dot(Ps.crossVectors(Un,Ps));if(c<0)return null;const l=o*this.direction.dot(Nr.cross(Un));if(l<0||c+l>a)return null;const h=-o*Un.dot(Fr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,m,_,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/_i.setFromMatrixColumn(t,0).length(),r=1/_i.setFromMatrixColumn(t,1).length(),a=1/_i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,ku)}lookAt(t,e,n){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Nn.crossVectors(n,Ge),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Nn.crossVectors(n,Ge)),Nn.normalize(),Ls.crossVectors(Ge,Nn),s[0]=Nn.x,s[4]=Ls.x,s[8]=Ge.x,s[1]=Nn.y,s[5]=Ls.y,s[9]=Ge.y,s[2]=Nn.z,s[6]=Ls.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],x=n[7],v=n[11],w=n[15],b=s[0],A=s[4],R=s[8],y=s[12],M=s[1],L=s[5],B=s[9],k=s[13],O=s[2],W=s[6],G=s[10],K=s[14],Y=s[3],ot=s[7],et=s[11],ft=s[15];return r[0]=a*b+o*M+c*O+l*Y,r[4]=a*A+o*L+c*W+l*ot,r[8]=a*R+o*B+c*G+l*et,r[12]=a*y+o*k+c*K+l*ft,r[1]=h*b+u*M+d*O+f*Y,r[5]=h*A+u*L+d*W+f*ot,r[9]=h*R+u*B+d*G+f*et,r[13]=h*y+u*k+d*K+f*ft,r[2]=m*b+_*M+g*O+p*Y,r[6]=m*A+_*L+g*W+p*ot,r[10]=m*R+_*B+g*G+p*et,r[14]=m*y+_*k+g*K+p*ft,r[3]=S*b+x*M+v*O+w*Y,r[7]=S*A+x*L+v*W+w*ot,r[11]=S*R+x*B+v*G+w*et,r[15]=S*y+x*k+v*K+w*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],S=u*g*l-_*d*l+_*c*f-o*g*f-u*c*p+o*d*p,x=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,v=h*_*l-m*u*l+m*o*f-a*_*f-h*o*p+a*u*p,w=m*u*c-h*_*c-m*o*d+a*_*d+h*o*g-a*u*g,b=e*S+n*x+s*v+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=S*A,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*A,t[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*p+n*c*p)*A,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*A,t[4]=x*A,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*A,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*A,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*A,t[8]=v*A,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*A,t[12]=w*A,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*A,t[14]=(m*o*s-a*_*s-m*n*c+e*_*c+a*n*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,_=a*h,g=a*u,p=o*u,S=c*l,x=c*h,v=c*u,w=n.x,b=n.y,A=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+v)*w,s[2]=(m-x)*w,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+p))*b,s[6]=(g+S)*b,s[7]=0,s[8]=(m+x)*A,s[9]=(g-S)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=_i.set(s[0],s[1],s[2]).length();const a=_i.set(s[4],s[5],s[6]).length(),o=_i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);const l=1/r,h=1/a,u=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,e.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=wn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(o===wn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===_r)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,f=(n+s)*h;let m,_;if(o===wn)m=(a+r)*u,_=-2*u;else if(o===_r)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _i=new D,en=new re,Fu=new D(0,0,0),ku=new D(1,1,1),Nn=new D,Ls=new D,Ge=new D,Ko=new re,Zo=new ci;class hn{constructor(t=0,e=0,n=0,s=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ko.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ko,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zo.setFromEuler(this),this.setFromQuaternion(Zo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class Vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bu=0;const Jo=new D,xi=new ci,xn=new re,Ds=new D,Qi=new D,Ou=new D,zu=new ci,jo=new D(1,0,0),Qo=new D(0,1,0),tc=new D(0,0,1),ec={type:"added"},Vu={type:"removed"},Mi={type:"childadded",child:null},kr={type:"childremoved",child:null};class Se extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new D,e=new hn,n=new ci,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Wt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.multiply(xi),this}rotateOnWorldAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.premultiply(xi),this}rotateX(t){return this.rotateOnAxis(jo,t)}rotateY(t){return this.rotateOnAxis(Qo,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return Jo.copy(t).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jo,t)}translateY(t){return this.translateOnAxis(Qo,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Qi,Ds,this.up):xn.lookAt(Ds,Qi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),xi.setFromRotationMatrix(xn),this.quaternion.premultiply(xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vu),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new D(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new D,Mn=new D,Br=new D,yn=new D,yi=new D,Si=new D,nc=new D,Or=new D,zr=new D,Vr=new D,Gr=new pe,Hr=new pe,Wr=new pe;class rn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),Mn.subVectors(n,e),Br.subVectors(t,e);const a=nn.dot(nn),o=nn.dot(Mn),c=nn.dot(Br),l=Mn.dot(Mn),h=Mn.dot(Br),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Gr.setScalar(0),Hr.setScalar(0),Wr.setScalar(0),Gr.fromBufferAttribute(t,e),Hr.fromBufferAttribute(t,n),Wr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gr,r.x),a.addScaledVector(Hr,r.y),a.addScaledVector(Wr,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),Mn.subVectors(t,e),nn.cross(Mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),nn.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;yi.subVectors(s,n),Si.subVectors(r,n),Or.subVectors(t,n);const c=yi.dot(Or),l=Si.dot(Or);if(c<=0&&l<=0)return e.copy(n);zr.subVectors(t,s);const h=yi.dot(zr),u=Si.dot(zr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(yi,a);Vr.subVectors(t,r);const f=yi.dot(Vr),m=Si.dot(Vr);if(m>=0&&f<=m)return e.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Si,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return nc.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(nc,o);const p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(yi,a).addScaledVector(Si,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Xr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=mo(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xr(a,r,t+1/3),this.g=Xr(a,r,t),this.b=Xr(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Gl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return jt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Yt(Ce.r*255,0,255))*65536+Math.round(Yt(Ce.g*255,0,255))*256+Math.round(Yt(Ce.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ne){jt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,s=Ce.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Is);const n=os(Fn.h,Is.h,e),s=os(Fn.s,Is.s,e),r=os(Fn.l,Is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Mt;Mt.NAMES=Gl;let Gu=0;class Ms extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ii,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class se extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new D,Us=new ut;let Hu=0;class ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Go,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Go&&(t.usage=this.usage),t}}class Hl extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wl extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wu=0;const Ke=new re,qr=new Se,bi=new D,He=new li,ts=new li,ye=new D;class _e extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ol(t)?Wl:Hl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return qr.lookAt(t),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(He.min,ts.min),He.expandByPoint(ye),ye.addVectors(He.max,ts.max),He.expandByPoint(ye)):(He.expandByPoint(ts.min),He.expandByPoint(ts.max))}He.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ye.fromBufferAttribute(o,l),c&&(bi.fromBufferAttribute(t,l),ye.add(bi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new D,c[R]=new D;const l=new D,h=new D,u=new D,d=new ut,f=new ut,m=new ut,_=new D,g=new D;function p(R,y,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[R].add(_),o[y].add(_),o[M].add(_),c[R].add(g),c[y].add(g),c[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,y=S.length;R<y;++R){const M=S[R],L=M.start,B=M.count;for(let k=L,O=L+B;k<O;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new D,v=new D,w=new D,b=new D;function A(R){w.fromBufferAttribute(s,R),b.copy(w);const y=o[R];x.copy(y),x.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(b,y);const L=v.dot(c[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,y=S.length;R<y;++R){const M=S[R],L=M.start,B=M.count;for(let k=L,O=L+B;k<O;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ic=new re,Yn=new Nu,Ns=new xs,sc=new D,Fs=new D,ks=new D,Bs=new D,Yr=new D,Os=new D,rc=new D,zs=new D;class U extends Se{constructor(t=new _e,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Os.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Yr.fromBufferAttribute(u,t),a?Os.addScaledVector(Yr,h):Os.addScaledVector(Yr.sub(e),h))}e.add(Os)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Ns.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Ns,sc)===null||Yn.origin.distanceToSquared(sc)>(t.far-t.near)**2))&&(ic.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(ic),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,w=x;v<w;v+=3){const b=o.getX(v),A=o.getX(v+1),R=o.getX(v+2);s=Vs(this,p,t,n,l,h,u,b,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const S=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);s=Vs(this,a,t,n,l,h,u,S,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,w=x;v<w;v+=3){const b=v,A=v+1,R=v+2;s=Vs(this,p,t,n,l,h,u,b,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const S=g,x=g+1,v=g+2;s=Vs(this,a,t,n,l,h,u,S,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Xu(i,t,e,n,s,r,a,o){let c;if(t.side===Re?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Vn,o),c===null)return null;zs.copy(o),zs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(zs);return l<e.near||l>e.far?null:{distance:l,point:zs.clone(),object:i}}function Vs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Fs),i.getVertexPosition(c,ks),i.getVertexPosition(l,Bs);const h=Xu(i,t,e,n,Fs,ks,Bs,rc);if(h){const u=new D;rn.getBarycoord(rc,Fs,ks,Bs,u),s&&(h.uv=rn.getInterpolatedAttribute(s,o,c,l,u,new ut)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,c,l,u,new ut)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new D,materialIndex:0};rn.getNormal(Fs,ks,Bs,d.normal),h.face=d,h.barycoord=u}return h}class dt extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(_,g,p,S,x,v,w,b,A,R,y){const M=v/A,L=w/R,B=v/2,k=w/2,O=b/2,W=A+1,G=R+1;let K=0,Y=0;const ot=new D;for(let et=0;et<G;et++){const ft=et*L-k;for(let wt=0;wt<W;wt++){const Ut=wt*M-B;ot[_]=Ut*S,ot[g]=ft*x,ot[p]=O,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[g]=0,ot[p]=b>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(wt/A),u.push(1-et/R),K+=1}}for(let et=0;et<R;et++)for(let ft=0;ft<A;ft++){const wt=d+ft+W*et,Ut=d+ft+W*(et+1),Z=d+(ft+1)+W*(et+1),X=d+(ft+1)+W*et;c.push(wt,Ut,X),c.push(Ut,Z,X),Y+=6}o.addGroup(f,Y,y),f+=Y,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ue(i){const t={};for(let e=0;e<i.length;e++){const n=Hi(i[e]);for(const s in n)t[s]=n[s]}return t}function qu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const ps={clone:Hi,merge:Ue};var Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ql extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new D,ac=new ut,oc=new ut;class Ze extends ql{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,ac,oc),e.subVectors(oc,ac)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(as*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ti=-90,wi=1;class Ku extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(Ti,wi,t,e);s.layers=this.layers,this.add(s);const r=new Ze(Ti,wi,t,e);r.layers=this.layers,this.add(r);const a=new Ze(Ti,wi,t,e);a.layers=this.layers,this.add(a);const o=new Ze(Ti,wi,t,e);o.layers=this.layers,this.add(o);const c=new Ze(Ti,wi,t,e);c.layers=this.layers,this.add(c);const l=new Ze(Ti,wi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Yl extends Pe{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Bi,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:En});r.uniforms.tEquirect.value=e;const a=new U(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=dn),new Ku(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Qt extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ju={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ju)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Mr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new Mr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ju extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qu extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=qe,h=qe,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cc extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ei=new re,lc=new re,Gs=[],hc=new li,td=new re,es=new U,ns=new xs;class Hs extends U{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,td)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ei),hc.copy(t.boundingBox).applyMatrix4(Ei),this.boundingBox.union(hc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ei),ns.copy(t.boundingSphere).applyMatrix4(Ei),this.boundingSphere.union(ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(es.geometry=this.geometry,es.material=this.material,es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ns.copy(this.boundingSphere),ns.applyMatrix4(n),t.ray.intersectsSphere(ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ei),lc.multiplyMatrices(n,Ei),es.matrixWorld=lc,es.raycast(t,Gs);for(let a=0,o=Gs.length;a<o;a++){const c=Gs[a];c.instanceId=r,c.object=this,e.push(c)}Gs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qu(new Float32Array(s*this.count),s,this.count,ho,fn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kr=new D,ed=new D,nd=new Wt;class jn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Kr.subVectors(n,e).cross(ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nd.getNormalMatrix(t),s=this.coplanarPoint(Kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new xs,Ws=new D;class vo{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],S=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,g-f,v-p).normalize(),n[1].setComponents(c+r,d+l,g+f,v+p).normalize(),n[2].setComponents(c+a,d+h,g+m,v+S).normalize(),n[3].setComponents(c-a,d-h,g-m,v-S).normalize(),n[4].setComponents(c-o,d-u,g-_,v-x).normalize(),e===wn)n[5].setComponents(c+o,d+u,g+_,v+x).normalize();else if(e===_r)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ws.x=s.normal.x>0?t.max.x:t.min.x,Ws.y=s.normal.y>0?t.max.y:t.min.y,Ws.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $l extends Pe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kl extends Pe{constructor(t,e,n,s,r,a,o,c,l,h=Ui){if(h!==Ui&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=si),n===void 0&&h===Vi&&(n=zi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],a=[],o=new D,c=new re;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _o extends mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class id extends _o{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Xs=new D,Zr=new xo,Jr=new xo,jr=new xo;class Zl extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Xs.subVectors(s[0],s[1]).add(s[0]),l=Xs);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Zr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),Jr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),jr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Jr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),jr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zr.calc(c),Jr.calc(c),jr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function sd(i,t){const e=1-i;return e*e*t}function rd(i,t){return 2*(1-i)*i*t}function ad(i,t){return i*i*t}function cs(i,t,e,n){return sd(i,t)+rd(i,e)+ad(i,n)}function od(i,t){const e=1-i;return e*e*e*t}function cd(i,t){const e=1-i;return 3*e*e*i*t}function ld(i,t){return 3*(1-i)*i*i*t}function hd(i,t){return i*i*i*t}function ls(i,t,e,n,s){return od(i,t)+cd(i,e)+ld(i,n)+hd(i,s)}class Jl extends mn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ls(t,s.x,r.x,a.x,o.x),ls(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ud extends mn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ls(t,s.x,r.x,a.x,o.x),ls(t,s.y,r.y,a.y,o.y),ls(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jl extends mn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends mn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ql extends mn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cs(t,s.x,r.x,a.x),cs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends mn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cs(t,s.x,r.x,a.x),cs(t,s.y,r.y,a.y),cs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class th extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(uc(o,c.x,l.x,h.x,u.x),uc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var ja=Object.freeze({__proto__:null,ArcCurve:id,CatmullRomCurve3:Zl,CubicBezierCurve:Jl,CubicBezierCurve3:ud,EllipseCurve:_o,LineCurve:jl,LineCurve3:dd,QuadraticBezierCurve:Ql,QuadraticBezierCurve3:fd,SplineCurve:th});class pd extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ja[s.type]().fromJSON(s))}return this}}class dc extends pd{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new jl(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ql(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Jl(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new th(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new _o(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ri extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new D,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ee extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;S(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function S(){const v=new D,w=new D;let b=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const y=[],M=R/r,L=M*(e-t)+t;for(let B=0;B<=s;B++){const k=B/s,O=k*c+o,W=Math.sin(O),G=Math.cos(O);w.x=L*W,w.y=-M*n+g,w.z=L*G,u.push(w.x,w.y,w.z),v.set(W,A,G).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-M),y.push(m++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const M=_[y][R],L=_[y+1][R],B=_[y+1][R+1],k=_[y][R+1];(t>0||y!==0)&&(h.push(M,L,k),b+=3),(e>0||y!==r-1)&&(h.push(L,B,k),b+=3)}l.addGroup(p,b,0),p+=b}function x(v){const w=m,b=new ut,A=new D;let R=0;const y=v===!0?t:e,M=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;const L=m;for(let B=0;B<=s;B++){const O=B/s*c+o,W=Math.cos(O),G=Math.sin(O);A.x=y*G,A.y=g*M,A.z=y*W,u.push(A.x,A.y,A.z),d.push(0,M,0),b.x=W*.5+.5,b.y=G*.5*M+.5,f.push(b.x,b.y),m++}for(let B=0;B<s;B++){const k=w+B,O=L+B;v===!0?h.push(O,O+1,k):h.push(O+1,O,k),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class be extends ee{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ys extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const x=new D,v=new D,w=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],v),f(e[b+2],w),c(x,v,w,S)}function c(S,x,v,w){const b=w+1,A=[];for(let R=0;R<=b;R++){A[R]=[];const y=S.clone().lerp(v,R/b),M=x.clone().lerp(v,R/b),L=b-R;for(let B=0;B<=L;B++)B===0&&R===b?A[R][B]=y:A[R][B]=y.clone().lerp(M,B/L)}for(let R=0;R<b;R++)for(let y=0;y<2*(b-R)-1;y++){const M=Math.floor(y/2);y%2===0?(d(A[R][M+1]),d(A[R+1][M]),d(A[R][M])):(d(A[R][M+1]),d(A[R+1][M+1]),d(A[R+1][M]))}}function l(S){const x=new D;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(S),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const S=new D;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];const v=g(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;a.push(v,1-w)}m(),u()}function u(){for(let S=0;S<a.length;S+=6){const x=a[S+0],v=a[S+2],w=a[S+4],b=Math.max(x,v,w),A=Math.min(x,v,w);b>.9&&A<.1&&(x<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),w<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,x){const v=S*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){const S=new D,x=new D,v=new D,w=new D,b=new ut,A=new ut,R=new ut;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),b.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),w.copy(S).add(x).add(v).divideScalar(3);const L=g(w);_(b,M+0,S,L),_(A,M+2,x,L),_(R,M+4,v,L)}}function _(S,x,v,w){w<0&&S.x===1&&(a[x]=S.x-1),v.x===0&&v.z===0&&(a[x]=w/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.vertices,t.indices,t.radius,t.details)}}class Sr extends ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sr(t.radius,t.detail)}}class eh extends dc{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new dc().fromJSON(s))}return this}}class md{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let a=nh(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let c,l,h,u,d,f,m;if(s&&(a=Md(t,e,a,n)),t.length>80*n){c=h=t[0],l=u=t[1];for(let _=n;_<r;_+=n)d=t[_],f=t[_+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);m=Math.max(h-c,u-l),m=m!==0?32767/m:0}return ms(a,o,n,c,l,m,0),o}}function nh(i,t,e,n,s){let r,a;if(s===Ld(i,t,e,n)>0)for(r=t;r<e;r+=n)a=fc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=fc(r,i[r],i[r+1],a);return a&&br(a,a.next)&&(vs(a),a=a.next),a}function ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||ue(e.prev,e,e.next)===0)){if(vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ms(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wd(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?vd(i,n,s,r):gd(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),vs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=_d(ai(i),t,e),ms(i,t,e,n,s,r,2)):a===2&&xd(i,t,e,n,s,r):ms(ai(i),t,e,n,s,r,1);break}}}function gd(i){const t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Li(s,o,r,c,a,l,m.x,m.y)&&ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ue(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,_=o>c?o>l?o:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=Qa(f,m,t,e,n),S=Qa(_,g,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Li(o,h,c,u,l,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Li(o,h,c,u,l,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Li(o,h,c,u,l,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Li(o,h,c,u,l,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _d(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!br(s,r)&&ih(s,n,n.next,r)&&gs(s,r)&&gs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),vs(n),vs(n.next),n=i=r),n=n.next}while(n!==i);return ai(n)}function xd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cd(a,o)){let c=sh(a,o);a=ai(a,a.next),c=ai(c,c.next),ms(a,t,e,n,s,r,0),ms(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Md(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=nh(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ad(l));for(s.sort(yd),r=0;r<s.length;r++)e=Sd(s[r],e);return e}function yd(i,t){return i.x-t.x}function Sd(i,t){const e=bd(i,t);if(!e)return t;const n=sh(e,i);return ai(n,n.next),ai(e,e.next)}function bd(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Li(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),gs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Td(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Td(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function wd(i,t,e,n){let s=i;do s.z===0&&(s.z=Qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ed(s)}function Ed(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ad(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Li(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Cd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rd(i,t)&&(gs(i,t)&&gs(t,i)&&Pd(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||br(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function ih(i,t,e,n){const s=Ys(ue(i,t,e)),r=Ys(ue(i,t,n)),a=Ys(ue(e,n,i)),o=Ys(ue(e,n,t));return!!(s!==r&&a!==o||s===0&&qs(i,e,t)||r===0&&qs(i,n,t)||a===0&&qs(e,i,n)||o===0&&qs(e,t,n))}function qs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ys(i){return i>0?1:i<0?-1:0}function Rd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gs(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function Pd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sh(i,t){const e=new to(i.i,i.x,i.y),n=new to(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fc(i,t,e,n){const s=new to(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function to(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ld(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class hs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return hs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];pc(t),mc(n,t);let a=t.length;e.forEach(pc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,mc(n,e[c]);const o=md.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function pc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Mo extends _e{constructor(t=new eh([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Dd;let x,v=!1,w,b,A,R;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,w=p.computeFrenetFrames(h,!1),b=new D,A=new D,R=new D),d||(g=0,f=0,m=0,_=0);const y=o.extractPoints(l);let M=y.shape;const L=y.holes;if(!hs.isClockWise(M)){M=M.reverse();for(let H=0,I=L.length;H<I;H++){const C=L[H];hs.isClockWise(C)&&(L[H]=C.reverse())}}const k=hs.triangulateShape(M,L),O=M;for(let H=0,I=L.length;H<I;H++){const C=L[H];M=M.concat(C)}function W(H,I,C){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(I,C)}const G=M.length,K=k.length;function Y(H,I,C){let mt,rt,bt;const lt=H.x-I.x,Nt=H.y-I.y,vt=C.x-H.x,P=C.y-H.y,T=lt*lt+Nt*Nt,V=lt*P-Nt*vt;if(Math.abs(V)>Number.EPSILON){const Q=Math.sqrt(T),it=Math.sqrt(vt*vt+P*P),nt=I.x-Nt/Q,Pt=I.y+lt/Q,gt=C.x-P/it,At=C.y+vt/it,$t=((gt-nt)*P-(At-Pt)*vt)/(lt*P-Nt*vt);mt=nt+lt*$t-H.x,rt=Pt+Nt*$t-H.y;const ht=mt*mt+rt*rt;if(ht<=2)return new ut(mt,rt);bt=Math.sqrt(ht/2)}else{let Q=!1;lt>Number.EPSILON?vt>Number.EPSILON&&(Q=!0):lt<-Number.EPSILON?vt<-Number.EPSILON&&(Q=!0):Math.sign(Nt)===Math.sign(P)&&(Q=!0),Q?(mt=-Nt,rt=lt,bt=Math.sqrt(T)):(mt=lt,rt=Nt,bt=Math.sqrt(T/2))}return new ut(mt/bt,rt/bt)}const ot=[];for(let H=0,I=O.length,C=I-1,mt=H+1;H<I;H++,C++,mt++)C===I&&(C=0),mt===I&&(mt=0),ot[H]=Y(O[H],O[C],O[mt]);const et=[];let ft,wt=ot.concat();for(let H=0,I=L.length;H<I;H++){const C=L[H];ft=[];for(let mt=0,rt=C.length,bt=rt-1,lt=mt+1;mt<rt;mt++,bt++,lt++)bt===rt&&(bt=0),lt===rt&&(lt=0),ft[mt]=Y(C[mt],C[bt],C[lt]);et.push(ft),wt=wt.concat(ft)}for(let H=0;H<g;H++){const I=H/g,C=f*Math.cos(I*Math.PI/2),mt=m*Math.sin(I*Math.PI/2)+_;for(let rt=0,bt=O.length;rt<bt;rt++){const lt=W(O[rt],ot[rt],mt);j(lt.x,lt.y,-C)}for(let rt=0,bt=L.length;rt<bt;rt++){const lt=L[rt];ft=et[rt];for(let Nt=0,vt=lt.length;Nt<vt;Nt++){const P=W(lt[Nt],ft[Nt],mt);j(P.x,P.y,-C)}}}const Ut=m+_;for(let H=0;H<G;H++){const I=d?W(M[H],wt[H],Ut):M[H];v?(A.copy(w.normals[0]).multiplyScalar(I.x),b.copy(w.binormals[0]).multiplyScalar(I.y),R.copy(x[0]).add(A).add(b),j(R.x,R.y,R.z)):j(I.x,I.y,0)}for(let H=1;H<=h;H++)for(let I=0;I<G;I++){const C=d?W(M[I],wt[I],Ut):M[I];v?(A.copy(w.normals[H]).multiplyScalar(C.x),b.copy(w.binormals[H]).multiplyScalar(C.y),R.copy(x[H]).add(A).add(b),j(R.x,R.y,R.z)):j(C.x,C.y,u/h*H)}for(let H=g-1;H>=0;H--){const I=H/g,C=f*Math.cos(I*Math.PI/2),mt=m*Math.sin(I*Math.PI/2)+_;for(let rt=0,bt=O.length;rt<bt;rt++){const lt=W(O[rt],ot[rt],mt);j(lt.x,lt.y,u+C)}for(let rt=0,bt=L.length;rt<bt;rt++){const lt=L[rt];ft=et[rt];for(let Nt=0,vt=lt.length;Nt<vt;Nt++){const P=W(lt[Nt],ft[Nt],mt);v?j(P.x,P.y+x[h-1].y,x[h-1].x+C):j(P.x,P.y,u+C)}}}Z(),X();function Z(){const H=s.length/3;if(d){let I=0,C=G*I;for(let mt=0;mt<K;mt++){const rt=k[mt];J(rt[2]+C,rt[1]+C,rt[0]+C)}I=h+g*2,C=G*I;for(let mt=0;mt<K;mt++){const rt=k[mt];J(rt[0]+C,rt[1]+C,rt[2]+C)}}else{for(let I=0;I<K;I++){const C=k[I];J(C[2],C[1],C[0])}for(let I=0;I<K;I++){const C=k[I];J(C[0]+G*h,C[1]+G*h,C[2]+G*h)}}n.addGroup(H,s.length/3-H,0)}function X(){const H=s.length/3;let I=0;at(O,I),I+=O.length;for(let C=0,mt=L.length;C<mt;C++){const rt=L[C];at(rt,I),I+=rt.length}n.addGroup(H,s.length/3-H,1)}function at(H,I){let C=H.length;for(;--C>=0;){const mt=C;let rt=C-1;rt<0&&(rt=H.length-1);for(let bt=0,lt=h+g*2;bt<lt;bt++){const Nt=G*bt,vt=G*(bt+1),P=I+mt+Nt,T=I+rt+Nt,V=I+rt+vt,Q=I+mt+vt;Rt(P,T,V,Q)}}}function j(H,I,C){c.push(H),c.push(I),c.push(C)}function J(H,I,C){pt(H),pt(I),pt(C);const mt=s.length/3,rt=S.generateTopUV(n,s,mt-3,mt-2,mt-1);Bt(rt[0]),Bt(rt[1]),Bt(rt[2])}function Rt(H,I,C,mt){pt(H),pt(I),pt(mt),pt(I),pt(C),pt(mt);const rt=s.length/3,bt=S.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Bt(bt[0]),Bt(bt[1]),Bt(bt[3]),Bt(bt[1]),Bt(bt[2]),Bt(bt[3])}function pt(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Bt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Id(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ja[s.type]().fromJSON(s)),new Mo(n,t.options)}}const Dd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ut(a,1-c),new ut(l,1-u),new ut(d,1-m),new ut(_,1-p)]:[new ut(o,1-c),new ut(h,1-u),new ut(f,1-m),new ut(g,1-p)]}};function Id(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yo extends ys{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yo(t.radius,t.detail)}}class So extends ys{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new So(t.radius,t.detail)}}class ze extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const S=p*d-a;for(let x=0;x<l;x++){const v=x*u-r;m.push(v,-S,0),_.push(0,0,1),g.push(x/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const x=S+l*p,v=S+l*(p+1),w=S+1+l*(p+1),b=S+1+l*p;f.push(x,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}class bo extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new D,m=new ut;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const S=p+g,x=S,v=S+n+1,w=S+n+2,b=S+1;o.push(x,v,b),o.push(v,w,b)}}this.setIndex(o),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class hi extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const S=[],x=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const b=w/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(b+v,1-x),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const x=h[p][S+1],v=h[p][S],w=h[p+1][S],b=h[p+1][S+1];(p!==0||a>0)&&f.push(x,v,b),(p!==n-1||c<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gn extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;a.push(_,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ud extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xt extends Ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $s extends xt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Nd extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fd extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class To extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class kd extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qr=new re,gc=new D,vc=new D;class Bd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(gc),vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vc),e.updateMatrixWorld(),Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wo extends ql{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Od extends Bd{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _c extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Od}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zd extends To{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Vd extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Gd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=xc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function xc(){return performance.now()}function Mc(i,t,e,n){const s=Hd(n);switch(e){case Ll:return i*t;case Il:return i*t;case Ul:return i*t*2;case ho:return i*t/s.components*s.byteLength;case uo:return i*t/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case fo:return i*t*2/s.components*s.byteLength;case Dl:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case po:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(t,8)/4;case Ea:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pr:case Ya:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hd(i){switch(i){case Rn:case Cl:return{byteLength:1,components:1};case ds:case Rl:case An:return{byteLength:2,components:1};case co:case lo:return{byteLength:2,components:4};case si:case oo:case fn:return{byteLength:4,components:1};case Pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ro);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,af=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Wf=`struct PhysicalMaterial {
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
}`,Xf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qp=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,_m=`#define TOON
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
}`,xm=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Sm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:$d,alphatest_fragment:Kd,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:jd,batching_pars_vertex:Qd,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:af,clipping_planes_fragment:of,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:lf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:df,color_pars_vertex:ff,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:vf,displacementmap_pars_vertex:_f,displacementmap_vertex:xf,emissivemap_fragment:Mf,emissivemap_pars_fragment:yf,colorspace_fragment:Sf,colorspace_pars_fragment:bf,envmap_fragment:Tf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Ef,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Bf,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Pf,fog_fragment:Lf,fog_pars_fragment:Df,gradientmap_pars_fragment:If,lightmap_pars_fragment:Uf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Ff,lights_pars_begin:kf,lights_toon_fragment:Of,lights_toon_pars_fragment:zf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Jf,map_fragment:jf,map_pars_fragment:Qf,map_particle_fragment:tp,map_particle_pars_fragment:ep,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:ap,morphtarget_pars_vertex:op,morphtarget_vertex:cp,normal_fragment_begin:lp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:dp,normal_vertex:fp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:_p,opaque_fragment:xp,packing:Mp,premultiplied_alpha_fragment:yp,project_vertex:Sp,dithering_fragment:bp,dithering_pars_fragment:Tp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Pp,skinbase_vertex:Lp,skinning_pars_vertex:Dp,skinning_vertex:Ip,skinnormal_vertex:Up,specularmap_fragment:Np,specularmap_pars_fragment:Fp,tonemapping_fragment:kp,tonemapping_pars_fragment:Bp,transmission_fragment:Op,transmission_pars_fragment:zp,uv_pars_fragment:Vp,uv_pars_vertex:Gp,uv_vertex:Hp,worldpos_vertex:Wp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Yp,backgroundCube_frag:$p,cube_vert:Kp,cube_frag:Zp,depth_vert:Jp,depth_frag:jp,distanceRGBA_vert:Qp,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:am,meshlambert_vert:om,meshlambert_frag:cm,meshmatcap_vert:lm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:dm,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:vm,meshtoon_frag:_m,points_vert:xm,points_frag:Mm,shadow_vert:ym,shadow_frag:Sm,sprite_vert:bm,sprite_frag:Tm},_t={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},un={basic:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ue([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ue([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ue([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ue([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ue([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ue([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ue([_t.common,_t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ue([_t.lights,_t.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};un.physical={uniforms:Ue([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ks={r:0,b:0,g:0},Kn=new hn,wm=new re;function Em(i,t,e,n,s,r,a){const o=new Mt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const w=m(x);w===null?p(o,c):w&&w.isColor&&(p(w,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===yr)?(h===void 0&&(h=new U(new dt(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Hi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Kn.copy(v.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(Kn)),h.material.toneMapped=jt.getTransfer(w.colorSpace)!==oe,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new U(new ze(2,2),new we({name:"BackgroundMaterial",uniforms:Hi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=jt.getTransfer(w.colorSpace)!==oe,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Ks,Xl(i)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,v,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:g,dispose:S}}function Am(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,L,B,k,O){let W=!1;const G=u(k,B,L);r!==G&&(r=G,l(r.object)),W=f(M,k,B,O),W&&m(M,k,B,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(M,L,B,k),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,B){const k=B.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let W=O[L.id];W===void 0&&(W={},O[L.id]=W);let G=W[k];return G===void 0&&(G=d(c()),W[k]=G),G}function d(M){const L=[],B=[],k=[];for(let O=0;O<e;O++)L[O]=0,B[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,L,B,k){const O=r.attributes,W=L.attributes;let G=0;const K=B.getAttributes();for(const Y in K)if(K[Y].location>=0){const et=O[Y];let ft=W[Y];if(ft===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),et===void 0||et.attribute!==ft||ft&&et.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function m(M,L,B,k){const O={},W=L.attributes;let G=0;const K=B.getAttributes();for(const Y in K)if(K[Y].location>=0){let et=W[Y];et===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(et=M.instanceColor));const ft={};ft.attribute=et,et&&et.data&&(ft.data=et.data),O[Y]=ft,G++}r.attributes=O,r.attributesNum=G,r.index=k}function _(){const M=r.newAttributes;for(let L=0,B=M.length;L<B;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){const B=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;B[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),O[M]!==L&&(i.vertexAttribDivisor(M,L),O[M]=L)}function S(){const M=r.newAttributes,L=r.enabledAttributes;for(let B=0,k=L.length;B<k;B++)L[B]!==M[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function x(M,L,B,k,O,W,G){G===!0?i.vertexAttribIPointer(M,L,B,O,W):i.vertexAttribPointer(M,L,B,k,O,W)}function v(M,L,B,k){_();const O=k.attributes,W=B.getAttributes(),G=L.defaultAttributeValues;for(const K in W){const Y=W[K];if(Y.location>=0){let ot=O[K];if(ot===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){const et=ot.normalized,ft=ot.itemSize,wt=t.get(ot);if(wt===void 0)continue;const Ut=wt.buffer,Z=wt.type,X=wt.bytesPerElement,at=Z===i.INT||Z===i.UNSIGNED_INT||ot.gpuType===oo;if(ot.isInterleavedBufferAttribute){const j=ot.data,J=j.stride,Rt=ot.offset;if(j.isInstancedInterleavedBuffer){for(let pt=0;pt<Y.locationSize;pt++)p(Y.location+pt,j.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<Y.locationSize;pt++)g(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let pt=0;pt<Y.locationSize;pt++)x(Y.location+pt,ft/Y.locationSize,Z,et,J*X,(Rt+ft/Y.locationSize*pt)*X,at)}else{if(ot.isInstancedBufferAttribute){for(let j=0;j<Y.locationSize;j++)p(Y.location+j,ot.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let j=0;j<Y.locationSize;j++)g(Y.location+j);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let j=0;j<Y.locationSize;j++)x(Y.location+j,ft/Y.locationSize,Z,et,ft*X,ft/Y.locationSize*j*X,at)}}else if(G!==void 0){const et=G[K];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(Y.location,et);break;case 3:i.vertexAttrib3fv(Y.location,et);break;case 4:i.vertexAttrib4fv(Y.location,et);break;default:i.vertexAttrib1fv(Y.location,et)}}}}S()}function w(){R();for(const M in n){const L=n[M];for(const B in L){const k=L[B];for(const O in k)h(k[O].object),delete k[O];delete L[B]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const B in L){const k=L[B];for(const O in k)h(k[O].object),delete k[O];delete L[B]}delete n[M.id]}function A(M){for(const L in n){const B=n[L];if(B[M.id]===void 0)continue;const k=B[M.id];for(const O in k)h(k[O].object),delete k[O];delete B[M.id]}}function R(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Cm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function Pm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new jn,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const S=r?0:n,x=S*4;let v=p.clippingState||null;c.value=v,v=h(m,d,x,f);for(let w=0;w!==x;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Lm(i){let t=new WeakMap;function e(a,o){return o===ba?a.mapping=Bi:o===Ta&&(a.mapping=Oi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ba||o===Ta)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Zu(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Di=4,yc=[.125,.215,.35,.446,.526,.582],ei=20,ta=new wo,Sc=new Mt;let ea=null,na=0,ia=0,sa=!1;const Qn=(1+Math.sqrt(5))/2,Ai=1/Qn,bc=[new D(-Qn,Ai,0),new D(Qn,Ai,0),new D(-Ai,0,Qn),new D(Ai,0,Qn),new D(0,Qn,-Ai),new D(0,Qn,Ai),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Dm=new D;class Tc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Dm}=r;ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ea,na,ia),this._renderer.xr.enabled=sa,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:An,format:cn,colorSpace:Gi,depthBuffer:!1},s=wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(r)),this._blurMaterial=Um(r,t,e)}return s}_compileMaterial(t){const e=new U(this._lodPlanes[0],t);this._renderer.compile(e,ta)}_sceneToCubeUV(t,e,n,s,r){const c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Sc),u.toneMapping=On,u.autoClear=!1;const m=new se({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),_=new U(new dt,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Sc),g=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));const v=this._cubeSize;Zs(s,x*v,S>2?v:0,v,v),u.setRenderTarget(s),g&&u.render(_,c),u.render(t,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Bi||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ec());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new U(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Zs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bc[(s-r-1)%bc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new U(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ei-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ei;g>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ei}`);const p=[];let S=0;for(let A=0;A<ei;++A){const R=A/_,y=Math.exp(-R*R/2);p.push(y),A===0?S+=y:A<g&&(S+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const v=this._sizeLods[s],w=3*v*(s>x-Di?s-x+Di:0),b=4*(this._cubeSize-v);Zs(e,w,b,3*v,2*v),c.setRenderTarget(e),c.render(u,ta)}}function Im(i){const t=[],e=[],n=[];let s=i;const r=i-Di+1+yc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Di?c=yc[a-i+Di-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,R=b>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];S.set(y,_*m*b),x.set(d,g*m*b);const M=[b,b,b,b,b,b];v.set(M,p*m*b)}const w=new _e;w.setAttribute("position",new ve(S,_)),w.setAttribute("uv",new ve(x,g)),w.setAttribute("faceIndex",new ve(v,p)),t.push(w),s>Di&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wc(i,t,e){const n=new ln(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Um(i,t,e){const n=new Float32Array(ei),s=new D(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Ec(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Ac(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Eo(){return`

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
	`}function Nm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ba||c===Ta,h=c===Bi||c===Oi;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Tc(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Tc(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Jn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let x=0,v=S.length;x<v;x+=3){const w=S[x+0],b=S[x+1],A=S[x+2];d.push(w,b,b,A,A,w)}}else if(m!==void 0){const S=m.array;_=m.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const w=x+0,b=x+1,A=x+2;d.push(w,b,b,A,A,w)}}else return;const g=new(Ol(d)?Wl:Hl)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Bm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Om(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,t,e){const n=new WeakMap,s=new pe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let w=o.attributes.position.count*v,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*b*4*u),R=new zl(A,w,b,u);R.type=fn,R.needsUpdate=!0;const y=v*4;for(let L=0;L<u;L++){const B=p[L],k=S[L],O=x[L],W=w*b*4*L;for(let G=0;G<B.count;G++){const K=G*y;m===!0&&(s.fromBufferAttribute(B,G),A[W+K+0]=s.x,A[W+K+1]=s.y,A[W+K+2]=s.z,A[W+K+3]=0),_===!0&&(s.fromBufferAttribute(k,G),A[W+K+4]=s.x,A[W+K+5]=s.y,A[W+K+6]=s.z,A[W+K+7]=0),g===!0&&(s.fromBufferAttribute(O,G),A[W+K+8]=s.x,A[W+K+9]=s.y,A[W+K+10]=s.z,A[W+K+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ut(w,b)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const ah=new Pe,Cc=new Kl(1,1),oh=new zl,ch=new Iu,lh=new Yl,Rc=[],Pc=[],Lc=new Float32Array(16),Dc=new Float32Array(9),Ic=new Float32Array(4);function $i(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Rc[s];if(r===void 0&&(r=new Float32Array(s),Rc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tr(i,t){let e=Pc[t];e===void 0&&(e=new Int32Array(t),Pc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;Ic.set(n),i.uniformMatrix2fv(this.addr,!1,Ic),Me(e,n)}}function Ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;Dc.set(n),i.uniformMatrix3fv(this.addr,!1,Dc),Me(e,n)}}function $m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;Lc.set(n),i.uniformMatrix4fv(this.addr,!1,Lc),Me(e,n)}}function Km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function Qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function n0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function i0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cc.compareFunction=Bl,r=Cc):r=ah,e.setTexture2D(t||r,s)}function s0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ch,s)}function r0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lh,s)}function a0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||oh,s)}function o0(i){switch(i){case 5126:return Gm;case 35664:return Hm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return Zm;case 35668:case 35672:return Jm;case 35669:case 35673:return jm;case 5125:return Qm;case 36294:return t0;case 36295:return e0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}function c0(i,t){i.uniform1fv(this.addr,t)}function l0(i,t){const e=$i(t,this.size,2);i.uniform2fv(this.addr,e)}function h0(i,t){const e=$i(t,this.size,3);i.uniform3fv(this.addr,e)}function u0(i,t){const e=$i(t,this.size,4);i.uniform4fv(this.addr,e)}function d0(i,t){const e=$i(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f0(i,t){const e=$i(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p0(i,t){const e=$i(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m0(i,t){i.uniform1iv(this.addr,t)}function g0(i,t){i.uniform2iv(this.addr,t)}function v0(i,t){i.uniform3iv(this.addr,t)}function _0(i,t){i.uniform4iv(this.addr,t)}function x0(i,t){i.uniform1uiv(this.addr,t)}function M0(i,t){i.uniform2uiv(this.addr,t)}function y0(i,t){i.uniform3uiv(this.addr,t)}function S0(i,t){i.uniform4uiv(this.addr,t)}function b0(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ah,r[a])}function T0(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ch,r[a])}function w0(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lh,r[a])}function E0(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||oh,r[a])}function A0(i){switch(i){case 5126:return c0;case 35664:return l0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return v0;case 35669:case 35673:return _0;case 5125:return x0;case 36294:return M0;case 36295:return y0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return E0}}class C0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o0(e.type)}}class R0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A0(e.type)}}class P0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function Uc(i,t){i.seq.push(t),i.map[t.id]=t}function L0(i,t,e){const n=i.name,s=n.length;for(ra.lastIndex=0;;){const r=ra.exec(n),a=ra.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Uc(e,l===void 0?new C0(o,i,t):new R0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new P0(o),Uc(e,u)),e=u}}}class mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);L0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Nc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const D0=37297;let I0=0;function U0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Fc=new Wt;function N0(i){jt._getMatrix(Fc,jt.workingColorSpace,i);const t=`mat3( ${Fc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+U0(i.getShaderSource(t),a)}else return s}function F0(i,t){const e=N0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k0(i,t){let e;switch(t){case yl:e="Linear";break;case Sl:e="Reinhard";break;case bl:e="Cineon";break;case ao:e="ACESFilmic";break;case wl:e="AgX";break;case El:e="Neutral";break;case Tl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new D;function B0(){jt.getLuminanceCoefficients(Js);const i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function z0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function rs(i){return i!==""}function Bc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function eo(i){return i.replace(G0,W0)}const H0=new Map;function W0(i,t){let e=qt[t];if(e===void 0){const n=H0.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return eo(e)}const X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(i){return i.replace(X0,q0)}function q0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function $0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case Oi:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:t="ENVMAP_MODE_REFRACTION";break}return t}function Z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case Kh:t="ENVMAP_BLENDING_MIX";break;case Zh:t="ENVMAP_BLENDING_ADD";break}return t}function J0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Y0(e),l=$0(e),h=K0(e),u=Z0(e),d=J0(e),f=O0(e),m=z0(r),_=s.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rs).join(`
`),p.length>0&&(p+=`
`)):(g=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),p=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?qt.tonemapping_pars_fragment:"",e.toneMapping!==On?k0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,F0("linearToOutputTexel",e.outputColorSpace),B0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),a=eo(a),a=Bc(a,e),a=Oc(a,e),o=eo(o),o=Bc(o,e),o=Oc(o,e),a=zc(a),o=zc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+g+a,v=S+p+o,w=Nc(s,s.VERTEX_SHADER,x),b=Nc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(b).trim();let W=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,b);else{const K=kc(s,w,"vertex"),Y=kc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+K+`
`+Y)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||O==="")&&(G=!1);G&&(L.diagnostics={runnable:W,programLog:B,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(w),s.deleteShader(b),R=new mr(s,_),y=V0(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,D0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=b,this}let Q0=0;class tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new eg(t),e.set(t,n)),n}}class eg{constructor(t){this.id=Q0++,this.code=t,this.usedTimes=0}}function ng(i,t,e,n,s,r,a){const o=new Vl,c=new tg,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,L,B,k){const O=B.fog,W=k.geometry,G=y.isMeshStandardMaterial?B.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),Y=K&&K.mapping===yr?K.image.height:null,ot=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ft=et!==void 0?et.length:0;let wt=0;W.morphAttributes.position!==void 0&&(wt=1),W.morphAttributes.normal!==void 0&&(wt=2),W.morphAttributes.color!==void 0&&(wt=3);let Ut,Z,X,at;if(ot){const ae=un[ot];Ut=ae.vertexShader,Z=ae.fragmentShader}else Ut=y.vertexShader,Z=y.fragmentShader,c.update(y),X=c.getVertexShaderID(y),at=c.getFragmentShaderID(y);const j=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),Rt=k.isInstancedMesh===!0,pt=k.isBatchedMesh===!0,Bt=!!y.map,H=!!y.matcap,I=!!K,C=!!y.aoMap,mt=!!y.lightMap,rt=!!y.bumpMap,bt=!!y.normalMap,lt=!!y.displacementMap,Nt=!!y.emissiveMap,vt=!!y.metalnessMap,P=!!y.roughnessMap,T=y.anisotropy>0,V=y.clearcoat>0,Q=y.dispersion>0,it=y.iridescence>0,nt=y.sheen>0,Pt=y.transmission>0,gt=T&&!!y.anisotropyMap,At=V&&!!y.clearcoatMap,$t=V&&!!y.clearcoatNormalMap,ht=V&&!!y.clearcoatRoughnessMap,Lt=it&&!!y.iridescenceMap,Ot=it&&!!y.iridescenceThicknessMap,zt=nt&&!!y.sheenColorMap,Dt=nt&&!!y.sheenRoughnessMap,Zt=!!y.specularMap,Xt=!!y.specularColorMap,le=!!y.specularIntensityMap,N=Pt&&!!y.transmissionMap,yt=Pt&&!!y.thicknessMap,tt=!!y.gradientMap,st=!!y.alphaMap,Et=y.alphaTest>0,Tt=!!y.alphaHash,Ht=!!y.extensions;let de=On;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=i.toneMapping);const Ee={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:Z,defines:y.defines,customVertexShaderID:X,customFragmentShaderID:at,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:pt,batchingColor:pt&&k._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&k.instanceColor!==null,instancingMorph:Rt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Gi,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:H,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:Y,aoMap:C,lightMap:mt,bumpMap:rt,normalMap:bt,displacementMap:d&&lt,emissiveMap:Nt,normalMapObjectSpace:bt&&y.normalMapType===tu,normalMapTangentSpace:bt&&y.normalMapType===kl,metalnessMap:vt,roughnessMap:P,anisotropy:T,anisotropyMap:gt,clearcoat:V,clearcoatMap:At,clearcoatNormalMap:$t,clearcoatRoughnessMap:ht,dispersion:Q,iridescence:it,iridescenceMap:Lt,iridescenceThicknessMap:Ot,sheen:nt,sheenColorMap:zt,sheenRoughnessMap:Dt,specularMap:Zt,specularColorMap:Xt,specularIntensityMap:le,transmission:Pt,transmissionMap:N,thicknessMap:yt,gradientMap:tt,opaque:y.transparent===!1&&y.blending===Ii&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:Et,alphaHash:Tt,combine:y.combine,mapUv:Bt&&_(y.map.channel),aoMapUv:C&&_(y.aoMap.channel),lightMapUv:mt&&_(y.lightMap.channel),bumpMapUv:rt&&_(y.bumpMap.channel),normalMapUv:bt&&_(y.normalMap.channel),displacementMapUv:lt&&_(y.displacementMap.channel),emissiveMapUv:Nt&&_(y.emissiveMap.channel),metalnessMapUv:vt&&_(y.metalnessMap.channel),roughnessMapUv:P&&_(y.roughnessMap.channel),anisotropyMapUv:gt&&_(y.anisotropyMap.channel),clearcoatMapUv:At&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(y.sheenRoughnessMap.channel),specularMapUv:Zt&&_(y.specularMap.channel),specularColorMapUv:Xt&&_(y.specularColorMap.channel),specularIntensityMapUv:le&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:yt&&_(y.thicknessMap.channel),alphaMapUv:st&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(bt||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(Bt||st),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:J,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:Nt&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oe,flipSided:y.side===Re,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(S(M,y),x(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const M=m[y.type];let L;if(M){const B=un[M];L=ps.clone(B.uniforms)}else L=y.uniforms;return L}function w(y,M){let L;for(let B=0,k=h.length;B<k;B++){const O=h[B];if(O.cacheKey===M){L=O,++L.usedTimes;break}}return L===void 0&&(L=new j0(i,M,y,r),h.push(L)),L}function b(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function A(y){c.remove(y)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:R}}function ig(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||sg),n.length>1&&n.sort(d||Gc),s.length>1&&s.sort(d||Gc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function rg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Hc,i.set(n,[a])):s>=r.length?(a=new Hc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Mt};break;case"SpotLight":e={position:new D,direction:new D,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let cg=0;function lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hg(i){const t=new ag,e=og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new re,a=new re;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,S=0,x=0,v=0,w=0,b=0,A=0;l.sort(lg);for(let y=0,M=l.length;y<M;y++){const L=l[y],B=L.color,k=L.intensity,O=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],k);A++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,Y=e.get(L);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=G,f++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(B).multiplyScalar(k),G.distance=O,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;const K=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,K.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[_]=K.matrix,L.castShadow){const Y=e.get(L);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=W,v++}_++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(B).multiplyScalar(k),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=G,g++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const K=L.shadow,Y=e.get(L);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=G,m++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(k),G.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=G,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=A,n.version=cg++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function Wc(i){const t=new hg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ug(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Wc(i),t.set(s,[o])):r>=a.length?(o=new Wc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;function pg(i,t,e){let n=new vo;const s=new ut,r=new ut,a=new pe,o=new Nd({depthPacking:Qh}),c=new Fd,l={},h=e.maxTextureSize,u={[Vn]:Re,[Re]:Vn,[Oe]:Oe},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:dg,fragmentShader:fg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new U(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let p=this.type;this.render=function(b,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(En),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==bn&&this.type===bn,O=p===bn&&this.type!==bn;for(let W=0,G=b.length;W<G;W++){const K=b[W],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ot=Y.getFrameExtents();if(s.multiply(ot),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,Y.mapSize.y=r.y)),Y.map===null||k===!0||O===!0){const ft=this.type!==bn?{minFilter:qe,magFilter:qe}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ln(s.x,s.y,ft),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const et=Y.getViewportCount();for(let ft=0;ft<et;ft++){const wt=Y.getViewport(ft);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),B.viewport(a),Y.updateMatrices(K,ft),n=Y.getFrustum(),v(A,R,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===bn&&S(Y,R),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,L)};function S(b,A){const R=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,R,f,_,null)}function x(b,A,R,y){let M=null;const L=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=M.uuid,k=A.uuid;let O=l[B];O===void 0&&(O={},l[B]=O);let W=O[k];W===void 0&&(W=M.clone(),O[k]=W,A.addEventListener("dispose",w)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,y===bn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=i.properties.get(M);B.light=R}return M}function v(b,A,R,y,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===bn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const k=t.update(b),O=b.material;if(Array.isArray(O)){const W=k.groups;for(let G=0,K=W.length;G<K;G++){const Y=W[G],ot=O[Y.materialIndex];if(ot&&ot.visible){const et=x(b,ot,y,M);b.onBeforeShadow(i,b,A,R,k,et,Y),i.renderBufferDirect(R,null,k,et,b,Y),b.onAfterShadow(i,b,A,R,k,et,Y)}}}else if(O.visible){const W=x(b,O,y,M);b.onBeforeShadow(i,b,A,R,k,W,null),i.renderBufferDirect(R,null,k,W,b,null),b.onAfterShadow(i,b,A,R,k,W,null)}}const B=b.children;for(let k=0,O=B.length;k<O;k++)v(B[k],A,R,y,M)}function w(b){b.target.removeEventListener("dispose",w);for(const R in l){const y=l[R],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const mg={[ga]:va,[_a]:ya,[xa]:Sa,[ki]:Ma,[va]:ga,[ya]:_a,[Sa]:xa,[Ma]:ki};function gg(i,t){function e(){let N=!1;const yt=new pe;let tt=null;const st=new pe(0,0,0,0);return{setMask:function(Et){tt!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),tt=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Tt,Ht,de,Ee){Ee===!0&&(Et*=de,Tt*=de,Ht*=de),yt.set(Et,Tt,Ht,de),st.equals(yt)===!1&&(i.clearColor(Et,Tt,Ht,de),st.copy(yt))},reset:function(){N=!1,tt=null,st.set(-1,0,0,0)}}}function n(){let N=!1,yt=!1,tt=null,st=null,Et=null;return{setReversed:function(Tt){if(yt!==Tt){const Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const de=Et;Et=null,this.setClear(de)}yt=Tt},getReversed:function(){return yt},setTest:function(Tt){Tt?j(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Tt){tt!==Tt&&!N&&(i.depthMask(Tt),tt=Tt)},setFunc:function(Tt){if(yt&&(Tt=mg[Tt]),st!==Tt){switch(Tt){case ga:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){Et!==Tt&&(yt&&(Tt=1-Tt),i.clearDepth(Tt),Et=Tt)},reset:function(){N=!1,tt=null,st=null,Et=null,yt=!1}}}function s(){let N=!1,yt=null,tt=null,st=null,Et=null,Tt=null,Ht=null,de=null,Ee=null;return{setTest:function(ae){N||(ae?j(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(ae){yt!==ae&&!N&&(i.stencilMask(ae),yt=ae)},setFunc:function(ae,je,gn){(tt!==ae||st!==je||Et!==gn)&&(i.stencilFunc(ae,je,gn),tt=ae,st=je,Et=gn)},setOp:function(ae,je,gn){(Tt!==ae||Ht!==je||de!==gn)&&(i.stencilOp(ae,je,gn),Tt=ae,Ht=je,de=gn)},setLocked:function(ae){N=ae},setClear:function(ae){Ee!==ae&&(i.clearStencil(ae),Ee=ae)},reset:function(){N=!1,yt=null,tt=null,st=null,Et=null,Tt=null,Ht=null,de=null,Ee=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,x=null,v=null,w=null,b=null,A=new Mt(0,0,0),R=0,y=!1,M=null,L=null,B=null,k=null,O=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=K>=2);let ot=null,et={};const ft=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Ut=new pe().fromArray(ft),Z=new pe().fromArray(wt);function X(N,yt,tt,st){const Et=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<tt;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(yt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Tt}const at={};at[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ki),rt(!1),bt(Bo),j(i.CULL_FACE),C(En);function j(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function J(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Rt(N,yt){return u[N]!==yt?(i.bindFramebuffer(N,yt),u[N]=yt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function pt(N,yt){let tt=f,st=!1;if(N){tt=d.get(yt),tt===void 0&&(tt=[],d.set(yt,tt));const Et=N.textures;if(tt.length!==Et.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Ht=Et.length;Tt<Ht;Tt++)tt[Tt]=i.COLOR_ATTACHMENT0+Tt;tt.length=Et.length,st=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,st=!0);st&&i.drawBuffers(tt)}function Bt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const H={[ti]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};H[Uh]=i.MIN,H[Nh]=i.MAX;const I={[Fh]:i.ZERO,[kh]:i.ONE,[Bh]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Oh]:i.ONE_MINUS_SRC_COLOR,[ma]:i.ONE_MINUS_SRC_ALPHA,[Hh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,yt,tt,st,Et,Tt,Ht,de,Ee,ae){if(N===En){_===!0&&(J(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),N!==Lh){if(N!==g||ae!==y){if((p!==ti||v!==ti)&&(i.blendEquation(i.FUNC_ADD),p=ti,v=ti),ae)switch(N){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.ONE,i.ONE);break;case Oo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,x=null,w=null,b=null,A.set(0,0,0),R=0,g=N,y=ae}return}Et=Et||yt,Tt=Tt||tt,Ht=Ht||st,(yt!==p||Et!==v)&&(i.blendEquationSeparate(H[yt],H[Et]),p=yt,v=Et),(tt!==S||st!==x||Tt!==w||Ht!==b)&&(i.blendFuncSeparate(I[tt],I[st],I[Tt],I[Ht]),S=tt,x=st,w=Tt,b=Ht),(de.equals(A)===!1||Ee!==R)&&(i.blendColor(de.r,de.g,de.b,Ee),A.copy(de),R=Ee),g=N,y=!1}function mt(N,yt){N.side===Oe?J(i.CULL_FACE):j(i.CULL_FACE);let tt=N.side===Re;yt&&(tt=!tt),rt(tt),N.blending===Ii&&N.transparent===!1?C(En):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const st=N.stencilWrite;o.setTest(st),st&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function bt(N){N!==Rh?(j(i.CULL_FACE),N!==L&&(N===Bo?i.cullFace(i.BACK):N===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),L=N}function lt(N){N!==B&&(G&&i.lineWidth(N),B=N)}function Nt(N,yt,tt){N?(j(i.POLYGON_OFFSET_FILL),(k!==yt||O!==tt)&&(i.polygonOffset(yt,tt),k=yt,O=tt)):J(i.POLYGON_OFFSET_FILL)}function vt(N){N?j(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+W-1),ot!==N&&(i.activeTexture(N),ot=N)}function T(N,yt,tt){tt===void 0&&(ot===null?tt=i.TEXTURE0+W-1:tt=ot);let st=et[tt];st===void 0&&(st={type:void 0,texture:void 0},et[tt]=st),(st.type!==N||st.texture!==yt)&&(ot!==tt&&(i.activeTexture(tt),ot=tt),i.bindTexture(N,yt||at[N]),st.type=N,st.texture=yt)}function V(){const N=et[ot];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(N){Ut.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ut.copy(N))}function Dt(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Zt(N,yt){let tt=l.get(yt);tt===void 0&&(tt=new WeakMap,l.set(yt,tt));let st=tt.get(N);st===void 0&&(st=i.getUniformBlockIndex(yt,N.name),tt.set(N,st))}function Xt(N,yt){const st=l.get(yt).get(N);c.get(yt)!==st&&(i.uniformBlockBinding(yt,st,N.__bindingPointIndex),c.set(yt,st))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,et={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,x=null,v=null,w=null,b=null,A=new Mt(0,0,0),R=0,y=!1,M=null,L=null,B=null,k=null,O=null,Ut.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:J,bindFramebuffer:Rt,drawBuffers:pt,useProgram:Bt,setBlending:C,setMaterial:mt,setFlipSided:rt,setCullFace:bt,setLineWidth:lt,setPolygonOffset:Nt,setScissorTest:vt,activeTexture:P,bindTexture:T,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:it,texImage2D:Lt,texImage3D:Ot,updateUBOMapping:Zt,uniformBlockBinding:Xt,texStorage2D:$t,texStorage3D:ht,texSubImage2D:nt,texSubImage3D:Pt,compressedTexSubImage2D:gt,compressedTexSubImage3D:At,scissor:zt,viewport:Dt,reset:le}}function vg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):xr("canvas")}function _(P,T,V){let Q=1;const it=vt(P);if((it.width>V||it.height>V)&&(Q=V/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const nt=Math.floor(Q*it.width),Pt=Math.floor(Q*it.height);u===void 0&&(u=m(nt,Pt));const gt=T?m(nt,Pt):u;return gt.width=nt,gt.height=Pt,gt.getContext("2d").drawImage(P,0,0,nt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+nt+"x"+Pt+")."),gt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,V,Q,it=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=T;if(T===i.RED&&(V===i.FLOAT&&(nt=i.R32F),V===i.HALF_FLOAT&&(nt=i.R16F),V===i.UNSIGNED_BYTE&&(nt=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.R8UI),V===i.UNSIGNED_SHORT&&(nt=i.R16UI),V===i.UNSIGNED_INT&&(nt=i.R32UI),V===i.BYTE&&(nt=i.R8I),V===i.SHORT&&(nt=i.R16I),V===i.INT&&(nt=i.R32I)),T===i.RG&&(V===i.FLOAT&&(nt=i.RG32F),V===i.HALF_FLOAT&&(nt=i.RG16F),V===i.UNSIGNED_BYTE&&(nt=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RG8UI),V===i.UNSIGNED_SHORT&&(nt=i.RG16UI),V===i.UNSIGNED_INT&&(nt=i.RG32UI),V===i.BYTE&&(nt=i.RG8I),V===i.SHORT&&(nt=i.RG16I),V===i.INT&&(nt=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),V===i.UNSIGNED_INT&&(nt=i.RGB32UI),V===i.BYTE&&(nt=i.RGB8I),V===i.SHORT&&(nt=i.RGB16I),V===i.INT&&(nt=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),V===i.UNSIGNED_INT&&(nt=i.RGBA32UI),V===i.BYTE&&(nt=i.RGBA8I),V===i.SHORT&&(nt=i.RGBA16I),V===i.INT&&(nt=i.RGBA32I)),T===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),T===i.RGBA){const Pt=it?vr:jt.getTransfer(Q);V===i.FLOAT&&(nt=i.RGBA32F),V===i.HALF_FLOAT&&(nt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(nt=Pt===oe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(P,T){let V;return P?T===null||T===si||T===zi?V=i.DEPTH24_STENCIL8:T===fn?V=i.DEPTH32F_STENCIL8:T===ds&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===si||T===zi?V=i.DEPTH_COMPONENT24:T===fn?V=i.DEPTH_COMPONENT32F:T===ds&&(V=i.DEPTH_COMPONENT16),V}function w(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),R(T),T.isVideoTexture&&h.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),M(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const V=P.source,Q=d.get(V);if(Q){const it=Q[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(P),Object.keys(Q).length===0&&d.delete(V)}n.remove(P)}function y(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const V=P.source,Q=d.get(V);delete Q[T.__cacheKey],a.memory.textures--}function M(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let it=0;it<T.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(T.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=P.textures;for(let Q=0,it=V.length;Q<it;Q++){const nt=n.get(V[Q]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(V[Q])}n.remove(P)}let L=0;function B(){L=0}function k(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function O(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function W(P,T){const V=n.get(P);if(P.isVideoTexture&&lt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,P,T);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function G(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function K(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function Y(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){X(V,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}const ot={[us]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},et={[qe]:i.NEAREST,[Jh]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Cr]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},ft={[eu]:i.NEVER,[ou]:i.ALWAYS,[nu]:i.LESS,[Bl]:i.LEQUAL,[iu]:i.EQUAL,[au]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function wt(P,T){if(T.type===fn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===dn||T.magFilter===Cr||T.magFilter===Ts||T.magFilter===ni||T.minFilter===dn||T.minFilter===Cr||T.minFilter===Ts||T.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ot[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ot[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ot[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,et[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,et[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==Ts&&T.minFilter!==ni||T.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const Q=T.source;let it=d.get(Q);it===void 0&&(it={},d.set(Q,it));const nt=O(T);if(nt!==P.__cacheKey){it[nt]===void 0&&(it[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[nt].usedTimes++;const Pt=it[P.__cacheKey];Pt!==void 0&&(it[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(T)),P.__cacheKey=nt,P.__webglTexture=it[nt].texture}return V}function Z(P,T,V){let Q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=i.TEXTURE_3D);const it=Ut(P,T),nt=T.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+V);const Pt=n.get(nt);if(nt.version!==Pt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const gt=jt.getPrimaries(jt.workingColorSpace),At=T.colorSpace===Tn?null:jt.getPrimaries(T.colorSpace),$t=T.colorSpace===Tn||gt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ht=_(T.image,!1,s.maxTextureSize);ht=Nt(T,ht);const Lt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type);let zt=x(T.internalFormat,Lt,Ot,T.colorSpace,T.isVideoTexture);wt(Q,T);let Dt;const Zt=T.mipmaps,Xt=T.isVideoTexture!==!0,le=Pt.__version===void 0||it===!0,N=nt.dataReady,yt=w(T,ht);if(T.isDepthTexture)zt=v(T.format===Vi,T.type),le&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,zt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,zt,ht.width,ht.height,0,Lt,Ot,null));else if(T.isDataTexture)if(Zt.length>0){Xt&&le&&e.texStorage2D(i.TEXTURE_2D,yt,zt,Zt[0].width,Zt[0].height);for(let tt=0,st=Zt.length;tt<st;tt++)Dt=Zt[tt],Xt?N&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Dt.width,Dt.height,Lt,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,tt,zt,Dt.width,Dt.height,0,Lt,Ot,Dt.data);T.generateMipmaps=!1}else Xt?(le&&e.texStorage2D(i.TEXTURE_2D,yt,zt,ht.width,ht.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Lt,Ot,ht.data)):e.texImage2D(i.TEXTURE_2D,0,zt,ht.width,ht.height,0,Lt,Ot,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,zt,Zt[0].width,Zt[0].height,ht.depth);for(let tt=0,st=Zt.length;tt<st;tt++)if(Dt=Zt[tt],T.format!==cn)if(Lt!==null)if(Xt){if(N)if(T.layerUpdates.size>0){const Et=Mc(Dt.width,Dt.height,T.format,T.type);for(const Tt of T.layerUpdates){const Ht=Dt.data.subarray(Tt*Et/Dt.data.BYTES_PER_ELEMENT,(Tt+1)*Et/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Tt,Dt.width,Dt.height,1,Lt,Ht)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Dt.width,Dt.height,ht.depth,Lt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,zt,Dt.width,Dt.height,ht.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Dt.width,Dt.height,ht.depth,Lt,Ot,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,zt,Dt.width,Dt.height,ht.depth,0,Lt,Ot,Dt.data)}else{Xt&&le&&e.texStorage2D(i.TEXTURE_2D,yt,zt,Zt[0].width,Zt[0].height);for(let tt=0,st=Zt.length;tt<st;tt++)Dt=Zt[tt],T.format!==cn?Lt!==null?Xt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,zt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?N&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Dt.width,Dt.height,Lt,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,tt,zt,Dt.width,Dt.height,0,Lt,Ot,Dt.data)}else if(T.isDataArrayTexture)if(Xt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,zt,ht.width,ht.height,ht.depth),N)if(T.layerUpdates.size>0){const tt=Mc(ht.width,ht.height,T.format,T.type);for(const st of T.layerUpdates){const Et=ht.data.subarray(st*tt/ht.data.BYTES_PER_ELEMENT,(st+1)*tt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ht.width,ht.height,1,Lt,Ot,Et)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Lt,Ot,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,ht.width,ht.height,ht.depth,0,Lt,Ot,ht.data);else if(T.isData3DTexture)Xt?(le&&e.texStorage3D(i.TEXTURE_3D,yt,zt,ht.width,ht.height,ht.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Lt,Ot,ht.data)):e.texImage3D(i.TEXTURE_3D,0,zt,ht.width,ht.height,ht.depth,0,Lt,Ot,ht.data);else if(T.isFramebufferTexture){if(le)if(Xt)e.texStorage2D(i.TEXTURE_2D,yt,zt,ht.width,ht.height);else{let tt=ht.width,st=ht.height;for(let Et=0;Et<yt;Et++)e.texImage2D(i.TEXTURE_2D,Et,zt,tt,st,0,Lt,Ot,null),tt>>=1,st>>=1}}else if(Zt.length>0){if(Xt&&le){const tt=vt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,yt,zt,tt.width,tt.height)}for(let tt=0,st=Zt.length;tt<st;tt++)Dt=Zt[tt],Xt?N&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Lt,Ot,Dt):e.texImage2D(i.TEXTURE_2D,tt,zt,Lt,Ot,Dt);T.generateMipmaps=!1}else if(Xt){if(le){const tt=vt(ht);e.texStorage2D(i.TEXTURE_2D,yt,zt,tt.width,tt.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Ot,ht)}else e.texImage2D(i.TEXTURE_2D,0,zt,Lt,Ot,ht);g(T)&&p(Q),Pt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function X(P,T,V){if(T.image.length!==6)return;const Q=Ut(P,T),it=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const nt=n.get(it);if(it.version!==nt.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);const Pt=jt.getPrimaries(jt.workingColorSpace),gt=T.colorSpace===Tn?null:jt.getPrimaries(T.colorSpace),At=T.colorSpace===Tn||Pt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const $t=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,Lt=[];for(let st=0;st<6;st++)!$t&&!ht?Lt[st]=_(T.image[st],!0,s.maxCubemapSize):Lt[st]=ht?T.image[st].image:T.image[st],Lt[st]=Nt(T,Lt[st]);const Ot=Lt[0],zt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),Zt=x(T.internalFormat,zt,Dt,T.colorSpace),Xt=T.isVideoTexture!==!0,le=nt.__version===void 0||Q===!0,N=it.dataReady;let yt=w(T,Ot);wt(i.TEXTURE_CUBE_MAP,T);let tt;if($t){Xt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Zt,Ot.width,Ot.height);for(let st=0;st<6;st++){tt=Lt[st].mipmaps;for(let Et=0;Et<tt.length;Et++){const Tt=tt[Et];T.format!==cn?zt!==null?Xt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et,0,0,Tt.width,Tt.height,zt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et,Zt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et,0,0,Tt.width,Tt.height,zt,Dt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et,Zt,Tt.width,Tt.height,0,zt,Dt,Tt.data)}}}else{if(tt=T.mipmaps,Xt&&le){tt.length>0&&yt++;const st=vt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(ht){Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Lt[st].width,Lt[st].height,zt,Dt,Lt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Lt[st].width,Lt[st].height,0,zt,Dt,Lt[st].data);for(let Et=0;Et<tt.length;Et++){const Ht=tt[Et].image[st].image;Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et+1,0,0,Ht.width,Ht.height,zt,Dt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et+1,Zt,Ht.width,Ht.height,0,zt,Dt,Ht.data)}}else{Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,zt,Dt,Lt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,zt,Dt,Lt[st]);for(let Et=0;Et<tt.length;Et++){const Tt=tt[Et];Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et+1,0,0,zt,Dt,Tt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et+1,Zt,zt,Dt,Tt.image[st])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),nt.__version=it.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function at(P,T,V,Q,it,nt){const Pt=r.convert(V.format,V.colorSpace),gt=r.convert(V.type),At=x(V.internalFormat,Pt,gt,V.colorSpace),$t=n.get(T),ht=n.get(V);if(ht.__renderTarget=T,!$t.__hasExternalTextures){const Lt=Math.max(1,T.width>>nt),Ot=Math.max(1,T.height>>nt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,nt,At,Lt,Ot,T.depth,0,Pt,gt,null):e.texImage2D(it,nt,At,Lt,Ot,0,Pt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,ht.__webglTexture,0,rt(T)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,ht.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(P,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const Q=T.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,nt=v(T.stencilBuffer,it),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=rt(T);bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,nt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{const Q=T.textures;for(let it=0;it<Q.length;it++){const nt=Q[it],Pt=r.convert(nt.format,nt.colorSpace),gt=r.convert(nt.type),At=x(nt.internalFormat,Pt,gt,nt.colorSpace),$t=rt(T);V&&bt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,At,T.width,T.height):bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,At,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,At,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);const it=Q.__webglTexture,nt=rt(T);if(T.depthTexture.format===Ui)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(T.depthTexture.format===Vi)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Rt(P){const T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=Q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");J(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=i.createRenderbuffer(),j(T.__webglDepthbuffer[Q],P,!1);else{const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),j(T.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,T,V){const Q=n.get(P);T!==void 0&&at(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Rt(P)}function Bt(P){const T=P.texture,V=n.get(P),Q=n.get(T);P.addEventListener("dispose",A);const it=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=T.version,a.memory.textures++),nt){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let At=0;At<T.mipmaps.length;At++)V.__webglFramebuffer[gt][At]=i.createFramebuffer()}else V.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)V.__webglFramebuffer[gt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let gt=0,At=it.length;gt<At;gt++){const $t=n.get(it[gt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&bt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<it.length;gt++){const At=it[gt];V.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);const $t=r.convert(At.format,At.colorSpace),ht=r.convert(At.type),Lt=x(At.internalFormat,$t,ht,At.colorSpace,P.isXRRenderTarget===!0),Ot=rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),j(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),wt(i.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)at(V.__webglFramebuffer[gt][At],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,At);else at(V.__webglFramebuffer[gt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let gt=0,At=it.length;gt<At;gt++){const $t=it[gt],ht=n.get($t);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),wt(i.TEXTURE_2D,$t),at(V.__webglFramebuffer,P,$t,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),g($t)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Q.__webglTexture),wt(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)at(V.__webglFramebuffer[At],P,T,i.COLOR_ATTACHMENT0,gt,At);else at(V.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,gt,0);g(T)&&p(gt),e.unbindTexture()}P.depthBuffer&&Rt(P)}function H(P){const T=P.textures;for(let V=0,Q=T.length;V<Q;V++){const it=T[V];if(g(it)){const nt=S(P),Pt=n.get(it).__webglTexture;e.bindTexture(nt,Pt),p(nt),e.unbindTexture()}}}const I=[],C=[];function mt(P){if(P.samples>0){if(bt(P)===!1){const T=P.textures,V=P.width,Q=P.height;let it=i.COLOR_BUFFER_BIT;const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),gt=T.length>1;if(gt)for(let At=0;At<T.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let At=0;At<T.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);const $t=n.get(T[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,it,i.NEAREST),c===!0&&(I.length=0,C.length=0,I.push(i.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.resolveDepthBuffer===!1&&(I.push(nt),C.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let At=0;At<T.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);const $t=n.get(T[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function rt(P){return Math.min(s.maxSamples,P.samples)}function bt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Nt(P,T){const V=P.colorSpace,Q=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Gi&&V!==Tn&&(jt.getTransfer(V)===oe?(Q!==cn||it!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=pt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=bt}function _g(i,t){function e(n,s=Tn){let r;const a=jt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Dl)return i.RGB;if(n===cn)return i.RGBA;if(n===Il)return i.LUMINANCE;if(n===Ul)return i.LUMINANCE_ALPHA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===ho)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===Nl)return i.RG;if(n===fo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ia||n===Ua||n===Na||n===Fa||n===ka||n===Ba||n===Oa||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===Ya||n===$a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pr)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ka||n===Za||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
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

}`;class yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:xg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends Yi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=new yg,g=e.getContextAttributes();let p=null,S=null;const x=[],v=[],w=new ut;let b=null;const A=new Ze;A.viewport=new pe;const R=new Ze;R.viewport=new pe;const y=[A,R],M=new Vd;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let X=x[Z];return X===void 0&&(X=new $r,x[Z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(Z){let X=x[Z];return X===void 0&&(X=new $r,x[Z]=X),X.getGripSpace()},this.getHand=function(Z){let X=x[Z];return X===void 0&&(X=new $r,x[Z]=X),X.getHandSpace()};function k(Z){const X=v.indexOf(Z.inputSource);if(X===-1)return;const at=x[X];at!==void 0&&(at.update(Z.inputSource,Z.frame,l||a),at.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<x.length;Z++){const X=v[Z];X!==null&&(v[Z]=null,x[Z].disconnect(X))}L=null,B=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,j=null,J=null;g.depth&&(J=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?Vi:Ui,j=g.stencil?zi:si);const Rt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ln(d.textureWidth,d.textureHeight,{format:cn,type:Rn,depthTexture:new Kl(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ln(f.framebufferWidth,f.framebufferHeight,{format:cn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Z){for(let X=0;X<Z.removed.length;X++){const at=Z.removed[X],j=v.indexOf(at);j>=0&&(v[j]=null,x[j].disconnect(at))}for(let X=0;X<Z.added.length;X++){const at=Z.added[X];let j=v.indexOf(at);if(j===-1){for(let Rt=0;Rt<x.length;Rt++)if(Rt>=v.length){v.push(at),j=Rt;break}else if(v[Rt]===null){v[Rt]=at,j=Rt;break}if(j===-1)break}const J=x[j];J&&J.connect(at)}}const G=new D,K=new D;function Y(Z,X,at){G.setFromMatrixPosition(X.matrixWorld),K.setFromMatrixPosition(at.matrixWorld);const j=G.distanceTo(K),J=X.projectionMatrix.elements,Rt=at.projectionMatrix.elements,pt=J[14]/(J[10]-1),Bt=J[14]/(J[10]+1),H=(J[9]+1)/J[5],I=(J[9]-1)/J[5],C=(J[8]-1)/J[0],mt=(Rt[8]+1)/Rt[0],rt=pt*C,bt=pt*mt,lt=j/(-C+mt),Nt=lt*-C;if(X.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Nt),Z.translateZ(lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),J[10]===-1)Z.projectionMatrix.copy(X.projectionMatrix),Z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const vt=pt+lt,P=Bt+lt,T=rt-Nt,V=bt+(j-Nt),Q=H*Bt/P*vt,it=I*Bt/P*vt;Z.projectionMatrix.makePerspective(T,V,Q,it,vt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ot(Z,X){X===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(X.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let X=Z.near,at=Z.far;_.texture!==null&&(_.depthNear>0&&(X=_.depthNear),_.depthFar>0&&(at=_.depthFar)),M.near=R.near=A.near=X,M.far=R.far=A.far=at,(L!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,B=M.far),A.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;const j=Z.parent,J=M.cameras;ot(M,j);for(let Rt=0;Rt<J.length;Rt++)ot(J[Rt],j);J.length===2?Y(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),et(Z,M,j)};function et(Z,X,at){at===null?Z.matrix.copy(X.matrixWorld):(Z.matrix.copy(at.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(X.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(X.projectionMatrix),Z.projectionMatrixInverse.copy(X.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ft=null;function wt(Z,X){if(h=X.getViewerPose(l||a),m=X,h!==null){const at=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let j=!1;at.length!==M.cameras.length&&(M.cameras.length=0,j=!0);for(let pt=0;pt<at.length;pt++){const Bt=at[pt];let H=null;if(f!==null)H=f.getViewport(Bt);else{const C=u.getViewSubImage(d,Bt);H=C.viewport,pt===0&&(t.setRenderTargetTextures(S,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(S))}let I=y[pt];I===void 0&&(I=new Ze,I.layers.enable(pt),I.viewport=new pe,y[pt]=I),I.matrix.fromArray(Bt.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(Bt.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(H.x,H.y,H.width,H.height),pt===0&&(M.matrix.copy(I.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),j===!0&&M.cameras.push(I)}const J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const pt=u.getDepthInformation(at[0]);pt&&pt.isValid&&pt.texture&&_.init(t,pt,s.renderState)}}for(let at=0;at<x.length;at++){const j=v[at],J=x[at];j!==null&&J!==void 0&&J.update(j,X,l||a)}ft&&ft(Z,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}const Ut=new rh;Ut.setAnimationLoop(wt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}}const Zn=new hn,bg=new re;function Tg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Re&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Re&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),x=S.envMap,v=S.envMapRotation;x&&(g.envMap.value=x,Zn.copy(v),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),g.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Zn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Re&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,x){const v=x.program;n.uniformBlockBinding(S,v)}function l(S,x){let v=s[S.id];v===void 0&&(m(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",g));const w=x.program;n.updateUBOMapping(S,w);const b=t.render.frame;r[S.id]!==b&&(d(S),r[S.id]=b)}function h(S){const x=u();S.__bindingPointIndex=x;const v=i.createBuffer(),w=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=s[S.id],v=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,A=v.length;b<A;b++){const R=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,M=R.length;y<M;y++){const L=R[y];if(f(L,b,y,w)===!0){const B=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let O=0;for(let W=0;W<k.length;W++){const G=k[W],K=_(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,B+O,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,x,v,w){const b=S.value,A=x+"_"+v;if(w[A]===void 0)return typeof b=="number"||typeof b=="boolean"?w[A]=b:w[A]=b.clone(),!0;{const R=w[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[A]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function m(S){const x=S.uniforms;let v=0;const w=16;for(let A=0,R=x.length;A<R;A++){const y=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,L=y.length;M<L;M++){const B=y[M],k=Array.isArray(B.value)?B.value:[B.value];for(let O=0,W=k.length;O<W;O++){const G=k[O],K=_(G),Y=v%w,ot=Y%K.boundary,et=Y+ot;v+=ot,et!==0&&w-et<K.storage&&(v+=w-et),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=K.storage}}}const b=v%w;return b>0&&(v+=w-b),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function g(S){const x=S.target;x.removeEventListener("dispose",g);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Eg{constructor(t={}){const{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=On,this.toneMappingExposure=1;const v=this;let w=!1,b=0,A=0,R=null,y=-1,M=null;const L=new pe,B=new pe;let k=null;const O=new Mt(0);let W=0,G=e.width,K=e.height,Y=1,ot=null,et=null;const ft=new pe(0,0,G,K),wt=new pe(0,0,G,K);let Ut=!1;const Z=new vo;let X=!1,at=!1;this.transmissionResolutionScale=1;const j=new re,J=new re,Rt=new D,pt=new pe,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function I(){return R===null?Y:1}let C=n;function mt(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ro}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),C===null){const F="webgl2";if(C=mt(F,E),C===null)throw mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let rt,bt,lt,Nt,vt,P,T,V,Q,it,nt,Pt,gt,At,$t,ht,Lt,Ot,zt,Dt,Zt,Xt,le,N;function yt(){rt=new Fm(C),rt.init(),Xt=new _g(C,rt),bt=new Rm(C,rt,t,Xt),lt=new gg(C,rt),bt.reverseDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),Nt=new Om(C),vt=new ig,P=new vg(C,rt,lt,vt,bt,Xt,Nt),T=new Lm(v),V=new Nm(v),Q=new Wd(C),le=new Am(C,Q),it=new km(C,Q,Nt,le),nt=new Vm(C,it,Q,Nt),zt=new zm(C,bt,P),ht=new Pm(vt),Pt=new ng(v,T,V,rt,bt,le,ht),gt=new Tg(v,vt),At=new rg,$t=new ug(rt),Ot=new Em(v,T,V,lt,nt,f,c),Lt=new pg(v,nt,bt),N=new wg(C,Nt,bt,lt),Dt=new Cm(C,rt,Nt),Zt=new Bm(C,rt,Nt),Nt.programs=Pt.programs,v.capabilities=bt,v.extensions=rt,v.properties=vt,v.renderLists=At,v.shadowMap=Lt,v.state=lt,v.info=Nt}yt();const tt=new Sg(v,C);this.xr=tt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize(G,K,!1))},this.getSize=function(E){return E.set(G,K)},this.setSize=function(E,F,q=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,K=F,e.width=Math.floor(E*Y),e.height=Math.floor(F*Y),q===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(G*Y,K*Y).floor()},this.setDrawingBufferSize=function(E,F,q){G=E,K=F,Y=q,e.width=Math.floor(E*q),e.height=Math.floor(F*q),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,F,q,$){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,F,q,$),lt.viewport(L.copy(ft).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(wt)},this.setScissor=function(E,F,q,$){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,F,q,$),lt.scissor(B.copy(wt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(E){lt.setScissorTest(Ut=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,q=!0){let $=0;if(E){let z=!1;if(R!==null){const ct=R.texture.format;z=ct===po||ct===fo||ct===uo}if(z){const ct=R.texture.type,St=ct===Rn||ct===si||ct===ds||ct===zi||ct===co||ct===lo,Ct=Ot.getClearColor(),It=Ot.getClearAlpha(),Vt=Ct.r,Gt=Ct.g,Ft=Ct.b;St?(m[0]=Vt,m[1]=Gt,m[2]=Ft,m[3]=It,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=Vt,_[1]=Gt,_[2]=Ft,_[3]=It,C.clearBufferiv(C.COLOR,0,_))}else $|=C.COLOR_BUFFER_BIT}F&&($|=C.DEPTH_BUFFER_BIT),q&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ot.dispose(),At.dispose(),$t.dispose(),vt.dispose(),T.dispose(),V.dispose(),nt.dispose(),le.dispose(),N.dispose(),Pt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Lo),tt.removeEventListener("sessionend",Do),Hn.stop()};function st(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=Nt.autoReset,F=Lt.enabled,q=Lt.autoUpdate,$=Lt.needsUpdate,z=Lt.type;yt(),Nt.autoReset=E,Lt.enabled=F,Lt.autoUpdate=q,Lt.needsUpdate=$,Lt.type=z}function Tt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){const F=E.target;F.removeEventListener("dispose",Ht),de(F)}function de(E){Ee(E),vt.remove(E)}function Ee(E){const F=vt.get(E).programs;F!==void 0&&(F.forEach(function(q){Pt.releaseProgram(q)}),E.isShaderMaterial&&Pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,q,$,z,ct){F===null&&(F=Bt);const St=z.isMesh&&z.matrixWorld.determinant()<0,Ct=bh(E,F,q,$,z);lt.setMaterial($,St);let It=q.index,Vt=1;if($.wireframe===!0){if(It=it.getWireframeAttribute(q),It===void 0)return;Vt=2}const Gt=q.drawRange,Ft=q.attributes.position;let Jt=Gt.start*Vt,ne=(Gt.start+Gt.count)*Vt;ct!==null&&(Jt=Math.max(Jt,ct.start*Vt),ne=Math.min(ne,(ct.start+ct.count)*Vt)),It!==null?(Jt=Math.max(Jt,0),ne=Math.min(ne,It.count)):Ft!=null&&(Jt=Math.max(Jt,0),ne=Math.min(ne,Ft.count));const me=ne-Jt;if(me<0||me===1/0)return;le.setup(z,$,Ct,q,It);let fe,te=Dt;if(It!==null&&(fe=Q.get(It),te=Zt,te.setIndex(fe)),z.isMesh)$.wireframe===!0?(lt.setLineWidth($.wireframeLinewidth*I()),te.setMode(C.LINES)):te.setMode(C.TRIANGLES);else if(z.isLine){let kt=$.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*I()),z.isLineSegments?te.setMode(C.LINES):z.isLineLoop?te.setMode(C.LINE_LOOP):te.setMode(C.LINE_STRIP)}else z.isPoints?te.setMode(C.POINTS):z.isSprite&&te.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Jn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))te.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const kt=z._multiDrawStarts,Te=z._multiDrawCounts,ie=z._multiDrawCount,Qe=It?Q.get(It).bytesPerElement:1,di=vt.get($).currentProgram.getUniforms();for(let Ve=0;Ve<ie;Ve++)di.setValue(C,"_gl_DrawID",Ve),te.render(kt[Ve]/Qe,Te[Ve])}else if(z.isInstancedMesh)te.renderInstances(Jt,me,z.count);else if(q.isInstancedBufferGeometry){const kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,kt);te.renderInstances(Jt,me,Te)}else te.render(Jt,me)};function ae(E,F,q){E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=Re,E.needsUpdate=!0,bs(E,F,q),E.side=Vn,E.needsUpdate=!0,bs(E,F,q),E.side=Oe):bs(E,F,q)}this.compile=function(E,F,q=null){q===null&&(q=E),p=$t.get(q),p.init(F),x.push(p),q.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==q&&E.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const $=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ct=z.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){const Ct=ct[St];ae(Ct,q,z),$.add(Ct)}else ae(ct,q,z),$.add(ct)}),p=x.pop(),$},this.compileAsync=function(E,F,q=null){const $=this.compile(E,F,q);return new Promise(z=>{function ct(){if($.forEach(function(St){vt.get(St).currentProgram.isReady()&&$.delete(St)}),$.size===0){z(E);return}setTimeout(ct,10)}rt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let je=null;function gn(E){je&&je(E)}function Lo(){Hn.stop()}function Do(){Hn.start()}const Hn=new rh;Hn.setAnimationLoop(gn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(E){je=E,tt.setAnimationLoop(E),E===null?Hn.stop():Hn.start()},tt.addEventListener("sessionstart",Lo),tt.addEventListener("sessionend",Do),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(F),F=tt.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,R),p=$t.get(E,x.length),p.init(F),x.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(J),at=this.localClippingEnabled,X=ht.init(this.clippingPlanes,at),g=At.get(E,S.length),g.init(),S.push(g),tt.enabled===!0&&tt.isPresenting===!0){const ct=v.xr.getDepthSensingMesh();ct!==null&&Er(ct,F,-1/0,v.sortObjects)}Er(E,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ot,et),H=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,H&&Ot.addToRenderList(g,E),this.info.render.frame++,X===!0&&ht.beginShadows();const q=p.state.shadowsArray;Lt.render(q,E,F),X===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ct=F.cameras;if(z.length>0)for(let St=0,Ct=ct.length;St<Ct;St++){const It=ct[St];Uo($,z,E,It)}H&&Ot.render(E);for(let St=0,Ct=ct.length;St<Ct;St++){const It=ct[St];Io(g,E,It,It.viewport)}}else z.length>0&&Uo($,z,E,F),H&&Ot.render(E),Io(g,E,F);R!==null&&A===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,F),le.resetDefaultState(),y=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],X===!0&&ht.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Er(E,F,q,$){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){$&&pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);const St=nt.update(E),Ct=E.material;Ct.visible&&g.push(E,St,Ct,q,pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const St=nt.update(E),Ct=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),pt.copy(St.boundingSphere.center)),pt.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(Ct)){const It=St.groups;for(let Vt=0,Gt=It.length;Vt<Gt;Vt++){const Ft=It[Vt],Jt=Ct[Ft.materialIndex];Jt&&Jt.visible&&g.push(E,St,Jt,q,pt.z,Ft)}}else Ct.visible&&g.push(E,St,Ct,q,pt.z,null)}}const ct=E.children;for(let St=0,Ct=ct.length;St<Ct;St++)Er(ct[St],F,q,$)}function Io(E,F,q,$){const z=E.opaque,ct=E.transmissive,St=E.transparent;p.setupLightsView(q),X===!0&&ht.setGlobalState(v.clippingPlanes,q),$&&lt.viewport(L.copy($)),z.length>0&&Ss(z,F,q),ct.length>0&&Ss(ct,F,q),St.length>0&&Ss(St,F,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Uo(E,F,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ln(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?An:Rn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const ct=p.state.transmissionRenderTarget[$.id],St=$.viewport||L;ct.setSize(St.z*v.transmissionResolutionScale,St.w*v.transmissionResolutionScale);const Ct=v.getRenderTarget();v.setRenderTarget(ct),v.getClearColor(O),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),H&&Ot.render(q);const It=v.toneMapping;v.toneMapping=On;const Vt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),X===!0&&ht.setGlobalState(v.clippingPlanes,$),Ss(E,q,$),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ft=0,Jt=F.length;Ft<Jt;Ft++){const ne=F[Ft],me=ne.object,fe=ne.geometry,te=ne.material,kt=ne.group;if(te.side===Oe&&me.layers.test($.layers)){const Te=te.side;te.side=Re,te.needsUpdate=!0,No(me,q,$,fe,te,kt),te.side=Te,te.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}v.setRenderTarget(Ct),v.setClearColor(O,W),Vt!==void 0&&($.viewport=Vt),v.toneMapping=It}function Ss(E,F,q){const $=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ct=E.length;z<ct;z++){const St=E[z],Ct=St.object,It=St.geometry,Vt=$===null?St.material:$,Gt=St.group;Ct.layers.test(q.layers)&&No(Ct,F,q,It,Vt,Gt)}}function No(E,F,q,$,z,ct){E.onBeforeRender(v,F,q,$,z,ct),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,F,q,$,E,ct),z.transparent===!0&&z.side===Oe&&z.forceSinglePass===!1?(z.side=Re,z.needsUpdate=!0,v.renderBufferDirect(q,F,$,z,E,ct),z.side=Vn,z.needsUpdate=!0,v.renderBufferDirect(q,F,$,z,E,ct),z.side=Oe):v.renderBufferDirect(q,F,$,z,E,ct),E.onAfterRender(v,F,q,$,z,ct)}function bs(E,F,q){F.isScene!==!0&&(F=Bt);const $=vt.get(E),z=p.state.lights,ct=p.state.shadowsArray,St=z.state.version,Ct=Pt.getParameters(E,z.state,ct,F,q),It=Pt.getProgramCacheKey(Ct);let Vt=$.programs;$.environment=E.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(E.isMeshStandardMaterial?V:T).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Ht),Vt=new Map,$.programs=Vt);let Gt=Vt.get(It);if(Gt!==void 0){if($.currentProgram===Gt&&$.lightsStateVersion===St)return ko(E,Ct),Gt}else Ct.uniforms=Pt.getUniforms(E),E.onBeforeCompile(Ct,v),Gt=Pt.acquireProgram(Ct,It),Vt.set(It,Gt),$.uniforms=Ct.uniforms;const Ft=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=ht.uniform),ko(E,Ct),$.needsLights=wh(E),$.lightsStateVersion=St,$.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Gt,$.uniformsList=null,Gt}function Fo(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=mr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ko(E,F){const q=vt.get(E);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function bh(E,F,q,$,z){F.isScene!==!0&&(F=Bt),P.resetTextureUnits();const ct=F.fog,St=$.isMeshStandardMaterial?F.environment:null,Ct=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gi,It=($.isMeshStandardMaterial?V:T).get($.envMap||St),Vt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Gt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,ne=!!q.morphAttributes.color;let me=On;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(me=v.toneMapping);const fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,te=fe!==void 0?fe.length:0,kt=vt.get($),Te=p.state.lights;if(X===!0&&(at===!0||E!==M)){const Le=E===M&&$.id===y;ht.setState($,E,Le)}let ie=!1;$.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Te.state.version||kt.outputColorSpace!==Ct||z.isBatchedMesh&&kt.batching===!1||!z.isBatchedMesh&&kt.batching===!0||z.isBatchedMesh&&kt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&kt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&kt.instancing===!1||!z.isInstancedMesh&&kt.instancing===!0||z.isSkinnedMesh&&kt.skinning===!1||!z.isSkinnedMesh&&kt.skinning===!0||z.isInstancedMesh&&kt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&kt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&kt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&kt.instancingMorph===!1&&z.morphTexture!==null||kt.envMap!==It||$.fog===!0&&kt.fog!==ct||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Gt||kt.morphTargets!==Ft||kt.morphNormals!==Jt||kt.morphColors!==ne||kt.toneMapping!==me||kt.morphTargetsCount!==te)&&(ie=!0):(ie=!0,kt.__version=$.version);let Qe=kt.currentProgram;ie===!0&&(Qe=bs($,F,z));let di=!1,Ve=!1,Zi=!1;const he=Qe.getUniforms(),Ye=kt.uniforms;if(lt.useProgram(Qe.program)&&(di=!0,Ve=!0,Zi=!0),$.id!==y&&(y=$.id,Ve=!0),di||M!==E){lt.buffers.depth.getReversed()?(j.copy(E.projectionMatrix),Eu(j),Au(j),he.setValue(C,"projectionMatrix",j)):he.setValue(C,"projectionMatrix",E.projectionMatrix),he.setValue(C,"viewMatrix",E.matrixWorldInverse);const ke=he.map.cameraPosition;ke!==void 0&&ke.setValue(C,Rt.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&he.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&he.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ve=!0,Zi=!0)}if(z.isSkinnedMesh){he.setOptional(C,z,"bindMatrix"),he.setOptional(C,z,"bindMatrixInverse");const Le=z.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),he.setValue(C,"boneTexture",Le.boneTexture,P))}z.isBatchedMesh&&(he.setOptional(C,z,"batchingTexture"),he.setValue(C,"batchingTexture",z._matricesTexture,P),he.setOptional(C,z,"batchingIdTexture"),he.setValue(C,"batchingIdTexture",z._indirectTexture,P),he.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&he.setValue(C,"batchingColorTexture",z._colorsTexture,P));const $e=q.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&zt.update(z,q,Qe),(Ve||kt.receiveShadow!==z.receiveShadow)&&(kt.receiveShadow=z.receiveShadow,he.setValue(C,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ye.envMap.value=It,Ye.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(Ye.envMapIntensity.value=F.environmentIntensity),Ve&&(he.setValue(C,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Th(Ye,Zi),ct&&$.fog===!0&&gt.refreshFogUniforms(Ye,ct),gt.refreshMaterialUniforms(Ye,$,Y,K,p.state.transmissionRenderTarget[E.id]),mr.upload(C,Fo(kt),Ye,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(mr.upload(C,Fo(kt),Ye,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&he.setValue(C,"center",z.center),he.setValue(C,"modelViewMatrix",z.modelViewMatrix),he.setValue(C,"normalMatrix",z.normalMatrix),he.setValue(C,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Le=$.uniformsGroups;for(let ke=0,Ar=Le.length;ke<Ar;ke++){const Wn=Le[ke];N.update(Wn,Qe),N.bind(Wn,Qe)}}return Qe}function Th(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function wh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,q){vt.get(E.texture).__webglTexture=F,vt.get(E.depthTexture).__webglTexture=q;const $=vt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const q=vt.get(E);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};const Eh=C.createFramebuffer();this.setRenderTarget=function(E,F=0,q=0){R=E,b=F,A=q;let $=!0,z=null,ct=!1,St=!1;if(E){const It=vt.get(E);if(It.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(C.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(It.__hasExternalTextures)P.rebindTextures(E,vt.get(E.texture).__webglTexture,vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ft=E.depthTexture;if(It.__boundDepthTexture!==Ft){if(Ft!==null&&vt.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(St=!0);const Gt=vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?z=Gt[F][q]:z=Gt[F],ct=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?z=vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?z=Gt[q]:z=Gt,L.copy(E.viewport),B.copy(E.scissor),k=E.scissorTest}else L.copy(ft).multiplyScalar(Y).floor(),B.copy(wt).multiplyScalar(Y).floor(),k=Ut;if(q!==0&&(z=Eh),lt.bindFramebuffer(C.FRAMEBUFFER,z)&&$&&lt.drawBuffers(E,z),lt.viewport(L),lt.scissor(B),lt.setScissorTest(k),ct){const It=vt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,It.__webglTexture,q)}else if(St){const It=vt.get(E.texture),Vt=F;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,It.__webglTexture,q,Vt)}else if(E!==null&&q!==0){const It=vt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,It.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(E,F,q,$,z,ct,St){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){lt.bindFramebuffer(C.FRAMEBUFFER,Ct);try{const It=E.texture,Vt=It.format,Gt=It.type;if(!bt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-$&&q>=0&&q<=E.height-z&&C.readPixels(F,q,$,z,Xt.convert(Vt),Xt.convert(Gt),ct)}finally{const It=R!==null?vt.get(R).__webglFramebuffer:null;lt.bindFramebuffer(C.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,F,q,$,z,ct,St){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){const It=E.texture,Vt=It.format,Gt=It.type;if(!bt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-$&&q>=0&&q<=E.height-z){lt.bindFramebuffer(C.FRAMEBUFFER,Ct);const Ft=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.bufferData(C.PIXEL_PACK_BUFFER,ct.byteLength,C.STREAM_READ),C.readPixels(F,q,$,z,Xt.convert(Vt),Xt.convert(Gt),0);const Jt=R!==null?vt.get(R).__webglFramebuffer:null;lt.bindFramebuffer(C.FRAMEBUFFER,Jt);const ne=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await wu(C,ne,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ct),C.deleteBuffer(Ft),C.deleteSync(ne),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,q=0){E.isTexture!==!0&&(Jn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-q),z=Math.floor(E.image.width*$),ct=Math.floor(E.image.height*$),St=F!==null?F.x:0,Ct=F!==null?F.y:0;P.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,q,0,0,St,Ct,z,ct),lt.unbindTexture()};const Ah=C.createFramebuffer(),Ch=C.createFramebuffer();this.copyTextureToTexture=function(E,F,q=null,$=null,z=0,ct=null){E.isTexture!==!0&&(Jn("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],F=arguments[2],ct=arguments[3]||0,q=null),ct===null&&(z!==0?(Jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=z,z=0):ct=0);let St,Ct,It,Vt,Gt,Ft,Jt,ne,me;const fe=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(q!==null)St=q.max.x-q.min.x,Ct=q.max.y-q.min.y,It=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,Gt=q.min.y,Ft=q.isBox3?q.min.z:0;else{const $e=Math.pow(2,-z);St=Math.floor(fe.width*$e),Ct=Math.floor(fe.height*$e),E.isDataArrayTexture?It=fe.depth:E.isData3DTexture?It=Math.floor(fe.depth*$e):It=1,Vt=0,Gt=0,Ft=0}$!==null?(Jt=$.x,ne=$.y,me=$.z):(Jt=0,ne=0,me=0);const te=Xt.convert(F.format),kt=Xt.convert(F.type);let Te;F.isData3DTexture?(P.setTexture3D(F,0),Te=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Te=C.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Te=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const ie=C.getParameter(C.UNPACK_ROW_LENGTH),Qe=C.getParameter(C.UNPACK_IMAGE_HEIGHT),di=C.getParameter(C.UNPACK_SKIP_PIXELS),Ve=C.getParameter(C.UNPACK_SKIP_ROWS),Zi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,fe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Vt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Gt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ft);const he=E.isDataArrayTexture||E.isData3DTexture,Ye=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const $e=vt.get(E),Le=vt.get(F),ke=vt.get($e.__renderTarget),Ar=vt.get(Le.__renderTarget);lt.bindFramebuffer(C.READ_FRAMEBUFFER,ke.__webglFramebuffer),lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let Wn=0;Wn<It;Wn++)he&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(E).__webglTexture,z,Ft+Wn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,ct,me+Wn)),C.blitFramebuffer(Vt,Gt,St,Ct,Jt,ne,St,Ct,C.DEPTH_BUFFER_BIT,C.NEAREST);lt.bindFramebuffer(C.READ_FRAMEBUFFER,null),lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||vt.has(E)){const $e=vt.get(E),Le=vt.get(F);lt.bindFramebuffer(C.READ_FRAMEBUFFER,Ah),lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ch);for(let ke=0;ke<It;ke++)he?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$e.__webglTexture,z,Ft+ke):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$e.__webglTexture,z),Ye?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Le.__webglTexture,ct,me+ke):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Le.__webglTexture,ct),z!==0?C.blitFramebuffer(Vt,Gt,St,Ct,Jt,ne,St,Ct,C.COLOR_BUFFER_BIT,C.NEAREST):Ye?C.copyTexSubImage3D(Te,ct,Jt,ne,me+ke,Vt,Gt,St,Ct):C.copyTexSubImage2D(Te,ct,Jt,ne,Vt,Gt,St,Ct);lt.bindFramebuffer(C.READ_FRAMEBUFFER,null),lt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ye?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Te,ct,Jt,ne,me,St,Ct,It,te,kt,fe.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Te,ct,Jt,ne,me,St,Ct,It,te,fe.data):C.texSubImage3D(Te,ct,Jt,ne,me,St,Ct,It,te,kt,fe):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ct,Jt,ne,St,Ct,te,kt,fe.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ct,Jt,ne,fe.width,fe.height,te,fe.data):C.texSubImage2D(C.TEXTURE_2D,ct,Jt,ne,St,Ct,te,kt,fe);C.pixelStorei(C.UNPACK_ROW_LENGTH,ie),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Qe),C.pixelStorei(C.UNPACK_SKIP_PIXELS,di),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Zi),ct===0&&F.generateMipmaps&&C.generateMipmap(Te),lt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,q=null,$=null,z=0){return E.isTexture!==!0&&(Jn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,E=arguments[2],F=arguments[3],z=arguments[4]||0),Jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,q,$,z)},this.initRenderTarget=function(E){vt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){b=0,A=0,R=null,lt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const hh=1,uh="solaris_rush_save_v1",Kt={maxHullPips:5,invulnDuration:1.6,crashCoinSpillCount:6,comboDuration:3.4,maxCombo:8,speedTierThresholds:[0,20,50,95],speedTierBonus:.045,incompleteCoinRetention:.5,placementBonus:[120,85,60,42,30,22,16,12],medalBonus:{none:0,bronze:20,silver:45,gold:80},driftChargeTier1:.55,driftChargeTier2:1.25,driftTurboDurationTier1:.85,driftTurboDurationTier2:1.45,driftTurboBoostTier1:12,driftTurboBoostTier2:20,bigAirMinDuration:.55,bigAirNitroGain:28,bigAirCoinBonus:10,speedToKmh:3.15,rivalCount:7,gravity:42,offroadSpeedCapRatio:.58,magnetPullSpeed:28,startingCoins:60},wr=[{id:"coral-sunset",name:"Coral Sunset",primary:"#ff5d47",secondary:"#ffb347",accent:"#fff3c4",stripe:"#fff7e8",rim:"#ffe1a8",glass:"#1a3654",metallic:.35,roughness:.24,previewCss:"linear-gradient(135deg, #ff5d47 0%, #ff8a4c 55%, #ffd166 100%)"},{id:"turquoise-wave",name:"Turquoise Wave",primary:"#00c2d1",secondary:"#007ea7",accent:"#b8f7ff",stripe:"#ffffff",rim:"#e0fbfc",glass:"#102a43",metallic:.4,roughness:.22,previewCss:"linear-gradient(135deg, #00e0d3 0%, #00b4d8 55%, #0077b6 100%)"},{id:"solar-gold",name:"Solar Gold",primary:"#ffb703",secondary:"#fb8500",accent:"#fff8d6",stripe:"#222831",rim:"#ffd166",glass:"#182436",metallic:.52,roughness:.2,previewCss:"linear-gradient(135deg, #ffe066 0%, #ffb703 55%, #fb8500 100%)"},{id:"mint-electric",name:"Mint Electric",primary:"#2de2a6",secondary:"#0fa3b1",accent:"#e6fff7",stripe:"#12263a",rim:"#d1fae5",glass:"#112d42",metallic:.38,roughness:.23,previewCss:"linear-gradient(135deg, #6fffe9 0%, #2de2a6 55%, #0fa3b1 100%)"},{id:"berry-punch",name:"Berry Punch",primary:"#ff3f81",secondary:"#9b2c9b",accent:"#ffd6e7",stripe:"#fff0f6",rim:"#ffcee1",glass:"#1b1d3d",metallic:.42,roughness:.22,previewCss:"linear-gradient(135deg, #ff5d9e 0%, #e62e7b 55%, #8a2be2 100%)"},{id:"pearl-cobalt",name:"Pearl Cobalt",primary:"#3d7eff",secondary:"#eef5ff",accent:"#5ce1e6",stripe:"#ff5d47",rim:"#f1f5f9",glass:"#0f2038",metallic:.48,roughness:.19,previewCss:"linear-gradient(135deg, #5c9bff 0%, #2563eb 55%, #eef5ff 100%)"}],_s=[{id:"solaris-gt",name:"Solaris GT",archetype:"Balanced GT",tagline:"Sun-chasing grand tourer built for smooth sweeps.",description:"Forgiving steering, strong acceleration, and generous drift stability make the Solaris GT ideal on every coastline and canyon pass.",price:0,unlockedByDefault:!0,bodyStyle:"gt",dimensions:{width:2.25,height:1.18,length:4.7},defaultPaintId:"coral-sunset",baseStats:{topSpeed:76,acceleration:34,handling:2.75,driftGrip:.92,nitroCapacity:100,nitroPower:25,nitroDuration:3.1,hullMax:3,magnetRadius:5.5},ratings:{speed:78,accel:80,handling:82,drift:80}},{id:"apex-coupe",name:"Apex Coupe",archetype:"Agile Drift Coupe",tagline:"Snappy tail-happy coupe that feasts on hairpins.",description:"Shorter wheelbase and razor turn-in build drift turbo faster than anything on the grid. Chain hairpins to stay permanently boosted.",price:0,unlockedByDefault:!0,bodyStyle:"coupe",dimensions:{width:2.15,height:1.16,length:4.35},defaultPaintId:"turquoise-wave",baseStats:{topSpeed:73,acceleration:37,handling:3.15,driftGrip:1.06,nitroCapacity:108,nitroPower:24,nitroDuration:3.2,hullMax:3,magnetRadius:6.2},ratings:{speed:72,accel:88,handling:94,drift:96}},{id:"hyperion-v12",name:"Hyperion V12",archetype:"High-Risk Hypercar",tagline:"Razor-low wedge with blistering top-end velocity.",description:"Built strictly for podium hunters. Explosive straight-line speed and vicious nitro thrust demand clean lines and sharp braking.",price:250,unlockedByDefault:!1,bodyStyle:"hyper",dimensions:{width:2.38,height:1.02,length:4.95},defaultPaintId:"solar-gold",baseStats:{topSpeed:84,acceleration:39,handling:2.6,driftGrip:.86,nitroCapacity:120,nitroPower:31,nitroDuration:3.4,hullMax:3,magnetRadius:5},ratings:{speed:96,accel:90,handling:76,drift:74}}],dh=[{key:"topSpeed",name:"Top Speed",shortLabel:"SPD",description:"Higher redline gearing for faster straights and stronger acceleration.",maxLevel:4,costs:[50,95,155,230],bonusPerLevel:3.2,bonusUnit:"u/s"},{key:"nitro",name:"Nitro System",shortLabel:"NOS",description:"Expanded tank capacity and punchier afterburner thrust.",maxLevel:4,costs:[45,90,145,215],bonusPerLevel:14,bonusUnit:"cap"},{key:"hull",name:"Reinforced Hull",shortLabel:"HUL",description:"Extra chassis armor pips to survive aggressive rivals and hazards.",maxLevel:4,costs:[60,115,180,260],bonusPerLevel:.5,bonusUnit:"pip"},{key:"magnet",name:"Coin Magnet",shortLabel:"MAG",description:"Wider magnetic sweep pulls nearby coins cleanly into your line.",maxLevel:4,costs:[40,80,130,195],bonusPerLevel:2.4,bonusUnit:"m"}],Bn=[{id:"turquoise-coast",name:"Turquoise Coast",subtitle:"Sunlit Seaside Circuit",description:"Sweeping coastal boardwalks, palm-lined cliffs, turquoise coves, and a breezy boardwalk jump over shimmering water.",theme:"Coastal Paradise",difficulty:"Easy",laps:3,approximateLength:1080,initialCheckpointTime:24,checkpointTimeBonus:13,medalTimes:{gold:56,silver:66,bronze:79},unlockCost:0,unlockByFinishingAny:!1,unlockedByDefault:!0,previewGradient:"linear-gradient(135deg, #00c2d1 0%, #39a9db 45%, #ffbe76 100%)",badgeText:"OPEN",palette:{skyTop:"#0d6ec2",skyMid:"#37b6e3",skyHorizon:"#ffe4ad",sunColor:"#fff6c9",sunGlow:"#ffbe6b",fogColor:"#9ce2f2",fogNear:120,fogFar:520,waterOrVoid:"#00a6c7",terrainPrimary:"#f6d59b",terrainSecondary:"#65c481",roadSurface:"#344052",roadStripe:"#fff7e0",roadShoulder:"#f0b865",rumbleA:"#ff5d47",rumbleB:"#fff9ed",guardrail:"#e6f2ff",accent:"#00d2d3",foliageA:"#23b56c",foliageB:"#5ee07d",ambientColor:"#bfeaff",ambientIntensity:.72,hemisphereSky:"#7ee0ff",hemisphereGround:"#f5be78",hemisphereIntensity:.9,directionalColor:"#fff3d1",directionalIntensity:1.55}},{id:"coral-canyon",name:"Coral Canyon",subtitle:"Golden Sunset Mesa",description:"Terracotta arches, sunlit coral mesas, wide drifting sweepers, and daring ridge jumps blazing beneath an amber sky.",theme:"Desert Canyon",difficulty:"Medium",laps:3,approximateLength:1180,initialCheckpointTime:23,checkpointTimeBonus:13,medalTimes:{gold:62,silver:73,bronze:87},unlockCost:0,unlockByFinishingAny:!1,unlockedByDefault:!0,previewGradient:"linear-gradient(135deg, #ff6b4a 0%, #ff9f43 52%, #feca57 100%)",badgeText:"OPEN",palette:{skyTop:"#3e3d8f",skyMid:"#e86f52",skyHorizon:"#ffd38c",sunColor:"#fff0b3",sunGlow:"#ff7e4d",fogColor:"#f5aa7a",fogNear:115,fogFar:490,waterOrVoid:"#d97648",terrainPrimary:"#e36f4d",terrainSecondary:"#f3a45f",roadSurface:"#3b323d",roadStripe:"#ffe4a8",roadShoulder:"#d97d48",rumbleA:"#ffd166",rumbleB:"#e63946",guardrail:"#ffe6cc",accent:"#ff9f43",foliageA:"#4e9f63",foliageB:"#7bbd6e",ambientColor:"#ffd4b8",ambientIntensity:.68,hemisphereSky:"#ffba82",hemisphereGround:"#c95c3f",hemisphereIntensity:.85,directionalColor:"#ffe3b5",directionalIntensity:1.65}},{id:"golden-alpine",name:"Golden Alpine",subtitle:"High-Altitude Summit Pass",description:"Crisp emerald pines, gleaming autumn larches, elevated viaduct bridges, and fast mountain S-curves under crystal blue daylight.",theme:"Alpine Summit",difficulty:"Pro",laps:3,approximateLength:1260,initialCheckpointTime:22,checkpointTimeBonus:12.5,medalTimes:{gold:66,silver:78,bronze:92},unlockCost:150,unlockByFinishingAny:!0,unlockedByDefault:!1,previewGradient:"linear-gradient(135deg, #2ecc71 0%, #f1c40f 48%, #3498db 100%)",badgeText:"1 FINISH / 150",palette:{skyTop:"#1652a8",skyMid:"#59a9f5",skyHorizon:"#e9f6ff",sunColor:"#ffffff",sunGlow:"#ffe082",fogColor:"#bfe3ff",fogNear:125,fogFar:540,waterOrVoid:"#4aa3df",terrainPrimary:"#46a868",terrainSecondary:"#e8b941",roadSurface:"#2f3947",roadStripe:"#fffdf2",roadShoulder:"#d6e3ef",rumbleA:"#ff4757",rumbleB:"#ffffff",guardrail:"#f0f7ff",accent:"#ffd43b",foliageA:"#1e8449",foliageB:"#f4b41a",ambientColor:"#d6efff",ambientIntensity:.78,hemisphereSky:"#9cd8ff",hemisphereGround:"#59985a",hemisphereIntensity:.92,directionalColor:"#fff9e6",directionalIntensity:1.5}}],js=["turquoise-coast","coral-canyon","golden-alpine"],Ag=[{id:"rival-vex",name:"VEX",color:"#ff4757",secondaryColor:"#fff2cc",accentColor:"#ffd166",bodyStyle:"hyper",baseSpeedFactor:.955,aggression:.85},{id:"rival-kira",name:"KIRA",color:"#00d2d3",secondaryColor:"#1b3a57",accentColor:"#a8fffa",bodyStyle:"coupe",baseSpeedFactor:.92,aggression:.65},{id:"rival-mako",name:"MAKO",color:"#ffb703",secondaryColor:"#222831",accentColor:"#fff3b0",bodyStyle:"gt",baseSpeedFactor:.895,aggression:.75},{id:"rival-nova",name:"NOVA",color:"#9b59b6",secondaryColor:"#ff70a6",accentColor:"#f5e1ff",bodyStyle:"hyper",baseSpeedFactor:.87,aggression:.6},{id:"rival-zoro",name:"JOLT",color:"#2ed573",secondaryColor:"#12263a",accentColor:"#d4ffe2",bodyStyle:"coupe",baseSpeedFactor:.845,aggression:.7},{id:"rival-sol",name:"SORA",color:"#ff7f50",secondaryColor:"#fff4e6",accentColor:"#ffd166",bodyStyle:"gt",baseSpeedFactor:.82,aggression:.5},{id:"rival-rio",name:"RIO",color:"#3d7eff",secondaryColor:"#e8f1ff",accentColor:"#5ce1e6",bodyStyle:"coupe",baseSpeedFactor:.795,aggression:.45}],Wi=_s.reduce((i,t)=>(i[t.id]=t,i),{}),zn=Bn.reduce((i,t)=>(i[t.id]=t,i),{}),no=wr.reduce((i,t)=>(i[t.id]=t,i),{}),fh=dh.reduce((i,t)=>(i[t.key]=t,i),{}),Xc=.23,qc=.085,Cg=.56,Rg=.22,Pg={"turquoise-coast":{bpm:122,chords:[[65,69,72,76],[67,71,74,79],[64,67,71,74],[69,72,76,79]],bassRoots:[41,43,40,45],arpPattern:[0,1,2,3,2,1,3,2,0,2,1,3,2,3,1,2],bassPattern:[0,-1,1,0,0,-1,1,-1,0,0,1,-1,0,-1,1,0],kicks:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hats:[1,0,2,0,1,0,2,0,1,0,2,0,1,1,2,0],arpWave:"triangle",bassCutoff:760,leadMelody:[81,null,null,79,null,null,76,null,74,null,76,null,79,null,null,null]},"coral-canyon":{bpm:128,chords:[[62,66,69,74],[60,64,67,72],[67,71,74,79],[69,73,76,81]],bassRoots:[38,36,43,45],arpPattern:[0,2,1,3,0,2,3,1,2,0,3,1,3,2,1,0],bassPattern:[0,0,1,0,-1,0,1,0,0,0,1,0,-1,1,0,1],kicks:[1,0,0,0,1,0,0,0,1,0,0,1,1,0,0,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0],hats:[1,1,2,0,1,1,2,0,1,1,2,0,1,1,2,1],arpWave:"sawtooth",bassCutoff:920,leadMelody:[78,null,81,null,79,null,76,null,74,null,null,78,79,null,81,null]},"golden-alpine":{bpm:132,chords:[[69,73,76,81],[64,68,71,76],[66,69,73,78],[62,66,69,73]],bassRoots:[45,40,42,38],arpPattern:[0,1,3,2,3,1,2,0,1,3,2,3,0,2,1,3],bassPattern:[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],kicks:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],hats:[1,0,2,1,1,0,2,1,1,0,2,1,1,1,2,1],arpWave:"sawtooth",bassCutoff:1050,leadMelody:[81,null,85,null,88,null,85,null,83,null,81,null,78,null,80,null]}};function Ci(i){return 440*Math.pow(2,(i-69)/12)}const Yc=[0,2,4,7,9,12,14,16];class Lg{ctx=null;masterGain=null;musicBus=null;musicSidechain=null;sfxBus=null;engineBus=null;noiseBuffer=null;engineOscA=null;engineOscB=null;engineWhine=null;engineFilter=null;engineToneGain=null;tireSource=null;tireFilter=null;tireGain=null;nitroSource=null;nitroFilter=null;nitroGain=null;currentTrackId=null;musicDucked=!1;musicRunning=!1;musicTimer=null;nextNoteTime=0;currentStep=0;currentBar=0;muted=!1;disposed=!1;unlock(){if(!this.disposed)try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.setupGraph(),this.setupEngineNodes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.currentTrackId&&!this.musicRunning&&this.beginMusicLoop()}catch{}}setupGraph(){if(!this.ctx)return;const t=this.ctx,e=t.createDynamicsCompressor();e.threshold.value=-16,e.knee.value=18,e.ratio.value=4,e.attack.value=.006,e.release.value=.16,e.connect(t.destination);const n=t.createGain();n.gain.value=this.muted?0:.9,n.connect(e),this.masterGain=n;const s=t.createGain();s.gain.value=this.musicDucked?qc:Xc,s.connect(n),this.musicBus=s;const r=t.createGain();r.gain.value=1,r.connect(s),this.musicSidechain=r;const a=t.createGain();a.gain.value=Cg,a.connect(n),this.sfxBus=a;const o=t.createGain();o.gain.value=0,o.connect(n),this.engineBus=o;const c=t.sampleRate,l=c*2,h=t.createBuffer(1,l,c),u=h.getChannelData(0);for(let d=0;d<l;d++)u[d]=Math.random()*2-1;this.noiseBuffer=h}setupEngineNodes(){if(!this.ctx||!this.engineBus||!this.noiseBuffer)return;const t=this.ctx,e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=340,e.Q.value=3.2;const n=t.createGain();n.gain.value=.42,e.connect(n),n.connect(this.engineBus);const s=t.createOscillator();s.type="sawtooth",s.frequency.value=65;const r=t.createOscillator();r.type="triangle",r.frequency.value=130;const a=t.createGain();a.gain.value=.55,r.connect(a);const o=t.createOscillator();o.type="sine",o.frequency.value=260;const c=t.createGain();c.gain.value=.14,o.connect(c),s.connect(e),a.connect(e),c.connect(n),s.start(),r.start(),o.start(),this.engineOscA=s,this.engineOscB=r,this.engineWhine=o,this.engineFilter=e,this.engineToneGain=n;const l=t.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=1450,h.Q.value=4.5;const u=t.createGain();u.gain.value=0,l.connect(h),h.connect(u),u.connect(this.engineBus),l.start(),this.tireSource=l,this.tireFilter=h,this.tireGain=u;const d=t.createBufferSource();d.buffer=this.noiseBuffer,d.loop=!0;const f=t.createBiquadFilter();f.type="bandpass",f.frequency.value=520,f.Q.value=.9;const m=t.createGain();m.gain.value=0,d.connect(f),f.connect(m),m.connect(this.engineBus),d.start(),this.nitroSource=d,this.nitroFilter=f,this.nitroGain=m}setMuted(t){this.muted=t;try{if(this.ctx&&this.masterGain){const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?0:.9,e,.03)}}catch{}}isMuted(){return this.muted}startMusic(t){if(this.disposed)return;const e=this.currentTrackId!==t;this.currentTrackId=t,e&&(this.currentStep=0,this.currentBar=0),this.ctx&&(e||!this.musicRunning)&&(this.stopMusicTimer(),this.beginMusicLoop())}stopMusic(){this.stopMusicTimer(),this.musicRunning=!1}stopMusicTimer(){this.musicTimer!==null&&(window.clearInterval(this.musicTimer),this.musicTimer=null),this.musicRunning=!1}setMusicDucking(t){this.musicDucked=t;try{if(this.ctx&&this.musicBus){const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(t?qc:Xc,e,.12)}}catch{}}beginMusicLoop(){!this.ctx||!this.currentTrackId||this.disposed||(this.musicRunning=!0,this.nextNoteTime=this.ctx.currentTime+.05,this.musicTimer=window.setInterval(()=>{this.scheduleMusicAhead()},25))}scheduleMusicAhead(){if(!this.ctx||!this.currentTrackId||this.disposed)return;if(this.ctx.state!=="running"){this.nextNoteTime=this.ctx.currentTime+.05;return}const t=Pg[this.currentTrackId],e=60/t.bpm/4,n=.11;try{for(;this.nextNoteTime<this.ctx.currentTime+n;)this.scheduleStep(t,this.currentBar,this.currentStep,this.nextNoteTime,e),this.nextNoteTime+=e,this.currentStep+=1,this.currentStep>=16&&(this.currentStep=0,this.currentBar=(this.currentBar+1)%t.chords.length)}catch{}}scheduleStep(t,e,n,s,r){if(!this.ctx||!this.musicBus||!this.musicSidechain)return;if(t.kicks[n]){this.playKick(s);const h=this.musicSidechain.gain;h.cancelScheduledValues(s),h.setValueAtTime(.32,s),h.exponentialRampToValueAtTime(1,s+r*2.6)}t.snares[n]&&this.playSnare(s);const a=t.hats[n];a===1?this.playHat(s,.04,.075):a===2&&this.playHat(s,.13,.095);const o=t.bassPattern[n];if(o>=0){const h=t.bassRoots[e]+o*12;this.playBassNote(s,Ci(h),r*.88,t.bassCutoff)}const c=t.chords[e],l=t.arpPattern[n];if(l>=0){const h=c[l%c.length];this.playArpNote(s,Ci(h),r*.9,t.arpWave)}if(n===0&&this.playPadChord(s,c,r*15.5),e%2===0){const h=t.leadMelody[n];h!==null&&this.playLeadNote(s,Ci(h),r*1.9)}}playKick(t){if(!this.ctx||!this.musicBus)return;const e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(155,t),e.frequency.exponentialRampToValueAtTime(42,t+.13),n.gain.setValueAtTime(.68,t),n.gain.exponentialRampToValueAtTime(.001,t+.24),e.connect(n),n.connect(this.musicBus),e.start(t),e.stop(t+.26)}playSnare(t){if(!this.ctx||!this.musicBus||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1900,t),n.Q.value=.7;const s=this.ctx.createGain();s.gain.setValueAtTime(.28,t),s.gain.exponentialRampToValueAtTime(.001,t+.15),e.connect(n),n.connect(s),s.connect(this.musicBus),e.start(t,Math.random()*.5,.17);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(210,t),r.frequency.exponentialRampToValueAtTime(95,t+.08),a.gain.setValueAtTime(.2,t),a.gain.exponentialRampToValueAtTime(.001,t+.09),r.connect(a),a.connect(this.musicBus),r.start(t),r.stop(t+.1)}playHat(t,e,n){if(!this.ctx||!this.musicBus||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(7600,t);const a=this.ctx.createGain();a.gain.setValueAtTime(n,t),a.gain.exponentialRampToValueAtTime(.001,t+e),s.connect(r),r.connect(a),a.connect(this.musicBus),s.start(t,Math.random()*.8,e+.02)}playBassNote(t,e,n,s){if(!this.ctx||!this.musicSidechain)return;const r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(e,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(s*1.45,t),a.frequency.exponentialRampToValueAtTime(s*.35,t+n),a.Q.value=2.4;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,t),o.gain.exponentialRampToValueAtTime(.001,t+n+.02),r.connect(a),a.connect(o),o.connect(this.musicSidechain),r.start(t),r.stop(t+n+.04)}playArpNote(t,e,n,s){if(!this.ctx||!this.musicSidechain)return;const r=this.ctx.createOscillator();r.type=s,r.frequency.setValueAtTime(e,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(3400,t),a.frequency.exponentialRampToValueAtTime(1100,t+n);const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.095,t+.008),o.gain.exponentialRampToValueAtTime(.001,t+n),r.connect(a),a.connect(o),o.connect(this.musicSidechain),r.start(t),r.stop(t+n+.03)}playPadChord(t,e,n){if(!this.ctx||!this.musicSidechain)return;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(1450,t);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.055,t+.25),r.gain.setValueAtTime(.055,t+Math.max(.26,n-.35)),r.gain.exponentialRampToValueAtTime(.001,t+n),s.connect(r),r.connect(this.musicSidechain);for(let a=0;a<3&&a<e.length;a++){const o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(Ci(e[a]-12),t),o.detune.setValueAtTime((a-1)*5,t),o.connect(s),o.start(t),o.stop(t+n+.05)}}playLeadNote(t,e,n){if(!this.ctx||!this.musicSidechain)return;const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(e,t);const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*2,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.075,t+.015),a.gain.exponentialRampToValueAtTime(.001,t+n);const o=this.ctx.createGain();o.gain.value=.28,s.connect(a),r.connect(o),o.connect(a),a.connect(this.musicSidechain),s.start(t),r.start(t),s.stop(t+n+.04),r.stop(t+n+.04)}updateEngine(t,e,n,s,r,a){if(!(!this.ctx||!this.engineBus||!this.engineOscA||!this.engineOscB||!this.engineWhine||!this.engineFilter||!this.engineToneGain||!this.tireGain||!this.tireFilter||!this.nitroGain||!this.nitroFilter))try{const o=this.ctx.currentTime;if(!a||this.ctx.state!=="running"){this.engineBus.gain.setTargetAtTime(0,o,.08);return}const c=Math.max(0,Math.min(1.4,t)),l=Math.max(0,Math.min(1.2,e));this.engineBus.gain.setTargetAtTime(Rg,o,.06);const h=58+l*125+c*48+(s?28:0);this.engineOscA.frequency.setTargetAtTime(h,o,.035),this.engineOscB.frequency.setTargetAtTime(h*1.99,o,.035),this.engineWhine.frequency.setTargetAtTime(h*3.5+(r?60:0),o,.05);const u=280+l*1150+c*520+(s?750:0)+(r?280:0);this.engineFilter.frequency.setTargetAtTime(Math.min(4800,u),o,.045);const d=.28+c*.22+l*.14+(s?.08:0);this.engineToneGain.gain.setTargetAtTime(d,o,.05);const f=n&&!r&&c>.2?Math.min(.42,.16+c*.26):0;this.tireGain.gain.setTargetAtTime(f,o,.04),this.tireFilter.frequency.setTargetAtTime(1250+c*650,o,.05);const m=s?.52:0;this.nitroGain.gain.setTargetAtTime(m,o,.05),this.nitroFilter.frequency.setTargetAtTime(480+c*420,o,.06)}catch{}}playEvent(t){if(!(!this.ctx||!this.sfxBus||this.disposed)&&this.ctx.state==="running")try{const e=this.ctx.currentTime;switch(t.type){case"countdown":this.sfxCountdown(e,t.value??3);break;case"go":this.sfxGo(e);break;case"coin":this.sfxCoin(e,t.value??1);break;case"nitro-start":this.sfxNitroStart(e);break;case"drift-turbo":this.sfxDriftTurbo(e,t.value??1);break;case"boost-pad":this.sfxBoostPad(e);break;case"big-air":this.sfxBigAir(e,t.label??"",t.intensity??1);break;case"checkpoint":this.sfxCheckpoint(e);break;case"lap":this.sfxLap(e,!1);break;case"final-lap":this.sfxLap(e,!0);break;case"overtake":this.sfxOvertake(e);break;case"crash":this.sfxCrash(e,t.intensity??1);break;case"wrong-way":this.sfxWrongWay(e);break}}catch{}}playTone(t,e,n,s,r,a="triangle",o=.008){if(!this.ctx||!this.sfxBus)return;const c=this.ctx.createOscillator();c.type=a,c.frequency.setValueAtTime(Math.max(20,e),t),Math.abs(n-e)>1&&c.frequency.exponentialRampToValueAtTime(Math.max(20,n),t+s);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(r,t+o),l.gain.exponentialRampToValueAtTime(.001,t+s),c.connect(l),l.connect(this.sfxBus),c.start(t),c.stop(t+s+.03)}playFilteredNoise(t,e,n,s,r,a,o=1){if(!this.ctx||!this.sfxBus||!this.noiseBuffer)return;const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type=s,l.frequency.setValueAtTime(Math.max(40,r),t),Math.abs(a-r)>1&&l.frequency.exponentialRampToValueAtTime(Math.max(40,a),t+e),l.Q.value=o;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,t),h.gain.linearRampToValueAtTime(n,t+.01),h.gain.exponentialRampToValueAtTime(.001,t+e),c.connect(l),l.connect(h),h.connect(this.sfxBus),c.start(t,Math.random()*.4,e+.03)}sfxCountdown(t,e){const n=e===1?660:520;this.playTone(t,n,n*.98,.19,.34,"triangle",.005),this.playTone(t,n*2,n*2,.09,.14,"sine",.004)}sfxGo(t){const e=[523.25,659.25,783.99,1046.5,1174.66];for(let n=0;n<e.length;n++)this.playTone(t+n*.015,e[n],e[n]*1.01,.55,.16,"sawtooth",.01),this.playTone(t+n*.015,e[n],e[n],.62,.13,"triangle",.008);this.playTone(t,140,52,.28,.38,"sine",.004),this.playFilteredNoise(t,.35,.18,"highpass",1800,6200,.8)}sfxCoin(t,e){const n=Math.max(1,Math.min(Yc.length,Math.floor(e))),r=76+Yc[n-1],a=Ci(r),o=Ci(r+7);this.playTone(t,a,a*1.005,.16,.22,"sine",.003),this.playTone(t,a*2,a*2,.12,.09,"triangle",.003),this.playTone(t+.045,o,o*1.01,.24,.18,"sine",.003),this.playTone(t+.045,o*2,o*2,.16,.08,"sine",.003)}sfxNitroStart(t){this.playTone(t,120,48,.22,.36,"sine",.005),this.playTone(t,240,880,.36,.18,"sawtooth",.015),this.playFilteredNoise(t,.45,.32,"bandpass",380,2600,1.1)}sfxDriftTurbo(t,e){const n=e>=2,s=n?587.33:440;this.playFilteredNoise(t,.16,.24,"bandpass",900,3200,1.6),this.playTone(t,160,72,.14,.26,"sine",.003),this.playTone(t,s,s*1.65,.28,.2,"sawtooth",.008),n&&this.playTone(t+.06,s*1.5,s*2.25,.34,.18,"triangle",.008)}sfxBoostPad(t){const e=[523.25,659.25,783.99,1046.5,1318.5];for(let n=0;n<e.length;n++)this.playTone(t+n*.032,e[n],e[n]*1.04,.26,.15,"triangle",.005);this.playFilteredNoise(t,.32,.22,"bandpass",1200,4800,1.3)}sfxBigAir(t,e,n){const s=e.toUpperCase().includes("LAND"),r=Math.max(.6,Math.min(1.4,n));s?(this.playTone(t,125,42,.2,.38*r,"sine",.004),this.playFilteredNoise(t,.18,.2*r,"lowpass",720,180,.9),this.playTone(t+.05,587.33,880,.24,.16,"triangle",.008)):(this.playFilteredNoise(t,.38,.22*r,"bandpass",420,2200,1.2),this.playTone(t,120,48,.18,.26*r,"sine",.004),this.playTone(t+.03,523.25,1046.5,.32,.15,"sine",.01),this.playTone(t+.1,783.99,1318.5,.3,.12,"triangle",.008))}sfxCheckpoint(t){const e=[587.33,739.99,880,1174.66];for(let n=0;n<e.length;n++)this.playTone(t+n*.05,e[n],e[n],.34,.17,"triangle",.006),this.playTone(t+n*.05,e[n]*2,e[n]*2,.18,.06,"sine",.006)}sfxLap(t,e){const n=e?[659.25,830.61,987.77,1318.51,1661.22]:[523.25,659.25,783.99,1046.5];for(let s=0;s<n.length;s++){const r=t+s*(e?.055:.065);this.playTone(r,n[s],n[s]*1.005,.44,.18,"sawtooth",.01),this.playTone(r,n[s],n[s],.5,.14,"triangle",.008)}this.playTone(t,130.81,130.81,.35,.22,"sine",.01)}sfxOvertake(t){this.playFilteredNoise(t,.18,.16,"bandpass",700,3600,2.2),this.playTone(t,660,990,.13,.12,"sine",.004)}sfxCrash(t,e){const n=Math.max(.6,Math.min(1.5,e));this.playTone(t,150,36,.28,.48*n,"sine",.003),this.playFilteredNoise(t,.26,.4*n,"bandpass",1400,420,1.5),this.playTone(t,240,118,.18,.24*n,"square",.003);for(let s=0;s<4;s++){const r=t+.07+s*.055+Math.random()*.025,a=1480+Math.random()*880;this.playTone(r,a,a*.96,.11,.09,"sine",.002)}}sfxWrongWay(t){this.playTone(t,460,440,.09,.18,"square",.004),this.playTone(t+.11,370,350,.12,.18,"square",.004)}dispose(){this.disposed=!0,this.stopMusicTimer();try{this.engineOscA?.stop(),this.engineOscB?.stop(),this.engineWhine?.stop(),this.tireSource?.stop(),this.nitroSource?.stop()}catch{}try{this.ctx&&this.ctx.close().catch(()=>{})}catch{}this.ctx=null,this.masterGain=null,this.musicBus=null,this.musicSidechain=null,this.sfxBus=null,this.engineBus=null,this.noiseBuffer=null,this.engineOscA=null,this.engineOscB=null,this.engineWhine=null,this.engineFilter=null,this.engineToneGain=null,this.tireSource=null,this.tireFilter=null,this.tireGain=null,this.nitroSource=null,this.nitroFilter=null,this.nitroGain=null}}const Sn=new D(0,1,0);class Dg{camera;currentPos=new D;currentLookAt=new D;targetPos=new D;targetLookAt=new D;desiredUp=new D(0,1,0);currentUp=new D(0,1,0);tmpVec=new D;tmpSide=new D;shakeOffset=new D;currentFov=60;currentRoll=0;initialized=!1;shakeIntensity=0;shakeTimer=0;shakeDuration=.25;elapsedAccum=0;constructor(t){this.camera=t,this.currentFov=t.fov||60}snapTo(t,e){this.currentPos.copy(t),this.currentLookAt.copy(e),this.currentUp.copy(Sn),this.currentRoll=0,this.initialized=!0,this.camera.position.copy(t),this.camera.up.copy(Sn),this.camera.lookAt(e)}triggerShake(t,e=.28){const n=Math.max(0,t);(n>=this.shakeIntensity||this.shakeTimer<=0)&&(this.shakeIntensity=Math.min(1.6,n),this.shakeDuration=Math.max(.06,e),this.shakeTimer=this.shakeDuration)}updateTitleOrbit(t,e,n){const s=Math.min(.05,Math.max(.001,n)),r=t.startTransform,a=Math.sin(e*.22)*26,o=t.sampleAtDistance((a%t.totalLength+t.totalLength)%t.totalLength),c=Math.cos(e*.28)*14.5,l=7.4+Math.sin(e*.36)*2.4;this.targetPos.copy(o.position).addScaledVector(o.tangent,-12).addScaledVector(o.binormal,c).addScaledVector(Sn,l),this.targetLookAt.copy(r.position).addScaledVector(r.tangent,16+Math.sin(e*.18)*8).addScaledVector(Sn,1.8);const h=this.initialized?1-Math.exp(-3.2*s):1,u=this.initialized?1-Math.exp(-3.8*s):1;this.currentPos.lerp(this.targetPos,h),this.currentLookAt.lerp(this.targetLookAt,u),this.currentUp.lerp(Sn,h).normalize(),this.initialized=!0;const d=54;this.currentFov+=(d-this.currentFov)*(1-Math.exp(-4*s)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix()),this.camera.position.copy(this.currentPos),this.camera.up.copy(this.currentUp),this.camera.lookAt(this.currentLookAt)}updateGarageOrbit(t,e,n){const s=Math.min(.05,Math.max(.001,n)),r=e*.34+.65,a=6.9+Math.sin(e*.45)*.35,o=1.95+Math.sin(e*.52)*.25;this.targetPos.set(t.x+Math.sin(r)*a,t.y+o,t.z+Math.cos(r)*a),this.targetLookAt.set(t.x,t.y+.72,t.z);const c=this.initialized?1-Math.exp(-6*s):1;this.currentPos.lerp(this.targetPos,c),this.currentLookAt.lerp(this.targetLookAt,c),this.currentUp.lerp(Sn,c).normalize(),this.initialized=!0;const l=44;this.currentFov+=(l-this.currentFov)*(1-Math.exp(-5*s)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix()),this.camera.position.copy(this.currentPos),this.camera.up.copy(this.currentUp),this.camera.lookAt(this.currentLookAt)}updateChase(t){const e=Math.min(.05,Math.max(.001,t.dt));this.elapsedAccum+=e;const n=Math.max(0,Math.min(1.4,t.speedRatio)),s=t.nitroActive?1:0,r=t.isAirborne?Math.min(2.6,t.verticalPos*.22+.9):0,a=7.4+n*1.45+s*1.15+r*.85,o=3.05+n*.25+r*.65-s*.16,c=t.isDrifting?-t.driftDir*1.15-t.slipAngle*1.35:-t.slipAngle*.9;this.targetPos.copy(t.carPos).addScaledVector(t.forward,-a).addScaledVector(Sn,o).addScaledVector(t.right,c);const l=11.5+n*4.5+s*2.5;this.targetLookAt.copy(t.carPos).addScaledVector(t.forward,l).addScaledVector(Sn,1.35+r*.15).addScaledVector(t.right,t.slipAngle*2.1);const h=t.isAirborne?6.5:10.5,u=this.initialized?1-Math.exp(-h*e):1,d=this.initialized?1-Math.exp(-13.5*e):1;this.currentPos.lerp(this.targetPos,u),this.currentLookAt.lerp(this.targetLookAt,d),this.initialized=!0;const f=Math.min(84,60+n*15.5+s*8.5+(t.isAirborne?2.5:0));this.currentFov+=(f-this.currentFov)*(1-Math.exp(-6.5*e)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const m=Fe.clamp(t.banking*.38-t.slipAngle*.18-(t.isDrifting?t.driftDir*.032:0),-.14,.14);if(this.currentRoll+=(m-this.currentRoll)*(1-Math.exp(-7.5*e)),this.desiredUp.copy(Sn).lerp(t.up,.25).normalize(),this.tmpSide.crossVectors(t.forward,this.desiredUp).normalize(),this.tmpSide.lengthSq()>.001&&this.desiredUp.addScaledVector(this.tmpSide,Math.sin(this.currentRoll)).normalize(),this.currentUp.lerp(this.desiredUp,1-Math.exp(-8.5*e)).normalize(),this.shakeOffset.set(0,0,0),this.shakeTimer>0){this.shakeTimer=Math.max(0,this.shakeTimer-e);const _=this.shakeTimer/this.shakeDuration,g=this.shakeIntensity*_*_;this.shakeOffset.x+=(Math.sin(this.elapsedAccum*73.1)+(Math.random()-.5))*g*.45,this.shakeOffset.y+=(Math.cos(this.elapsedAccum*61.7)+(Math.random()-.5))*g*.38}t.nitroActive&&(this.shakeOffset.x+=Math.sin(this.elapsedAccum*95)*.055,this.shakeOffset.y+=Math.cos(this.elapsedAccum*83)*.055*.8),this.tmpVec.copy(this.currentPos).add(this.shakeOffset),this.camera.position.copy(this.tmpVec),this.camera.up.copy(this.currentUp),this.camera.lookAt(this.currentLookAt)}}const Qs=420,tr=120,er=160,nr=520,$c=22,Ig=32,Ug=new D(0,1,0),Ng=new Mt("#38d9ff"),Kc=new Mt("#ffaa22"),Zc=new Mt("#ff49db"),ir=new Mt("#fff7ff"),aa=new Mt("#ffd94a"),oa=new Mt("#fff4b5"),Fg=new Mt("#42f2ff"),kg=new Mt("#ff7a2b"),Bg=new Mt("#28ffe5"),Og=new Mt("#ff5722"),zg=new Mt("#ffd447"),sr=new Mt("#f7e8cc"),Vg=new Mt("#5a5662"),Jc=new Mt("#2a2f3d"),Gg=new Mt("#0c0e14");function ca(i){return{count:i,alive:new Uint8Array(i),pos:new Float32Array(i*3),vel:new Float32Array(i*3),age:new Float32Array(i),life:new Float32Array(i),scale0:new Float32Array(i),scale1:new Float32Array(i),rot:new Float32Array(i*3),rotVel:new Float32Array(i*3),groundY:new Float32Array(i),gravity:new Float32Array(i),cursor:0,dirty:!0}}class Hg{scene;sparkMesh;coinMesh;dustMesh;skidMesh;sparkGeo;coinGeo;dustGeo;skidGeo;sparkMat;coinMat;dustMat;skidMat;sparks;coins;dust;skidCursor=0;tmpMat=new re;tmpQuat=new ci;tmpPos=new D;tmpScale=new D;tmpDir=new D;tmpRight=new D;tmpNormal=new D;tmpBasis=new re;tmpColor=new Mt;tmpEuler=new hn;zeroMat=new re().makeScale(0,0,0);constructor(t){this.scene=t,this.sparkGeo=new dt(.11,.11,.62),this.sparkMat=new se({color:16777215,transparent:!0,opacity:.95,blending:an,depthWrite:!1,toneMapped:!1}),this.sparkMesh=new Hs(this.sparkGeo,this.sparkMat,Qs),this.sparkMesh.frustumCulled=!1,this.sparkMesh.instanceMatrix.setUsage(ws),this.coinGeo=new ee(.26,.26,.07,10),this.coinGeo.rotateX(Math.PI*.5),this.coinMat=new se({color:16777215,toneMapped:!1}),this.coinMesh=new Hs(this.coinGeo,this.coinMat,tr),this.coinMesh.frustumCulled=!1,this.coinMesh.instanceMatrix.setUsage(ws),this.dustGeo=new yo(.42,0),this.dustMat=new se({color:16777215,transparent:!0,opacity:.68,depthWrite:!1}),this.dustMesh=new Hs(this.dustGeo,this.dustMat,er),this.dustMesh.frustumCulled=!1,this.dustMesh.instanceMatrix.setUsage(ws),this.skidGeo=new ze(.38,1.15),this.skidGeo.rotateX(-Math.PI*.5),this.skidMat=new se({color:16777215,transparent:!0,opacity:.44,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.skidMesh=new Hs(this.skidGeo,this.skidMat,nr),this.skidMesh.frustumCulled=!1,this.skidMesh.instanceMatrix.setUsage(ws),this.sparks=ca(Qs),this.coins=ca(tr),this.dust=ca(er),this.tmpColor.setHex(16777215);for(let e=0;e<Qs;e++)this.sparkMesh.setMatrixAt(e,this.zeroMat),this.sparkMesh.setColorAt(e,this.tmpColor);for(let e=0;e<tr;e++)this.coinMesh.setMatrixAt(e,this.zeroMat),this.coinMesh.setColorAt(e,aa);for(let e=0;e<er;e++)this.dustMesh.setMatrixAt(e,this.zeroMat),this.dustMesh.setColorAt(e,sr);for(let e=0;e<nr;e++)this.skidMesh.setMatrixAt(e,this.zeroMat),this.skidMesh.setColorAt(e,Jc);this.sparkMesh.instanceMatrix.needsUpdate=!0,this.coinMesh.instanceMatrix.needsUpdate=!0,this.dustMesh.instanceMatrix.needsUpdate=!0,this.skidMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.coinMesh.instanceColor&&(this.coinMesh.instanceColor.needsUpdate=!0),this.dustMesh.instanceColor&&(this.dustMesh.instanceColor.needsUpdate=!0),this.skidMesh.instanceColor&&(this.skidMesh.instanceColor.needsUpdate=!0),this.scene.add(this.skidMesh),this.scene.add(this.dustMesh),this.scene.add(this.coinMesh),this.scene.add(this.sparkMesh)}allocSlot(t){const e=t.cursor;return t.cursor=(e+1)%t.count,t.alive[e]=1,t.age[e]=0,t.dirty=!0,e}spawnSpark(t,e,n,s,r,a,o,c,l,h,u){const d=this.allocSlot(this.sparks),f=d*3;this.sparks.pos[f]=t,this.sparks.pos[f+1]=e,this.sparks.pos[f+2]=n,this.sparks.vel[f]=s,this.sparks.vel[f+1]=r,this.sparks.vel[f+2]=a,this.sparks.life[d]=o,this.sparks.scale0[d]=c,this.sparks.scale1[d]=l,this.sparks.gravity[d]=h,this.sparkMesh.setColorAt(d,u),this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}spawnDust(t,e,n,s,r,a,o,c,l,h){const u=this.allocSlot(this.dust),d=u*3;this.dust.pos[d]=t,this.dust.pos[d+1]=e,this.dust.pos[d+2]=n,this.dust.vel[d]=s,this.dust.vel[d+1]=r,this.dust.vel[d+2]=a,this.dust.life[u]=o,this.dust.scale0[u]=c,this.dust.scale1[u]=l,this.dust.rot[d]=Math.random()*Math.PI*2,this.dust.rot[d+1]=Math.random()*Math.PI*2,this.dust.rot[d+2]=Math.random()*Math.PI*2,this.dust.rotVel[d]=(Math.random()-.5)*3,this.dust.rotVel[d+1]=(Math.random()-.5)*3,this.dust.rotVel[d+2]=(Math.random()-.5)*3,this.dust.gravity[u]=-2.2,this.dustMesh.setColorAt(u,h),this.dustMesh.instanceColor&&(this.dustMesh.instanceColor.needsUpdate=!0)}emitCoinSparkle(t,e){const n=Math.min(18,8+Math.floor(e*1.4));for(let s=0;s<n;s++){const r=s/n*Math.PI*2+Math.random()*.4,a=4.5+Math.random()*7.5,o=2.5+Math.random()*6.5;this.tmpColor.copy(s%2===0?aa:oa),e>=4&&s%3===0&&this.tmpColor.lerp(ir,.7),this.spawnSpark(t.x,t.y+.3,t.z,Math.cos(r)*a,o,Math.sin(r)*a,.28+Math.random()*.22,1.15,.05,12,this.tmpColor)}}emitCoinSpill(t,e){const n=Math.min(24,Math.max(1,e));for(let s=0;s<n;s++){const r=this.allocSlot(this.coins),a=r*3,o=s/n*Math.PI*2+(Math.random()-.5)*.65,c=5.5+Math.random()*9.5;this.coins.pos[a]=t.x+Math.cos(o)*.4,this.coins.pos[a+1]=t.y+.85,this.coins.pos[a+2]=t.z+Math.sin(o)*.4,this.coins.vel[a]=Math.cos(o)*c,this.coins.vel[a+1]=8.5+Math.random()*8.5,this.coins.vel[a+2]=Math.sin(o)*c,this.coins.life[r]=1.45+Math.random()*.55,this.coins.scale0[r]=1.05,this.coins.scale1[r]=.05,this.coins.groundY[r]=t.y+.12,this.coins.gravity[r]=Ig,this.coins.rot[a]=Math.random()*Math.PI*2,this.coins.rot[a+1]=Math.random()*Math.PI*2,this.coins.rot[a+2]=Math.random()*Math.PI*2,this.coins.rotVel[a]=(Math.random()-.5)*18,this.coins.rotVel[a+1]=10+Math.random()*14,this.coins.rotVel[a+2]=(Math.random()-.5)*18,this.tmpColor.copy(s%2===0?aa:oa),this.coinMesh.setColorAt(r,this.tmpColor)}this.coinMesh.instanceColor&&(this.coinMesh.instanceColor.needsUpdate=!0)}emitDriftSparks(t,e,n,s){const r=Math.max(0,Math.min(1,n));r<.42?this.tmpColor.copy(Ng).lerp(Kc,r/.42):r<.82?this.tmpColor.copy(Kc).lerp(Zc,(r-.42)/.4):this.tmpColor.copy(Zc).lerp(ir,Math.min(1,(r-.82)/.18)*.78);const a=r>.75?3:2,o=.85+r*.75,c=s*2.2;for(let l=0;l<2;l++){const h=l===0?t:e;for(let u=0;u<a;u++)this.spawnSpark(h.x+(Math.random()-.5)*.18,h.y+.08,h.z+(Math.random()-.5)*.18,(Math.random()-.5)*5.2+c,2.2+Math.random()*(3.5+r*3),(Math.random()-.5)*5.2,.16+Math.random()*.16,o,.08,$c,this.tmpColor)}if(Math.random()<.6){const l=Math.random()<.5?t:e;this.spawnDust(l.x,l.y+.22,l.z,(Math.random()-.5)*1.4,1.1+Math.random()*1,(Math.random()-.5)*1.4,.38+Math.random()*.18,.55,1.65,sr)}}emitNitroTrail(t,e){const n=-e.x,s=-e.y,r=-e.z;for(let a=0;a<3;a++){const o=12+Math.random()*10;this.tmpColor.copy(a===0?Fg:a===1?ir:kg),this.spawnSpark(t.x+(Math.random()-.5)*.55,t.y+(Math.random()-.5)*.18,t.z+(Math.random()-.5)*.55,n*o+(Math.random()-.5)*2.2,s*o+(Math.random()-.5)*1.5,r*o+(Math.random()-.5)*2.2,.14+Math.random()*.12,1.45,.12,0,this.tmpColor)}}emitLandingDust(t,e){const n=Math.max(.4,Math.min(1.6,e)),s=Math.round(10+n*10);for(let r=0;r<s;r++){const a=r/s*Math.PI*2+Math.random()*.35,o=(3.5+Math.random()*5)*n;this.spawnDust(t.x+Math.cos(a)*.9,t.y+.25,t.z+Math.sin(a)*.9,Math.cos(a)*o,1.2+Math.random()*2.2*n,Math.sin(a)*o,.48+Math.random()*.35,.75*n,2.35*n,sr)}}emitCrashBurst(t){for(let e=0;e<28;e++){const n=Math.random()*Math.PI*2,s=Math.random()*Math.PI*.55,r=6+Math.random()*14,a=Math.cos(n)*Math.cos(s)*r,o=Math.sin(s)*r+2.5,c=Math.sin(n)*Math.cos(s)*r;this.tmpColor.copy(e%3===0?ir:e%2===0?zg:Og),this.spawnSpark(t.x,t.y+.7,t.z,a,o,c,.3+Math.random()*.28,1.65,.08,$c,this.tmpColor)}for(let e=0;e<12;e++){const n=e/12*Math.PI*2+Math.random()*.3,s=3.2+Math.random()*4.5;this.spawnDust(t.x,t.y+.6,t.z,Math.cos(n)*s,2+Math.random()*2.8,Math.sin(n)*s,.55+Math.random()*.35,.9,2.7,e%2===0?Vg:sr)}}emitBoostBurst(t,e){const n=-e.x,s=-e.y,r=-e.z;for(let a=0;a<20;a++){const o=a/20*Math.PI*2,c=2.5+Math.random()*5,l=8+Math.random()*10;this.tmpColor.copy(a%2===0?Bg:oa),this.spawnSpark(t.x+Math.cos(o)*.65,t.y+.45+Math.sin(o)*.35,t.z+Math.sin(o)*.65,n*l+Math.cos(o)*c,s*l+1.5+Math.random()*3,r*l+Math.sin(o)*c,.26+Math.random()*.2,1.7,.08,4,this.tmpColor)}}addSkidMark(t,e,n,s){const r=this.skidCursor;this.skidCursor=(r+1)%nr,this.tmpNormal.copy(e).normalize(),this.tmpNormal.lengthSq()<.01&&this.tmpNormal.copy(Ug),this.tmpDir.copy(n).normalize(),this.tmpRight.crossVectors(this.tmpNormal,this.tmpDir),this.tmpRight.lengthSq()<1e-4?this.tmpRight.set(1,0,0):this.tmpRight.normalize(),this.tmpDir.crossVectors(this.tmpRight,this.tmpNormal).normalize(),this.tmpBasis.makeBasis(this.tmpRight,this.tmpNormal,this.tmpDir),this.tmpQuat.setFromRotationMatrix(this.tmpBasis),this.tmpPos.copy(t).addScaledVector(this.tmpNormal,.045);const a=.8+Math.min(1,Math.max(.15,s))*.55;this.tmpScale.set(a,1,1.05),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.skidMesh.setMatrixAt(r,this.tmpMat),this.tmpColor.copy(Jc).lerp(Gg,Math.min(1,Math.max(0,s))),this.skidMesh.setColorAt(r,this.tmpColor),this.skidMesh.instanceMatrix.needsUpdate=!0,this.skidMesh.instanceColor&&(this.skidMesh.instanceColor.needsUpdate=!0)}update(t){const e=Math.min(.05,Math.max(0,t));e<=0||(this.updateSparks(e),this.updateCoins(e),this.updateDust(e))}updateSparks(t){const e=this.sparks;let n=e.dirty;e.dirty=!1;for(let s=0;s<e.count;s++){if(!e.alive[s])continue;n=!0;const r=e.age[s]+t;if(r>=e.life[s]){e.alive[s]=0,this.sparkMesh.setMatrixAt(s,this.zeroMat);continue}e.age[s]=r;const a=s*3,o=r/e.life[s];e.vel[a+1]-=e.gravity[s]*t,e.pos[a]+=e.vel[a]*t,e.pos[a+1]+=e.vel[a+1]*t,e.pos[a+2]+=e.vel[a+2]*t,this.tmpPos.set(e.pos[a],e.pos[a+1],e.pos[a+2]),this.tmpDir.set(e.vel[a],e.vel[a+1],e.vel[a+2]);const c=this.tmpDir.length();c>.01?(this.tmpDir.multiplyScalar(1/c),this.tmpQuat.setFromUnitVectors(Wg,this.tmpDir)):this.tmpQuat.identity();const l=e.scale0[s]+(e.scale1[s]-e.scale0[s])*o,h=Math.min(2.6,.7+c*.085);this.tmpScale.set(l,l,l*h),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.sparkMesh.setMatrixAt(s,this.tmpMat)}n&&(this.sparkMesh.instanceMatrix.needsUpdate=!0)}updateCoins(t){const e=this.coins;let n=e.dirty;e.dirty=!1;for(let s=0;s<e.count;s++){if(!e.alive[s])continue;n=!0;const r=e.age[s]+t;if(r>=e.life[s]){e.alive[s]=0,this.coinMesh.setMatrixAt(s,this.zeroMat);continue}e.age[s]=r;const a=s*3,o=r/e.life[s];e.vel[a+1]-=e.gravity[s]*t,e.pos[a]+=e.vel[a]*t,e.pos[a+1]+=e.vel[a+1]*t,e.pos[a+2]+=e.vel[a+2]*t;const c=e.groundY[s];e.pos[a+1]<c&&(e.pos[a+1]=c,e.vel[a+1]<-1.5?(e.vel[a+1]=-e.vel[a+1]*.56,e.vel[a]*=.8,e.vel[a+2]*=.8):(e.vel[a+1]=0,e.vel[a]*=.9,e.vel[a+2]*=.9)),e.rot[a]+=e.rotVel[a]*t,e.rot[a+1]+=e.rotVel[a+1]*t,e.rot[a+2]+=e.rotVel[a+2]*t,this.tmpPos.set(e.pos[a],e.pos[a+1],e.pos[a+2]),this.tmpEuler.set(e.rot[a],e.rot[a+1],e.rot[a+2]),this.tmpQuat.setFromEuler(this.tmpEuler);const l=o<.75?e.scale0[s]:e.scale0[s]*(1-(o-.75)/.25);this.tmpScale.set(l,l,l),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.coinMesh.setMatrixAt(s,this.tmpMat)}n&&(this.coinMesh.instanceMatrix.needsUpdate=!0)}updateDust(t){const e=this.dust;let n=e.dirty;e.dirty=!1;for(let s=0;s<e.count;s++){if(!e.alive[s])continue;n=!0;const r=e.age[s]+t;if(r>=e.life[s]){e.alive[s]=0,this.dustMesh.setMatrixAt(s,this.zeroMat);continue}e.age[s]=r;const a=s*3,o=r/e.life[s];e.vel[a]*=Math.pow(.18,t),e.vel[a+2]*=Math.pow(.18,t),e.vel[a+1]-=e.gravity[s]*t,e.pos[a]+=e.vel[a]*t,e.pos[a+1]+=e.vel[a+1]*t,e.pos[a+2]+=e.vel[a+2]*t,e.rot[a]+=e.rotVel[a]*t,e.rot[a+1]+=e.rotVel[a+1]*t,e.rot[a+2]+=e.rotVel[a+2]*t,this.tmpPos.set(e.pos[a],e.pos[a+1],e.pos[a+2]),this.tmpEuler.set(e.rot[a],e.rot[a+1],e.rot[a+2]),this.tmpQuat.setFromEuler(this.tmpEuler);const c=Math.sin(o*Math.PI),l=(e.scale0[s]+(e.scale1[s]-e.scale0[s])*o)*Math.max(.05,c);this.tmpScale.set(l,l*.72,l),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.dustMesh.setMatrixAt(s,this.tmpMat)}n&&(this.dustMesh.instanceMatrix.needsUpdate=!0)}reset(){this.sparks.alive.fill(0),this.sparks.dirty=!0,this.coins.alive.fill(0),this.coins.dirty=!0,this.dust.alive.fill(0),this.dust.dirty=!0,this.skidCursor=0;for(let t=0;t<Qs;t++)this.sparkMesh.setMatrixAt(t,this.zeroMat);for(let t=0;t<tr;t++)this.coinMesh.setMatrixAt(t,this.zeroMat);for(let t=0;t<er;t++)this.dustMesh.setMatrixAt(t,this.zeroMat);for(let t=0;t<nr;t++)this.skidMesh.setMatrixAt(t,this.zeroMat);this.sparkMesh.instanceMatrix.needsUpdate=!0,this.coinMesh.instanceMatrix.needsUpdate=!0,this.dustMesh.instanceMatrix.needsUpdate=!0,this.skidMesh.instanceMatrix.needsUpdate=!0}dispose(){this.scene.remove(this.sparkMesh),this.scene.remove(this.coinMesh),this.scene.remove(this.dustMesh),this.scene.remove(this.skidMesh),this.sparkGeo.dispose(),this.coinGeo.dispose(),this.dustGeo.dispose(),this.skidGeo.dispose(),this.sparkMat.dispose(),this.coinMat.dispose(),this.dustMat.dispose(),this.skidMat.dispose(),this.sparkMesh.dispose(),this.coinMesh.dispose(),this.dustMesh.dispose(),this.skidMesh.dispose()}}const Wg=new D(0,0,1),ph={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ki{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xg=new wo(-1,1,1,-1,0,1);class qg extends _e{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const Yg=new qg;class Ao{constructor(t){this._mesh=new U(Yg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $g extends Ki{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ps.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ao(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class jc extends Ki{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Kg extends Ki{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $g(ph),this.copyPass.material.blending=En,this.clock=new Gd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}jc!==void 0&&(a instanceof jc?n=!0:a instanceof Kg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Jg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class jg extends Ki{constructor(){super();const t=Jg;this.uniforms=ps.clone(t.uniforms),this.material=new Ud({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ao(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===El?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Tl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Qg extends Ki{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const tv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xi extends Ki{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new Mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,a,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new ln(r,a,{type:An});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new ln(r,a,{type:An});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=tv;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ut(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ph;this.copyUniforms=ps.clone(h.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Mt,this.oldClearAlpha=1,this.basic=new se,this.fsQuad=new Ao(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Xi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Xi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Xi.BlurDirectionX=new ut(1,0);Xi.BlurDirectionY=new ut(0,1);const Qc=.86,tl=.28,el=.42;class ev{composer;renderPass;bloomPass;outputPass;targetBoost=0;currentBoost=0;constructor(t,e,n,s,r){const a=Math.max(1,s),o=Math.max(1,r);t.toneMapping=ao,t.toneMappingExposure=1.08,this.composer=new Zg(t),this.composer.setSize(a,o),this.renderPass=new Qg(e,n),this.composer.addPass(this.renderPass),this.bloomPass=new Xi(new ut(a,o),tl,el,Qc),this.composer.addPass(this.bloomPass),this.outputPass=new jg,this.composer.addPass(this.outputPass)}setSize(t,e){const n=Math.max(1,t),s=Math.max(1,e);this.composer.setSize(n,s),this.bloomPass.resolution.set(n,s)}setBloomBoost(t){this.targetBoost=Math.max(0,Math.min(1,t))}render(){this.currentBoost+=(this.targetBoost-this.currentBoost)*.14,Math.abs(this.currentBoost)<.001&&(this.currentBoost=0),this.bloomPass.strength=tl+this.currentBoost*.15,this.bloomPass.threshold=Qc-this.currentBoost*.05,this.bloomPass.radius=el+this.currentBoost*.06,this.composer.render()}dispose(){this.bloomPass.dispose(),this.renderPass.dispose(),this.outputPass.dispose(),this.composer.dispose()}}const Fi=()=>({topSpeed:0,nitro:0,hull:0,magnet:0});function gr(){return{version:hh,bankedCoins:Kt.startingCoins,selectedCar:"solaris-gt",selectedPaint:wr[0].id,unlockedCars:_s.filter(i=>i.unlockedByDefault).map(i=>i.id),unlockedTracks:Bn.filter(i=>i.unlockedByDefault).map(i=>i.id),upgrades:{"solaris-gt":Fi(),"apex-coupe":Fi(),"hyperion-v12":Fi()},bestRaceTimes:{},bestLapTimes:{},medals:{},completedTracks:[],muted:!1,controlHintsDismissed:!1}}function nv(i,t){const e=typeof i=="number"&&Number.isFinite(i)?Math.floor(i):0;return Math.max(0,Math.min(t,e))}function nl(i){return typeof i=="string"&&i in Wi}function il(i){return typeof i=="string"&&i in zn}function iv(i){return i==="none"||i==="bronze"||i==="silver"||i==="gold"}function sv(i){const t=gr();if(!i||typeof i!="object")return t;const e=i,n=new Set(t.unlockedCars);if(Array.isArray(e.unlockedCars))for(const m of e.unlockedCars)nl(m)&&n.add(m);const s=new Set(t.unlockedTracks);if(Array.isArray(e.unlockedTracks))for(const m of e.unlockedTracks)il(m)&&s.add(m);const r=new Set;if(Array.isArray(e.completedTracks))for(const m of e.completedTracks)il(m)&&r.add(m);if(r.size>0)for(const m of Bn)m.unlockByFinishingAny&&s.add(m.id);const a={"solaris-gt":Fi(),"apex-coupe":Fi(),"hyperion-v12":Fi()};if(e.upgrades&&typeof e.upgrades=="object")for(const m of _s){const _=e.upgrades[m.id];if(_&&typeof _=="object")for(const g of["topSpeed","nitro","hull","magnet"])a[m.id][g]=nv(_[g],fh[g].maxLevel)}const o={};if(e.bestRaceTimes&&typeof e.bestRaceTimes=="object")for(const m of Bn){const _=e.bestRaceTimes[m.id];typeof _=="number"&&Number.isFinite(_)&&_>0&&(o[m.id]=_)}const c={};if(e.bestLapTimes&&typeof e.bestLapTimes=="object")for(const m of Bn){const _=e.bestLapTimes[m.id];typeof _=="number"&&Number.isFinite(_)&&_>0&&(c[m.id]=_)}const l={};if(e.medals&&typeof e.medals=="object")for(const m of Bn){const _=e.medals[m.id];iv(_)&&(l[m.id]=_)}const h=nl(e.selectedCar)&&n.has(e.selectedCar)?e.selectedCar:t.selectedCar,u=new Set(wr.map(m=>m.id)),d=typeof e.selectedPaint=="string"&&u.has(e.selectedPaint)?e.selectedPaint:t.selectedPaint,f=typeof e.bankedCoins=="number"&&Number.isFinite(e.bankedCoins)?Math.max(0,Math.floor(e.bankedCoins)):t.bankedCoins;return{version:hh,bankedCoins:f,selectedCar:h,selectedPaint:d,unlockedCars:Array.from(n),unlockedTracks:Array.from(s),upgrades:a,bestRaceTimes:o,bestLapTimes:c,medals:l,completedTracks:Array.from(r),muted:!!e.muted,controlHintsDismissed:!!e.controlHintsDismissed}}function rv(){try{if(typeof window>"u"||!window.localStorage)return gr();const i=window.localStorage.getItem(uh);if(!i)return gr();const t=JSON.parse(i);return sv(t)}catch{return gr()}}function ii(i){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(uh,JSON.stringify(i))}catch{}}function pn(i,t,e){return i.upgrades[t]?.[e]??0}function mh(i,t,e){const n=fh[e],s=pn(i,t,e);return s>=n.maxLevel?null:n.costs[s]??null}function rr(i,t){const e=Wi[t].baseStats,n=pn(i,t,"topSpeed"),s=pn(i,t,"nitro"),r=pn(i,t,"hull"),a=pn(i,t,"magnet"),o=Math.floor(r/2);return{topSpeed:e.topSpeed+n*3.2,acceleration:e.acceleration+n*2.2,handling:e.handling+n*.04,driftGrip:e.driftGrip,nitroCapacity:e.nitroCapacity+s*14,nitroPower:e.nitroPower+s*1.8,nitroDuration:e.nitroDuration+s*.28,hullMax:Math.min(Kt.maxHullPips,e.hullMax+o),magnetRadius:e.magnetRadius+a*2.4}}function av(i,t,e){const n=mh(i,t,e);if(n===null||i.bankedCoins<n)return{save:i,ok:!1};const s=pn(i,t,e),r={...i,bankedCoins:i.bankedCoins-n,upgrades:{...i.upgrades,[t]:{...i.upgrades[t],[e]:s+1}}};return ii(r),{save:r,ok:!0}}function ov(i,t){if(i.unlockedCars.includes(t))return{save:i,ok:!0};const e=Wi[t];if(i.bankedCoins<e.price)return{save:i,ok:!1};const n={...i,bankedCoins:i.bankedCoins-e.price,unlockedCars:[...i.unlockedCars,t],selectedCar:t};return ii(n),{save:n,ok:!0}}function cv(i,t){if(i.unlockedTracks.includes(t))return{save:i,ok:!0};const e=zn[t];if(i.bankedCoins<e.unlockCost)return{save:i,ok:!1};const n={...i,bankedCoins:i.bankedCoins-e.unlockCost,unlockedTracks:[...i.unlockedTracks,t]};return ii(n),{save:n,ok:!0}}function lv(i,t){const e=zn[i].medalTimes;return t<=e.gold?"gold":t<=e.silver?"silver":t<=e.bronze?"bronze":"none"}function sl(i){switch(i){case"gold":return 3;case"silver":return 2;case"bronze":return 1;default:return 0}}const hv=new D(0,1,0);function uv(i,t){if(t<=0)return 0;let e=i%t;return e<0&&(e+=t),e}function rl(i,t){if(!t||t.length===0)return!1;const e=(i%1+1)%1;for(let n=0;n<t.length;n++){const{start:s,end:r}=t[n];if(s<=r){if(e>=s&&e<=r)return!0}else if(e>=s||e<=r)return!0}return!1}function al(i,t){const e=i.length,n=new Array(e);for(let s=0;s<e;s++){let r=0,a=0;for(let o=-t;o<=t;o++){const c=((s+o)%e+e)%e,l=t+1-Math.abs(o);r+=i[c]*l,a+=l}n[s]=r/a}return n}function dv(i){const t=i.points.map(([m,_,g])=>new D(m,_,g)),e=new Zl(t,!0,"catmullrom",.5),n=e.getLength(),s=i.sampleCount,r=n/s,a=new Array(s),o=new Array(s);for(let m=0;m<s;m++){const _=m/s;a[m]=e.getPointAt(_),o[m]=e.getTangentAt(_).normalize()}const c=new Array(s),l=new D;for(let m=0;m<s;m++){const _=o[(m-1+s)%s],g=o[(m+1)%s];l.crossVectors(_,g);const p=-l.y;c[m]=p/(2*r)}const h=al(c,5),u=new Array(s);for(let m=0;m<s;m++){const _=Fe.clamp(h[m]*i.bankFactor,-i.maxBank,i.maxBank);u[m]=_}const d=al(u,7),f=new Array(s);for(let m=0;m<s;m++){const _=m/s,g=m*r,p=a[m],S=o[m],x=new D().crossVectors(S,hv);x.lengthSq()<1e-6?x.set(1,0,0):x.normalize();const v=new D().crossVectors(x,S).normalize(),w=d[m],b=Math.cos(w),A=Math.sin(w),R=new D().addScaledVector(v,b).addScaledVector(x,A).normalize(),y=new D().crossVectors(S,R).normalize(),M=i.widthFn?i.widthFn(_):i.baseWidth,L=rl(_,i.bridgeRanges),B=rl(_,i.jumpGapRanges);f[m]={position:p,tangent:S,normal:R,binormal:y,width:M,bank:w,distance:g,curvature:h[m],isJumpGap:B,isTunnelOrBridge:L}}return{samples:f,totalLength:n}}function sn(i,t,e){const n=i.length,s=uv(e,t),r=t/n,a=s/r,o=Math.floor(a)%n,c=(o+1)%n,l=a-Math.floor(a),h=i[o],u=i[c],d=new D().lerpVectors(h.position,u.position,l),f=new D().lerpVectors(h.tangent,u.tangent,l).normalize(),m=new D().lerpVectors(h.normal,u.normal,l).normalize(),_=new D().crossVectors(f,m).normalize();return{position:d,tangent:f,normal:m,binormal:_,width:Fe.lerp(h.width,u.width,l),bank:Fe.lerp(h.bank,u.bank,l),distance:s,curvature:Fe.lerp(h.curvature,u.curvature,l),isJumpGap:l<.5?h.isJumpGap:u.isJumpGap,isTunnelOrBridge:l<.5?h.isTunnelOrBridge:u.isTunnelOrBridge}}function fv(i,t,e,n){const s=i.length;let r=0,a=1/0;for(let v=0;v<s;v++){const w=i[v].position,b=e-w.x,A=n-w.z,R=b*b+A*A;R<a&&(a=R,r=v)}const o=i[r],c=i[(r-1+s)%s],l=i[(r+1)%s],h=t/s,u=e-o.position.x,d=n-o.position.z,f=u*o.tangent.x+d*o.tangent.z;let m=o.distance;if(f>0){const v=o.position.distanceTo(l.position)||h,w=Fe.clamp(f/v,0,1);m=o.distance+w*h}else{const v=o.position.distanceTo(c.position)||h,w=Fe.clamp(-f/v,0,1);m=o.distance-w*h}const _=sn(i,t,m),g=e-_.position.x,p=n-_.position.z,S=g*_.binormal.x+p*_.binormal.z,x=g*g+p*p;return{sample:_,lateral:S,distanceSq:x}}function ar(i,t,e){let n=1/0,s=i[0],r=0;for(let h=0;h<i.length;h+=2){const u=i[h],d=t-u.position.x,f=e-u.position.z,m=d*d+f*f;m<n&&(n=m,s=u,r=h)}const a=i.length;for(const h of[-1,1]){const u=i[(r+h+a)%a],d=t-u.position.x,f=e-u.position.z,m=d*d+f*f;m<n&&(n=m,s=u)}const o=t-s.position.x,c=e-s.position.z,l=o*s.binormal.x+c*s.binormal.z;return{dist:Math.sqrt(n),sample:s,lateral:l}}function Xe(i,t,e=0,n=new D){return n.copy(i.position),n.addScaledVector(i.binormal,t),n.addScaledVector(i.normal,e),n}function pv(i,t=120){const e=i.length,n=Math.max(1,e/t),s=[];for(let r=0;r<e;r+=n){const a=i[Math.floor(r)%e];s.push({x:a.position.x,z:a.position.z,distance:a.distance})}return s}function gh(i){return Math.atan2(i.x,i.z)}function mv(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pn(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function Ln(i,t,e){const n=new $l(i);return n.wrapS=us,n.wrapT=us,(e?.repeatX||e?.repeatY)&&n.repeat.set(e.repeatX??1,e.repeatY??1),n.colorSpace=e?.srgb===!1?Tn:Ne,n.anisotropy=8,n.needsUpdate=!0,t.push(n),n}function gv(i,t){const[e,n]=Pn(512,512);n.fillStyle=i.roadSurface,n.fillRect(0,0,512,512);const s=n.createLinearGradient(0,0,512,0);s.addColorStop(0,"rgba(0,0,0,0.22)"),s.addColorStop(.08,"rgba(0,0,0,0.0)"),s.addColorStop(.5,"rgba(255,255,255,0.03)"),s.addColorStop(.92,"rgba(0,0,0,0.0)"),s.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=s,n.fillRect(0,0,512,512),n.fillStyle="rgba(10, 14, 22, 0.16)",n.fillRect(108,0,54,512),n.fillRect(350,0,54,512),n.fillStyle="rgba(255, 255, 255, 0.03)",n.fillRect(172,0,168,512);let r=1337;const a=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let o=0;o<6500;o++){const c=a()*512,l=a()*512,h=a()>.85?2:1.2,u=a()>.5;n.fillStyle=u?`rgba(255,255,255,${.025+a()*.055})`:`rgba(0,0,0,${.05+a()*.09})`,n.fillRect(c,l,h,h)}n.fillStyle="rgba(255,255,255,0.16)";for(let o=0;o<512;o+=64)n.fillRect(148,o+12,4,28),n.fillRect(360,o+12,4,28);n.fillStyle=i.roadStripe,n.fillRect(16,0,12,512),n.fillRect(484,0,12,512),n.fillStyle=i.roadStripe;for(let o=24;o<512;o+=128)n.fillRect(249,o,14,72);n.fillStyle=i.accent,n.globalAlpha=.14;for(let o=24;o<512;o+=128)n.fillRect(246,o,3,72),n.fillRect(263,o,3,72);return n.globalAlpha=1,Ln(e,t,{repeatX:1,repeatY:1})}function vv(i,t){const[e,n]=Pn(128,256);n.fillStyle=i.rumbleA,n.fillRect(0,0,128,256),n.fillStyle=i.rumbleB;const s=64;for(let a=-64;a<320;a+=s*2)n.beginPath(),n.moveTo(0,a),n.lineTo(128,a+26),n.lineTo(128,a+s+26),n.lineTo(0,a+s),n.closePath(),n.fill();const r=n.createLinearGradient(0,0,128,0);return r.addColorStop(0,"rgba(255,255,255,0.22)"),r.addColorStop(.5,"rgba(255,255,255,0.04)"),r.addColorStop(1,"rgba(0,0,0,0.25)"),n.fillStyle=r,n.fillRect(0,0,128,256),Ln(e,t)}function _v(i,t){const[e,n]=Pn(512,128),s=16,r=4,a=e.width/s,o=e.height/r;for(let c=0;c<r;c++)for(let l=0;l<s;l++)n.fillStyle=(c+l)%2===0?"#fffdf5":"#18202c",n.fillRect(l*a,c*o,a,o);return n.fillStyle=i.rumbleA,n.fillRect(0,0,512,10),n.fillRect(0,118,512,10),Ln(e,t)}function xv(i,t,e){const[n,s]=Pn(1024,192),r=s.createLinearGradient(0,0,1024,192);r.addColorStop(0,t.rumbleA),r.addColorStop(.5,"#ff9f43"),r.addColorStop(1,t.accent),s.fillStyle=r,s.fillRect(0,0,1024,192),s.fillStyle="rgba(255,255,255,0.18)";for(let o=-120;o<1100;o+=96)s.beginPath(),s.moveTo(o,192),s.lineTo(o+42,0),s.lineTo(o+68,0),s.lineTo(o+26,192),s.closePath(),s.fill();for(let o=0;o<2;o++){const c=o===0?0:944;for(let l=0;l<6;l++)for(let h=0;h<2;h++)s.fillStyle=(l+h)%2===0?"#ffffff":"#141a24",s.fillRect(c+h*40,l*32,40,32)}s.fillStyle="rgba(15, 22, 36, 0.78)",s.fillRect(92,24,840,144),s.strokeStyle="#fff3c4",s.lineWidth=6,s.strokeRect(92,24,840,144),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#ffd166",s.font="900 italic 30px system-ui, -apple-system, sans-serif",s.fillText("SOLARIS RUSH",512,62),s.fillStyle="#ffffff",s.font="900 italic 56px system-ui, -apple-system, sans-serif",s.fillText(i.toUpperCase(),512,122);const a=Ln(n,e);return a.wrapS=on,a.wrapT=on,a}function Mv(i,t){const[e,n]=Pn(256,256),s=n.createLinearGradient(0,0,256,0);s.addColorStop(0,"#072a3d"),s.addColorStop(.5,"#0b445e"),s.addColorStop(1,"#072a3d"),n.fillStyle=s,n.fillRect(0,0,256,256),n.fillStyle="#00f5ff",n.fillRect(0,0,18,256),n.fillRect(238,0,18,256);const r=(a,o,c)=>{n.strokeStyle=o,n.lineWidth=c,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(40,a+52),n.lineTo(128,a-20),n.lineTo(216,a+52),n.stroke()};for(let a=-1;a<=2;a++){const o=a*128+44;r(o,i.accent,34),r(o,"#ffd95e",20),r(o,"#ffffff",9)}return Ln(e,t)}function yv(i,t){const[e,n]=Pn(256,256),s=n.createLinearGradient(0,256,0,0);s.addColorStop(0,"#2c3545"),s.addColorStop(.65,"#3b4a5e"),s.addColorStop(1,"#ffb703"),n.fillStyle=s,n.fillRect(0,0,256,256),n.fillStyle="#ffd166",n.fillRect(0,0,24,256),n.fillRect(232,0,24,256),n.fillStyle=i.rumbleA;for(let a=0;a<256;a+=64)n.fillRect(0,a,24,32),n.fillRect(232,a,24,32);for(const a of[64,152,230])n.strokeStyle="#ffd166",n.lineWidth=24,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(52,a+36),n.lineTo(128,a-18),n.lineTo(204,a+36),n.stroke(),n.strokeStyle="#fff9e6",n.lineWidth=10,n.beginPath(),n.moveTo(52,a+36),n.lineTo(128,a-18),n.lineTo(204,a+36),n.stroke();n.fillStyle="#fff6c2",n.fillRect(0,0,256,18);const r=Ln(e,t);return r.wrapS=on,r.wrapT=on,r}function Sv(i){const[t,e]=Pn(512,512),n=e.createLinearGradient(0,0,512,512);n.addColorStop(0,"#009ec2"),n.addColorStop(.5,"#00bbd4"),n.addColorStop(1,"#008cb5"),e.fillStyle=n,e.fillRect(0,0,512,512);let s=4201;const r=()=>(s=s*16807%2147483647,(s-1)/2147483646);for(let a=0;a<95;a++){const o=r()*512,c=r()*512,l=48+r()*90,h=4+r()*8;e.fillStyle=r()>.35?"rgba(180, 252, 255, 0.22)":"rgba(0, 72, 108, 0.16)",e.beginPath(),e.ellipse(o,c,l*.5,h*.5,(r()-.5)*.2,0,Math.PI*2),e.fill()}for(let a=0;a<42;a++){const o=r()*512,c=r()*512;e.fillStyle="rgba(255, 255, 255, 0.35)",e.beginPath(),e.ellipse(o,c,8+r()*16,1.5+r()*2,0,0,Math.PI*2),e.fill()}return Ln(t,i,{repeatX:16,repeatY:16})}function bv(i,t,e){const[n,s]=Pn(512,512);s.fillStyle=t.terrainPrimary,s.fillRect(0,0,512,512);let r=i==="turquoise-coast"?101:i==="coral-canyon"?202:303;const a=()=>(r=r*16807%2147483647,(r-1)/2147483646);if(i==="coral-canyon"){for(let o=0;o<512;o+=32)s.fillStyle=o%64===0?"rgba(255, 198, 128, 0.20)":"rgba(176, 62, 38, 0.18)",s.fillRect(0,o,512,18+a()*14);for(let o=0;o<160;o++)s.fillStyle=a()>.5?"rgba(255,220,165,0.14)":"rgba(130,45,30,0.14)",s.beginPath(),s.ellipse(a()*512,a()*512,24+a()*64,5+a()*12,0,0,Math.PI*2),s.fill()}else if(i==="golden-alpine"){for(let o=0;o<180;o++)s.fillStyle=a()>.4?"rgba(30, 132, 73, 0.22)":"rgba(235, 185, 65, 0.22)",s.beginPath(),s.ellipse(a()*512,a()*512,18+a()*55,14+a()*44,a()*Math.PI,0,Math.PI*2),s.fill();for(let o=0;o<2500;o++)s.fillStyle=a()>.5?"rgba(255,255,255,0.06)":"rgba(18,70,40,0.09)",s.fillRect(a()*512,a()*512,2,2)}else{for(let o=0;o<512;o+=22)s.fillStyle=o%44===0?"rgba(255, 244, 214, 0.22)":"rgba(218, 165, 92, 0.16)",s.fillRect(0,o,512,10);for(let o=0;o<2600;o++)s.fillStyle=a()>.5?"rgba(255,255,255,0.12)":"rgba(195,140,70,0.12)",s.fillRect(a()*512,a()*512,2,2)}return Ln(n,e,{repeatX:12,repeatY:12})}function Tv(i){const[t,e]=Pn(256,128);e.fillStyle="#fffaf0",e.fillRect(0,0,256,128),e.fillStyle="#ff3b30";for(let n=-128;n<384;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n+32,0),e.lineTo(n+80,128),e.lineTo(n+48,128),e.closePath(),e.fill();return Ln(t,i)}function wv(i,t,e){const n=[];return{asphalt:gv(e,n),rumble:vv(e,n),startFinish:_v(e,n),gantryBanner:xv(t,e,n),boostPad:Mv(e,n),ramp:yv(e,n),water:Sv(n),terrain:bv(i,e,n),hazardStripe:Tv(n),all:n}}const Ev={"turquoise-coast":{id:"turquoise-coast",sampleCount:440,baseWidth:18.5,maxBank:.24,bankFactor:5.8,basePlaneY:-2,sunPosition:[260,128,-320],points:[[0,2.5,0],[0,2.5,80],[27,3.8,156],[98,6.2,202],[186,8.8,194],[252,7.6,136],[268,5.2,54],[230,6.8,-22],[188,7.2,-100],[152,3.6,-172],[80,2.6,-202],[18,2.4,-154],[-6,2.5,-80]],bridgeRanges:[{start:.56,end:.72}],jumpGapRanges:[{start:.625,end:.648}],checkpointUs:[.2,.4,.6,.8],boostPads:[{u:.08,lateralFrac:0,width:5.2,length:10.5,boostSpeed:22,nitroGain:14},{u:.23,lateralFrac:-.35,width:4.8,length:9.5,boostSpeed:21,nitroGain:14},{u:.36,lateralFrac:.32,width:4.8,length:9.5,boostSpeed:22,nitroGain:15},{u:.48,lateralFrac:0,width:5.2,length:10.5,boostSpeed:24,nitroGain:16},{u:.59,lateralFrac:0,width:5,length:10,boostSpeed:23,nitroGain:15},{u:.76,lateralFrac:.35,width:4.8,length:9.5,boostSpeed:22,nitroGain:15},{u:.89,lateralFrac:-.2,width:5.2,length:10.5,boostSpeed:24,nitroGain:16}],ramps:[{u:.145,lateralFrac:0,width:8.4,length:11.5,height:2.25,launchSpeed:20,airCoins:6},{u:.63,lateralFrac:0,width:8.6,length:12.2,height:2.65,launchSpeed:23,airCoins:7},{u:.935,lateralFrac:0,width:8,length:11,height:2.1,launchSpeed:19,airCoins:5}],coinArcs:[{startU:.03,endU:.075,count:6,startLatFrac:0,endLatFrac:0},{startU:.1,endU:.135,count:5,startLatFrac:-.1,endLatFrac:0},{startU:.185,endU:.255,count:7,startLatFrac:.48,endLatFrac:.55,arcBend:.12},{startU:.285,endU:.345,count:7,startLatFrac:.45,endLatFrac:-.35,arcBend:.2},{startU:.39,endU:.455,count:7,startLatFrac:-.42,endLatFrac:.42},{startU:.505,endU:.56,count:6,startLatFrac:0,endLatFrac:.12},{startU:.665,endU:.725,count:7,startLatFrac:-.38,endLatFrac:.32,arcBend:-.15},{startU:.77,endU:.84,count:8,startLatFrac:.52,endLatFrac:.45,arcBend:.12},{startU:.855,endU:.91,count:6,startLatFrac:-.35,endLatFrac:0},{startU:.96,endU:.985,count:4,startLatFrac:0,endLatFrac:0}],hazards:[{u:.115,lateralFrac:.62,kind:"cone",cluster:2},{u:.215,lateralFrac:-.62,kind:"barrier",cluster:1},{u:.315,lateralFrac:.65,kind:"barrel",cluster:2},{u:.415,lateralFrac:-.58,kind:"crate",cluster:2},{u:.525,lateralFrac:.58,kind:"cone",cluster:3},{u:.575,lateralFrac:-.62,kind:"barrier",cluster:1},{u:.71,lateralFrac:.6,kind:"rock",cluster:1},{u:.79,lateralFrac:-.62,kind:"barrel",cluster:2},{u:.85,lateralFrac:.6,kind:"crate",cluster:1},{u:.905,lateralFrac:-.64,kind:"cone",cluster:2}],seed:1007},"coral-canyon":{id:"coral-canyon",sampleCount:470,baseWidth:18,maxBank:.27,bankFactor:6.4,basePlaneY:-2,sunPosition:[-290,92,-310],points:[[0,3,0],[0,3.5,92],[36,7.2,174],[118,11.8,212],[208,13.8,186],[268,10.4,118],[264,6.2,26],[216,4.4,-40],[230,7.4,-122],[194,11.4,-198],[110,8.8,-228],[30,4.8,-178],[-8,3.2,-94]],bridgeRanges:[{start:.67,end:.78}],jumpGapRanges:[{start:.34,end:.362}],checkpointUs:[.2,.4,.6,.8],archUs:[.095,.27,.56,.85],boostPads:[{u:.06,lateralFrac:0,width:5,length:10,boostSpeed:23,nitroGain:15},{u:.19,lateralFrac:-.35,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.31,lateralFrac:0,width:5,length:10,boostSpeed:24,nitroGain:16},{u:.44,lateralFrac:.36,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.54,lateralFrac:-.32,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.65,lateralFrac:0,width:5.2,length:10.5,boostSpeed:25,nitroGain:17},{u:.79,lateralFrac:.32,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.91,lateralFrac:-.15,width:5.2,length:10.5,boostSpeed:25,nitroGain:17}],ramps:[{u:.135,lateralFrac:0,width:8.2,length:11.5,height:2.35,launchSpeed:21,airCoins:6},{u:.345,lateralFrac:0,width:8.6,length:12.6,height:2.75,launchSpeed:24,airCoins:7},{u:.725,lateralFrac:0,width:8.2,length:12,height:2.55,launchSpeed:22,airCoins:6}],coinArcs:[{startU:.025,endU:.065,count:5,startLatFrac:0,endLatFrac:0},{startU:.165,endU:.23,count:7,startLatFrac:.5,endLatFrac:.46,arcBend:.12},{startU:.255,endU:.305,count:6,startLatFrac:-.45,endLatFrac:0},{startU:.385,endU:.445,count:7,startLatFrac:-.48,endLatFrac:.42,arcBend:-.18},{startU:.47,endU:.525,count:6,startLatFrac:.42,endLatFrac:-.4},{startU:.57,endU:.635,count:7,startLatFrac:-.42,endLatFrac:.4,arcBend:.15},{startU:.67,endU:.71,count:5,startLatFrac:0,endLatFrac:0},{startU:.76,endU:.825,count:7,startLatFrac:.5,endLatFrac:.45,arcBend:.12},{startU:.84,endU:.895,count:6,startLatFrac:-.42,endLatFrac:.15},{startU:.935,endU:.98,count:5,startLatFrac:0,endLatFrac:0}],hazards:[{u:.085,lateralFrac:.62,kind:"boulder",cluster:1},{u:.175,lateralFrac:-.62,kind:"barrel",cluster:2},{u:.265,lateralFrac:.62,kind:"barrier",cluster:1},{u:.39,lateralFrac:.62,kind:"rock",cluster:1},{u:.465,lateralFrac:-.6,kind:"crate",cluster:2},{u:.515,lateralFrac:.62,kind:"cone",cluster:3},{u:.605,lateralFrac:-.62,kind:"boulder",cluster:1},{u:.69,lateralFrac:.6,kind:"barrier",cluster:1},{u:.775,lateralFrac:-.6,kind:"barrel",cluster:2},{u:.845,lateralFrac:.62,kind:"rock",cluster:1},{u:.89,lateralFrac:-.62,kind:"crate",cluster:2},{u:.95,lateralFrac:.62,kind:"cone",cluster:2}],seed:2029},"golden-alpine":{id:"golden-alpine",sampleCount:490,baseWidth:17.5,maxBank:.29,bankFactor:6.8,basePlaneY:-3.5,sunPosition:[250,145,-340],points:[[0,4,0],[0,4.6,98],[44,9,186],[136,14.8,226],[232,16,196],[292,11.6,118],[278,6.4,24],[232,5.2,-48],[242,9.2,-138],[186,14,-220],[94,11.2,-242],[18,6.4,-184],[-10,4.2,-94]],bridgeRanges:[{start:.22,end:.34},{start:.68,end:.78}],jumpGapRanges:[{start:.48,end:.5}],checkpointUs:[.2,.4,.6,.8],boostPads:[{u:.055,lateralFrac:0,width:5,length:10,boostSpeed:24,nitroGain:16},{u:.175,lateralFrac:-.35,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.28,lateralFrac:0,width:5,length:10,boostSpeed:25,nitroGain:16},{u:.405,lateralFrac:.35,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.53,lateralFrac:-.32,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.635,lateralFrac:.32,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.745,lateralFrac:0,width:5,length:10,boostSpeed:25,nitroGain:17},{u:.895,lateralFrac:0,width:5.2,length:10.5,boostSpeed:26,nitroGain:18}],ramps:[{u:.115,lateralFrac:0,width:8.2,length:11.5,height:2.35,launchSpeed:21,airCoins:6},{u:.485,lateralFrac:0,width:8.6,length:12.6,height:2.8,launchSpeed:24,airCoins:7},{u:.715,lateralFrac:0,width:8.2,length:12,height:2.55,launchSpeed:23,airCoins:6}],coinArcs:[{startU:.02,endU:.06,count:5,startLatFrac:0,endLatFrac:0},{startU:.145,endU:.21,count:7,startLatFrac:.48,endLatFrac:.45,arcBend:.12},{startU:.235,endU:.295,count:6,startLatFrac:-.4,endLatFrac:.12},{startU:.325,endU:.39,count:7,startLatFrac:.5,endLatFrac:.38,arcBend:.14},{startU:.415,endU:.465,count:6,startLatFrac:-.36,endLatFrac:0},{startU:.525,endU:.59,count:7,startLatFrac:-.46,endLatFrac:.46,arcBend:-.18},{startU:.61,endU:.665,count:6,startLatFrac:.45,endLatFrac:-.35},{startU:.75,endU:.82,count:8,startLatFrac:.52,endLatFrac:.42,arcBend:.14},{startU:.84,endU:.885,count:5,startLatFrac:-.35,endLatFrac:0},{startU:.925,endU:.975,count:6,startLatFrac:0,endLatFrac:0}],hazards:[{u:.08,lateralFrac:-.62,kind:"cone",cluster:2},{u:.165,lateralFrac:.62,kind:"barrier",cluster:1},{u:.245,lateralFrac:.62,kind:"crate",cluster:2},{u:.34,lateralFrac:-.62,kind:"boulder",cluster:1},{u:.435,lateralFrac:.62,kind:"barrel",cluster:2},{u:.545,lateralFrac:.62,kind:"barrier",cluster:1},{u:.6,lateralFrac:-.6,kind:"rock",cluster:1},{u:.675,lateralFrac:-.62,kind:"cone",cluster:3},{u:.765,lateralFrac:.6,kind:"crate",cluster:2},{u:.825,lateralFrac:-.62,kind:"boulder",cluster:1},{u:.875,lateralFrac:.62,kind:"barrel",cluster:2},{u:.945,lateralFrac:-.62,kind:"cone",cluster:2}],seed:3041}};class Av{geometries=[];materials=[];geo(t){return this.geometries.push(t),t}mat(t){return this.materials.push(t),t}dispose(t){for(const e of this.geometries)e.dispose();for(const e of this.materials)e.dispose();if(t)for(const e of t.all)e.dispose();this.geometries.length=0,this.materials.length=0}}function ui(i){const t=i.binormal.clone().negate(),e=new re().makeBasis(t,i.normal,i.tangent);return new ci().setFromRotationMatrix(e)}function Ri(i,t,e,n,s,r,a,o){const c=i.length,l=(c+1)*2,h=new Float32Array(l*3),u=new Float32Array(l*3),d=new Float32Array(l*2),f=[],m=new D;for(let g=0;g<=c;g++){const p=i[g%c],x=(g===c?t:p.distance)/a;if(Xe(p,e(p),s(p),m),h[g*2*3]=m.x,h[g*2*3+1]=m.y,h[g*2*3+2]=m.z,u[g*2*3]=p.normal.x,u[g*2*3+1]=p.normal.y,u[g*2*3+2]=p.normal.z,d[g*2*2]=0,d[g*2*2+1]=x,Xe(p,n(p),r(p),m),h[(g*2+1)*3]=m.x,h[(g*2+1)*3+1]=m.y,h[(g*2+1)*3+2]=m.z,u[(g*2+1)*3]=p.normal.x,u[(g*2+1)*3+1]=p.normal.y,u[(g*2+1)*3+2]=p.normal.z,d[(g*2+1)*2]=1,d[(g*2+1)*2+1]=x,g<c){const v=g*2,w=g*2+1,b=(g+1)*2,A=(g+1)*2+1;f.push(v,w,b),f.push(w,A,b)}}const _=new _e;return _.setAttribute("position",new ve(h,3)),_.setAttribute("normal",new ve(u,3)),_.setAttribute("uv",new ve(d,2)),_.setIndex(f),o.geo(_)}function ol(i,t,e,n,s,r,a){const o=i.length,c=(o+1)*2,l=new Float32Array(c*3),h=new Float32Array(c*2),u=[],d=new D;for(let m=0;m<=o;m++){const _=i[m%o],g=m===o?t:_.distance,p=e*(_.width*.5+n);if(Xe(_,p,s,d),l[m*2*3]=d.x,l[m*2*3+1]=d.y,l[m*2*3+2]=d.z,h[m*2*2]=g*.08,h[m*2*2+1]=1,Xe(_,p,r,d),l[(m*2+1)*3]=d.x,l[(m*2+1)*3+1]=d.y,l[(m*2+1)*3+2]=d.z,h[(m*2+1)*2]=g*.08,h[(m*2+1)*2+1]=0,m<o){const S=m*2,x=m*2+1,v=(m+1)*2,w=(m+1)*2+1;e>0?(u.push(S,x,v),u.push(x,w,v)):(u.push(S,v,x),u.push(x,v,w))}}const f=new _e;return f.setAttribute("position",new ve(l,3)),f.setAttribute("uv",new ve(h,2)),f.setIndex(u),f.computeVertexNormals(),a.geo(f)}function Cv(i,t,e){const n=e.geo(new hi(760,40,24)),s={uTopColor:{value:new Mt(i.skyTop)},uMidColor:{value:new Mt(i.skyMid)},uHorizonColor:{value:new Mt(i.skyHorizon)},uSunColor:{value:new Mt(i.sunColor)},uSunGlow:{value:new Mt(i.sunGlow)},uSunDir:{value:t.clone().normalize()},uTime:{value:0}},r=e.mat(new we({side:Re,depthWrite:!1,fog:!1,uniforms:s,vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, -0.25, 1.0);

          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
          col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));

          // Subtle warm atmospheric haze right below the horizon
          float lowGlow = smoothstep(0.18, -0.05, h);
          col = mix(col, uHorizonColor * 1.04, lowGlow * 0.45);

          // Soft sunlit wisps of stylized horizon clouds
          if (dir.y > 0.04) {
            vec2 cloudUv = dir.xz / (dir.y + 0.28) * 1.45;
            cloudUv.x += uTime * 0.008;
            float c1 = noise(cloudUv * 1.6);
            float c2 = noise(cloudUv * 3.4 + vec2(7.3, -2.1));
            float cloud = smoothstep(0.56, 0.82, c1 * 0.68 + c2 * 0.32);
            float cloudFade = smoothstep(0.04, 0.16, dir.y) * smoothstep(0.88, 0.28, dir.y);
            vec3 cloudCol = mix(vec3(1.0, 0.98, 0.95), uSunGlow * 1.25, max(0.0, dot(dir, uSunDir)) * 0.45);
            col = mix(col, cloudCol, cloud * cloudFade * 0.38);
          }

          // Blazing sun disc and soft atmospheric corona
          float sunDot = max(0.0, dot(dir, uSunDir));
          float corona = pow(sunDot, 10.0) * 0.45;
          float innerGlow = pow(sunDot, 64.0) * 0.65;
          float disc = smoothstep(0.9945, 0.9978, sunDot);

          col += uSunGlow * corona;
          col += mix(uSunGlow, uSunColor, 0.65) * innerGlow;
          col = mix(col, uSunColor * 1.22, disc);

          gl_FragColor = vec4(col, 1.0);
        }
      `})),a=new U(n,r);return a.name="skyDome",a.frustumCulled=!1,{mesh:a,uniforms:s}}function Rv(i,t,e,n){const s=new Qt;s.position.copy(i.position),s.quaternion.copy(ui(i));const r=i.width,a=r+3.4,o=a*.5,c=10.6,l=n.geo(new ze(r,4.4));l.rotateX(-Math.PI*.5);const h=n.mat(new xt({map:t.startFinish,roughness:.65,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),u=new U(l,h);u.position.y=.06,s.add(u);const d=n.mat(new xt({color:"#f4f7fb",roughness:.35,metalness:.3})),f=n.mat(new xt({color:e.rumbleA,emissive:e.rumbleA,emissiveIntensity:.25,roughness:.3})),m=n.geo(new dt(1.5,c,1.8)),_=n.geo(new dt(2.1,.9,2.2)),g=n.geo(new dt(2.5,1.2,2.8));for(const L of[-1,1]){const B=L*o,k=new U(m,d);k.position.set(B,c*.5,0),s.add(k);const O=new U(g,f);O.position.set(B,.6,0),s.add(O);const W=new U(_,f);W.position.set(B,c-2.2,0),s.add(W);const G=new U(n.geo(new be(1.1,1.8,4)),f);G.position.set(B,c+.9,0),G.rotation.y=Math.PI*.25,s.add(G)}const p=n.geo(new dt(a+1,2.9,1.1)),S=n.mat(new xt({map:t.gantryBanner,roughness:.3,metalness:.1,emissive:"#ffffff",emissiveMap:t.gantryBanner,emissiveIntensity:.16})),x=n.mat(new xt({color:"#1b2433",roughness:.45,metalness:.4})),v=new U(p,[x,x,x,x,S,S]);v.position.set(0,c-1.5,0),s.add(v);const w=n.mat(new xt({color:"#1a202c",roughness:.5,metalness:.3})),b=n.geo(new dt(1.15,.9,.9)),A=n.geo(new ri(.3,14)),R=n.mat(new se({color:"#ffd166"}));for(let L=-2;L<=2;L++){const B=new U(b,w);B.position.set(L*2.4,c-3.35,0),s.add(B);const k=new U(A,R);k.position.set(L*2.4,c-3.35,-.47),k.rotation.y=Math.PI,s.add(k);const O=new U(A,R);O.position.set(L*2.4,c-3.35,.47),s.add(O)}const y=n.geo(new be(.42,1,3));y.rotateX(Math.PI);const M=["#ff5d47","#ffd166","#00d2d3","#ffffff"];for(let L=0;L<12;L++){const B=-o+1.4+L/11*(a-2.8),k=n.mat(new se({color:M[L%M.length]})),O=new U(y,k);O.position.set(B,c+.55,0),s.add(O)}return s}function Pv(i,t,e){const n=new Qt;n.position.copy(i.position),n.quaternion.copy(ui(i));const s=i.width,r=s*.5+1.15,a=8.4,o=e.mat(new xt({color:"#f7fbff",roughness:.35,metalness:.28})),c=e.mat(new xt({color:t.accent,emissive:t.accent,emissiveIntensity:.65,roughness:.25})),l=e.geo(new dt(.95,a,1.2));for(const S of[-1,1]){const x=new U(l,o);x.position.set(S*r,a*.5,0),x.rotation.z=S*.08,n.add(x);const v=new U(e.geo(new dt(1.08,1.3,1.32)),c);v.position.set(S*(r-S*.16),a*.72,0),v.rotation.z=S*.08,n.add(v)}const h=e.geo(new dt(s+2.4,.95,1)),u=new U(h,c);u.position.set(0,a+.15,0),n.add(u);const d=e.mat(new se({color:t.accent,transparent:!0,opacity:.18,side:Oe,depthWrite:!1,blending:an})),f=e.geo(new ze(s+.5,a-.3)),m=new U(f,d);m.position.set(0,(a-.3)*.5,0),n.add(m);const _=e.mat(new se({color:"#fff4c2",transparent:!0,opacity:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),g=e.geo(new ze(s-.5,1.4));g.rotateX(-Math.PI*.5);const p=new U(g,_);return p.position.y=.05,n.add(p),{archGroup:n,glowMat:d}}function Lv(i,t,e,n,s,r,a){const o=new Qt,c=Xe(i,t,.08);o.position.copy(c),o.quaternion.copy(ui(i));const l=a.geo(new ze(e,n));l.rotateX(-Math.PI*.5),l.rotateY(Math.PI);const h=new U(l,s);h.position.y=.04,o.add(h);const u=a.geo(new dt(e+.16,.08,n+.1)),d=new U(u,a.mat(new xt({color:"#0c2736",roughness:.5})));o.add(d);const f=a.geo(new dt(.28,.24,n+.3));for(const m of[-1,1]){const _=new U(f,r);_.position.set(m*(e*.5+.12),.09,0),o.add(_)}return o}function Dv(i,t,e,n,s,r,a,o,c){const l=new Qt;l.position.copy(Xe(i,t,.02)),l.quaternion.copy(ui(i));const h=e*.5,u=n*.5,d=new _e,f=new Float32Array([-h,.05,-u,h,.05,-u,-h,s,u,h,s,u]),m=new Float32Array([0,0,1,0,0,1,1,1]);d.setAttribute("position",new ve(f,3)),d.setAttribute("uv",new ve(m,2)),d.setIndex([0,2,1,1,2,3]),d.computeVertexNormals(),l.add(new U(c.geo(d),r));const _=new _e,g=new Float32Array([-h,0,-u,-h,0,u,-h,s,u,h,0,-u,h,s,u,h,0,u,-h,0,u,h,0,u,-h,s,u,h,s,u]);_.setAttribute("position",new ve(g,3)),_.setIndex([0,1,2,3,4,5,6,7,8,7,9,8]),_.computeVertexNormals(),l.add(new U(c.geo(_),a));const p=new U(c.geo(new dt(e+.3,.24,.36)),o);p.position.set(0,s+.04,u),l.add(p);const S=Math.atan2(s-.05,n),x=Math.hypot(n,s-.05),v=c.geo(new dt(.26,.34,x));for(const w of[-1,1]){const b=new U(v,o);b.position.set(w*(h+.05),s*.5+.14,0),b.rotation.x=-S,l.add(b)}return l}function Iv(i,t,e,n,s){const r=new Qt,a=new U(i,n);a.rotation.x=Math.PI*.5,r.add(a);const o=new U(t,n);r.add(o);const c=new U(e,s);return r.add(c),r}function Uv(i,t,e,n){const s=new Qt;if(i==="cone"){const l=new U(e.geo(new dt(1.15,.16,1.15)),e.mat(new xt({color:"#1f2430",roughness:.7})));l.position.y=.08,s.add(l);const h=new U(e.geo(new be(.46,1.45,10)),e.mat(new xt({color:"#ff5d22",emissive:"#ff4500",emissiveIntensity:.18,roughness:.38})));h.position.y=.82,s.add(h);const u=new U(e.geo(new ee(.24,.34,.32,10)),e.mat(new se({color:"#ffffff"})));return u.position.y=.86,s.add(u),{group:s,radius:.85,height:1.55}}if(i==="barrel"){const l=e.mat(new xt({color:"#ff3b47",emissive:"#ff2222",emissiveIntensity:.16,roughness:.35,metalness:.25})),h=e.mat(new se({color:"#ffd43b"})),u=new U(e.geo(new ee(.68,.68,1.65,12)),l);u.position.y=.825,s.add(u);const d=new U(e.geo(new ee(.71,.71,.26,12)),h);d.position.y=1.15,s.add(d);const f=new U(e.geo(new ee(.71,.71,.22,12)),h);return f.position.y=.5,s.add(f),{group:s,radius:.95,height:1.65}}if(i==="barrier"){const l=e.mat(new xt({map:t.hazardStripe,roughness:.4,emissive:"#ff6b4a",emissiveIntensity:.08})),h=new U(e.geo(new dt(3.1,1.15,.95)),l);h.position.y=.82,s.add(h);const u=e.mat(new xt({color:"#2b3445",roughness:.6}));for(const d of[-1.1,1.1]){const f=new U(e.geo(new dt(.32,.6,1.2)),u);f.position.set(d,.3,0),s.add(f);const m=new U(e.geo(new hi(.2,8,8)),e.mat(new se({color:"#ffd166"})));m.position.set(d,1.56,0),s.add(m)}return{group:s,radius:1.55,height:1.6}}if(i==="crate"){const l=e.mat(new xt({color:"#e09f3e",roughness:.68})),h=e.mat(new xt({map:t.hazardStripe,roughness:.5})),u=new U(e.geo(new dt(1.55,1.45,1.55)),l);u.position.y=.725,s.add(u);const d=new U(e.geo(new dt(1.62,.28,1.62)),h);return d.position.y=1.18,s.add(d),{group:s,radius:1.08,height:1.45}}const r=i==="boulder"?1.38:1.02,a=e.geo(new Sr(.95*r,0)),o=e.mat(new xt({color:i==="boulder"?"#c86646":"#9c806a",roughness:.85,flatShading:!0})),c=new U(a,o);return c.position.y=.68*r,c.rotation.set(n()*1.5,n()*Math.PI,n()*.5),c.scale.set(1.15,.88,1),s.add(c),{group:s,radius:1.05*r,height:1.45*r}}function Nv(i,t,e){const n=new Qt,s=i.mat(new xt({color:"#b07b50",roughness:.85,flatShading:!0})),r=i.mat(new xt({color:t()>.4?e.foliageA:e.foliageB,roughness:.6,flatShading:!0,side:Oe})),a=9.5+t()*4.5,o=(t()-.5)*2.2;let c=0,l=0;const h=5;for(let f=0;f<h;f++){const m=f/h,_=(f+1)/h,g=Fe.lerp(.55,.24,m),p=Fe.lerp(.55,.24,_),S=a/h,x=new U(i.geo(new ee(p,g,S+.2,6)),s),v=o*(_-m)*(1+m);x.position.set(c+v*.5,l+S*.5,0),x.rotation.z=-Math.atan2(v,S),n.add(x),c+=v,l+=S}const u=i.geo(new dt(.95,.12,4.4));u.translate(0,0,2.1);const d=7;for(let f=0;f<d;f++){const m=f/d*Math.PI*2+t()*.25,_=new U(u,r);_.position.set(c,l,0),_.rotation.y=m,_.rotation.x=.22+t()*.35,n.add(_)}return n}function Fv(i,t){const e=new Qt,n=["#fff5e4","#ffd6c9","#d6f5ff","#ffeaa7","#f7e1f7"],s=n[Math.floor(t()*n.length)],r=7+t()*5,a=5+t()*3.8,o=6+t()*4,c=i.mat(new xt({color:s,roughness:.72})),l=i.mat(new xt({color:"#e15f41",roughness:.62,flatShading:!0})),h=i.mat(new se({color:"#1b3b5a"})),u=new U(i.geo(new dt(r,a,o)),c);u.position.y=a*.5,e.add(u);const d=new U(i.geo(new be(Math.max(r,o)*.78,2.8,4)),l);d.position.y=a+1.4,d.rotation.y=Math.PI*.25,e.add(d);const f=i.geo(new ze(1.15,1.35));for(const m of[-1,1])for(const _ of[-r*.24,r*.24]){const g=new U(f,h);g.position.set(_,a*.58,m*(o*.5+.04)),m<0&&(g.rotation.y=Math.PI),e.add(g)}return e}function kv(i){const t=new Qt,e=i.mat(new xt({color:"#c4a178",roughness:.9,flatShading:!0})),n=new U(i.geo(new ee(11,18,9,9)),e);n.position.y=2,t.add(n);const s=i.mat(new xt({color:"#ffffff",roughness:.4})),r=i.mat(new xt({color:"#e63946",roughness:.45})),a=4.6;for(let d=0;d<5;d++){const f=Fe.lerp(4.2,2.4,d/5),m=Fe.lerp(4.2,2.4,(d+1)/5),_=new U(i.geo(new ee(m,f,a,12)),d%2===0?s:r);_.position.y=6.5+d*a+a*.5,t.add(_)}const o=new U(i.geo(new ee(2.1,2.1,2.5,10)),i.mat(new se({color:"#fff3a1"})));o.position.y=30.8,t.add(o);const c=new U(i.geo(new be(2.7,3,10)),r);c.position.y=33.4,t.add(c);const l=new Qt;l.position.y=30.8;const h=i.geo(new be(5.5,36,12,1,!0));h.rotateX(Math.PI*.5),h.translate(0,0,18);const u=i.mat(new se({color:"#fff6c2",transparent:!0,opacity:.16,side:Oe,depthWrite:!1,blending:an}));return l.add(new U(h,u)),t.add(l),{group:t,beam:l}}function Bv(i,t){const e=new Qt,n=new U(i.geo(new dt(2.6,1,6.2)),i.mat(new xt({color:"#ffffff",roughness:.4})));n.position.y=.5,e.add(n);const s=new U(i.geo(new dt(2.7,.28,6.3)),i.mat(new xt({color:t,roughness:.4})));s.position.y=.92,e.add(s);const r=new U(i.geo(new ee(.1,.14,7.6,6)),i.mat(new xt({color:"#d8e2ec",roughness:.4})));r.position.y=4.5,e.add(r);const a=new _e;a.setAttribute("position",new ve(new Float32Array([0,1.8,0,0,7.8,0,0,2.2,-3.8]),3)),a.computeVertexNormals();const o=new U(i.geo(a),i.mat(new xt({color:"#fffdf7",side:Oe,roughness:.5})));return e.add(o),e}function Ov(i,t){const e=new Qt;e.position.copy(i.position),e.quaternion.copy(ui(i));const n=i.width*.5+4.8,s=t.mat(new xt({color:"#c95b3c",roughness:.88,flatShading:!0})),r=t.mat(new xt({color:"#e58a54",roughness:.85,flatShading:!0})),a=t.geo(new ee(3.8,6.2,22,7));for(const c of[-1,1]){const l=new U(a,s);l.position.set(c*(n+2),8.5,0),l.scale.set(1,1,1.45),e.add(l)}const o=new U(t.geo(new Gn(n+2.2,3.6,6,16,Math.PI)),r);return o.position.set(0,12.2,0),o.scale.set(1,.72,1.45),e.add(o),e}function zv(i,t){const e=new Qt,n=i.mat(new xt({color:"#4c9b5d",roughness:.75,flatShading:!0})),s=4.2+t()*3,r=new U(i.geo(new ee(.42,.52,s,7)),n);r.position.y=s*.5,e.add(r);for(const a of[-1,1])if(t()>.25){const o=1.6+t()*1.6,c=new U(i.geo(new ee(.28,.32,1.4,6)),n);c.rotation.z=Math.PI*.5,c.position.set(a*.8,s*(.42+(a>0?.14:0)),0),e.add(c);const l=new U(i.geo(new ee(.26,.3,o,6)),n);l.position.set(a*1.4,s*(.42+(a>0?.14:0))+o*.5,0),e.add(l)}return e}function Vv(i){const t=new Qt,e=new U(i.geo(new ee(1.1,2.2,22,8)),i.mat(new xt({color:"#edf2f7",roughness:.45})));e.position.y=11,t.add(e);const n=new U(i.geo(new ee(1.8,1.8,4.2,8)),i.mat(new se({color:"#fff4c2"})));n.position.y=22.8,t.add(n);const s=i.mat(new xt({color:"#34588a",emissive:"#1e3a5f",emissiveIntensity:.25,metalness:.75,roughness:.22})),r=i.geo(new dt(3.2,.2,2.4));for(let a=0;a<6;a++){const o=a/6*Math.PI*2,c=new U(r,s);c.position.set(Math.cos(o)*6.5,1.8,Math.sin(o)*6.5),c.lookAt(0,22,0),t.add(c)}return t}function Gv(i,t,e){const n=new Qt,s=new U(i.geo(new ee(.42,.65,3.8,6)),i.mat(new xt({color:"#6b442a",roughness:.9})));s.position.y=1.9,n.add(s);const r=e?t()>.4?"#f4b41a":"#e67e22":t()>.5?"#1e8449":"#27ae60",a=i.mat(new xt({color:r,roughness:.72,flatShading:!0})),o=3;for(let c=0;c<o;c++){const l=new U(i.geo(new be(3.6-c*.85,5.2-c*.7,7)),a);l.position.y=4.6+c*2.8,l.rotation.y=t()*Math.PI,n.add(l)}return n}function Hv(i){const t=new Qt,e=i.mat(new xt({color:"#8d5b3a",roughness:.8})),n=i.mat(new xt({color:"#e8e2d5",roughness:.85})),s=i.mat(new xt({color:"#455a64",roughness:.65,flatShading:!0})),r=i.mat(new xt({color:"#f7fbff",roughness:.45})),a=i.mat(new se({color:"#ffd97d"})),o=new U(i.geo(new dt(9.5,2.8,7.6)),n);o.position.y=1.4,t.add(o);const c=new U(i.geo(new dt(10,4.4,8)),e);c.position.y=4.8,t.add(c);const l=new U(i.geo(new be(7.9,4.2,4)),s);l.position.y=8.9,l.rotation.y=Math.PI*.25,t.add(l);const h=new U(i.geo(new be(7.6,1.35,4)),r);h.position.y=10.6,h.rotation.y=Math.PI*.25,t.add(h);const u=i.geo(new ze(1.4,1.5));for(const d of[-2.4,0,2.4]){const f=new U(u,a);f.position.set(d,5,4.05),t.add(f)}return t}function Wv(i,t,e){const n=new Qt,s=new U(i.geo(new hi(6.8,14,12)),i.mat(new xt({color:t,roughness:.5})));s.scale.set(1,1.2,1),n.add(s);const r=new U(i.geo(new Gn(6.75,.9,6,16)),i.mat(new xt({color:e,roughness:.45})));r.rotation.x=Math.PI*.5,r.position.y=.6,n.add(r);const a=new U(i.geo(new dt(2.2,1.8,2.2)),i.mat(new xt({color:"#9c6644",roughness:.8})));return a.position.y=-10.8,n.add(a),n}function Xv(i,t,e,n,s,r,a){const o=Ri(t,e,y=>-y.width*.5,y=>y.width*.5,()=>0,()=>0,24,a),c=a.mat(new xt({map:r.asphalt,roughness:.82,metalness:.06})),l=new U(o,c);l.receiveShadow=!0,l.name="roadSurface",i.add(l);const h=a.mat(new xt({map:r.rumble,roughness:.68,metalness:.05})),u=.95,d=Ri(t,e,y=>-y.width*.5-u,y=>-y.width*.5,()=>.06,()=>.02,8.5,a),f=Ri(t,e,y=>y.width*.5,y=>y.width*.5+u,()=>.02,()=>.06,8.5,a);i.add(new U(d,h)),i.add(new U(f,h));const m=1.9,_=a.mat(new xt({color:s.roadShoulder,roughness:.9,metalness:.02}));i.add(new U(Ri(t,e,y=>-y.width*.5-u-m,y=>-y.width*.5-u,()=>-.25,()=>.04,16,a),_)),i.add(new U(Ri(t,e,y=>y.width*.5+u,y=>y.width*.5+u+m,()=>.04,()=>-.25,16,a),_));const g=n.id==="golden-alpine"?"#8c96a0":n.id==="coral-canyon"?"#a8533b":"#d6c6a8",p=a.mat(new xt({color:g,roughness:.88})),S=u+m;i.add(new U(ol(t,e,-1,S,-.22,-2.6,a),p)),i.add(new U(ol(t,e,1,S,-.22,-2.6,a),p)),i.add(new U(Ri(t,e,y=>y.width*.5+S,y=>-y.width*.5-S,()=>-2.6,()=>-2.6,24,a),p));const x=a.mat(new xt({color:s.guardrail,roughness:.4,metalness:.35})),v=a.mat(new xt({color:s.rumbleA,roughness:.45})),w=a.geo(new dt(.32,1.15,.32)),b=a.geo(new dt(.24,.36,1)),A=new D,R=4;for(let y=0;y<t.length;y+=R){const M=t[y],L=t[(y+R)%t.length],B=M.position.y>n.basePlaneY+5.2,k=Math.abs(M.curvature)>.011;for(const O of[-1,1]){const W=O===-Math.sign(M.curvature)&&k;if(!M.isTunnelOrBridge&&!W)continue;const G=O*(M.width*.5+1.05);Xe(M,G,.55,A);const K=new U(w,v);K.position.copy(A),K.quaternion.copy(ui(M)),i.add(K);const Y=Xe(L,G,.82),ot=Xe(M,G,.82),et=ot.distanceTo(Y);if(et<20){const ft=new U(b,x);ft.position.lerpVectors(ot,Y,.5),ft.scale.set(1,1,et+.15),ft.lookAt(Y),i.add(ft)}}if((M.isTunnelOrBridge||B)&&y%16===0){const O=Math.max(2,M.position.y-n.basePlaneY+3),W=a.geo(new dt(2.4,O,2.6));for(const G of[-1,1]){const K=new U(W,p);Xe(M,G*(M.width*.34),0,A),K.position.set(A.x,M.position.y-O*.5-1.5,A.z),K.rotation.y=gh(M.tangent),i.add(K)}}}}function qv(i,t,e,n,s,r,a,o,c,l,h,u){let d=null,f=null;const m=new D;for(const x of t)m.add(x.position);m.divideScalar(t.length);const _=a.geo(new ze(1800,1800));if(_.rotateX(-Math.PI*.5),n.id==="turquoise-coast"){const x=a.mat(new xt({map:r.water,color:"#20c9e0",roughness:.18,metalness:.16}));f=new U(_,x),f.position.set(m.x,n.basePlaneY,m.z),i.add(f);const v=a.mat(new xt({map:r.terrain,roughness:.92}));for(let w=0;w<t.length;w+=14){const b=t[w];if(b.isTunnelOrBridge)continue;const A=new U(a.geo(new ee(24+o()*14,34+o()*16,4.5,9)),v);A.position.set(b.position.x,n.basePlaneY+.1,b.position.z),A.position.y=Math.min(A.position.y,b.position.y-2.6),i.add(A)}}else{const x=a.mat(new xt({map:r.terrain,roughness:.94})),v=new U(_,x);if(v.position.set(m.x,n.basePlaneY,m.z),i.add(v),n.id==="golden-alpine"){const w=a.geo(new ri(78,28));w.rotateX(-Math.PI*.5);const b=a.mat(new xt({map:r.water,color:"#2ec4e6",roughness:.16,metalness:.2}));f=new U(w,b),f.position.set(m.x-10,n.basePlaneY+.45,m.z-12),i.add(f)}}const g=30;for(let x=0;x<g;x++){const v=x/g*Math.PI*2+(o()-.5)*.12,w=340+o()*140,b=m.x+Math.cos(v)*w,A=m.z+Math.sin(v)*w;if(n.id==="coral-canyon"){const R=42+o()*68,y=26+o()*26,M=y+18+o()*22,L=new U(a.geo(new ee(y,M,R,7)),a.mat(new xt({color:x%2===0?"#cc5c3c":"#e07a47",roughness:.9,flatShading:!0})));L.position.set(b,n.basePlaneY+R*.5-3,A),L.rotation.y=o()*Math.PI,i.add(L)}else if(n.id==="golden-alpine"){const R=75+o()*95,y=42+o()*34,M=new U(a.geo(new be(y,R,6)),a.mat(new xt({color:x%2===0?"#5b6f84":"#4a6078",roughness:.85,flatShading:!0})));M.position.set(b,n.basePlaneY+R*.5-4,A),M.rotation.y=o()*Math.PI,i.add(M);const L=new U(a.geo(new be(y*.42,R*.36,6)),a.mat(new xt({color:"#f7fbff",roughness:.5,flatShading:!0})));L.position.set(b,n.basePlaneY+R*.82-4,A),L.rotation.y=M.rotation.y,i.add(L)}else{const R=28+o()*44,y=36+o()*34,M=new U(a.geo(new be(y,R,7)),a.mat(new xt({color:x%3===0?"#52b788":x%3===1?"#e0a96d":"#4ea8de",roughness:.88,flatShading:!0})));M.position.set(b,n.basePlaneY+R*.5-4,A),M.rotation.y=o()*Math.PI,i.add(M)}}const p=new D,S=(x,v,w,b)=>{const A=v*(x.width*.5+w);return Xe(x,A,0,p),ar(t,p.x,p.z).dist<x.width*.5+b?null:p.clone()};if(n.id==="turquoise-coast"){for(let w=0;w<t.length;w+=8){const b=t[w];if(!b.isTunnelOrBridge)for(const A of[-1,1]){if(o()>.72)continue;const R=S(b,A,7.5+o()*14,6.5);if(!R)continue;const y=Nv(a,o,s),M=.85+o()*.45;y.scale.setScalar(M),y.position.set(R.x,Math.max(n.basePlaneY+1,b.position.y-1.5),R.z),y.rotation.y=o()*Math.PI*2,i.add(y),c.push({kind:"palm",distance:b.distance,lateral:A*12,scale:M,mesh:y}),l.push({mesh:y,phase:o()*Math.PI*2,baseRotZ:y.rotation.z,baseRotX:y.rotation.x})}}for(let w=14;w<t.length;w+=44){const b=t[w];if(b.isTunnelOrBridge)continue;const A=w%88===14?-1:1,R=S(b,A,20+o()*14,15);if(!R)continue;const y=Fv(a,o);y.position.set(R.x,Math.max(n.basePlaneY+1.5,b.position.y-1.8),R.z),y.lookAt(b.position.x,y.position.y,b.position.z),i.add(y),c.push({kind:"villa",distance:b.distance,lateral:A*24,scale:1,mesh:y})}const x=kv(a);x.group.position.set(m.x+25,n.basePlaneY,m.z-22),i.add(x.group),d=x.beam;const v=["#ff5d47","#ffd166","#00d2d3","#3d7eff","#ff70a6"];for(let w=0;w<6;w++){const b=Bv(a,v[w%v.length]),A=w/6*Math.PI*2,R=w<3?36+w*16:210+(w-3)*26,y=m.x+Math.cos(A)*R,M=m.z+Math.sin(A)*R;ar(t,y,M).dist<22||(b.position.set(y,n.basePlaneY+.1,M),i.add(b),h.push({mesh:b,baseY:n.basePlaneY+.1,phase:o()*Math.PI*2,radius:6+o()*5,angle:A,centerX:y,centerZ:M,speed:.15+o()*.12}))}}else if(n.id==="coral-canyon"){for(const v of n.archUs??[]){const w=sn(t,e,v*e),b=Ov(w,a);i.add(b),c.push({kind:"sandstone-arch",distance:w.distance,lateral:0,scale:1,mesh:b})}for(let v=0;v<t.length;v+=9){const w=t[v];if(!w.isTunnelOrBridge)for(const b of[-1,1]){if(o()>.65)continue;const A=S(w,b,7.5+o()*18,6.8);if(!A)continue;const R=o()>.4?zv(a,o):new U(a.geo(new Sr(2.4+o()*2.5,0)),a.mat(new xt({color:"#c45b3e",roughness:.9,flatShading:!0}))),y=n.basePlaneY+(R instanceof U?1:0);R.position.set(A.x,y,A.z),R.rotation.y=o()*Math.PI*2,i.add(R),c.push({kind:"desert-prop",distance:w.distance,lateral:b*14,scale:1,mesh:R})}}for(let v=0;v<4;v++){const w=v/4*Math.PI*2+.4,b=m.x+Math.cos(w)*44,A=m.z+Math.sin(w)*44;if(ar(t,b,A).dist<32)continue;const R=24+o()*20,y=new U(a.geo(new ee(16+o()*10,24+o()*12,R,7)),a.mat(new xt({color:v%2===0?"#d96b43":"#eb9854",roughness:.9,flatShading:!0})));y.position.set(b,n.basePlaneY+R*.5-1,A),i.add(y)}const x=[[m.x+8,m.z-10],[m.x-165,m.z+110]];for(const[v,w]of x){if(ar(t,v,w).dist<24)continue;const b=Vv(a);b.position.set(v,n.basePlaneY,w),i.add(b)}}else{for(let v=0;v<t.length;v+=6){const w=t[v];if(!w.isTunnelOrBridge)for(const b of[-1,1]){if(o()>.78)continue;const A=S(w,b,7.5+o()*22,6.8);if(!A)continue;const R=o()>.48,y=Gv(a,o,R),M=.85+o()*.55;y.scale.setScalar(M),y.position.set(A.x,Math.max(n.basePlaneY,w.position.y-2.6),A.z),i.add(y),c.push({kind:R?"larch":"pine",distance:w.distance,lateral:b*14,scale:M,mesh:y})}}for(let v=20;v<t.length;v+=58){const w=t[v];if(w.isTunnelOrBridge)continue;const b=v%116===20?-1:1,A=S(w,b,22+o()*14,16);if(!A)continue;const R=Hv(a);R.position.set(A.x,Math.max(n.basePlaneY,w.position.y-2),A.z),R.lookAt(w.position.x,R.position.y,w.position.z),i.add(R),c.push({kind:"chalet",distance:w.distance,lateral:b*24,scale:1,mesh:R})}const x=[["#ff5d47","#ffd166"],["#00c2d1","#ffffff"],["#ffb703","#fb8500"],["#9b59b6","#ff70a6"],["#2ed573","#fff8d6"]];for(let v=0;v<x.length;v++){const w=Wv(a,x[v][0],x[v][1]),b=v/x.length*Math.PI*2,A=m.x+Math.cos(b)*(85+o()*65),R=m.z+Math.sin(b)*(85+o()*65),y=48+o()*24;w.position.set(A,y,R),i.add(w),u.push({mesh:w,basePos:w.position.clone(),phase:o()*Math.PI*2,orbitRadius:12+o()*10,speed:.25+o()*.18})}}return{beacon:d,waterMesh:f}}function cl(i){const t=zn[i],e=Ev[i],n=t.palette,s=mv(e.seed),r=new Av,{samples:a,totalLength:o}=dv({points:e.points,sampleCount:e.sampleCount,baseWidth:e.baseWidth,maxBank:e.maxBank,bankFactor:e.bankFactor,bridgeRanges:e.bridgeRanges,jumpGapRanges:e.jumpGapRanges}),c=wv(i,t.name,n),l=new Qt;l.name=`track_${i}`;const h=new D(...e.sunPosition),{mesh:u,uniforms:d}=Cv(n,h,r);l.add(u),Xv(l,a,o,e,n,c,r);const f=[],m=[],_=[],g=[],{beacon:p,waterMesh:S}=qv(l,a,o,e,n,c,r,s,f,m,_,g),x=sn(a,o,0),v=Rv(x,c,n,r);l.add(v);const w=[],b=[];e.checkpointUs.forEach((X,at)=>{const j=X*o,J=sn(a,o,j),{archGroup:Rt,glowMat:pt}=Pv(J,n,r);l.add(Rt),b.push(pt),w.push({index:at,distance:j,timeBonus:t.checkpointTimeBonus,width:J.width,triggered:!1,archGroup:Rt})});const A=[],R=r.mat(new xt({map:c.boostPad,emissive:"#00e5ff",emissiveMap:c.boostPad,emissiveIntensity:.72,roughness:.25,metalness:.2})),y=r.mat(new se({color:"#7bfaff"}));e.boostPads.forEach((X,at)=>{const j=X.u*o,J=sn(a,o,j),Rt=X.lateralFrac*(J.width*.5),pt=Lv(J,Rt,X.width,X.length,R,y,r);l.add(pt),A.push({id:`${i}-boost-${at}`,distance:j,lateral:Rt,width:X.width,length:X.length,boostSpeed:X.boostSpeed,nitroGain:X.nitroGain,cooldown:0,mesh:pt})});const M=[],L=[],B=[],k=r.mat(new xt({map:c.ramp,emissive:"#ffaa00",emissiveMap:c.ramp,emissiveIntensity:.22,roughness:.35,metalness:.25})),O=r.mat(new xt({color:"#2b3648",roughness:.55,metalness:.3})),W=r.mat(new se({color:"#ffe169"})),G=r.geo(new ee(.82,.82,.2,16)),K=r.geo(new Gn(.82,.11,8,18)),Y=r.geo(new So(.32,0)),ot=r.mat(new xt({color:"#ffd026",emissive:"#ff9d00",emissiveIntensity:.48,metalness:.82,roughness:.18})),et=r.mat(new se({color:"#fff9d6"})),ft=(X,at,j,J=5)=>{const Rt=sn(a,o,X),pt=Iv(G,K,Y,ot,et),Bt=Xe(Rt,at,j);pt.position.copy(Bt),l.add(pt);const H={id:`${i}-coin-${L.length}`,distance:Rt.distance,lateral:at,height:j,value:J,collected:!1,respawnTimer:0,mesh:pt};L.push(H),B.push({coin:H,basePos:Bt,phase:L.length*.45})};e.ramps.forEach((X,at)=>{const j=X.u*o,J=sn(a,o,j),Rt=X.lateralFrac*(J.width*.5),pt=Dv(J,Rt,X.width,X.length,X.height,k,O,W,r);l.add(pt),M.push({id:`${i}-ramp-${at}`,distance:j,lateral:Rt,width:X.width,length:X.length,height:X.height,launchSpeed:X.launchSpeed,mesh:pt});const Bt=X.airCoins??0;for(let H=0;H<Bt;H++){const I=Bt===1?.5:H/(Bt-1),C=j+X.length*.55+I*34,mt=X.height+.9+Math.sin(I*Math.PI)*3.8;ft(C,Rt,mt,5)}});for(const X of e.coinArcs){const at=X.count,j=X.baseHeight??1.05,J=X.peakHeight??0;for(let Rt=0;Rt<at;Rt++){const pt=at===1?.5:Rt/(at-1),H=Fe.lerp(X.startU,X.endU,pt)*o,I=sn(a,o,H),C=Fe.lerp(X.startLatFrac,X.endLatFrac,pt)+Math.sin(pt*Math.PI)*(X.arcBend??0),mt=Fe.clamp(C,-.78,.78)*(I.width*.5),rt=j+Math.sin(pt*Math.PI)*J;ft(H,mt,rt,X.value??5)}}const wt=[];for(const X of e.hazards){const at=X.cluster??1,j=X.u*o,J=sn(a,o,j),Rt=X.lateralFrac*(J.width*.5);for(let pt=0;pt<at;pt++){const Bt=j+pt*2.8,H=sn(a,o,Bt),I=Fe.clamp(Rt+(pt%2===0?0:X.lateralFrac>=0?-.9:.9),-(H.width*.42),H.width*.42),{group:C,radius:mt,height:rt}=Uv(X.kind,c,r,s);C.position.copy(Xe(H,I,0)),C.quaternion.copy(ui(H)),l.add(C),wt.push({id:`${i}-hazard-${wt.length}`,kind:X.kind,distance:H.distance,lateral:I,radius:mt,height:rt,hit:!1,hitTimer:0,mesh:C})}}const Ut=pv(a,128),Z={position:x.position.clone(),tangent:x.tangent.clone(),normal:x.normal.clone(),binormal:x.binormal.clone(),heading:gh(x.tangent)};return{id:i,meta:t,group:l,samples:a,totalLength:o,sampleAtDistance:X=>sn(a,o,X),sampleAtWorldPos:(X,at)=>fv(a,o,X,at),coins:L,boostPads:A,ramps:M,hazards:wt,checkpoints:w,props:f,minimapPoints:Ut,skyDome:u,sunPosition:h,startTransform:Z,resetCollectibles(){for(const X of L)X.collected=!1,X.respawnTimer=0,X.mesh.visible=!0;for(const X of w)X.triggered=!1;for(const X of wt)X.hit=!1,X.hitTimer=0,X.mesh.visible=!0;for(const X of A)X.cooldown=0},update(X,at){d.uTime.value=at,c.boostPad.offset.y-=X*1.45,S&&(c.water.offset.x=Math.sin(at*.14)*.35+at*.03,c.water.offset.y=at*.045);for(let j=0;j<B.length;j++){const J=B[j];if(J.coin.collected){J.coin.mesh.visible&&(J.coin.mesh.visible=!1);continue}J.coin.mesh.visible||(J.coin.mesh.visible=!0),J.coin.mesh.rotation.y=at*2.6+J.phase,J.coin.mesh.position.y=J.basePos.y+Math.sin(at*3.1+J.phase)*.24}for(let j=0;j<b.length;j++){const J=w[j];b[j].opacity=J.triggered?.06:.15+Math.sin(at*3.5+j)*.055}for(let j=0;j<m.length;j++){const J=m[j];J.mesh.rotation.z=J.baseRotZ+Math.sin(at*1.3+J.phase)*.035,J.mesh.rotation.x=J.baseRotX+Math.cos(at*1+J.phase)*.025}for(let j=0;j<_.length;j++){const J=_[j];J.mesh.position.y=J.baseY+Math.sin(at*1.6+J.phase)*.25,J.mesh.rotation.z=Math.sin(at*1.3+J.phase)*.05;const Rt=J.angle+at*J.speed*.12;J.mesh.position.x=J.centerX+Math.cos(Rt)*J.radius,J.mesh.position.z=J.centerZ+Math.sin(Rt)*J.radius,J.mesh.rotation.y=-Rt}p&&(p.rotation.y=at*.7);for(let j=0;j<g.length;j++){const J=g[j];J.mesh.position.x=J.basePos.x+Math.cos(at*J.speed*.2+J.phase)*J.orbitRadius,J.mesh.position.z=J.basePos.z+Math.sin(at*J.speed*.2+J.phase)*J.orbitRadius,J.mesh.position.y=J.basePos.y+Math.sin(at*.8+J.phase)*2.8,J.mesh.rotation.y=at*.12+J.phase}},dispose(){r.dispose(c)}}}function Yv(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(64,64,10,64,64,64);s.addColorStop(0,"rgba(8, 14, 24, 0.72)"),s.addColorStop(.55,"rgba(10, 18, 30, 0.42)"),s.addColorStop(.82,"rgba(10, 18, 30, 0.14)"),s.addColorStop(1,"rgba(10, 18, 30, 0)"),e.fillStyle=s,e.fillRect(0,0,128,128)}const n=new $l(t);return n.colorSpace=Ne,n.needsUpdate=!0,n}function ll(i,t){const e=new Qt,n=[],s=[],r=new be(.055,.42,4);r.rotateX(-Math.PI/2);for(let a=0;a<6;a++){const o=new U(r,i);o.position.set(t*(.04+a%3*.08),.06+a%2*.05,-.18-a*.12),o.rotation.set(a%3*.18-.12,t*(.18+a%3*.14),0),e.add(o),n.push(o),s.push(a*1.13)}return e.visible=!1,{group:e,shards:n,phases:s}}function qi(i,t,e=.09,n=.08,s=4){const r=new eh;r.moveTo(i[0][0],i[0][1]);for(let c=1;c<i.length;c++)r.lineTo(i[c][0],i[c][1]);r.closePath();const a=Math.max(.1,t-n*2),o=new Mo(r,{depth:a,bevelEnabled:!0,bevelSegments:s,steps:1,bevelSize:e,bevelThickness:n});return o.translate(0,0,-a/2),o.rotateY(-Math.PI/2),o.computeVertexNormals(),o}function Je(i,t,e,n,s,r,a,o){const c=new Gn(s,r,10,20,Math.PI);c.rotateY(Math.PI/2);const l=new U(c,a);l.position.set(t+o*.03,e+.02,n),l.scale.set(1.35,1.02,1.08),l.castShadow=!0,i.add(l)}function Co(i,t,e,n,s,r,a){const o=new Qt;o.position.set(t,e,n);const c=new U(new dt(.18,.035,.06),r);c.position.set(a*.06,-.02,0),c.rotation.z=a*.28,o.add(c);const l=new hi(.085,12,8);l.scale(1.55,.62,1.12);const h=new U(l,s);h.position.set(a*.16,.02,-.02),h.rotation.y=a*-.18,h.castShadow=!0,o.add(h);const u=new ri(.055,10);u.rotateY(Math.PI);const d=new U(u,r);d.position.set(a*.17,.02,-.1),o.add(d),i.add(o)}function vh(i,t,e,n,s,r,a){for(const o of[-1,1]){const c=new Qt;c.position.set(o*t,e,n),c.rotation.x=s,c.rotation.y=o*.12;const l=new U(new dt(.24,.03,.48),r);c.add(l);for(const h of[-.14,0,.14]){const u=new U(new dt(.22,.022,.035),a);u.position.set(0,.018,h),u.rotation.x=-.35,c.add(u)}i.add(c)}}function Ro(i,t,e,n,s){const r=new U(new dt(.14,.075,.06),n);r.position.set(0,t,e),i.add(r),s.push(r)}function _h(i,t,e,n,s,r){const a=new U(new dt(t,.2,.12),s);a.position.set(0,e,n),i.add(a);const o=new U(new dt(t*.92,.032,.15),r);o.position.set(0,e,n+.01),i.add(o)}function $v(i,t,e,n,s,r,a){const o=new Qt,c=new Qt;o.add(c);const l=a?1:-1,h=new ee(i,i,t,18);h.rotateZ(Math.PI/2);const u=new U(h,e);u.castShadow=!0,u.receiveShadow=!0,c.add(u);const d=i*.68,f=new ee(d,d,t+.012,16);f.rotateZ(Math.PI/2);const m=new U(f,n);c.add(m);const _=new ee(d*.86,d*.86,t+.016,14);_.rotateZ(Math.PI/2);const g=new U(_,e);c.add(g);const p=5,S=new dt(.055,d*.92,i*.14);for(let A=0;A<p;A++){const R=A/p*Math.PI*2,y=new U(S,n);y.position.set(l*(t*.44),Math.cos(R)*(d*.42),Math.sin(R)*(d*.42)),y.rotation.x=R,c.add(y)}const x=new ee(i*.2,i*.22,.06,10);x.rotateZ(Math.PI/2);const v=new U(x,s);v.position.x=l*(t*.48),c.add(v);const w=new dt(t*.35,i*.42,i*.24),b=new U(w,s);return b.position.set(l*(t*.15),i*.16,r?-i*.28:i*.28),o.add(b),{pivot:o,spin:c}}function Kv(i,t,e=1){const n=new Qt,s=new be(.18*e,1.35*e,10);s.rotateX(-Math.PI/2),s.translate(0,0,-.68*e);const r=new U(s,i);n.add(r);const a=new be(.1*e,.85*e,8);a.rotateX(-Math.PI/2),a.translate(0,0,-.42*e);const o=new U(a,t);return n.add(o),n.visible=!1,n}function Zv(i="#fff4c8",t=4.6,e=.72){const n=new be(e,t,14,1,!0);n.rotateX(-Math.PI/2),n.translate(0,0,t/2);const s=new se({color:i,transparent:!0,opacity:.085,depthWrite:!1,blending:an,side:Oe});return new U(n,s)}function Jv(i,t){const e=new $s({color:new Mt(i.primary),metalness:i.metallic,roughness:i.roughness,clearcoat:.92,clearcoatRoughness:.12,reflectivity:.9}),n=new $s({color:new Mt(i.secondary),metalness:Math.min(.65,i.metallic+.08),roughness:Math.max(.18,i.roughness+.04),clearcoat:.75,clearcoatRoughness:.18}),s=new xt({color:new Mt(t??i.accent),emissive:new Mt(t??i.accent),emissiveIntensity:.25,metalness:.35,roughness:.3}),r=new $s({color:new Mt(i.stripe),metalness:.18,roughness:.2,clearcoat:.85,clearcoatRoughness:.14}),a=new xt({color:new Mt(i.rim),metalness:.82,roughness:.22}),o=new $s({color:new Mt(i.glass),metalness:.25,roughness:.08,clearcoat:1,clearcoatRoughness:.05,reflectivity:1,transparent:!0,opacity:.88}),c=new xt({color:"#fff8de",emissive:"#fff0b8",emissiveIntensity:2,roughness:.1,metalness:.1}),l=new xt({color:"#ff2b3d",emissive:"#ff1e35",emissiveIntensity:1.3,roughness:.18}),h=new se({color:"#ff8a1e",transparent:!0,opacity:.78,blending:an,depthWrite:!1}),u=new se({color:"#c9fbff",transparent:!0,opacity:.95,blending:an,depthWrite:!1}),d=new se({color:"#ffcf5c",transparent:!0,opacity:.92,blending:an,depthWrite:!1}),f=new xt({color:"#1b222e",metalness:.32,roughness:.62}),m=new xt({color:"#1d2129",metalness:.05,roughness:.88}),_=new xt({color:"#dde5f0",metalness:.92,roughness:.16}),g=Yv(),p=new se({map:g,transparent:!0,depthWrite:!1,opacity:.88}),S=new se({color:new Mt(i.accent),transparent:!0,opacity:.18,blending:an,depthWrite:!1});return{mats:{primary:e,secondary:n,accent:s,stripe:r,rim:a,glass:o,headlight:c,brakeLight:l,nitroOuter:h,nitroInner:u,sparkMat:d},darkTrim:f,tire:m,chrome:_,shadow:p,underglow:S}}function jv(i,t,e,n){const s=[],r=qi([[-2.28,.24],[-2.34,.56],[-2.12,.84],[-1.18,.88],[.62,.81],[1.76,.64],[2.32,.42],[2.28,.22],[1.6,.18],[-1.7,.18]],2.04,.09,.08),a=new U(r,t.primary);a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new dt(2.14,.16,4.55),c=new U(o,e);c.position.set(0,.2,0),c.castShadow=!0,i.add(c);const l=new U(new dt(2.18,.08,.48),t.secondary);l.position.set(0,.22,2.2),i.add(l),_h(i,1.32,.36,2.31,e,t.accent),vh(i,.56,.72,1.38,.16,e,t.secondary),Je(i,1,.38,1.38,.43,.075,t.primary,1),Je(i,-1,.38,1.38,.43,.075,t.primary,-1),Je(i,1.03,.41,-1.36,.47,.088,t.primary,1),Je(i,-1.03,.41,-1.36,.47,.088,t.primary,-1);const h=new dt(.24,.4,1.48);for(const x of[-1,1]){const v=new U(h,t.primary);v.position.set(x*.99,.58,-1.32),v.rotation.z=x*-.16,v.castShadow=!0,i.add(v);const w=new U(new dt(.08,.2,.72),e);w.position.set(x*1.05,.48,-.35),i.add(w),Co(i,x*.94,.92,.48,t.secondary,e,x);const b=new U(new dt(.06,.08,2),t.accent);b.position.set(x*1.07,.27,0),i.add(b)}const u=qi([[-1.48,.8],[-.78,1.19],[.24,1.18],[.95,.79]],1.56,.06,.06),d=new U(u,t.glass);d.castShadow=!0,i.add(d);const f=new U(new dt(1.36,.075,1.14),t.primary);f.position.set(0,1.21,-.26),f.castShadow=!0,i.add(f);for(const x of[-.21,.21]){const v=new U(new dt(.22,.025,1.5),t.stripe);v.position.set(x,.75,1.54),v.rotation.x=.15,i.add(v);const w=new U(new dt(.22,.025,1.14),t.stripe);w.position.set(x,1.255,-.26),i.add(w);const b=new U(new dt(.22,.025,.85),t.stripe);b.position.set(x,.905,-1.78),b.rotation.x=-.05,i.add(b)}const m=new U(new dt(2.14,.065,.42),t.secondary);m.position.set(0,1.15,-2.06),m.rotation.x=.12,m.castShadow=!0,i.add(m);for(const x of[-1,1]){const v=new U(new dt(.06,.36,.2),e);v.position.set(x*.56,.98,-2.02),i.add(v);const w=new U(new dt(.05,.24,.52),t.accent);w.position.set(x*1.07,1.15,-2.06),i.add(w)}const _=new U(new dt(1.88,.2,.26),e);_.position.set(0,.28,-2.28),i.add(_);for(const x of[-.55,-.18,.18,.55]){const v=new U(new dt(.04,.18,.24),t.accent);v.position.set(x,.26,-2.38),i.add(v)}Ro(i,.28,-2.42,t.brakeLight,s);const g=new U(new dt(1.92,.1,.1),t.brakeLight);g.position.set(0,.68,-2.32),i.add(g),s.push(g);for(const x of[-1,1]){const v=new U(new dt(.46,.11,.18),t.headlight);v.position.set(x*.72,.54,2.24),v.rotation.y=x*-.16,i.add(v)}const p=[[-.52,.29,-2.42],[-.36,.29,-2.42],[.36,.29,-2.42],[.52,.29,-2.42]],S=new ee(.058,.068,.24,10);S.rotateX(Math.PI/2);for(const[x,v,w]of p){const b=new U(S,n);b.position.set(x,v,w+.08),i.add(b)}return{wheelPositions:[{x:1.03,y:.38,z:1.38,r:.38,w:.3,front:!0},{x:-1.03,y:.38,z:1.38,r:.38,w:.3,front:!0},{x:1.06,y:.41,z:-1.36,r:.41,w:.36,front:!1},{x:-1.06,y:.41,z:-1.36,r:.41,w:.36,front:!1}],exhaustCoords:[[-.44,.29,-2.44],[.44,.29,-2.44]],headlightCoords:[[.72,.54,2.3],[-.72,.54,2.3]],flameScale:1,brakeLights:s,shadowScale:[2.85,5.4]}}function Qv(i,t,e,n){const s=[],r=qi([[-2.12,.22],[-2.14,.72],[-1.92,.86],[-1.08,.86],[.58,.82],[1.82,.68],[2.16,.5],[2.16,.22],[-2.12,.22]],1.94,.07,.07),a=new U(r,t.primary);a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new U(new dt(2.12,.14,4.32),e);o.position.set(0,.18,.02),i.add(o);const c=new U(new dt(2.24,.07,.55),t.secondary);c.position.set(0,.18,2.12),i.add(c);const l=new U(new dt(.92,.05,.62),e);l.position.set(0,.77,1.28),l.rotation.x=.12,i.add(l),Je(i,.96,.37,1.24,.42,.082,t.secondary,1),Je(i,-.96,.37,1.24,.42,.082,t.secondary,-1),Je(i,.99,.39,-1.26,.45,.09,t.secondary,1),Je(i,-.99,.39,-1.26,.45,.09,t.secondary,-1);for(const v of[-1,1]){const w=new U(new dt(.22,.045,.34),t.accent);w.position.set(v*1.07,.34,1.98),w.rotation.z=v*.28,i.add(w);const b=new U(new dt(.1,.1,1.62),t.stripe);b.position.set(v*1.03,.26,-.02),i.add(b),Co(i,v*.91,.91,.48,t.accent,e,v)}const h=qi([[-1.38,.84],[-.58,1.22],[.34,1.21],[.88,.8]],1.54,.05,.05),u=new U(h,t.glass);u.castShadow=!0,i.add(u);const d=new U(new dt(1.38,.08,1.02),t.secondary);d.position.set(0,1.24,-.14),d.castShadow=!0,i.add(d);const f=new U(new dt(.32,.03,3.85),t.stripe);f.position.set(.38,.865,-.1),f.visible=!1,i.add(f);const m=new U(new dt(.36,.028,1.32),t.stripe);m.position.set(.38,.77,1.34),m.rotation.x=.12,i.add(m);const _=new U(new dt(.36,.028,1.02),t.stripe);_.position.set(.38,1.29,-.14),i.add(_);const g=new U(new dt(1.88,.14,.24),t.accent);g.position.set(0,.9,-2.02),g.rotation.x=-.38,i.add(g);const p=new U(new dt(2.18,.07,.38),t.secondary);p.position.set(0,1.32,-1.96),p.rotation.x=.14,p.castShadow=!0,i.add(p);for(const v of[-1,1]){const w=new U(new dt(.055,.5,.22),e);w.position.set(v*.62,1.07,-1.94),i.add(w);const b=new U(new dt(.05,.3,.5),t.accent);b.position.set(v*1.09,1.32,-1.96),i.add(b)}for(const v of[-.66,-.38,.38,.66]){const w=new U(new dt(.22,.14,.1),t.brakeLight);w.position.set(v,.66,-2.16),i.add(w),s.push(w)}for(const v of[-1,1]){const w=new U(new dt(.5,.13,.14),t.headlight);w.position.set(v*.64,.56,2.13),i.add(w)}_h(i,1.18,.34,2.16,e,t.accent),Ro(i,.26,-2.18,t.brakeLight,s);const S=[[-.58,.28,-2.28],[.58,.28,-2.28]],x=new ee(.085,.092,.28,12);x.rotateX(Math.PI/2);for(const[v,w,b]of S){const A=new U(x,n);A.position.set(v,w,b+.08),A.rotation.y=v<0?-.14:.14,i.add(A)}return{wheelPositions:[{x:1,y:.37,z:1.24,r:.37,w:.3,front:!0},{x:-1,y:.37,z:1.24,r:.37,w:.3,front:!0},{x:1.03,y:.39,z:-1.26,r:.39,w:.34,front:!1},{x:-1.03,y:.39,z:-1.26,r:.39,w:.34,front:!1}],exhaustCoords:S,headlightCoords:[[.64,.56,2.18],[-.64,.56,2.18]],flameScale:1.05,brakeLights:s,shadowScale:[2.75,5.05]}}function t_(i,t,e,n){const s=[],r=qi([[-2.42,.24],[-2.46,.54],[-2.14,.72],[-.95,.76],[.52,.68],[1.92,.44],[2.48,.28],[2.44,.18],[-2.38,.18]],2.18,.08,.08),a=new U(r,t.primary);a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new U(new dt(2.34,.1,4.9),e);o.position.set(0,.17,0),i.add(o),Je(i,1.02,.37,1.48,.43,.08,t.primary,1),Je(i,-1.02,.37,1.48,.43,.08,t.primary,-1),Je(i,1.09,.43,-1.44,.49,.095,t.secondary,1),Je(i,-1.09,.43,-1.44,.49,.095,t.secondary,-1),vh(i,.48,.56,1.56,.22,e,t.accent),Ro(i,.26,-2.54,t.brakeLight,s);for(const p of[-1,1]){const S=new U(new dt(.4,.34,2.05),t.secondary);S.position.set(p*.99,.46,-.58),S.rotation.z=p*-.2,S.castShadow=!0,i.add(S);const x=new U(new dt(.08,.16,1.5),t.accent);x.position.set(p*1.18,.32,-.18),i.add(x);const v=new U(new dt(.14,.28,.58),e);v.position.set(p*1.04,.54,-.45),i.add(v),Co(i,p*.95,.78,.62,t.secondary,e,p);const w=new U(new dt(.16,.03,1.68),t.stripe);w.position.set(p*.42,.62,1.45),w.rotation.x=.17,w.rotation.y=p*.08,i.add(w)}const c=qi([[-1.35,.72],[-.55,1.04],[.35,1],[1.22,.6]],1.34,.06,.06),l=new U(c,t.glass);l.castShadow=!0,i.add(l);const h=new U(new dt(.08,.34,1.58),t.secondary);h.position.set(0,.92,-1.48),h.rotation.x=-.09,i.add(h);const u=new U(new dt(.1,.04,1.55),t.accent);u.position.set(0,1.08,-1.48),u.rotation.x=-.09,i.add(u);const d=new U(new dt(2.38,.06,.38),t.secondary);d.position.set(0,1.02,-2.26),d.rotation.x=.09,d.castShadow=!0,i.add(d);const f=new U(new dt(2.42,.06,.32),t.primary);f.position.set(0,1.24,-2.38),f.rotation.x=.2,f.castShadow=!0,i.add(f);for(const p of[-1,1]){const S=new U(new dt(.06,.56,.62),t.accent);S.position.set(p*1.2,1.04,-2.28),i.add(S);const x=new U(new dt(.06,.36,.26),e);x.position.set(p*.44,.84,-2.22),i.add(x)}const m=new U(new dt(2.14,.24,.3),e);m.position.set(0,.26,-2.42),i.add(m);for(const p of[-.78,-.52,-.26,.26,.52,.78]){const S=new U(new dt(.045,.22,.32),t.accent);S.position.set(p,.26,-2.5),i.add(S)}for(const p of[-1,1]){const S=new U(new dt(.76,.08,.1),t.brakeLight);S.position.set(p*.68,.6,-2.45),S.rotation.z=p*-.09,i.add(S),s.push(S)}for(const p of[-1,1]){const S=new U(new dt(.58,.075,.22),t.headlight);S.position.set(p*.78,.44,2.34),S.rotation.y=p*-.28,i.add(S)}const _=[[-.22,.42,-2.5],[0,.46,-2.52],[.22,.42,-2.5]],g=new ee(.064,.072,.26,10);g.rotateX(Math.PI/2);for(const[p,S,x]of _){const v=new U(g,n);v.position.set(p,S,x+.08),i.add(v)}return{wheelPositions:[{x:1.07,y:.37,z:1.48,r:.37,w:.32,front:!0},{x:-1.07,y:.37,z:1.48,r:.37,w:.32,front:!0},{x:1.14,y:.43,z:-1.44,r:.43,w:.44,front:!1},{x:-1.14,y:.43,z:-1.44,r:.43,w:.44,front:!1}],exhaustCoords:_,headlightCoords:[[.78,.44,2.42],[-.78,.44,2.42]],flameScale:1.22,brakeLights:s,shadowScale:[3,5.75]}}function io(i,t,e){const s=Wi[i].bodyStyle,r=e?.isPlayer??!1,a=new Qt;a.name=`car-${i}`;const o=new Qt;o.name="bodyGroup",a.add(o);const{mats:c,darkTrim:l,tire:h,chrome:u,shadow:d,underglow:f}=Jv(t,e?.rivalAccent);let m;s==="coupe"?m=Qv(o,c,l,u):s==="hyper"?m=t_(o,c,l,u):m=jv(o,c,l,u);const _=new ze(m.shadowScale[0],m.shadowScale[1]);_.rotateX(-Math.PI/2);const g=new U(_,d);g.position.y=.03,a.add(g);let p=null;if(r){const et=new ze(m.shadowScale[0]*.72,m.shadowScale[1]*.74);et.rotateX(-Math.PI/2),p=new U(et,f),p.position.y=.04,a.add(p)}const S=[],x=[],v=[];for(const et of m.wheelPositions){const ft=et.x>0,{pivot:wt,spin:Ut}=$v(et.r,et.w,h,c.rim,c.accent,et.front,ft);wt.position.set(et.x,et.y,et.z),a.add(wt),S.push(Ut),v.push(et.r),et.front&&x.push(wt)}const w=[],b=[];for(const[et,ft,wt]of m.exhaustCoords){const Ut=new Se;Ut.position.set(et,ft,wt),o.add(Ut),w.push(Ut);const Z=Kv(c.nitroOuter,c.nitroInner,m.flameScale);Ut.add(Z),b.push(Z)}const A=[];for(const[et,ft,wt]of m.headlightCoords){const Ut=Zv("#fff4cc",r?4.8:3.2,r?.76:.56);Ut.position.set(et,ft,wt),o.add(Ut),A.push(Ut)}const R=m.wheelPositions[2].z-.16,y=m.wheelPositions[2].x,M=ll(c.sparkMat,1);M.group.position.set(y,.08,R),a.add(M.group);const L=ll(c.sparkMat,-1);L.group.position.set(-y,.08,R),a.add(L.group);let B=0,k=0,O=0,W=0,G=0;const K=et=>{const ft=Math.min(.05,Math.max(.001,et.dt??.016)),wt=et.speed??0,Ut=Math.max(1,et.maxSpeed??78),Z=et.steer??0,X=et.throttle??0,at=et.brake??0,j=!!et.isDrifting,J=et.driftDir??0,Rt=et.driftCharge??0,pt=!!et.nitroActive,Bt=!!et.isAirborne,H=et.invulnTimer??0,I=et.elapsed??0,C=Math.min(1.6,Math.abs(wt)/Ut),mt=v[0]||.38;G+=wt/mt*ft;for(const V of S)V.rotation.x=G;const rt=-Z*.42;W+=(rt-W)*Math.min(1,ft*14);for(const V of x)V.rotation.y=W;const lt=-(j?J*.85+Z*.3:Z)*(.045+C*.055),Nt=pt?-.055:at>.1?.048*at:X>.1?-.028*X:0,vt=Bt?.06:Math.sin(I*(12+C*18))*.008*C,P=Math.min(1,ft*10);if(B+=(lt-B)*P,k+=(Nt-k)*P,O+=(vt-O)*P,o.rotation.z=B,o.rotation.x=k,o.position.y=O,Bt?(d.opacity=.35,g.scale.setScalar(1.18)):(d.opacity=.86,g.scale.setScalar(1)),c.brakeLight.emissiveIntensity=at>.1?3.8:pt?2.1:1.2,pt){const V=.92+Math.sin(I*58)*.24+Math.cos(I*37)*.14;for(const Q of b)Q.visible=!0,Q.scale.set(.95+(V-.9)*.35,.95+(V-.9)*.35,V*1.45)}else if(X>.3&&wt>Ut*.88){const V=Math.sin(I*44)>.55;for(const Q of b)Q.visible=V,Q.scale.set(.55,.55,.48)}else for(const V of b)V.visible=!1;const T=j&&!Bt&&Math.abs(wt)>14;if(M.group.visible=T,L.group.visible=T,T){Rt>=1.25?c.sparkMat.color.set("#5cf2ff"):Rt>=.55?c.sparkMat.color.set("#ff9933"):c.sparkMat.color.set("#ffe46b");const V=Q=>{for(let it=0;it<Q.shards.length;it++){const nt=(I*18+Q.phases[it])%1,Pt=Q.shards[it],gt=.65+(1-nt)*1.25;Pt.scale.set(gt,gt,.8+nt*1.8),Pt.position.z=-.15-nt*(.8+Rt*.6),Pt.position.y=.04+Math.sin(nt*Math.PI)*.24}};V(M),V(L)}if(H>0){const V=Math.floor(H*14)%2===0;o.visible=V}else o.visible=!0;p&&(f.opacity=pt?.36:j?.26:.14)},Y=et=>{c.primary.color.set(et.primary),c.primary.metalness=et.metallic,c.primary.roughness=et.roughness,c.secondary.color.set(et.secondary),c.secondary.metalness=Math.min(.65,et.metallic+.08),c.secondary.roughness=Math.max(.18,et.roughness+.04),c.accent.color.set(et.accent),c.accent.emissive.set(et.accent),c.stripe.color.set(et.stripe),c.rim.color.set(et.rim),c.glass.color.set(et.glass),f.color.set(et.accent)},ot=()=>{const et=new Set,ft=new Set;a.traverse(wt=>{if(wt instanceof U){wt.geometry&&!et.has(wt.geometry)&&(et.add(wt.geometry),wt.geometry.dispose());const Ut=wt.material;if(Array.isArray(Ut))for(const Z of Ut)ft.has(Z)||(ft.add(Z),Z.dispose());else Ut&&!ft.has(Ut)&&(ft.add(Ut),Ut===d&&d.map&&d.map.dispose(),Ut.dispose())}})};return{root:a,bodyGroup:o,wheels:S,frontWheelPivots:x,nitroFlames:b,brakeLights:m.brakeLights,driftSparksLeft:M.group,driftSparksRight:L.group,exhaustAnchors:w,headlightCones:A,updateVisuals:K,applyPaint:Y,dispose:ot}}const so=new WeakMap;function e_(i){let t=so.get(i);return t||(t={driftTurboTimer:0,driftTurboStrength:0,airTime:0,lateralVel:0,wrongWayTimer:0,prevNitroActive:!1,prevWrongWay:!1,boostCooldowns:new WeakMap,rampCooldowns:new WeakMap,hazardCooldowns:new WeakMap,coinOrigins:new WeakMap},so.set(i,t)),t}function hl(i,t){return t<=0?0:(i%t+t)%t}function is(i,t,e){let n=t-i;const s=e*.5;for(;n>s;)n-=e;for(;n<-s;)n+=e;return n}function n_(i){const t=Kt.speedTierThresholds;let e=0;for(let n=1;n<t.length;n++)i>=t[n]&&(e=n);return e}function De(i,t,e){return i<t?t:i>e?e:i}function ul(i,t){const e=t.sampleAtDistance(0),s={distance:0,lateral:0,speed:0,heading:Math.atan2(e.tangent.x,e.tangent.z),slipAngle:0,verticalPos:0,verticalVel:0,isAirborne:!1,isDrifting:!1,driftDir:0,driftCharge:0,nitro:i.nitroCapacity*.55,maxNitro:i.nitroCapacity,nitroActive:!1,hull:i.hullMax,maxHull:i.hullMax,invulnTimer:0,coinsRun:0,combo:1,comboTimer:0,speedTier:0,lap:1,totalLaps:t.meta.laps,checkpointIndex:0,checkpointTimer:t.meta.initialCheckpointTime,rank:Kt.rivalCount+1,raceTime:0,bestLapTime:null,currentLapStart:0,wrongWay:!1,finished:!1,finishReason:null,finishTime:null,distanceTraveled:0};return so.set(s,{driftTurboTimer:0,driftTurboStrength:0,airTime:0,lateralVel:0,wrongWayTimer:0,prevNitroActive:!1,prevWrongWay:!1,boostCooldowns:new WeakMap,rampCooldowns:new WeakMap,hazardCooldowns:new WeakMap,coinOrigins:new WeakMap}),s}function i_(i,t,e,n,s,r){const a=De(s,.001,.05),o=n.totalLength,c=e_(i),l=[],h=[],u=[],d=[],f=[];let m=!1,_=0;i.maxNitro=e.nitroCapacity,i.maxHull=e.hullMax,i.nitro>i.maxNitro&&(i.nitro=i.maxNitro);const g=new D,p=new D(0,0,1),S=(H=n.sampleAtDistance(i.distance))=>(g.copy(H.position).addScaledVector(H.binormal,i.lateral).addScaledVector(H.normal,i.verticalPos),p.copy(H.tangent).normalize(),i.heading=Math.atan2(H.tangent.x,H.tangent.z),H);if(i.finished)return i.speed*=Math.max(0,1-a*1.9),i.isDrifting=!1,i.nitroActive=!1,i.slipAngle*=Math.max(0,1-a*5),i.distance=hl(i.distance+i.speed*a,o),i.isAirborne&&(i.verticalVel-=Kt.gravity*a,i.verticalPos+=i.verticalVel*a,i.verticalPos<=0&&(i.verticalPos=0,i.verticalVel=0,i.isAirborne=!1)),S(),{events:l,coinPickups:h,hitHazards:u,hitBoostPads:d,hitRamps:f,crashed:!1,coinsSpilled:0,worldPos:g,speedKmh:Math.abs(i.speed)*Kt.speedToKmh,forwardDir:p};i.raceTime+=a,i.checkpointTimer=Math.max(0,i.checkpointTimer-a),i.invulnTimer>0&&(i.invulnTimer=Math.max(0,i.invulnTimer-a)),i.comboTimer>0&&(i.comboTimer=Math.max(0,i.comboTimer-a),i.comboTimer<=0&&(i.combo=1)),c.driftTurboTimer>0&&(c.driftTurboTimer=Math.max(0,c.driftTurboTimer-a),c.driftTurboTimer<=0&&(c.driftTurboStrength=0));const x=i.distance,v=n.sampleAtDistance(i.distance),w=v.width*.5,b=De(t.steer,-1,1),A=De(t.throttle,0,1),R=De(t.brake,0,1);i.speedTier=n_(i.coinsRun);const y=1+i.speedTier*Kt.speedTierBonus,M=t.nitro&&i.nitro>1.2&&!i.wrongWay;if(i.nitroActive=M,i.nitroActive){const H=i.maxNitro/Math.max(1.2,e.nitroDuration);i.nitro=Math.max(0,i.nitro-H*a),c.prevNitroActive||l.push({type:"nitro-start",intensity:1})}c.prevNitroActive=i.nitroActive;const L=Math.abs(i.lateral)-w,B=!i.isAirborne&&L>.65,k=!i.isAirborne&&i.speed>20;if(t.drift&&k)if(!i.isDrifting)Math.abs(b)>.1&&(i.isDrifting=!0,i.driftDir=Math.sign(b),i.driftCharge=0);else{const H=b*i.driftDir>0?1.28:b*i.driftDir<-.2?.62:.92,I=De(i.speed/Math.max(1,e.topSpeed),.55,1.2),C=.85+(e.driftGrip-.85)*1.15;i.driftCharge=Math.min(2,i.driftCharge+a*H*I*C)}else i.isDrifting&&(i.driftCharge>=Kt.driftChargeTier2?(c.driftTurboTimer=Kt.driftTurboDurationTier2,c.driftTurboStrength=Kt.driftTurboBoostTier2,i.speed=Math.max(i.speed,i.speed+10),i.nitro=Math.min(i.maxNitro,i.nitro+18),l.push({type:"drift-turbo",label:"SUPER DRIFT",value:2,intensity:1})):i.driftCharge>=Kt.driftChargeTier1&&(c.driftTurboTimer=Kt.driftTurboDurationTier1,c.driftTurboStrength=Kt.driftTurboBoostTier1,i.speed=Math.max(i.speed,i.speed+6),i.nitro=Math.min(i.maxNitro,i.nitro+9),l.push({type:"drift-turbo",label:"DRIFT BOOST",value:1,intensity:.65})),i.isDrifting=!1,i.driftDir=0,i.driftCharge=0);let O=e.topSpeed*y;if(i.nitroActive&&(O+=e.nitroPower),c.driftTurboTimer>0&&(O+=c.driftTurboStrength*.82),B&&(O*=Math.max(Kt.offroadSpeedCapRatio,1-L*.14)),i.isDrifting&&(O*=.96),i.nitroActive){const H=e.acceleration*1.95+c.driftTurboStrength*1.2;i.speed+=H*a}else if(A>.01){const H=i.speed<28?1.48:i.speed<50?1.18:1,I=(e.acceleration*H+c.driftTurboStrength*.95)*A;i.speed<O?i.speed=Math.min(O+18,i.speed+I*a):i.speed-=(i.speed-O)*Math.min(1,a*1.65)}else if(R>.01)i.speed>.5?i.speed=Math.max(-14,i.speed-56*R*a):i.speed=Math.max(-16,i.speed-22*R*a);else{const H=i.isAirborne?.25:B?2.4:.78;i.speed*=Math.max(0,1-H*a),Math.abs(i.speed)<.05&&(i.speed=0)}R>.01&&A>.01&&i.speed>0&&(i.speed=Math.max(0,i.speed-24*R*a));const W=e.topSpeed*y+e.nitroPower+26;i.speed=De(i.speed,-16,W);const G=De(Math.abs(i.speed)/Math.max(1,e.topSpeed),0,1.35),K=(.38+.62*Math.min(1,G*1.2))*(i.isAirborne?.42:1),Y=11.4*e.handling*K;let ot=0,et=0;i.isDrifting?(ot=(i.driftDir*.72+b*.68)*Y*.92*De(e.driftGrip,.8,1.2),et=i.driftDir*(.28+De(i.driftCharge,0,1.4)*.1)+b*.14):(ot=b*Y,et=b*.08*G);const ft=De(-v.curvature*i.speed*i.speed*.016,-9,9),wt=Math.abs(b)<.08?.45:.65,Ut=i.isAirborne?0:ft*wt,Z=i.isAirborne?2.2:i.isDrifting?6.8:9.5;c.lateralVel+=(ot-c.lateralVel)*Math.min(1,a*Z),i.lateral+=(c.lateralVel+Ut)*a,i.slipAngle+=(et-i.slipAngle)*Math.min(1,a*(i.isDrifting?8:10));const X=w+1.85,at=H=>{if(i.invulnTimer>0)return!1;i.hull=Math.max(0,i.hull-1);const I=Math.min(i.coinsRun,Kt.crashCoinSpillCount);return i.coinsRun-=I,_+=I,i.combo=1,i.comboTimer=0,i.speed*=.62,i.invulnTimer=Kt.invulnDuration,c.driftTurboTimer=0,c.driftTurboStrength=0,i.isDrifting=!1,i.driftCharge=0,m=!0,l.push({type:"crash",label:I>0?`-${I} COINS`:"IMPACT",value:I,intensity:1,worldPos:H}),i.hull<=0&&(i.finished=!0,i.finishReason="wrecked",i.finishTime=i.raceTime),!0};if(Math.abs(i.lateral)>X){const H=Math.sign(i.lateral),I=Math.abs(c.lateralVel);i.lateral=H*X,c.lateralVel=-H*Math.max(3,I*.35),I>22&&i.speed>58&&!i.isDrifting&&i.invulnTimer<=0?(S(v),at({x:g.x,y:g.y,z:g.z})):i.speed*=Math.max(.84,1-a*2.2)}const j=Math.cos(De(i.slipAngle,-.45,.45)*.55),J=i.speed*j*a;i.distance=hl(i.distance+J,o),J>0&&(i.distanceTraveled+=J),i.isAirborne&&(c.airTime+=a,i.verticalVel-=Kt.gravity*a,i.verticalPos+=i.verticalVel*a,i.verticalPos<=0&&(i.verticalPos=0,i.verticalVel=0,i.isAirborne=!1,c.airTime>=Kt.bigAirMinDuration&&(i.nitro=Math.min(i.maxNitro,i.nitro+Kt.bigAirNitroGain),i.coinsRun+=Kt.bigAirCoinBonus,i.speed=Math.min(W,i.speed+8),l.push({type:"big-air",label:"BIG AIR",value:Kt.bigAirCoinBonus,intensity:De(c.airTime/1.1,.6,1)})),c.airTime=0)),S();const Rt=i.speed<-3.5;Rt?(c.wrongWayTimer+=a,i.wrongWay=!0,(!c.prevWrongWay||c.wrongWayTimer>1.8)&&(c.wrongWayTimer=0,l.push({type:"wrong-way",label:"WRONG WAY"}))):(i.wrongWay=!1,c.wrongWayTimer=0),c.prevWrongWay=Rt;const pt=Math.max(3.4,e.magnetRadius),Bt=Math.max(2.9,pt*.68);for(let H=0;H<n.coins.length;H++){const I=n.coins[H];if(I.collected)continue;const C=is(i.distance,I.distance,o);if(Math.abs(C)>pt+2)continue;const mt=i.lateral-I.lateral,rt=I.height-.55,bt=i.verticalPos-rt,lt=Math.sqrt(C*C+mt*mt+bt*bt*.45);if(lt<=Bt){const Nt=c.coinOrigins.get(I);Nt&&(I.mesh.position.copy(Nt),c.coinOrigins.delete(I)),I.collected=!0,I.respawnTimer=14,I.mesh.visible=!1,i.combo=Math.min(Kt.maxCombo,i.combo+1),i.comboTimer=Kt.comboDuration;const vt=Math.round(I.value*(1+(i.combo-1)*.1));i.coinsRun+=vt,i.nitro=Math.min(i.maxNitro,i.nitro+5.5),h.push(I),l.push({type:"coin",value:vt,intensity:De(i.combo/Kt.maxCombo,.25,1),worldPos:{x:g.x,y:g.y+.8,z:g.z}})}else if(lt<=pt){c.coinOrigins.has(I)||c.coinOrigins.set(I,I.mesh.position.clone());const Nt=De(Kt.magnetPullSpeed*a/Math.max(.5,lt),0,.55);I.mesh.position.lerp(g,Nt)}}for(let H=0;H<n.boostPads.length;H++){const I=n.boostPads[H],C=c.boostCooldowns.get(I)??0;if(C>0){c.boostCooldowns.set(I,Math.max(0,C-a));continue}if(i.isAirborne)continue;const mt=Math.abs(is(i.distance,I.distance,o)),rt=Math.abs(i.lateral-I.lateral);mt<=I.length*.5+1.1&&rt<=I.width*.5+.9&&(c.boostCooldowns.set(I,.85),I.cooldown=.85,i.speed=Math.min(W,Math.max(i.speed+11,e.topSpeed*y+I.boostSpeed)),i.nitro=Math.min(i.maxNitro,i.nitro+I.nitroGain),c.driftTurboTimer=Math.max(c.driftTurboTimer,.65),c.driftTurboStrength=Math.max(c.driftTurboStrength,I.boostSpeed*.65),d.push(I),l.push({type:"boost-pad",label:"BOOST!",value:I.nitroGain,intensity:.95}))}for(let H=0;H<n.ramps.length;H++){const I=n.ramps[H],C=c.rampCooldowns.get(I)??0;if(C>0){c.rampCooldowns.set(I,Math.max(0,C-a));continue}if(i.isAirborne)continue;const mt=Math.abs(is(i.distance,I.distance,o)),rt=Math.abs(i.lateral-I.lateral);if(mt<=I.length*.5+1&&rt<=I.width*.5+.95&&i.speed>18){c.rampCooldowns.set(I,1),i.isAirborne=!0,c.airTime=0,i.verticalPos=Math.max(i.verticalPos,.45);const bt=De(i.speed/65,.75,1.35);i.verticalVel=Math.max(14.5,I.launchSpeed*.4*bt),i.speed=Math.min(W,i.speed+5),i.isDrifting=!1,i.driftCharge=0,f.push(I)}}if(!i.isAirborne&&!i.finished)for(let H=0;H<n.hazards.length;H++){const I=n.hazards[H],C=c.hazardCooldowns.get(I)??0;if(C>0){c.hazardCooldowns.set(I,Math.max(0,C-a));continue}I.hit||Math.abs(is(i.distance,I.distance,o))>I.radius+2.2||Math.abs(i.lateral-I.lateral)>I.radius+1.15||i.verticalPos>I.height+.25||(c.hazardCooldowns.set(I,2.2),I.hit=!0,I.hitTimer=2.4,u.push(I),I.kind==="cone"?(i.speed*=.93,I.mesh.visible=!1):(I.mesh.visible=!1,at({x:g.x,y:g.y+.5,z:g.z})))}if(J>0&&!i.finished){const H=Math.max(n.meta.initialCheckpointTime+6,n.meta.checkpointTimeBonus*2.5);for(let I=0;I<n.checkpoints.length;I++){const C=n.checkpoints[I];if(C.triggered)continue;const mt=is(x,C.distance,o);mt>=0&&mt<=J+.8&&(C.triggered=!0,i.checkpointIndex=C.index+1,i.checkpointTimer=Math.min(H,i.checkpointTimer+C.timeBonus),l.push({type:"checkpoint",label:`+${Math.round(C.timeBonus)}s`,value:C.timeBonus,intensity:.75}))}}if(J>0&&x>o*.75&&i.distance<o*.25&&!i.finished){const H=i.raceTime-i.currentLapStart;if(H>5){(i.bestLapTime===null||H<i.bestLapTime)&&(i.bestLapTime=H),i.currentLapStart=i.raceTime,i.lap+=1,i.checkpointIndex=0;for(const I of n.checkpoints)I.triggered=!1;i.lap>i.totalLaps?(i.lap=i.totalLaps,i.finished=!0,i.finishReason="finished",i.finishTime=i.raceTime):i.lap===i.totalLaps?l.push({type:"final-lap",label:"FINAL LAP",value:i.lap,intensity:1}):l.push({type:"lap",label:`LAP ${i.lap}`,value:i.lap,intensity:.85})}}return!i.finished&&i.checkpointTimer<=0&&(i.checkpointTimer=0,i.finished=!0,i.finishReason="timeout",i.finishTime=i.raceTime),{events:l,coinPickups:h,hitHazards:u,hitBoostPads:d,hitRamps:f,crashed:m,coinsSpilled:_,worldPos:g,speedKmh:Math.max(0,Math.abs(i.speed))*Kt.speedToKmh,forwardDir:p}}const Po=new WeakMap,la=new D;function s_(i){switch(i){case"coupe":return"apex-coupe";case"hyper":return"hyperion-v12";default:return"solaris-gt"}}function xh(i,t){return t<=0?0:(i%t+t)%t}function or(i,t,e){let n=t-i;const s=e*.5;for(;n>s;)n-=e;for(;n<-s;)n+=e;return n}function Be(i,t,e){return i<t?t:i>e?e:i}function Mh(i,t,e=0){const n=t.sampleAtDistance(i.distance);la.copy(n.position).addScaledVector(n.binormal,i.lateral),i.carMesh.position.copy(la);const s=Math.atan2(n.tangent.x,n.tangent.z);i.carMesh.rotation.order="YXZ",i.carMesh.rotation.y=s-e;const r=Math.hypot(n.tangent.x,n.tangent.z)||1;return i.carMesh.rotation.x=-Math.atan2(n.tangent.y,r),i.carMesh.rotation.z=n.bank,la}function r_(i,t){const e=[],n=new Map;for(let s=0;s<i.length;s++){const r=i[s],a=s_(r.bodyStyle),o={id:`rival-${r.id}`,name:r.name,primary:r.color,secondary:r.secondaryColor,accent:r.accentColor,stripe:r.secondaryColor,rim:"#eef4ff",glass:"#142438",metallic:.42,roughness:.22,previewCss:r.color},c=io(a,o,{isPlayer:!1,rivalAccent:r.accentColor});c.root.name=`rival-${r.id}`,n.set(r.id,c);const l=Math.floor((i.length-1-s)/2),h=s%2===0?-1:1,u=xh(9+l*8.5+(h>0?2.5:0),t.totalLength),d=t.sampleAtDistance(u),f=Math.max(2.2,d.width*.5-2.6),m=Be(h*3.1,-f,f),_={id:r.id,name:r.name,color:r.color,distance:u,lateral:m,speed:0,lap:1,progress:u,rank:s+1,carMesh:c.root,hitCooldown:0,laneTarget:m,aggression:r.aggression};Po.set(_,{rig:c,baseSpeedFactor:r.baseSpeedFactor,lateralVel:0,steerVisual:0,nitroTimer:0,nitroCooldown:4+s*1.9,laneDecisionTimer:.4+s%4*.25,bobPhase:s*1.37}),Mh(_,t),e.push(_)}return{rivals:e,rigs:n}}function a_(i,t,e,n,s){const r=Be(n,.001,.05),a=e.totalLength,o=[],c=(t.lap-1)*a+t.distance,l=76;for(let h=0;h<i.length;h++){const u=i[h],d=Po.get(u);if(!d)continue;u.hitCooldown>0&&(u.hitCooldown=Math.max(0,u.hitCooldown-r));const f=u.distance,m=e.sampleAtDistance(u.distance),_=Math.max(2.2,m.width*.5-2.4);if(d.laneDecisionTimer-=r,d.laneDecisionTimer<=0){d.laneDecisionTimer=.45+(1-u.aggression)*.45;let O=Math.sin(s*.35+d.bobPhase)*(_*.62);for(let W=0;W<e.hazards.length;W++){const G=e.hazards[W];if(G.hit)continue;const K=or(u.distance,G.distance,a);if(K>4&&K<42&&Math.abs(O-G.lateral)<G.radius+2.4){O=G.lateral>0?Math.max(-_,G.lateral-4.4):Math.min(_,G.lateral+4.4);break}}for(let W=0;W<i.length;W++){if(h===W)continue;const G=i[W],K=or(u.distance,G.distance,a);K>3&&K<18&&Math.abs(O-G.lateral)<2.8&&(O=G.lateral>0?Math.max(-_,G.lateral-3.6):Math.min(_,G.lateral+3.6))}u.laneTarget=Be(O,-_,_)}const p=(u.lap-1)*a+u.distance-c;let S=1;p>110?S=Be(1-(p-110)/280*.11,.89,1):p<-85&&(S=Be(1+(-p-85)/260*.12,1,1.12));const x=Math.abs(m.curvature),v=Be(1-x*12.5,.72,1);d.nitroCooldown-=r,d.nitroTimer>0?d.nitroTimer=Math.max(0,d.nitroTimer-r):d.nitroCooldown<=0&&x<.012&&!t.finished&&(d.nitroTimer=1.1+u.aggression*.7,d.nitroCooldown=8.5+(1-u.aggression)*5);const w=d.nitroTimer>0?11.5:0,b=l*d.baseSpeedFactor*S*v+w,A=u.speed,R=b>u.speed?26+u.aggression*8:34,y=b-u.speed;u.speed+=Be(y,-R*r,R*r);const M=u.laneTarget-u.lateral,L=Be(M*2.8,-8.5,8.5);d.lateralVel+=(L-d.lateralVel)*Math.min(1,r*6),u.lateral=Be(u.lateral+d.lateralVel*r,-_,_),u.distance=xh(u.distance+u.speed*r,a),f>a*.75&&u.distance<a*.25&&(u.lap+=1),u.progress=(u.lap-1)*a+u.distance;for(let O=h+1;O<i.length;O++){const W=i[O],G=or(u.distance,W.distance,a),K=u.lateral-W.lateral;if(Math.abs(G)<4.8&&Math.abs(K)<2.55){const Y=K>=0?1:-1,ot=(2.55-Math.abs(K))*.5;u.lateral=Be(u.lateral+Y*ot,-_,_),W.lateral=Be(W.lateral-Y*ot,-_,_)}}if(!t.isAirborne&&u.hitCooldown<=0&&!t.finished){const O=or(t.distance,u.distance,a),W=t.lateral-u.lateral;if(Math.abs(O)<4.4&&Math.abs(W)<2.38){u.hitCooldown=.45;const G=Math.abs(W)>.08?Math.sign(W):t.lateral>0?-1:1,K=2.48-Math.abs(W)+.55,Y=Math.abs(t.speed-u.speed)+Math.abs(d.lateralVel)*.5,ot=Y>26&&t.speed>40&&t.invulnTimer<=0;t.lateral+=G*K*.55,u.lateral=Be(u.lateral-G*K*.45,-_,_),O>.6&&t.speed>u.speed?(u.speed=Math.min(92,u.speed+4.5),t.speed*=.92):t.speed*=.96,o.push({rivalId:u.id,rivalName:u.name,pushLateral:G*K,impactSpeed:Y,hardHit:ot})}}const B=Be(d.lateralVel/7.5+m.curvature*14,-1,1);d.steerVisual+=(B-d.steerVisual)*Math.min(1,r*10);const k=Be(d.steerVisual*x*4.5,-.2,.2);Mh(u,e,k),d.rig.updateVisuals({speed:u.speed,maxSpeed:l,steer:d.steerVisual,throttle:u.speed>=A-.1?1:0,brake:u.speed<A-.6?.85:0,isDrifting:x>.022&&u.speed>36,driftDir:Math.sign(d.steerVisual),driftCharge:x>.022?.7:0,nitroActive:d.nitroTimer>0,isAirborne:!1,invulnTimer:0,dt:r,elapsed:s})}return{collisions:o}}function dl(i,t,e){const s=[{progress:(i.lap-1)*e+i.distance,assign:r=>{i.rank=r}}];for(let r=0;r<t.length;r++){const a=t[r];a.progress=(a.lap-1)*e+a.distance,s.push({progress:a.progress,assign:o=>{a.rank=o}})}s.sort((r,a)=>a.progress-r.progress);for(let r=0;r<s.length;r++)s[r].assign(r+1)}function o_(i){for(const t of i){const e=Po.get(t);e&&e.rig.dispose()}}class c_{element;canvas;ctx;lastPointsRef=null;lastPointsLen=0;cachedWidth=0;cachedHeight=0;cachedDpr=0;bounds=null;trackPath=null;startX=0;startY=0;constructor(){this.element=document.createElement("div"),this.element.className="sr-minimap-wrap sr-glass",this.canvas=document.createElement("canvas"),this.canvas.className="sr-minimap-canvas",this.element.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Could not initialize 2D context for MinimapCanvas");this.ctx=t}render(t,e,n,s,r){const a=this.canvas.clientWidth||134,o=this.canvas.clientHeight||134,c=Math.min(window.devicePixelRatio||1,2);(a!==this.cachedWidth||o!==this.cachedHeight||c!==this.cachedDpr)&&(this.cachedWidth=a,this.cachedHeight=o,this.cachedDpr=c,this.canvas.width=Math.max(1,Math.round(a*c)),this.canvas.height=Math.max(1,Math.round(o*c)),this.lastPointsRef=null),(t!==this.lastPointsRef||t.length!==this.lastPointsLen||!this.bounds)&&(this.lastPointsRef=t,this.lastPointsLen=t.length,this.rebuildCache(t,a,o));const h=this.ctx;h.setTransform(c,0,0,c,0,0),h.clearRect(0,0,a,o);const u=this.bounds,d=this.trackPath;if(!u||!d||t.length<2)return;h.lineJoin="round",h.lineCap="round",h.strokeStyle="rgba(8, 18, 34, 0.78)",h.lineWidth=Math.max(7,Math.min(10,a*.068)),h.stroke(d),h.strokeStyle="rgba(255, 244, 214, 0.38)",h.lineWidth=Math.max(4,Math.min(6,a*.042)),h.stroke(d),h.strokeStyle="rgba(255, 255, 255, 0.72)",h.lineWidth=1.4,h.stroke(d),h.fillStyle="#ffd166",h.strokeStyle="#101d33",h.lineWidth=1.5,h.beginPath(),h.arc(this.startX,this.startY,3.4,0,Math.PI*2),h.fill(),h.stroke();for(let _=0;_<r.length;_++){const g=r[_],p=(g.x-u.minX)*u.scale+u.offsetX,S=(g.z-u.minZ)*u.scale+u.offsetY;h.fillStyle=g.color,h.strokeStyle="rgba(8, 18, 34, 0.9)",h.lineWidth=1.4,h.beginPath(),h.arc(p,S,3.3,0,Math.PI*2),h.fill(),h.stroke()}const f=(e-u.minX)*u.scale+u.offsetX,m=(n-u.minZ)*u.scale+u.offsetY;h.save(),h.translate(f,m),h.rotate(-s),h.fillStyle="rgba(255, 209, 102, 0.35)",h.beginPath(),h.arc(0,0,8.2,0,Math.PI*2),h.fill(),h.fillStyle="#ffffff",h.strokeStyle="#ff5d47",h.lineWidth=1.8,h.beginPath(),h.moveTo(0,6.6),h.lineTo(5,-4.4),h.lineTo(0,-1.8),h.lineTo(-5,-4.4),h.closePath(),h.fill(),h.stroke(),h.restore()}rebuildCache(t,e,n){if(t.length<2){this.bounds=null,this.trackPath=null;return}let s=1/0,r=-1/0,a=1/0,o=-1/0;for(let p=0;p<t.length;p++){const S=t[p];S.x<s&&(s=S.x),S.x>r&&(r=S.x),S.z<a&&(a=S.z),S.z>o&&(o=S.z)}const c=Math.max(1,r-s),l=Math.max(1,o-a),h=14,u=Math.max(10,e-h*2),d=Math.max(10,n-h*2),f=Math.min(u/c,d/l),m=(e-c*f)*.5,_=(n-l*f)*.5;this.bounds={minX:s,maxX:r,minZ:a,maxZ:o,scale:f,offsetX:m,offsetY:_};const g=new Path2D;for(let p=0;p<t.length;p++){const S=t[p],x=(S.x-s)*f+m,v=(S.z-a)*f+_;p===0?(g.moveTo(x,v),this.startX=x,this.startY=v):g.lineTo(x,v)}g.closePath(),this.trackPath=g}dispose(){this.trackPath=null,this.bounds=null,this.lastPointsRef=null,this.element.remove()}}const l_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffd166" stroke="#b86b00" stroke-width="1.8"/><circle cx="12" cy="12" r="6.8" fill="#ffe899" stroke="#e09a12" stroke-width="1.2"/><path d="M12 7.6l1.3 2.8 3 .4-2.2 2.1.6 3-2.7-1.5-2.7 1.5.6-3-2.2-2.1 3-.4z" fill="#d97706"/></svg>',fl='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',h_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',u_='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5"/></svg>',d_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',f_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',ha=2*Math.PI*18;function p_(i){const t=i%100;if(t>=11&&t<=13)return"TH";switch(i%10){case 1:return"ST";case 2:return"ND";case 3:return"RD";default:return"TH"}}function m_(i){const t=Math.max(0,i),e=Math.floor(t/60),n=Math.floor(t%60),s=Math.floor(t%1*100);return`${e}:${n.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}class g_{element;callbacks;minimap;speedFx;nitroLines;damageFlash;rankNumEl;rankSuffixEl;rankOfEl;lapValEl;timeEl;timerCardEl;timerValEl;timerFillEl;coinIconEl;coinValEl;comboRingEl;comboFgEl;comboValEl;hullStripEl;muteBtnEl;pauseBtnEl;driftWrapEl;driftLabelEl;driftFillEl;tierBadgeEl;gearEl;speedNumEl;nitroBarEl;nitroFillEl;nitroStateEl;countdownEl;wrongWayEl;eventStackEl;touchBtns=[];activeLeft=!1;activeRight=!1;hullPipEls=[];lastRank=-1;lastTotalRacers=-1;lastLapText="";lastTimeText="";lastTimerText="";lastTimerUrgent=!1;lastCoins=-1;lastCombo=-1;lastHull=-1;lastMaxHull=-1;lastInvuln=!1;lastMuted=null;lastSpeed=-1;lastGear=-1;lastTier=-1;lastNitroActive=!1;lastNitroReady=!1;lastDriftVisible=!1;lastDriftTier=0;lastWrongWay=!1;lastCountdownShown=-1;lastMode="title";activeDriftTouch=!1;activeNitroTouch=!1;cleanupFns=[];pendingTimers=new Set;constructor(t){this.callbacks=t,this.element=document.createElement("div"),this.element.className="sr-hud",this.speedFx=document.createElement("div"),this.speedFx.className="sr-speed-fx",this.element.appendChild(this.speedFx),this.nitroLines=document.createElement("div"),this.nitroLines.className="sr-nitro-lines",this.element.appendChild(this.nitroLines),this.damageFlash=document.createElement("div"),this.damageFlash.className="sr-damage-flash",this.element.appendChild(this.damageFlash);const e=document.createElement("div");e.className="sr-hud-pad",this.element.appendChild(e);const n=document.createElement("div");n.className="sr-hud-tl",e.appendChild(n);const s=document.createElement("div");s.className="sr-hud-rank-card sr-glass",this.rankNumEl=document.createElement("span"),this.rankNumEl.className="sr-rank-num sr-num",this.rankNumEl.textContent="1",this.rankSuffixEl=document.createElement("span"),this.rankSuffixEl.className="sr-rank-suffix",this.rankSuffixEl.textContent="ST",this.rankOfEl=document.createElement("span"),this.rankOfEl.className="sr-rank-of sr-num",this.rankOfEl.textContent="/8",s.append(this.rankNumEl,this.rankSuffixEl,this.rankOfEl);const r=document.createElement("div");r.className="sr-hud-lap-card sr-glass";const a=document.createElement("div");a.className="sr-hud-lap-row";const o=document.createElement("span");o.className="sr-hud-micro",o.textContent="LAP",this.lapValEl=document.createElement("span"),this.lapValEl.className="sr-hud-lap-val sr-num",this.lapValEl.textContent="1/3",a.append(o,this.lapValEl),this.timeEl=document.createElement("span"),this.timeEl.className="sr-hud-time sr-num",this.timeEl.textContent="0:00.00",r.append(a,this.timeEl),n.append(s,r);const c=document.createElement("div");c.className="sr-hud-tc",this.timerCardEl=document.createElement("div"),this.timerCardEl.className="sr-timer-card sr-glass";const l=document.createElement("span");l.className="sr-hud-micro",l.textContent="CHECKPOINT",this.timerValEl=document.createElement("span"),this.timerValEl.className="sr-timer-val sr-num",this.timerValEl.textContent="24.0s";const h=document.createElement("div");h.className="sr-timer-bar",this.timerFillEl=document.createElement("div"),this.timerFillEl.className="sr-timer-fill",h.appendChild(this.timerFillEl),this.timerCardEl.append(l,this.timerValEl,h),c.appendChild(this.timerCardEl),e.appendChild(c);const u=document.createElement("div");u.className="sr-hud-tr",e.appendChild(u);const d=document.createElement("div");d.className="sr-hud-tr-top",u.appendChild(d);const f=document.createElement("div");f.className="sr-hud-coin-box sr-coin-chip",this.coinIconEl=document.createElement("span"),this.coinIconEl.className="sr-coin-icon",this.coinIconEl.innerHTML=l_,this.coinValEl=document.createElement("span"),this.coinValEl.className="sr-num",this.coinValEl.textContent="0",f.append(this.coinIconEl,this.coinValEl),this.comboRingEl=document.createElement("div"),this.comboRingEl.className="sr-combo-ring";const m="http://www.w3.org/2000/svg",_=document.createElementNS(m,"svg");_.setAttribute("viewBox","0 0 44 44");const g=document.createElementNS(m,"circle");g.setAttribute("cx","22"),g.setAttribute("cy","22"),g.setAttribute("r","18"),g.setAttribute("class","sr-combo-ring-bg"),this.comboFgEl=document.createElementNS(m,"circle"),this.comboFgEl.setAttribute("cx","22"),this.comboFgEl.setAttribute("cy","22"),this.comboFgEl.setAttribute("r","18"),this.comboFgEl.setAttribute("class","sr-combo-ring-fg"),this.comboFgEl.setAttribute("stroke-dasharray",String(ha)),this.comboFgEl.setAttribute("stroke-dashoffset",String(ha)),_.append(g,this.comboFgEl),this.comboValEl=document.createElement("span"),this.comboValEl.className="sr-combo-val sr-num",this.comboValEl.textContent="x1",this.comboRingEl.append(_,this.comboValEl),this.muteBtnEl=document.createElement("button"),this.muteBtnEl.type="button",this.muteBtnEl.className="sr-btn sr-btn-icon sr-sm sr-btn-ghost",this.muteBtnEl.title="Toggle Audio",this.muteBtnEl.setAttribute("aria-label","Toggle Audio"),this.muteBtnEl.innerHTML=fl,this.pauseBtnEl=document.createElement("button"),this.pauseBtnEl.type="button",this.pauseBtnEl.className="sr-btn sr-btn-icon sr-sm sr-btn-ghost",this.pauseBtnEl.title="Pause (P)",this.pauseBtnEl.setAttribute("aria-label","Pause"),this.pauseBtnEl.innerHTML=u_,d.append(f,this.comboRingEl,this.muteBtnEl,this.pauseBtnEl),this.hullStripEl=document.createElement("div"),this.hullStripEl.className="sr-hull-strip sr-glass",u.appendChild(this.hullStripEl),this.rebuildHullPips(3);const p=document.createElement("div");p.className="sr-hud-bl",this.minimap=new c_,p.appendChild(this.minimap.element),e.appendChild(p);const S=document.createElement("div");S.className="sr-hud-br",e.appendChild(S),this.driftWrapEl=document.createElement("div"),this.driftWrapEl.className="sr-drift-wrap sr-glass";const x=document.createElement("div");x.className="sr-drift-label-row",this.driftLabelEl=document.createElement("span"),this.driftLabelEl.textContent="DRIFT";const v=document.createElement("span");v.textContent="RELEASE FOR TURBO",x.append(this.driftLabelEl,v);const w=document.createElement("div");w.className="sr-drift-bar",this.driftFillEl=document.createElement("div"),this.driftFillEl.className="sr-drift-fill",w.appendChild(this.driftFillEl),this.driftWrapEl.append(x,w);const b=document.createElement("div");b.className="sr-speed-panel sr-glass";const A=document.createElement("div");A.className="sr-speed-top",this.tierBadgeEl=document.createElement("span"),this.tierBadgeEl.className="sr-tier-badge",this.tierBadgeEl.textContent="TIER 1",this.gearEl=document.createElement("span"),this.gearEl.className="sr-gear-pill sr-num",this.gearEl.textContent="G1",A.append(this.tierBadgeEl,this.gearEl);const R=document.createElement("div");R.className="sr-speed-readout",this.speedNumEl=document.createElement("span"),this.speedNumEl.className="sr-speed-num sr-num",this.speedNumEl.textContent="0";const y=document.createElement("span");y.className="sr-speed-unit",y.textContent="KM/H",R.append(this.speedNumEl,y);const M=document.createElement("div");M.className="sr-nitro-wrap";const L=document.createElement("div");L.className="sr-nitro-meta",this.nitroStateEl=document.createElement("span"),this.nitroStateEl.textContent="NITRO";const B=document.createElement("span");B.className="sr-nitro-key",B.textContent="SPACE",L.append(this.nitroStateEl,B),this.nitroBarEl=document.createElement("div"),this.nitroBarEl.className="sr-nitro-bar",this.nitroFillEl=document.createElement("div"),this.nitroFillEl.className="sr-nitro-fill",this.nitroFillEl.style.width="100%",this.nitroBarEl.appendChild(this.nitroFillEl),M.append(L,this.nitroBarEl),b.append(A,R,M),S.append(this.driftWrapEl,b),this.countdownEl=document.createElement("div"),this.countdownEl.className="sr-countdown-center",this.element.appendChild(this.countdownEl),this.wrongWayEl=document.createElement("div"),this.wrongWayEl.className="sr-wrongway-banner sr-hidden",this.wrongWayEl.textContent="WRONG WAY",this.element.appendChild(this.wrongWayEl),this.eventStackEl=document.createElement("div"),this.eventStackEl.className="sr-event-stack",this.element.appendChild(this.eventStackEl);const k=this.buildTouchControls();this.element.appendChild(k);const O=()=>this.callbacks.onToggleMute(),W=()=>this.callbacks.onPauseToggle();this.muteBtnEl.addEventListener("click",O),this.pauseBtnEl.addEventListener("click",W),this.cleanupFns.push(()=>{this.muteBtnEl.removeEventListener("click",O),this.pauseBtnEl.removeEventListener("click",W)})}setMode(t){this.lastMode=t;const e=t==="countdown"||t==="racing"||t==="paused";this.element.classList.toggle("sr-active",e),this.element.classList.toggle("sr-touch-ready",t==="racing"||t==="countdown"),e||(this.speedFx.style.opacity="0",this.nitroLines.classList.remove("sr-active"),this.wrongWayEl.classList.add("sr-hidden"),this.lastWrongWay=!1,this.lastCountdownShown=-1,this.resetTouchInputs()),t==="paused"&&this.resetTouchInputs()}setMuted(t){this.lastMuted!==t&&(this.lastMuted=t,this.muteBtnEl.innerHTML=t?h_:fl,this.muteBtnEl.setAttribute("aria-pressed",String(t)))}update(t){this.setMuted(t.muted),t.rank!==this.lastRank&&(this.lastRank=t.rank,this.rankNumEl.textContent=String(t.rank),this.rankSuffixEl.textContent=p_(t.rank)),t.totalRacers!==this.lastTotalRacers&&(this.lastTotalRacers=t.totalRacers,this.rankOfEl.textContent=`/${t.totalRacers}`);const e=`${Math.min(t.lap,t.totalLaps)}/${t.totalLaps}`;e!==this.lastLapText&&(this.lastLapText=e,this.lapValEl.textContent=e);const n=m_(t.raceTime);n!==this.lastTimeText&&(this.lastTimeText=n,this.timeEl.textContent=n);const s=Math.max(0,t.checkpointTimer),r=`${s.toFixed(1)}s`;r!==this.lastTimerText&&(this.lastTimerText=r,this.timerValEl.textContent=r);const a=Math.max(0,Math.min(1,t.checkpointMaxTime>0?s/t.checkpointMaxTime:0));this.timerFillEl.style.transform=`scaleX(${a.toFixed(3)})`;const o=s<10&&t.mode==="racing";o!==this.lastTimerUrgent&&(this.lastTimerUrgent=o,this.timerCardEl.classList.toggle("sr-urgent",o)),t.coinsRun!==this.lastCoins&&(this.lastCoins=t.coinsRun,this.coinValEl.textContent=String(t.coinsRun));const c=Math.max(1,Math.round(t.combo));if(c!==this.lastCombo){this.lastCombo=c,this.comboValEl.textContent=`x${c}`,this.comboRingEl.classList.toggle("sr-active",c>1);const S=c>=6?"#ff3f81":c>=4?"#22d3ee":c>=2?"#ffd166":"rgba(255,255,255,0.45)";this.comboFgEl.style.stroke=S}const l=c>1?Math.max(0,Math.min(1,t.comboTimer/Kt.comboDuration)):0,h=ha*(1-l);if(this.comboFgEl.setAttribute("stroke-dashoffset",h.toFixed(1)),t.maxHull!==this.lastMaxHull&&(this.lastMaxHull=t.maxHull,this.rebuildHullPips(t.maxHull),this.lastHull=-1),t.hull!==this.lastHull){this.lastHull=t.hull;const S=t.hull<=1;for(let x=0;x<this.hullPipEls.length;x++){const v=this.hullPipEls[x];v.classList.toggle("sr-full",x<t.hull),v.classList.toggle("sr-low",S&&x<t.hull)}}t.invulnActive!==this.lastInvuln&&(this.lastInvuln=t.invulnActive,this.hullStripEl.classList.toggle("sr-invuln",t.invulnActive));const u=Math.max(0,Math.round(t.speedKmh));u!==this.lastSpeed&&(this.lastSpeed=u,this.speedNumEl.textContent=String(u)),t.gear!==this.lastGear&&(this.lastGear=t.gear,this.gearEl.textContent=`G${Math.max(1,t.gear)}`);const d=Math.max(1,Math.min(5,t.speedTier<=3?t.speedTier+1:t.speedTier));d!==this.lastTier&&(this.lastTier=d,this.tierBadgeEl.textContent=`TIER ${d}`,this.tierBadgeEl.className=`sr-tier-badge sr-t${d}`);const f=Math.max(0,Math.min(100,t.maxNitro>0?t.nitro/t.maxNitro*100:0));this.nitroFillEl.style.width=`${f.toFixed(1)}%`;const m=f>=25&&!t.nitroActive;t.nitroActive!==this.lastNitroActive&&(this.lastNitroActive=t.nitroActive,this.nitroBarEl.classList.toggle("sr-active",t.nitroActive),this.nitroStateEl.textContent=t.nitroActive?"BOOSTING!":"NITRO",this.speedFx.classList.toggle("sr-nitro-on",t.nitroActive),this.nitroLines.classList.toggle("sr-active",t.nitroActive)),m!==this.lastNitroReady&&(this.lastNitroReady=m,this.nitroBarEl.classList.toggle("sr-ready",m));const _=t.isDrifting||t.driftCharge>.02;if(_!==this.lastDriftVisible&&(this.lastDriftVisible=_,this.driftWrapEl.classList.toggle("sr-visible",_)),_){const S=Math.max(0,Math.min(1,t.driftCharge/Kt.driftChargeTier2));this.driftFillEl.style.transform=`scaleX(${S.toFixed(3)})`;const x=t.driftCharge>=Kt.driftChargeTier2?2:t.driftCharge>=Kt.driftChargeTier1?1:0;x!==this.lastDriftTier&&(this.lastDriftTier=x,this.driftFillEl.classList.toggle("sr-tier2",x===2),this.driftLabelEl.textContent=x===2?"SUPER TURBO!":x===1?"TURBO READY":"DRIFT")}const g=t.nitroActive?1:Math.max(0,Math.min(.85,(t.speedRatio-.62)/.38));this.speedFx.style.opacity=t.mode==="racing"?g.toFixed(2):"0";const p=t.wrongWay&&t.mode==="racing";if(p!==this.lastWrongWay&&(this.lastWrongWay=p,this.wrongWayEl.classList.toggle("sr-hidden",!p)),t.mode==="countdown"&&t.countdownValue>0){const S=Math.ceil(t.countdownValue);S!==this.lastCountdownShown&&S>=1&&S<=3&&(this.lastCountdownShown=S,this.showCountdown(String(S),!1))}else t.mode!=="countdown"&&(this.lastCountdownShown=-1);this.minimap.render(t.minimapPoints,t.playerMapX,t.playerMapZ,t.playerHeading,t.rivalMapPoints)}handleEvent(t){switch(t.type){case"countdown":{const e=t.label??(t.value?String(Math.ceil(t.value)):"");e&&this.showCountdown(e,!1);break}case"go":this.showCountdown(t.label??"GO!",!0);break;case"coin":this.pulseCoinIcon();break;case"crash":this.triggerDamageFlash(),this.spawnToast(t.label??"CRASH!","sr-ev-crash");break;case"checkpoint":{const e=t.value?` +${Math.round(t.value)}s`:"";this.spawnToast(t.label??`CHECKPOINT${e}!`,"sr-ev-checkpoint");break}case"lap":this.spawnToast(t.label??`LAP ${t.value??""}`.trim(),"sr-ev-checkpoint");break;case"final-lap":this.spawnToast(t.label??"FINAL LAP!","sr-ev-final-lap");break;case"drift-turbo":this.spawnToast(t.label??"DRIFT TURBO!","sr-ev-drift-turbo");break;case"big-air":this.spawnToast(t.label??"BIG AIR!","sr-ev-big-air");break;case"boost-pad":this.spawnToast(t.label??"OVERDRIVE!","sr-ev-boost-pad");break;case"overtake":this.spawnToast(t.label??"OVERTAKE!","sr-ev-overtake");break;case"nitro-start":this.spawnToast(t.label??"NITRO!","sr-ev-big-air");break;case"wrong-way":this.wrongWayEl.classList.remove("sr-hidden"),this.lastWrongWay=!0;break}}rebuildHullPips(t){const e=Math.max(1,Math.min(6,Math.round(t)));this.hullStripEl.innerHTML="",this.hullPipEls=[];for(let n=0;n<e;n++){const s=document.createElement("span");s.className="sr-hull-pip sr-full",this.hullStripEl.appendChild(s),this.hullPipEls.push(s)}}pulseCoinIcon(){this.coinIconEl.classList.remove("sr-pop"),this.coinIconEl.offsetWidth,this.coinIconEl.classList.add("sr-pop")}triggerDamageFlash(){this.damageFlash.classList.remove("sr-flash"),this.damageFlash.offsetWidth,this.damageFlash.classList.add("sr-flash")}showCountdown(t,e){this.countdownEl.textContent=t,this.countdownEl.classList.toggle("sr-go",e),this.countdownEl.classList.remove("sr-pop"),this.countdownEl.offsetWidth,this.countdownEl.classList.add("sr-pop")}spawnToast(t,e){if(this.lastMode!=="racing"&&this.lastMode!=="countdown")return;for(;this.eventStackEl.children.length>=3;)this.eventStackEl.firstElementChild?.remove();const n=document.createElement("div");n.className=`sr-event-toast ${e}`,n.textContent=t,this.eventStackEl.appendChild(n);const s=window.setTimeout(()=>{this.pendingTimers.delete(s),n.remove()},1280);this.pendingTimers.add(s)}buildTouchControls(){const t=document.createElement("div");t.className="sr-touch-controls";const e=document.createElement("div");e.className="sr-touch-cluster";const n=this.makeTouchBtn(d_,"Steer Left"),s=this.makeTouchBtn(f_,"Steer Right");e.append(n,s);const r=document.createElement("div");r.className="sr-touch-cluster";const a=this.makeTouchBtn("DRIFT","Drift","sr-touch-drift"),o=this.makeTouchBtn("NITRO","Nitro","sr-touch-nitro");return r.append(a,o),t.append(e,r),this.bindTouchButton(n,c=>{this.activeLeft=c,this.emitSteer()}),this.bindTouchButton(s,c=>{this.activeRight=c,this.emitSteer()}),this.bindTouchButton(a,c=>{this.activeDriftTouch=c,this.callbacks.onTouchInput({drift:c})}),this.bindTouchButton(o,c=>{this.activeNitroTouch=c,this.callbacks.onTouchInput({nitro:c})}),t}makeTouchBtn(t,e,n=""){const s=document.createElement("button");return s.type="button",s.className=`sr-touch-btn ${n}`.trim(),s.setAttribute("aria-label",e),s.innerHTML=t,this.touchBtns.push(s),s}bindTouchButton(t,e){let n=null;const s=a=>{if(a.preventDefault(),n===null){n=a.pointerId;try{t.setPointerCapture(a.pointerId)}catch{}t.classList.add("sr-pressed"),e(!0)}},r=a=>{n===a.pointerId&&(n=null,t.classList.remove("sr-pressed"),e(!1))};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),this.cleanupFns.push(()=>{t.removeEventListener("pointerdown",s),t.removeEventListener("pointerup",r),t.removeEventListener("pointercancel",r),t.removeEventListener("lostpointercapture",r)})}emitSteer(){const t=(this.activeRight?1:0)-(this.activeLeft?1:0);this.callbacks.onTouchInput({steer:t})}resetTouchInputs(){const t=this.activeLeft||this.activeRight||this.activeDriftTouch||this.activeNitroTouch;this.activeLeft=!1,this.activeRight=!1,this.activeDriftTouch=!1,this.activeNitroTouch=!1;for(const e of this.touchBtns)e.classList.remove("sr-pressed");t&&this.callbacks.onTouchInput({steer:0,drift:!1,nitro:!1})}dispose(){for(const t of this.pendingTimers)window.clearTimeout(t);this.pendingTimers.clear();for(const t of this.cleanupFns)t();this.cleanupFns=[],this.minimap.dispose(),this.element.remove()}}const v_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffd166" stroke="#b86b00" stroke-width="1.8"/><circle cx="12" cy="12" r="6.8" fill="#ffe899" stroke="#e09a12" stroke-width="1.2"/><path d="M12 7.6l1.3 2.8 3 .4-2.2 2.1.6 3-2.7-1.5-2.7 1.5.6-3-2.2-2.1 3-.4z" fill="#d97706"/></svg>',ua='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',__='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',cr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',ss='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>',da='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',pl='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',x_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4h12l-2 4 2 4H4"/></svg>',ml='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';function gl(i){const e={gold:{outer:"#ffd166",inner:"#fff3b0",ribbon:"#ff5d47"},silver:{outer:"#d9e2ec",inner:"#ffffff",ribbon:"#3d7eff"},bronze:{outer:"#e08d57",inner:"#ffd1a8",ribbon:"#8b4513"},none:{outer:"rgba(255,255,255,0.22)",inner:"rgba(255,255,255,0.12)",ribbon:"rgba(255,255,255,0.18)"}}[i];return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h3l1 6-2 1-2-7zM16 2h-3l-1 6 2 1 2-7z" fill="${e.ribbon}"/><circle cx="12" cy="14" r="7" fill="${e.outer}" stroke="rgba(0,0,0,0.28)" stroke-width="1"/><circle cx="12" cy="14" r="4.6" fill="${e.inner}"/><path d="M12 10.9l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z" fill="${e.outer}"/></svg>`}function lr(i){if(i==null||!Number.isFinite(i)||i<=0)return"--:--.--";const t=Math.floor(i/60),e=Math.floor(i%60),n=Math.floor(i%1*100);return`${t}:${e.toString().padStart(2,"0")}.${n.toString().padStart(2,"0")}`}function M_(i){const t=i%100;if(t>=11&&t<=13)return`${i}TH`;switch(i%10){case 1:return`${i}ST`;case 2:return`${i}ND`;case 3:return`${i}RD`;default:return`${i}TH`}}class y_{element;callbacks;save;selectedTrackId;focusedCarId;lastResult=null;mode="title";titleScreen;garageScreen;tracksScreen;pauseOverlay;resultOverlay;titleCoinVal;titleMuteBtn;titleTrackLabel;garageCoinVal;garageCarsEl;garagePanelEl;tracksCoinVal;tracksGridEl;pauseMuteBtn;resultCardEl;cleanupFns=[];constructor(t,e){this.callbacks=t,this.save=e,this.selectedTrackId=e.unlockedTracks[0]??"turquoise-coast",this.focusedCarId=e.selectedCar,this.element=document.createElement("div"),this.element.style.position="absolute",this.element.style.inset="0",this.element.style.pointerEvents="none";const n=this.buildTitleScreen();this.titleScreen=n.screen,this.titleCoinVal=n.coinVal,this.titleMuteBtn=n.muteBtn,this.titleTrackLabel=n.trackLabel,this.element.appendChild(this.titleScreen);const s=this.buildGarageScreen();this.garageScreen=s.screen,this.garageCoinVal=s.coinVal,this.garageCarsEl=s.carsEl,this.garagePanelEl=s.panelEl,this.element.appendChild(this.garageScreen);const r=this.buildTracksScreen();this.tracksScreen=r.screen,this.tracksCoinVal=r.coinVal,this.tracksGridEl=r.gridEl,this.element.appendChild(this.tracksScreen);const a=this.buildPauseOverlay();this.pauseOverlay=a.overlay,this.pauseMuteBtn=a.muteBtn,this.element.appendChild(this.pauseOverlay);const o=this.buildResultOverlay();this.resultOverlay=o.overlay,this.resultCardEl=o.card,this.element.appendChild(this.resultOverlay),this.syncAll()}setMode(t){this.mode=t,t==="garage"?(this.focusedCarId=this.save.selectedCar,this.renderGarage()):t==="tracks"?this.renderTracks():t==="title"&&this.syncTitle(),this.titleScreen.classList.toggle("sr-active",t==="title"),this.garageScreen.classList.toggle("sr-active",t==="garage"),this.tracksScreen.classList.toggle("sr-active",t==="tracks"),this.pauseOverlay.classList.toggle("sr-active",t==="paused");const e=t==="finished"||t==="wrecked"||t==="timeout";this.resultOverlay.classList.toggle("sr-active",e),e&&this.lastResult&&this.renderResult(this.lastResult)}updateSave(t){this.save=t,t.unlockedCars.includes(t.selectedCar)&&this.mode!=="garage"&&(this.focusedCarId=t.selectedCar),this.syncAll()}showResult(t,e){this.save=e,this.lastResult=t,this.renderResult(t),this.syncAll()}syncAll(){this.syncTitle(),this.syncMuteButtons(),this.garageCoinVal.textContent=String(this.save.bankedCoins),this.tracksCoinVal.textContent=String(this.save.bankedCoins),this.mode==="garage"?this.renderGarage():this.mode==="tracks"&&this.renderTracks()}syncTitle(){this.titleCoinVal.textContent=String(this.save.bankedCoins);const t=zn[this.selectedTrackId]??Bn[0];this.titleTrackLabel.textContent=t.name}syncMuteButtons(){const t=this.save.muted?__:ua;this.titleMuteBtn.innerHTML=t,this.titleMuteBtn.setAttribute("aria-pressed",String(this.save.muted)),this.pauseMuteBtn.innerHTML=`${t}<span>${this.save.muted?"Audio: Muted":"Audio: On"}</span>`}listen(t,e,n){t.addEventListener(e,n),this.cleanupFns.push(()=>t.removeEventListener(e,n))}makeCoinChip(){const t=document.createElement("div");t.className="sr-chip sr-coin-chip";const e=document.createElement("span");e.className="sr-coin-icon",e.innerHTML=v_;const n=document.createElement("span");return n.className="sr-num",n.textContent=String(this.save.bankedCoins),t.append(e,n),{el:t,val:n}}buildTitleScreen(){const t=document.createElement("div");t.className="sr-screen sr-title-screen";const e=document.createElement("div");e.className="sr-topbar";const n=document.createElement("div"),s=document.createElement("div");s.className="sr-topbar-group";const r=this.makeCoinChip(),a=document.createElement("button");a.type="button",a.className="sr-btn sr-btn-icon sr-btn-ghost",a.title="Toggle Audio",a.setAttribute("aria-label","Toggle Audio"),a.innerHTML=ua,this.listen(a,"click",()=>this.callbacks.onToggleMute()),s.append(r.el,a),e.append(n,s);const o=document.createElement("div");o.className="sr-title-hero";const c=document.createElement("div");c.className="sr-wordmark-wrap";const l=document.createElement("div");l.className="sr-wordmark-kicker",l.textContent="HIGH-SPEED HORIZON";const h=document.createElement("h1");h.className="sr-wordmark",h.textContent="SOLARIS RUSH";const u=document.createElement("div");u.className="sr-wordmark-subtitle",u.textContent="Coastal Arcade Racing",c.append(l,h,u);const d=document.createElement("div");d.className="sr-title-actions";const f=document.createElement("button");f.type="button",f.className="sr-btn sr-btn-primary sr-btn-play-hero",f.innerHTML=`${ss}<span>PLAY</span>`,this.listen(f,"click",()=>this.callbacks.onPlay(this.selectedTrackId));const m=document.createElement("div");m.className="sr-title-secondary";const _=document.createElement("button");_.type="button",_.className="sr-btn",_.innerHTML=`${pl}<span>GARAGE</span>`,this.listen(_,"click",()=>this.callbacks.onOpenGarage());const g=document.createElement("button");g.type="button",g.className="sr-btn",g.innerHTML=`${x_}<span>TRACKS</span>`,this.listen(g,"click",()=>this.callbacks.onOpenTracks()),m.append(_,g);const p=document.createElement("div");p.className="sr-title-track-pill";const S=document.createElement("span");S.className="sr-title-track-dot";const x=document.createElement("span");x.textContent=zn[this.selectedTrackId].name,p.append(S,x),d.append(f,m,p),o.append(c,d);const v=document.createElement("div");return v.className="sr-controls-legend",v.innerHTML=['<span class="sr-legend-item"><kbd class="sr-kbd">A</kbd><kbd class="sr-kbd">D</kbd> or <kbd class="sr-kbd">←</kbd><kbd class="sr-kbd">→</kbd> Steer</span>','<span class="sr-legend-item"><kbd class="sr-kbd">W</kbd>/<kbd class="sr-kbd">↑</kbd> Gas</span>','<span class="sr-legend-item"><kbd class="sr-kbd">SHIFT</kbd> Drift</span>','<span class="sr-legend-item"><kbd class="sr-kbd">SPACE</kbd> Nitro</span>','<span class="sr-legend-item"><kbd class="sr-kbd">P</kbd> Pause</span>'].join(""),t.append(e,o,v),{screen:t,coinVal:r.val,muteBtn:a,trackLabel:x}}buildGarageScreen(){const t=document.createElement("div");t.className="sr-screen sr-garage-screen";const e=document.createElement("div");e.className="sr-topbar";const n=document.createElement("div");n.className="sr-topbar-group";const s=document.createElement("button");s.type="button",s.className="sr-btn sr-btn-ghost",s.innerHTML=`${cr}<span>BACK</span>`,this.listen(s,"click",()=>this.callbacks.onBackToTitle());const r=document.createElement("h2");r.className="sr-screen-title",r.textContent="GARAGE",n.append(s,r);const a=document.createElement("div");a.className="sr-topbar-group";const o=this.makeCoinChip(),c=document.createElement("button");c.type="button",c.className="sr-btn sr-btn-primary",c.innerHTML=`${ss}<span>RACE</span>`,this.listen(c,"click",()=>this.callbacks.onPlay(this.selectedTrackId)),a.append(o.el,c),e.append(n,a);const l=document.createElement("div");l.className="sr-garage-body";const h=document.createElement("div");h.className="sr-garage-cars";const u=document.createElement("div");u.className="sr-garage-panel sr-glass-strong",l.append(h,u);const d=document.createElement("div");return d.className="sr-garage-hint",d.textContent="Select your ride · Tune upgrades · Hit the coast",t.append(e,l,d),{screen:t,coinVal:o.val,carsEl:h,panelEl:u}}renderGarage(){this.garageCoinVal.textContent=String(this.save.bankedCoins),this.garageCarsEl.innerHTML="";for(const x of _s){const v=this.save.unlockedCars.includes(x.id),w=this.focusedCarId===x.id,b=this.save.selectedCar===x.id,A=document.createElement("button");A.type="button",A.className=`sr-car-pill${w?" sr-selected":""}`;const R=b?'<span class="sr-badge sr-badge-teal">EQUIPPED</span>':v?'<span class="sr-badge sr-badge-gold">OWNED</span>':`<span class="sr-badge sr-badge-coral">${x.price}</span>`;A.innerHTML=`
        <div class="sr-car-pill-top">
          <span class="sr-car-pill-name">${x.name}</span>
          ${R}
        </div>
        <span class="sr-car-pill-arch">${x.archetype}</span>
      `,A.addEventListener("click",()=>{this.focusedCarId=x.id,v&&this.callbacks.onSelectCar(x.id),this.renderGarage()}),this.garageCarsEl.appendChild(A)}const t=Wi[this.focusedCarId]??_s[0],e=this.save.unlockedCars.includes(t.id),n=pn(this.save,t.id,"topSpeed"),s=pn(this.save,t.id,"nitro"),r=pn(this.save,t.id,"hull"),a=pn(this.save,t.id,"magnet"),o=[{label:"Speed",val:Math.min(100,t.ratings.speed+n*4)},{label:"Accel",val:Math.min(100,t.ratings.accel+n*2)},{label:"Handling",val:Math.min(100,t.ratings.handling+r)},{label:"Drift",val:Math.min(100,t.ratings.drift+Math.round(s*1.5))}];this.garagePanelEl.innerHTML="";const c=document.createElement("div");c.className="sr-garage-header";const l=document.createElement("h3");l.className="sr-garage-car-name",l.textContent=t.name;const h=document.createElement("p");h.className="sr-garage-car-tagline",h.textContent=t.tagline,c.append(l,h),this.garagePanelEl.appendChild(c);const u=document.createElement("div");u.className="sr-stat-list";for(const x of o){const v=document.createElement("div");v.className="sr-stat-item",v.innerHTML=`
        <div class="sr-stat-label-row">
          <span>${x.label}</span>
          <span class="sr-num">${x.val}</span>
        </div>
        <div class="sr-stat-track">
          <div class="sr-stat-fill" style="width: ${x.val}%"></div>
        </div>
      `,u.appendChild(v)}if(this.garagePanelEl.appendChild(u),!e){const x=document.createElement("div");x.className="sr-lock-banner";const v=this.save.bankedCoins>=t.price,w=document.createElement("div");w.className="sr-lock-banner-text",w.textContent=v?`Ready to unlock ${t.name} for ${t.price} coins.`:`Need ${t.price-this.save.bankedCoins} more coins to unlock ${t.name}.`;const b=document.createElement("button");b.type="button",b.className="sr-btn sr-btn-primary",b.disabled=!v,b.innerHTML=`${da}<span>UNLOCK · ${t.price}</span>`,b.addEventListener("click",()=>{this.callbacks.onUnlockCar(t.id)}),x.append(w,b),this.garagePanelEl.appendChild(x)}const d=document.createElement("div"),f=document.createElement("div");f.className="sr-section-label",f.textContent="Paint Livery";const m=document.createElement("div");m.className="sr-swatches";for(const x of wr){const v=document.createElement("button");v.type="button",v.className=`sr-swatch${this.save.selectedPaint===x.id?" sr-active":""}`,v.style.background=x.previewCss,v.title=x.name,v.setAttribute("aria-label",x.name),v.addEventListener("click",()=>{this.callbacks.onSelectPaint(x.id)}),m.appendChild(v)}d.append(f,m),this.garagePanelEl.appendChild(d);const _=document.createElement("div"),g=document.createElement("div");g.className="sr-section-label",g.textContent="Performance Upgrades";const p=document.createElement("div");p.className="sr-upgrade-list";const S={topSpeed:n,nitro:s,hull:r,magnet:a};for(const x of dh){const v=S[x.key],w=mh(this.save,t.id,x.key),b=w===null,A=e&&!b&&this.save.bankedCoins>=w,R=x.key==="hull"?`+${Math.floor(v/2)} pip`:`+${(v*x.bonusPerLevel).toFixed(x.bonusPerLevel%1===0?0:1)} ${x.bonusUnit}`,y=document.createElement("div");y.className="sr-upgrade-row";const M=document.createElement("div");M.className="sr-upgrade-meta";const L=document.createElement("div");L.className="sr-upgrade-name-row",L.innerHTML=`<span class="sr-upgrade-name">${x.name}</span><span class="sr-upgrade-bonus sr-num">${R}</span>`;const B=document.createElement("div");B.className="sr-level-pips";for(let O=0;O<x.maxLevel;O++){const W=document.createElement("span");W.className=`sr-pip${O<v?" sr-filled":""}`,B.appendChild(W)}M.append(L,B);const k=document.createElement("button");k.type="button",k.className=`sr-btn sr-upgrade-btn${A?" sr-btn-teal":" sr-btn-ghost"}`,k.disabled=!A,k.textContent=b?"MAX":e?`${w}`:"LOCKED",k.addEventListener("click",()=>{A&&this.callbacks.onBuyUpgrade(t.id,x.key)}),y.append(M,k),p.appendChild(y)}_.append(g,p),this.garagePanelEl.appendChild(_)}buildTracksScreen(){const t=document.createElement("div");t.className="sr-screen sr-tracks-screen";const e=document.createElement("div");e.className="sr-topbar";const n=document.createElement("div");n.className="sr-topbar-group";const s=document.createElement("button");s.type="button",s.className="sr-btn sr-btn-ghost",s.innerHTML=`${cr}<span>BACK</span>`,this.listen(s,"click",()=>this.callbacks.onBackToTitle());const r=document.createElement("h2");r.className="sr-screen-title",r.textContent="SELECT TRACK",n.append(s,r);const a=this.makeCoinChip();e.append(n,a.el);const o=document.createElement("div");o.className="sr-tracks-grid";const c=document.createElement("div");return c.className="sr-garage-hint",c.textContent="Earn Gold medals · Unlock summit circuits",t.append(e,o,c),{screen:t,coinVal:a.val,gridEl:o}}renderTracks(){this.tracksCoinVal.textContent=String(this.save.bankedCoins),this.tracksGridEl.innerHTML="";for(const t of Bn){const e=this.save.unlockedTracks.includes(t.id),n=this.selectedTrackId===t.id,s=this.save.medals[t.id]??"none",r=this.save.bestRaceTimes[t.id],a=t.difficulty==="Easy"?"sr-diff-easy":t.difficulty==="Medium"?"sr-diff-medium":"sr-diff-pro",o=document.createElement("article");o.className=`sr-track-card sr-glass-strong${n?" sr-selected":""}`;const c=document.createElement("div");c.className="sr-track-hero",c.style.background=t.previewGradient,c.innerHTML=`
        <div class="sr-track-hero-row">
          <span class="sr-diff-pill ${a}">${t.difficulty}</span>
          ${e?`<span class="sr-medal-badge" title="Best medal: ${s}">${gl(s)}</span>`:`<span class="sr-track-lock-overlay">${da}<span>LOCKED</span></span>`}
        </div>
        <div class="sr-track-hero-title">
          <h3 class="sr-track-name">${t.name}</h3>
          <div class="sr-track-subtitle">${t.subtitle}</div>
        </div>
      `;const l=document.createElement("div");l.className="sr-track-body",l.innerHTML=`
        <p class="sr-track-desc">${t.description}</p>
        <div class="sr-track-stats">
          <div class="sr-track-stat">
            <span class="sr-track-stat-k">Laps</span>
            <span class="sr-track-stat-v sr-num">${t.laps}</span>
          </div>
          <div class="sr-track-stat">
            <span class="sr-track-stat-k">Best</span>
            <span class="sr-track-stat-v sr-num">${lr(r)}</span>
          </div>
          <div class="sr-track-stat">
            <span class="sr-track-stat-k">Gold</span>
            <span class="sr-track-stat-v sr-num">${lr(t.medalTimes.gold)}</span>
          </div>
        </div>
      `;const h=document.createElement("div");if(h.className="sr-track-actions",e){const u=document.createElement("button");u.type="button",u.className="sr-btn sr-btn-primary",u.innerHTML=`${ss}<span>RACE</span>`,u.addEventListener("click",d=>{d.stopPropagation(),this.selectedTrackId=t.id,this.callbacks.onSelectTrack(t.id),this.callbacks.onPlay(t.id)}),h.appendChild(u)}else{const u=this.save.bankedCoins>=t.unlockCost,d=document.createElement("button");if(d.type="button",d.className=`sr-btn${u?" sr-btn-teal":" sr-btn-ghost"}`,d.disabled=!u,d.innerHTML=`${da}<span>UNLOCK · ${t.unlockCost}</span>`,d.addEventListener("click",f=>{f.stopPropagation(),u&&this.callbacks.onUnlockTrack(t.id)}),h.appendChild(d),t.unlockByFinishingAny){const f=document.createElement("div");f.className="sr-track-unlock-note",f.textContent="Or finish any race to unlock free",h.appendChild(f)}}l.appendChild(h),o.append(c,l),o.addEventListener("click",()=>{e&&(this.selectedTrackId=t.id,this.callbacks.onSelectTrack(t.id),this.renderTracks())}),this.tracksGridEl.appendChild(o)}}buildPauseOverlay(){const t=document.createElement("div");t.className="sr-modal-backdrop";const e=document.createElement("div");e.className="sr-modal-card sr-glass-strong";const n=document.createElement("h2");n.className="sr-modal-title",n.textContent="PAUSED";const s=document.createElement("div");s.className="sr-modal-actions-col";const r=document.createElement("button");r.type="button",r.className="sr-btn sr-btn-primary",r.innerHTML=`${ss}<span>RESUME</span>`,this.listen(r,"click",()=>this.callbacks.onResume());const a=document.createElement("button");a.type="button",a.className="sr-btn",a.innerHTML=`${ml}<span>RESTART</span>`,this.listen(a,"click",()=>this.callbacks.onRestart());const o=document.createElement("button");o.type="button",o.className="sr-btn sr-btn-ghost",o.innerHTML=`${ua}<span>Audio: On</span>`,this.listen(o,"click",()=>this.callbacks.onToggleMute());const c=document.createElement("button");return c.type="button",c.className="sr-btn sr-btn-ghost",c.innerHTML=`${cr}<span>QUIT TO MENU</span>`,this.listen(c,"click",()=>this.callbacks.onQuitToMenu()),s.append(r,a,o,c),e.append(n,s),t.appendChild(e),{overlay:t,muteBtn:o}}buildResultOverlay(){const t=document.createElement("div");t.className="sr-modal-backdrop";const e=document.createElement("div");return e.className="sr-modal-card sr-result-card sr-glass-strong",t.appendChild(e),{overlay:t,card:e}}renderResult(t){const e=t.reason==="finished",n=t.reason==="finished"?"FINISH!":t.reason==="wrecked"?"WRECKED!":"TIME OUT!";this.resultCardEl.innerHTML="";const s=document.createElement("h2");s.className=`sr-modal-title${e?"":" sr-danger"}`,s.textContent=n,this.resultCardEl.appendChild(s);const r=document.createElement("div");r.className="sr-result-hero",r.innerHTML=`
      <span class="sr-result-rank-pill sr-num">${M_(t.rank)}</span>
      ${e?`<span class="sr-result-medal">${gl(t.medal)}</span>`:""}
      ${t.isNewBest?'<span class="sr-new-best-ribbon">NEW BEST</span>':""}
    `,this.resultCardEl.appendChild(r);const a=document.createElement("div");if(a.className="sr-result-grid",a.innerHTML=`
      <div class="sr-result-stat">
        <span class="sr-result-stat-k">Race Time</span>
        <span class="sr-result-stat-v sr-num">${lr(t.raceTime)}</span>
      </div>
      <div class="sr-result-stat">
        <span class="sr-result-stat-k">Best Lap</span>
        <span class="sr-result-stat-v sr-num">${lr(t.bestLapTime)}</span>
      </div>
      <div class="sr-result-stat">
        <span class="sr-result-stat-k">Coins Collected</span>
        <span class="sr-result-stat-v sr-num">+${t.coinsEarned}</span>
      </div>
      <div class="sr-result-stat">
        <span class="sr-result-stat-k">Coins Banked</span>
        <span class="sr-result-stat-v sr-num">+${t.coinsBanked}</span>
        ${e?"":'<span class="sr-salvage-tag">50% Salvaged</span>'}
      </div>
    `,this.resultCardEl.appendChild(a),t.newlyUnlockedTracks.length>0||t.newlyUnlockedCars.length>0){const f=document.createElement("div");f.className="sr-unlock-pills";for(const m of t.newlyUnlockedTracks){const _=document.createElement("span");_.className="sr-badge sr-badge-teal",_.textContent=`NEW TRACK: ${zn[m].name}`,f.appendChild(_)}for(const m of t.newlyUnlockedCars){const _=document.createElement("span");_.className="sr-badge sr-badge-gold",_.textContent=`NEW CAR: ${Wi[m].name}`,f.appendChild(_)}this.resultCardEl.appendChild(f)}const o=document.createElement("div");o.className="sr-result-buttons";const c=document.createElement("button");c.type="button",c.className="sr-btn sr-btn-primary",c.innerHTML=`${ml}<span>RETRY</span>`,c.addEventListener("click",()=>this.callbacks.onRestart()),o.appendChild(c);const l=t.nextTrackId,h=l?this.save.unlockedTracks.includes(l):!1;if(l&&(h||t.newlyUnlockedTracks.includes(l))){const f=document.createElement("button");f.type="button",f.className="sr-btn sr-btn-teal",f.innerHTML=`${ss}<span>NEXT TRACK</span>`,f.addEventListener("click",()=>{this.selectedTrackId=l,this.callbacks.onSelectTrack(l),this.callbacks.onPlay(l)}),o.appendChild(f)}const u=document.createElement("button");u.type="button",u.className="sr-btn",u.innerHTML=`${pl}<span>GARAGE</span>`,u.addEventListener("click",()=>this.callbacks.onOpenGarage()),o.appendChild(u);const d=document.createElement("button");d.type="button",d.className="sr-btn sr-btn-ghost",d.innerHTML=`${cr}<span>MENU</span>`,d.addEventListener("click",()=>this.callbacks.onQuitToMenu()),o.appendChild(d),this.resultCardEl.appendChild(o)}dispose(){for(const t of this.cleanupFns)t();this.cleanupFns=[],this.element.remove()}}class S_{shell;hud;menu;constructor(t,e,n){this.shell=document.createElement("div"),this.shell.className="sr-shell",t.appendChild(this.shell),this.hud=new g_({onPauseToggle:()=>e.onPauseToggle(),onToggleMute:()=>e.onToggleMute(),onTouchInput:s=>e.onTouchInput(s)}),this.menu=new y_({onPlay:s=>e.onPlay(s),onOpenGarage:()=>e.onOpenGarage(),onOpenTracks:()=>e.onOpenTracks(),onBackToTitle:()=>e.onBackToTitle(),onSelectCar:s=>e.onSelectCar(s),onUnlockCar:s=>e.onUnlockCar(s),onSelectPaint:s=>e.onSelectPaint(s),onBuyUpgrade:(s,r)=>e.onBuyUpgrade(s,r),onSelectTrack:s=>e.onSelectTrack(s),onUnlockTrack:s=>e.onUnlockTrack(s),onResume:()=>e.onResume(),onRestart:()=>e.onRestart(),onQuitToMenu:()=>e.onQuitToMenu(),onToggleMute:()=>e.onToggleMute()},n),this.shell.appendChild(this.hud.element),this.shell.appendChild(this.menu.element),this.setMode("title")}setMode(t){this.hud.setMode(t),this.menu.setMode(t)}updateSave(t){this.hud.setMuted(t.muted),this.menu.updateSave(t)}updateHud(t){this.hud.update(t)}handleRaceEvent(t){this.hud.handleEvent(t)}showRaceResult(t,e){this.hud.setMuted(e.muted),this.menu.showResult(t,e),this.setMode(t.reason)}dispose(){this.hud.dispose(),this.menu.dispose(),this.shell.remove()}}const b_=3,T_=.65,vl=.05,w_=.032;function We(i,t,e){return i<t?t:i>e?e:i}function fa(i){return no[i]??no["coral-sunset"]}class E_{canvas;renderer;scene;camera;postFX;cameraRig;particles;audio;ui;ambientLight;hemiLight;sunLight;garageGroup;garageCarMount;garageRimLight;garageTurntableAngle=0;track;activeTrackId;playerRig;playerState;rivals=[];rivalGroup=new Qt;save;mode="title";rafId=null;lastTimestamp=0;elapsed=0;countdownTimer=0;lastCountdownStep=4;goBannerTimer=0;resultShown=!1;bloomBoost=0;skidAccum=0;overtakeCooldown=0;previousRank=8;currentBankAngle=0;currentPitchAngle=0;audioUnlocked=!1;disposed=!1;keys=new Set;touchInput={};inputState={steer:0,throttle:0,brake:0,drift:!1,nitro:!1,pause:!1};tmpVecA=new D;tmpVecB=new D;tmpVecC=new D;tmpForward=new D(0,0,1);tmpRight=new D(-1,0,0);tmpUp=new D(0,1,0);garageCenter=new D(0,0,0);rivalMapPoints=[];constructor(t,e){this.canvas=t,this.save=rv(),this.activeTrackId=this.save.unlockedTracks.includes("turquoise-coast")?"turquoise-coast":this.save.unlockedTracks[0]??"turquoise-coast",this.renderer=new Eg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=xl,this.renderer.outputColorSpace=Ne,this.scene=new ju,this.camera=new Ze(60,window.innerWidth/Math.max(1,window.innerHeight),.5,1200),this.postFX=new ev(this.renderer,this.scene,this.camera,window.innerWidth,window.innerHeight),this.cameraRig=new Dg(this.camera),this.particles=new Hg(this.scene),this.audio=new Lg,this.audio.setMuted(this.save.muted),this.ambientLight=new zd("#bfeaff",.72),this.scene.add(this.ambientLight),this.hemiLight=new kd("#7ee0ff","#f5be78",.9),this.scene.add(this.hemiLight),this.sunLight=new _c("#fff3d1",1.55),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const n=58;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.garageRimLight=new _c("#ffbe76",.95),this.garageRimLight.position.set(-12,8,-14),this.garageGroup=this.buildGarageStage(),this.garageCarMount=new Qt,this.garageCarMount.position.set(0,.42,0),this.garageGroup.add(this.garageCarMount),this.garageGroup.add(this.garageRimLight),this.garageGroup.visible=!1,this.scene.add(this.garageGroup),this.scene.add(this.rivalGroup),this.track=cl(this.activeTrackId),this.scene.add(this.track.group),this.applyTrackLighting(this.track);const s=rr(this.save,this.save.selectedCar);this.playerState=ul(s,this.track),this.playerRig=io(this.save.selectedCar,fa(this.save.selectedPaint),{isPlayer:!0}),this.scene.add(this.playerRig.root),this.spawnRivals(),this.placePlayerOnStart();const r={onPlay:a=>this.startRace(a),onOpenGarage:()=>this.openGarage(),onOpenTracks:()=>this.openTracks(),onBackToTitle:()=>this.goToTitle(),onSelectCar:a=>this.selectCar(a),onUnlockCar:a=>this.handleUnlockCar(a),onSelectPaint:a=>this.selectPaint(a),onBuyUpgrade:(a,o)=>this.handleBuyUpgrade(a,o),onSelectTrack:a=>this.previewTrack(a),onUnlockTrack:a=>this.handleUnlockTrack(a),onPauseToggle:()=>this.togglePause(),onResume:()=>this.resumeRace(),onRestart:()=>this.restartRace(),onQuitToMenu:()=>this.goToTitle(),onToggleMute:()=>this.toggleMute(),onTouchInput:a=>this.handleTouchInput(a)};this.ui=new S_(e,r,this.save),this.setMode("title"),this.cameraRig.updateTitleOrbit(this.track,0,vl),window.addEventListener("resize",this.handleResize),window.addEventListener("keydown",this.handleKeyDown,{passive:!1}),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("pointerdown",this.handleFirstGesture,{passive:!0}),window.addEventListener("blur",this.handleWindowBlur),this.lastTimestamp=performance.now(),this.rafId=requestAnimationFrame(this.loop)}buildGarageStage(){const t=new Qt,e=new hi(160,32,20),n=new we({side:Re,depthWrite:!1,uniforms:{topColor:{value:new Mt("#1a6fb8")},midColor:{value:new Mt("#53c4e6")},bottomColor:{value:new Mt("#ffe2b0")}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = h >= 0.0
            ? mix(midColor, topColor, pow(clamp(h, 0.0, 1.0), 0.72))
            : mix(bottomColor, midColor, clamp(1.0 + h * 2.5, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }
      `}),s=new U(e,n);t.add(s);const r=new ri(140,64);r.rotateX(-Math.PI/2);const a=new xt({color:"#174c74",roughness:.36,metalness:.25}),o=new U(r,a);o.position.y=-.02,o.receiveShadow=!0,t.add(o);const c=new bo(4.45,7.6,64);c.rotateX(-Math.PI/2);const l=new se({color:"#5ce1e6",transparent:!0,opacity:.22,depthWrite:!1}),h=new U(c,l);h.position.y=.02,t.add(h);const u=new ee(4.35,4.75,.42,64),d=new xt({color:"#233144",roughness:.28,metalness:.55}),f=new U(u,d);f.position.y=.21,f.receiveShadow=!0,f.castShadow=!0,t.add(f);const m=new ri(4.15,64);m.rotateX(-Math.PI/2);const _=new xt({color:"#2f4259",roughness:.16,metalness:.42}),g=new U(m,_);g.position.y=.425,g.receiveShadow=!0,t.add(g);const p=new Gn(4.34,.06,12,72);p.rotateX(Math.PI/2);const S=new se({color:"#ffd166",toneMapped:!1}),x=new U(p,S);x.position.y=.42,t.add(x);const v=new xt({color:"#ff6b4a",roughness:.35,metalness:.2}),w=new Gn(9.2,.18,12,64,Math.PI),b=new U(w,v);return b.position.set(0,0,-9.5),t.add(b),t}applyTrackLighting(t){const e=t.meta.palette;this.scene.background=new Mt(e.skyHorizon),this.scene.fog=new Mr(e.fogColor,e.fogNear,e.fogFar),this.ambientLight.color.set(e.ambientColor),this.ambientLight.intensity=e.ambientIntensity,this.hemiLight.color.set(e.hemisphereSky),this.hemiLight.groundColor.set(e.hemisphereGround),this.hemiLight.intensity=e.hemisphereIntensity,this.sunLight.color.set(e.directionalColor),this.sunLight.intensity=e.directionalIntensity,this.sunLight.position.copy(t.startTransform.position).addScaledVector(this.tmpVecA.copy(t.sunPosition).sub(t.startTransform.position).normalize(),120),this.sunLight.position.y=Math.max(70,this.sunLight.position.y),this.sunLight.target.position.copy(t.startTransform.position)}loadTrack(t){this.activeTrackId!==t&&(this.scene.remove(this.track.group),this.track.dispose(),this.clearRivals(),this.activeTrackId=t,this.track=cl(t),this.scene.add(this.track.group),this.applyTrackLighting(this.track),this.spawnRivals(),this.resetRaceEntities())}clearRivals(){o_(this.rivals),this.rivalGroup.clear(),this.rivals=[]}spawnRivals(){this.clearRivals();const{rivals:t}=r_(Ag,this.track);this.rivals=t;for(let e=0;e<t.length;e++)this.rivalGroup.add(t[e].carMesh)}rebuildPlayerCar(){const t=this.playerRig.root.parent===this.garageCarMount;this.playerRig.root.parent?.remove(this.playerRig.root),this.playerRig.dispose(),this.playerRig=io(this.save.selectedCar,fa(this.save.selectedPaint),{isPlayer:!0}),t?(this.playerRig.root.position.set(0,0,0),this.playerRig.root.rotation.set(0,0,0),this.garageCarMount.add(this.playerRig.root)):(this.scene.add(this.playerRig.root),this.placePlayerOnStart())}placePlayerOnStart(){const t=this.track.sampleAtDistance(this.playerState.distance);this.tmpVecA.copy(t.position).addScaledVector(t.binormal,this.playerState.lateral).addScaledVector(t.normal,this.playerState.verticalPos),this.playerRig.root.position.copy(this.tmpVecA),this.playerRig.root.rotation.order="YXZ",this.playerRig.root.rotation.y=this.playerState.heading-this.playerState.slipAngle;const e=Math.hypot(t.tangent.x,t.tangent.z)||1;this.currentPitchAngle=-Math.atan2(t.tangent.y,e),this.currentBankAngle=t.bank,this.playerRig.root.rotation.x=this.currentPitchAngle,this.playerRig.root.rotation.z=this.currentBankAngle}resetRaceEntities(){this.track.resetCollectibles?.(),this.particles.reset();const t=rr(this.save,this.save.selectedCar);this.playerState=ul(t,this.track),this.spawnRivals(),dl(this.playerState,this.rivals,this.track.totalLength),this.previousRank=this.playerState.rank,this.overtakeCooldown=0,this.resultShown=!1,this.goBannerTimer=0,this.bloomBoost=0,this.skidAccum=0,this.playerRig.root.parent!==this.scene&&(this.playerRig.root.parent?.remove(this.playerRig.root),this.playerRig.root.position.set(0,0,0),this.playerRig.root.rotation.set(0,0,0),this.scene.add(this.playerRig.root)),this.placePlayerOnStart()}setMode(t){this.mode=t,document.body.dataset.mode=t,this.ui.setMode(t);const e=t==="garage";if(this.garageGroup.visible=e,this.track.group.visible=!e,this.rivalGroup.visible=!e,e)this.scene.fog=new Mr("#5dbde3",28,125),this.scene.background=new Mt("#53c4e6"),this.ambientLight.color.set("#dceeff"),this.ambientLight.intensity=.85,this.hemiLight.color.set("#9ce2ff"),this.hemiLight.groundColor.set("#2c4b6e"),this.hemiLight.intensity=.95,this.sunLight.color.set("#fff5dc"),this.sunLight.intensity=1.65,this.sunLight.position.set(14,18,12),this.sunLight.target.position.set(0,.5,0),this.particles.reset(),this.playerRig.root.parent!==this.garageCarMount&&(this.playerRig.root.parent?.remove(this.playerRig.root),this.playerRig.root.position.set(0,0,0),this.playerRig.root.rotation.set(0,0,0),this.garageCarMount.add(this.playerRig.root)),this.audio.setMusicDucking(!0);else{this.applyTrackLighting(this.track),this.playerRig.root.parent!==this.scene&&(this.playerRig.root.parent?.remove(this.playerRig.root),this.scene.add(this.playerRig.root),this.placePlayerOnStart());const n=t==="paused"||t==="finished"||t==="wrecked"||t==="timeout";this.audio.setMusicDucking(n)}}goToTitle(){this.unlockAudioIfNeeded(),this.resetRaceEntities(),this.setMode("title"),this.audio.startMusic(this.activeTrackId),this.audio.setMusicDucking(!0),this.pushHudSnapshot()}openGarage(){this.unlockAudioIfNeeded(),this.garageTurntableAngle=.25,this.setMode("garage"),this.pushHudSnapshot()}openTracks(){this.unlockAudioIfNeeded(),this.resetRaceEntities(),this.setMode("tracks"),this.pushHudSnapshot()}previewTrack(t){this.unlockAudioIfNeeded(),this.loadTrack(t),this.mode==="tracks"&&(this.audio.startMusic(t),this.audio.setMusicDucking(!0)),this.pushHudSnapshot()}startRace(t){if(this.unlockAudioIfNeeded(),!this.save.unlockedTracks.includes(t))return;this.activeTrackId!==t?this.loadTrack(t):this.resetRaceEntities(),this.countdownTimer=b_,this.lastCountdownStep=4,this.setMode("countdown"),this.audio.startMusic(this.activeTrackId),this.audio.setMusicDucking(!1);const e=this.track.sampleAtDistance(this.playerState.distance),n=this.tmpVecA.copy(this.playerRig.root.position).addScaledVector(e.tangent,-8.5).add(new D(0,3.4,0)),s=this.tmpVecB.copy(this.playerRig.root.position).addScaledVector(e.tangent,12).add(new D(0,1.3,0));this.cameraRig.snapTo(n,s),this.pushHudSnapshot()}restartRace(){this.startRace(this.activeTrackId)}togglePause(){this.mode==="racing"||this.mode==="countdown"?(this.setMode("paused"),this.keys.clear(),this.pushHudSnapshot()):this.mode==="paused"&&this.resumeRace()}resumeRace(){if(this.mode!=="paused")return;const t=this.countdownTimer>0?"countdown":"racing";this.setMode(t),this.pushHudSnapshot()}selectCar(t){this.unlockAudioIfNeeded(),this.save.unlockedCars.includes(t)&&this.save.selectedCar!==t&&(this.save={...this.save,selectedCar:t},ii(this.save),this.rebuildPlayerCar(),this.ui.updateSave(this.save))}handleUnlockCar(t){this.unlockAudioIfNeeded();const e=ov(this.save,t);e.ok&&(this.save=e.save,this.rebuildPlayerCar(),this.ui.updateSave(this.save),this.audio.playEvent({type:"checkpoint",label:"UNLOCKED",intensity:1}))}selectPaint(t){this.unlockAudioIfNeeded(),t in no&&(this.save={...this.save,selectedPaint:t},ii(this.save),this.playerRig.applyPaint(fa(t)),this.ui.updateSave(this.save))}handleBuyUpgrade(t,e){this.unlockAudioIfNeeded();const n=av(this.save,t,e);n.ok&&(this.save=n.save,this.ui.updateSave(this.save),this.audio.playEvent({type:"coin",value:10,intensity:.8}))}handleUnlockTrack(t){this.unlockAudioIfNeeded();const e=cv(this.save,t);e.ok&&(this.save=e.save,this.ui.updateSave(this.save),this.loadTrack(t),this.audio.playEvent({type:"checkpoint",label:"UNLOCKED",intensity:1}))}toggleMute(){this.unlockAudioIfNeeded();const t=!this.save.muted;this.save={...this.save,muted:t},ii(this.save),this.audio.setMuted(t),this.ui.updateSave(this.save)}handleTouchInput(t){this.unlockAudioIfNeeded(),Object.assign(this.touchInput,t)}unlockAudioIfNeeded(){this.audioUnlocked||(this.audioUnlocked=!0,this.audio.unlock(),(this.mode==="title"||this.mode==="tracks")&&(this.audio.startMusic(this.activeTrackId),this.audio.setMusicDucking(!0)))}handleFirstGesture=()=>{this.unlockAudioIfNeeded()};handleKeyDown=t=>{const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),this.unlockAudioIfNeeded(),!t.repeat){if(e==="KeyP"||e==="Escape"){(this.mode==="racing"||this.mode==="countdown"||this.mode==="paused")&&this.togglePause();return}if(e==="KeyM"){this.toggleMute();return}if(e==="KeyR"&&(this.mode==="racing"||this.mode==="paused"||this.mode==="finished"||this.mode==="wrecked"||this.mode==="timeout")){this.restartRace();return}}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleWindowBlur=()=>{this.keys.clear()};handleResize=()=>{const t=window.innerWidth,e=Math.max(1,window.innerHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.postFX.setSize(t,e)};readPlayerInput(){const t=this.keys.has("ArrowLeft")||this.keys.has("KeyA"),e=this.keys.has("ArrowRight")||this.keys.has("KeyD"),n=this.keys.has("ArrowUp")||this.keys.has("KeyW"),s=this.keys.has("ArrowDown")||this.keys.has("KeyS"),r=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),a=this.keys.has("Space"),o=(e?1:0)-(t?1:0),c=this.touchInput.steer??0,l=o!==0?o:c,h=n?1:this.touchInput.throttle??0,u=s?1:this.touchInput.brake??0,d=r||!!this.touchInput.drift,f=a||!!this.touchInput.nitro;return this.inputState.steer=We(l,-1,1),this.inputState.throttle=We(h,0,1),this.inputState.brake=We(u,0,1),this.inputState.drift=d,this.inputState.nitro=f,this.inputState.pause=!1,this.inputState}loop=t=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=(t-this.lastTimestamp)*.001;this.lastTimestamp=t;const n=We(e,.001,vl);switch(this.mode!=="paused"&&(this.elapsed+=n),this.mode){case"title":case"tracks":this.stepTitleMode(n);break;case"garage":this.stepGarageMode(n);break;case"countdown":this.stepCountdownMode(n);break;case"racing":this.stepRacingMode(n);break;case"paused":this.audio.updateEngine(0,0,!1,!1,!1,!1);break;case"finished":case"wrecked":case"timeout":this.stepPostRaceMode(n);break}this.bloomBoost=Math.max(0,this.bloomBoost-n*1.4),this.postFX.setBloomBoost(this.playerState.nitroActive?.65:this.bloomBoost),this.postFX.render()};stepTitleMode(t){this.track.update?.(t,this.elapsed),this.playerRig.updateVisuals({speed:0,maxSpeed:80,throttle:.15,dt:t,elapsed:this.elapsed}),this.updateSunShadowFocus(this.track.startTransform.position),this.cameraRig.updateTitleOrbit(this.track,this.elapsed,t),this.audio.updateEngine(0,0,!1,!1,!1,!1),this.pushHudSnapshot()}stepGarageMode(t){this.garageTurntableAngle+=t*.24,this.garageCarMount.rotation.y=this.garageTurntableAngle,this.playerRig.updateVisuals({speed:0,maxSpeed:80,throttle:0,dt:t,elapsed:this.elapsed}),this.cameraRig.updateGarageOrbit(this.garageCenter,this.elapsed*.6,t),this.audio.updateEngine(0,0,!1,!1,!1,!1)}stepCountdownMode(t){this.track.update?.(t,this.elapsed);const e=this.readPlayerInput();this.countdownTimer=Math.max(0,this.countdownTimer-t);const n=Math.ceil(this.countdownTimer);if(n<this.lastCountdownStep&&n>=1&&n<=3){this.lastCountdownStep=n;const r={type:"countdown",label:String(n),value:n,intensity:.7};this.audio.playEvent(r),this.ui.handleRaceEvent(r)}this.playerRig.updateVisuals({speed:0,maxSpeed:80,steer:e.steer,throttle:e.throttle,brake:e.brake,nitroActive:e.throttle>.6&&Math.sin(this.elapsed*28)>.35,dt:t,elapsed:this.elapsed}),this.audio.updateEngine(0,e.throttle>0?.55+Math.sin(this.elapsed*22)*.12:.18,!1,!1,!1,!0);const s=this.track.sampleAtDistance(this.playerState.distance);if(this.cameraRig.updateChase({carPos:this.playerRig.root.position,forward:s.tangent,up:s.normal,right:s.binormal,speedRatio:0,slipAngle:0,isDrifting:!1,driftDir:0,nitroActive:!1,isAirborne:!1,verticalPos:0,banking:s.bank,dt:t}),this.updateSunShadowFocus(this.playerRig.root.position),this.pushHudSnapshot(),this.countdownTimer<=0){const r={type:"go",label:"GO!",intensity:1};this.audio.playEvent(r),this.ui.handleRaceEvent(r),this.goBannerTimer=T_,this.bloomBoost=.5,this.setMode("racing")}}stepRacingMode(t){const e=this.readPlayerInput(),n=rr(this.save,this.save.selectedCar);this.goBannerTimer>0&&(this.goBannerTimer=Math.max(0,this.goBannerTimer-t)),this.overtakeCooldown>0&&(this.overtakeCooldown=Math.max(0,this.overtakeCooldown-t)),this.track.update?.(t,this.elapsed);const s=i_(this.playerState,e,n,this.track,t,this.elapsed),r=this.track.sampleAtDistance(this.playerState.distance);this.playerRig.root.position.copy(s.worldPos),this.playerRig.root.rotation.order="YXZ",this.playerRig.root.rotation.y=this.playerState.heading-this.playerState.slipAngle;const a=Math.hypot(r.tangent.x,r.tangent.z)||1,o=this.playerState.isAirborne?We(-this.playerState.verticalVel*.022,-.35,.28):-Math.atan2(r.tangent.y,a),c=this.playerState.isAirborne?r.bank*.35:r.bank,l=1-Math.exp(-12*t);this.currentPitchAngle+=(o-this.currentPitchAngle)*l,this.currentBankAngle+=(c-this.currentBankAngle)*l,this.playerRig.root.rotation.x=this.currentPitchAngle,this.playerRig.root.rotation.z=this.currentBankAngle;const h=a_(this.rivals,this.playerState,this.track,t,this.elapsed);if(dl(this.playerState,this.rivals,this.track.totalLength),this.playerState.rank<this.previousRank&&this.playerState.raceTime>2.5&&this.overtakeCooldown<=0){this.overtakeCooldown=1.6;const f={type:"overtake",label:`P${this.playerState.rank}`,value:this.playerState.rank,intensity:.7};this.audio.playEvent(f),this.ui.handleRaceEvent(f)}this.previousRank=this.playerState.rank;for(let f=0;f<h.collisions.length;f++)h.collisions[f].hardHit&&(this.cameraRig.triggerShake(.65,.22),this.particles.emitCrashBurst(s.worldPos),this.audio.playEvent({type:"crash",intensity:.65}));this.playerRig.updateVisuals({speed:this.playerState.speed,maxSpeed:n.topSpeed,steer:e.steer,throttle:e.throttle,brake:e.brake,isDrifting:this.playerState.isDrifting,driftDir:this.playerState.driftDir,driftCharge:this.playerState.driftCharge,nitroActive:this.playerState.nitroActive,isAirborne:this.playerState.isAirborne,invulnTimer:this.playerState.invulnTimer,dt:t,elapsed:this.elapsed}),this.playerRig.root.updateMatrixWorld(!0);for(let f=0;f<s.coinPickups.length;f++)s.coinPickups[f].mesh.getWorldPosition(this.tmpVecA),this.particles.emitCoinSparkle(this.tmpVecA,this.playerState.combo);s.coinsSpilled>0&&this.particles.emitCoinSpill(s.worldPos,s.coinsSpilled),s.crashed&&(this.particles.emitCrashBurst(s.worldPos),this.cameraRig.triggerShake(1.15,.36),this.bloomBoost=.4),s.hitBoostPads.length>0&&(this.particles.emitBoostBurst(s.worldPos,s.forwardDir),this.cameraRig.triggerShake(.45,.22),this.bloomBoost=.9);for(let f=0;f<s.events.length;f++){const m=s.events[f];this.audio.playEvent(m),this.ui.handleRaceEvent(m),m.type==="big-air"?(this.particles.emitLandingDust(s.worldPos,1),this.cameraRig.triggerShake(.55,.25),this.bloomBoost=Math.max(this.bloomBoost,.55)):m.type==="drift-turbo"?(this.particles.emitBoostBurst(s.worldPos,s.forwardDir),this.cameraRig.triggerShake(.38,.2),this.bloomBoost=Math.max(this.bloomBoost,.72)):m.type==="nitro-start"?(this.cameraRig.triggerShake(.28,.16),this.bloomBoost=Math.max(this.bloomBoost,.85)):m.type==="checkpoint"&&(this.bloomBoost=Math.max(this.bloomBoost,.45))}if(this.playerState.isDrifting&&!this.playerState.isAirborne&&this.playerState.speed>18){const f=We(this.playerState.driftCharge/Kt.driftChargeTier2,0,1);this.playerRig.driftSparksLeft.getWorldPosition(this.tmpVecA),this.playerRig.driftSparksRight.getWorldPosition(this.tmpVecB),this.particles.emitDriftSparks(this.tmpVecA,this.tmpVecB,f,this.playerState.driftDir),this.skidAccum+=t,this.skidAccum>=w_&&(this.skidAccum=0,this.particles.addSkidMark(this.tmpVecA,r.normal,s.forwardDir,.45+f*.5),this.particles.addSkidMark(this.tmpVecB,r.normal,s.forwardDir,.45+f*.5))}else this.skidAccum=0;if(this.playerState.nitroActive)for(let f=0;f<this.playerRig.exhaustAnchors.length;f++)this.playerRig.exhaustAnchors[f].getWorldPosition(this.tmpVecA),this.particles.emitNitroTrail(this.tmpVecA,s.forwardDir);this.particles.update(t);const u=We(Math.abs(this.playerState.speed)/Math.max(1,n.topSpeed),0,1.35),d=We(u*5%1*.72+u*.35,.12,1);this.audio.updateEngine(u,d,this.playerState.isDrifting,this.playerState.nitroActive,this.playerState.isAirborne,!0),this.tmpForward.copy(s.forwardDir).normalize(),this.tmpUp.copy(r.normal).normalize(),this.tmpRight.crossVectors(this.tmpForward,this.tmpUp).normalize(),this.cameraRig.updateChase({carPos:s.worldPos,forward:this.tmpForward,up:this.tmpUp,right:this.tmpRight,speedRatio:u,slipAngle:this.playerState.slipAngle,isDrifting:this.playerState.isDrifting,driftDir:this.playerState.driftDir,nitroActive:this.playerState.nitroActive,isAirborne:this.playerState.isAirborne,verticalPos:this.playerState.verticalPos,banking:r.bank,dt:t}),this.updateSunShadowFocus(s.worldPos),this.pushHudSnapshot(),this.playerState.finished&&!this.resultShown&&this.finishRace()}stepPostRaceMode(t){this.track.update?.(t,this.elapsed),this.particles.update(t),this.audio.updateEngine(0,0,!1,!1,!1,!1);const e=this.elapsed*.42,n=8.4,s=this.tmpVecA.set(this.playerRig.root.position.x+Math.sin(e)*n,this.playerRig.root.position.y+3.2,this.playerRig.root.position.z+Math.cos(e)*n),r=this.tmpVecB.set(this.playerRig.root.position.x,this.playerRig.root.position.y+.9,this.playerRig.root.position.z);this.cameraRig.snapTo(this.tmpVecC.copy(this.camera.position).lerp(s,1-Math.exp(-3.5*t)),r),this.updateSunShadowFocus(this.playerRig.root.position)}updateSunShadowFocus(t){this.sunLight.target.position.copy(t),this.sunLight.position.set(t.x+55,t.y+82,t.z+42),this.sunLight.target.updateMatrixWorld()}finishRace(){this.resultShown=!0;const t=this.playerState.finishReason??"finished",e=this.playerState.finishTime??this.playerState.raceTime,n=this.playerState.bestLapTime,s=this.activeTrackId;let r="none",a=this.playerState.coinsRun,o=0,c=!1;const l=[],h=[],u={...this.save.bestRaceTimes},d={...this.save.bestLapTimes},f={...this.save.medals},m=new Set(this.save.completedTracks),_=new Set(this.save.unlockedTracks);if(n!==null){const v=d[s];(v===void 0||n<v)&&(d[s]=n)}if(t==="finished"){r=lv(s,e);const v=We(this.playerState.rank-1,0,Kt.placementBonus.length-1),w=Kt.placementBonus[v],b=Kt.medalBonus[r];a=this.playerState.coinsRun+w+b,o=a;const A=u[s];(A===void 0||e<A)&&(u[s]=e,c=!0),sl(r)>sl(f[s])&&(f[s]=r),m.add(s);for(const R of js)zn[R].unlockByFinishingAny&&!_.has(R)&&(_.add(R),l.push(R));this.audio.playEvent({type:"lap",label:"FINISH!",intensity:1})}else o=Math.floor(this.playerState.coinsRun*Kt.incompleteCoinRetention),this.audio.playEvent({type:"crash",intensity:.9});const g=this.save.bankedCoins+o;this.save={...this.save,bankedCoins:g,unlockedTracks:Array.from(_),completedTracks:Array.from(m),bestRaceTimes:u,bestLapTimes:d,medals:f},ii(this.save),this.ui.updateSave(this.save);const p=js.indexOf(s),S=p>=0&&p<js.length-1?js[p+1]:null,x={reason:t,rank:this.playerState.rank,raceTime:e,bestLapTime:n,coinsEarned:a,coinsBanked:o,medal:r,isNewBest:c,trackId:s,nextTrackId:S,newlyUnlockedTracks:l,newlyUnlockedCars:h};this.setMode(t),this.ui.showRaceResult(x,this.save)}pushHudSnapshot(){const t=rr(this.save,this.save.selectedCar),e=Math.max(1,this.track.totalLength),n=Math.round(Math.max(0,Math.abs(this.playerState.speed))*Kt.speedToKmh),s=We(Math.abs(this.playerState.speed)/Math.max(1,t.topSpeed),0,1.35),r=We(Math.floor(s*5.2)+1,1,6),a=We(s*5.2%1*.72+s*.3,.08,1);this.rivalMapPoints.length=0;for(let u=0;u<this.rivals.length;u++){const d=this.rivals[u];this.rivalMapPoints.push({x:d.carMesh.position.x,z:d.carMesh.position.z,color:d.color,rank:d.rank})}const o=Math.max(1,e*this.playerState.totalLaps),c=We(((this.playerState.lap-1)*e+this.playerState.distance)/o*100,0,100);let l=100;for(let u=0;u<this.track.checkpoints.length;u++)if(!this.track.checkpoints[u].triggered){l=this.track.checkpoints[u].distance/e*100;break}const h={mode:this.mode,trackId:this.activeTrackId,trackName:this.track.meta.name,speedKmh:n,speedRatio:s,rpmRatio:a,gear:r,speedTier:this.playerState.speedTier,lap:this.playerState.lap,totalLaps:this.playerState.totalLaps,rank:this.playerState.rank,totalRacers:this.rivals.length+1,raceTime:this.playerState.raceTime,currentLapTime:Math.max(0,this.playerState.raceTime-this.playerState.currentLapStart),bestLapTime:this.playerState.bestLapTime,checkpointTimer:this.playerState.checkpointTimer,checkpointMaxTime:Math.max(this.track.meta.initialCheckpointTime,this.track.meta.checkpointTimeBonus*2.2),nitro:this.playerState.nitro,maxNitro:this.playerState.maxNitro,nitroActive:this.playerState.nitroActive,driftCharge:this.playerState.driftCharge,isDrifting:this.playerState.isDrifting,isAirborne:this.playerState.isAirborne,hull:this.playerState.hull,maxHull:this.playerState.maxHull,invulnActive:this.playerState.invulnTimer>0,coinsRun:this.playerState.coinsRun,bankedCoins:this.save.bankedCoins,combo:this.playerState.combo,comboTimer:this.playerState.comboTimer,wrongWay:this.playerState.wrongWay,countdownValue:this.mode==="countdown"?Math.ceil(this.countdownTimer):this.goBannerTimer>0?0:-1,playerMapX:this.playerRig.root.position.x,playerMapZ:this.playerRig.root.position.z,playerHeading:this.playerState.heading-this.playerState.slipAngle,rivalMapPoints:this.rivalMapPoints,minimapPoints:this.track.minimapPoints,muted:this.save.muted,progressPct:c,nextCheckpointPct:l};this.ui.updateHud(h)}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResize),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("pointerdown",this.handleFirstGesture),window.removeEventListener("blur",this.handleWindowBlur),this.clearRivals(),this.playerRig.dispose(),this.track.dispose(),this.particles.dispose(),this.postFX.dispose(),this.audio.dispose(),this.ui.dispose(),this.renderer.dispose()}}const yh=document.getElementById("game-canvas"),Sh=document.getElementById("ui-root");if(!yh||!Sh)throw new Error("Solaris Rush failed to initialize: missing #game-canvas or #ui-root.");const A_=new E_(yh,Sh);window.addEventListener("beforeunload",()=>{A_.dispose()});
