(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mo="174",Kh=0,$o=1,Zh=2,Fc=1,kc=2,bn=3,Vn=0,Re=1,Ge=2,En=0,Ni=1,je=2,Ko=3,Zo=4,Jh=5,ti=100,jh=101,Qh=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,Sa=204,ba=205,au=206,ou=207,lu=208,cu=209,hu=210,uu=211,du=212,fu=213,pu=214,wa=0,Ta=1,Ea=2,Oi=3,Aa=4,Ca=5,Ra=6,Pa=7,Bc=0,mu=1,gu=2,zn=0,Oc=1,zc=2,Gc=3,go=4,Vc=5,Hc=6,Wc=7,Xc=300,zi=301,Gi=302,La=303,Da=304,Rr=306,ms=1e3,on=1001,Ia=1002,Ye=1003,vu=1004,As=1005,dn=1006,Nr=1007,ni=1008,Rn=1009,qc=1010,Yc=1011,gs=1012,vo=1013,si=1014,fn=1015,An=1016,_o=1017,xo=1018,Vi=1020,$c=35902,Kc=1021,Zc=1022,ln=1023,Jc=1024,jc=1025,Fi=1026,Hi=1027,Mo=1028,yo=1029,Qc=1030,So=1031,bo=1033,gr=33776,vr=33777,_r=33778,xr=33779,Ua=35840,Na=35841,Fa=35842,ka=35843,Ba=36196,Oa=37492,za=37496,Ga=37808,Va=37809,Ha=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,$a=37815,Ka=37816,Za=37817,Ja=37818,ja=37819,Qa=37820,to=37821,Mr=36492,eo=36494,no=36495,th=36283,io=36284,so=36285,ro=36286,_u=3200,xu=3201,eh=0,Mu=1,wn="",Ne="srgb",Wi="srgb-linear",br="linear",le="srgb",mi=7680,Jo=519,yu=512,Su=513,bu=514,nh=515,wu=516,Tu=517,Eu=518,Au=519,jo=35044,Cs=35048,Qo="300 es",Tn=2e3,wr=2001;class Ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const hs=Math.PI/180,vs=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function wo(i,t){return(i%t+t)%t}function Cu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ru(i,t,e){return i!==t?(e-i)/(t-i):0}function us(i,t,e){return(1-e)*i+e*t}function Pu(i,t,e,n){return us(i,t,1-Math.exp(-e*n))}function Lu(i,t=1){return t-Math.abs(wo(i,t*2)-t)}function Du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Iu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nu(i,t){return i+Math.random()*(t-i)}function Fu(i){return i*(.5-Math.random())}function ku(i){i!==void 0&&(tl=i);let t=tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bu(i){return i*hs}function Ou(i){return i*vs}function zu(i){return(i&i-1)===0&&i!==0}function Gu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:hs,RAD2DEG:vs,generateUUID:oi,clamp:Yt,euclideanModulo:wo,mapLinear:Cu,inverseLerp:Ru,lerp:us,damp:Pu,pingpong:Lu,smoothstep:Du,smootherstep:Iu,randInt:Uu,randFloat:Nu,randFloatSpread:Fu,seededRandom:ku,degToRad:Bu,radToDeg:Ou,isPowerOfTwo:zu,ceilPowerOfTwo:Gu,floorPowerOfTwo:Vu,setQuaternionFromProperEuler:Hu,normalize:Ie,denormalize:Di};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,s,r,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],S=s[1],x=s[4],v=s[7],E=s[2],w=s[5],C=s[8];return r[0]=a*_+o*S+l*E,r[3]=a*g+o*x+l*w,r[6]=a*p+o*v+l*C,r[1]=c*_+h*S+u*E,r[4]=c*g+h*x+u*w,r[7]=c*p+h*v+u*C,r[2]=d*_+f*S+m*E,r[5]=d*g+f*x+m*w,r[8]=d*p+f*v+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fr.makeScale(t,e)),this}rotate(t){return this.premultiply(Fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fr=new Wt;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){const i=Tr("canvas");return i.style.display="block",i}const el={};function Jn(i){i in el||(el[i]=!0,console.warn(i))}function Xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const nl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){const i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?br:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:t,whitePoint:n,transfer:br,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:le,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}const ne=$u();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gi;class Ku{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gi===void 0&&(gi=Tr("canvas")),gi.width=t.width,gi.height=t.height;const n=gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zu=0;class To{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kr(s[a].image)):r.push(kr(s[a]))}else r=kr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ku.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ju=0;class Pe extends Ki{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=on,s=on,r=dn,a=ni,o=ln,l=Rn,c=Pe.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=oi(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Xc;Pe.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,E=(p+1)/2,w=(h+d)/4,C=(u+_)/4,R=(m+g)/4;return x>v&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=C/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=R/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ju extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new To(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends ju{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class sh extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qu extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-o;const p=l*d+c*f+h*m+u*_,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),w=Math.atan2(E,p*S);g=Math.sin(g*w)/E,o=Math.sin(o*w)/E}const v=o*S;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Br.copy(this).projectOnVector(t),this.sub(Br)}reflect(t){return this.sub(Br.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Br=new D,sl=new li;class ci{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rs.copy(n.boundingBox)),Rs.applyMatrix4(t.matrixWorld),this.union(Rs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Ps.subVectors(this.max,Qi),vi.subVectors(t.a,Qi),_i.subVectors(t.b,Qi),xi.subVectors(t.c,Qi),In.subVectors(_i,vi),Un.subVectors(xi,_i),Xn.subVectors(vi,xi);let e=[0,-In.z,In.y,0,-Un.z,Un.y,0,-Xn.z,Xn.y,In.z,0,-In.x,Un.z,0,-Un.x,Xn.z,0,-Xn.x,-In.y,In.x,0,-Un.y,Un.x,0,-Xn.y,Xn.x,0];return!Or(e,vi,_i,xi,Ps)||(e=[1,0,0,0,1,0,0,0,1],!Or(e,vi,_i,xi,Ps))?!1:(Ls.crossVectors(In,Un),e=[Ls.x,Ls.y,Ls.z],Or(e,vi,_i,xi,Ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vn=[new D,new D,new D,new D,new D,new D,new D,new D],nn=new D,Rs=new ci,vi=new D,_i=new D,xi=new D,In=new D,Un=new D,Xn=new D,Qi=new D,Ps=new D,Ls=new D,qn=new D;function Or(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qn.fromArray(i,r);const o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const td=new ci,ts=new D,zr=new D;class hi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(zr)),this.expandByPoint(ts.copy(t.center).sub(zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _n=new D,Gr=new D,Ds=new D,Nn=new D,Vr=new D,Is=new D,Hr=new D;class Eo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gr.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(Gr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ds),o=Nn.dot(this.direction),l=-Nn.dot(Ds),c=Nn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gr).addScaledVector(Ds,d),f}intersectSphere(t,e){_n.subVectors(t.center,this.origin);const n=_n.dot(this.direction),s=_n.dot(_n)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,n,s,r){Vr.subVectors(e,t),Is.subVectors(n,t),Hr.crossVectors(Vr,Is);let a=this.direction.dot(Hr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nn.subVectors(this.origin,t);const l=o*this.direction.dot(Is.crossVectors(Nn,Is));if(l<0)return null;const c=o*this.direction.dot(Vr.cross(Nn));if(c<0||l+c>a)return null;const h=-o*Nn.dot(Hr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,g){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Mi.setFromMatrixColumn(t,0).length(),r=1/Mi.setFromMatrixColumn(t,1).length(),a=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,nd)}lookAt(t,e,n){const s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Fn.crossVectors(n,We),Fn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Fn.crossVectors(n,We)),Fn.normalize(),Us.crossVectors(We,Fn),s[0]=Fn.x,s[4]=Us.x,s[8]=We.x,s[1]=Fn.y,s[5]=Us.y,s[9]=We.y,s[2]=Fn.z,s[6]=Us.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],x=n[7],v=n[11],E=n[15],w=s[0],C=s[4],R=s[8],y=s[12],M=s[1],L=s[5],F=s[9],N=s[13],k=s[2],W=s[6],z=s[10],Y=s[14],X=s[3],lt=s[7],J=s[11],pt=s[15];return r[0]=a*w+o*M+l*k+c*X,r[4]=a*C+o*L+l*W+c*lt,r[8]=a*R+o*F+l*z+c*J,r[12]=a*y+o*N+l*Y+c*pt,r[1]=h*w+u*M+d*k+f*X,r[5]=h*C+u*L+d*W+f*lt,r[9]=h*R+u*F+d*z+f*J,r[13]=h*y+u*N+d*Y+f*pt,r[2]=m*w+_*M+g*k+p*X,r[6]=m*C+_*L+g*W+p*lt,r[10]=m*R+_*F+g*z+p*J,r[14]=m*y+_*N+g*Y+p*pt,r[3]=S*w+x*M+v*k+E*X,r[7]=S*C+x*L+v*W+E*lt,r[11]=S*R+x*F+v*z+E*J,r[15]=S*y+x*N+v*Y+E*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],S=u*g*c-_*d*c+_*l*f-o*g*f-u*l*p+o*d*p,x=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,v=h*_*c-m*u*c+m*o*f-a*_*f-h*o*p+a*u*p,E=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,w=e*S+n*x+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=S*C,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*C,t[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*p+n*l*p)*C,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*C,t[4]=x*C,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*C,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*C,t[8]=v*C,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=E*C,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*C,t[14]=(m*o*s-a*_*s-m*n*l+e*_*l+a*n*g-e*o*g)*C,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,g=a*u,p=o*u,S=l*c,x=l*h,v=l*u,E=n.x,w=n.y,C=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+v)*E,s[2]=(m-x)*E,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(m+x)*C,s[9]=(g-S)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Mi.set(s[0],s[1],s[2]).length();const a=Mi.set(s[4],s[5],s[6]).length(),o=Mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],sn.copy(this);const c=1/r,h=1/a,u=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Tn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(o===Tn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===wr)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let m,_;if(o===Tn)m=(a+r)*u,_=-2*u;else if(o===wr)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mi=new D,sn=new Qt,ed=new D(0,0,0),nd=new D(1,1,1),Fn=new D,Us=new D,We=new D,rl=new Qt,al=new li;class hn{constructor(t=0,e=0,n=0,s=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class rh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let id=0;const ol=new D,yi=new li,xn=new Qt,Ns=new D,es=new D,sd=new D,rd=new li,ll=new D(1,0,0),cl=new D(0,1,0),hl=new D(0,0,1),ul={type:"added"},ad={type:"removed"},Si={type:"childadded",child:null},Wr={type:"childremoved",child:null};class xe extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new D,e=new hn,n=new li,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Wt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(es,Ns,this.up):xn.lookAt(Ns,es,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(xn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Si.child=t,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new D(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new D,Mn=new D,Xr=new D,yn=new D,bi=new D,wi=new D,dl=new D,qr=new D,Yr=new D,$r=new D,Kr=new ge,Zr=new ge,Jr=new ge;class an{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),Mn.subVectors(n,e),Xr.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(Mn),l=rn.dot(Xr),c=Mn.dot(Mn),h=Mn.dot(Xr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Kr.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),Kr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,n),Jr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kr,r.x),a.addScaledVector(Zr,r.y),a.addScaledVector(Jr,r.z),a}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),Mn.subVectors(t,e),rn.cross(Mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),rn.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;bi.subVectors(s,n),wi.subVectors(r,n),qr.subVectors(t,n);const l=bi.dot(qr),c=wi.dot(qr);if(l<=0&&c<=0)return e.copy(n);Yr.subVectors(t,s);const h=bi.dot(Yr),u=wi.dot(Yr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(bi,a);$r.subVectors(t,r);const f=bi.dot($r),m=wi.dot($r);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(wi,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return dl.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(dl,o);const p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(bi,a).addScaledVector(wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function jr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=wo(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jr(a,r,t+1/3),this.g=jr(a,r,t),this.b=jr(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ne.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Yt(Ce.r*255,0,255))*65536+Math.round(Yt(Ce.g*255,0,255))*256+Math.round(Yt(Ce.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ne){ne.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,s=Ce.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Fs);const n=us(kn.h,Fs.h,e),s=us(kn.s,Fs.s,e),r=us(kn.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new vt;vt.NAMES=ah;let od=0;class ui extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ni,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ba,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jt extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new D,ks=new ft;let ld=0;class fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jo&&(t.usage=this.usage),t}}class oh extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lh extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cd=0;const Ze=new Qt,Qr=new xe,Ti=new D,Xe=new ci,ns=new ci,Se=new D;class ue extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?lh:oh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Qr.lookAt(t),Qr.updateMatrix(),this.applyMatrix4(Qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(Xe.min,ns.min),Xe.expandByPoint(Se),Se.addVectors(Xe.max,ns.max),Xe.expandByPoint(Se)):(Xe.expandByPoint(ns.min),Xe.expandByPoint(ns.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Se.fromBufferAttribute(o,c),l&&(Ti.fromBufferAttribute(t,c),Se.add(Ti)),s=Math.max(s,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;const c=new D,h=new D,u=new D,d=new ft,f=new ft,m=new ft,_=new D,g=new D;function p(R,y,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[R].add(_),o[y].add(_),o[M].add(_),l[R].add(g),l[y].add(g),l[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,y=S.length;R<y;++R){const M=S[R],L=M.start,F=M.count;for(let N=L,k=L+F;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const x=new D,v=new D,E=new D,w=new D;function C(R){E.fromBufferAttribute(s,R),w.copy(E);const y=o[R];x.copy(y),x.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(w,y);const L=v.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,y=S.length;R<y;++R){const M=S[R],L=M.start,F=M.count;for(let N=L,k=L+F;N<k;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new Qt,Yn=new Eo,Bs=new hi,pl=new D,Os=new D,zs=new D,Gs=new D,ta=new D,Vs=new D,ml=new D,Hs=new D;class U extends xe{constructor(t=new ue,e=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Vs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ta.fromBufferAttribute(u,t),a?Vs.addScaledVector(ta,h):Vs.addScaledVector(ta.sub(e),h))}e.add(Vs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Bs.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Bs,pl)===null||Yn.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(fl.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,E=x;v<E;v+=3){const w=o.getX(v),C=o.getX(v+1),R=o.getX(v+2);s=Ws(this,p,t,n,c,h,u,w,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const S=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);s=Ws(this,a,t,n,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=S,E=x;v<E;v+=3){const w=v,C=v+1,R=v+2;s=Ws(this,p,t,n,c,h,u,w,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const S=g,x=g+1,v=g+2;s=Ws(this,a,t,n,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function hd(i,t,e,n,s,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vn,o),l===null)return null;Hs.copy(o),Hs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Hs);return c<e.near||c>e.far?null:{distance:c,point:Hs.clone(),object:i}}function Ws(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Os),i.getVertexPosition(l,zs),i.getVertexPosition(c,Gs);const h=hd(i,t,e,n,Os,zs,Gs,ml);if(h){const u=new D;an.getBarycoord(ml,Os,zs,Gs,u),s&&(h.uv=an.getInterpolatedAttribute(s,o,l,c,u,new ft)),r&&(h.uv1=an.getInterpolatedAttribute(r,o,l,c,u,new ft)),a&&(h.normal=an.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};an.getNormal(Os,zs,Gs,d.normal),h.face=d,h.barycoord=u}return h}class ot extends ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(_,g,p,S,x,v,E,w,C,R,y){const M=v/C,L=E/R,F=v/2,N=E/2,k=w/2,W=C+1,z=R+1;let Y=0,X=0;const lt=new D;for(let J=0;J<z;J++){const pt=J*L-N;for(let At=0;At<W;At++){const Nt=At*M-F;lt[_]=Nt*S,lt[g]=pt*x,lt[p]=k,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[g]=0,lt[p]=w>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(At/C),u.push(1-J/R),Y+=1}}for(let J=0;J<R;J++)for(let pt=0;pt<C;pt++){const At=d+pt+W*J,Nt=d+pt+W*(J+1),Z=d+(pt+1)+W*(J+1),ht=d+(pt+1)+W*J;l.push(At,Nt,ht),l.push(Nt,Z,ht),X+=6}o.addGroup(f,X,y),f+=X,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ue(i){const t={};for(let e=0;e<i.length;e++){const n=Xi(i[e]);for(const s in n)t[s]=n[s]}return t}function ud(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const _s={clone:Xi,merge:Ue};var dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Te extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hh extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Tn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new D,gl=new ft,vl=new ft;class Je extends hh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,gl,vl),e.subVectors(vl,gl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,Ai=1;class pd extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Ei,Ai,t,e);s.layers=this.layers,this.add(s);const r=new Je(Ei,Ai,t,e);r.layers=this.layers,this.add(r);const a=new Je(Ei,Ai,t,e);a.layers=this.layers,this.add(a);const o=new Je(Ei,Ai,t,e);o.layers=this.layers,this.add(o);const l=new Je(Ei,Ai,t,e);l.layers=this.layers,this.add(l);const c=new Je(Ei,Ai,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class uh extends Pe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class md extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:En});r.uniforms.tEquirect.value=e;const a=new U(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=dn),new pd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Kt extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gd={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Er{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new Er(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vd extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _d extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ci=new Qt,xl=new Qt,Xs=[],Ml=new ci,xd=new Qt,is=new U,ss=new hi;class qs extends U{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ci),Ml.copy(t.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ml)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ci),ss.copy(t.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ci),xl.multiplyMatrices(n,Ci),is.matrixWorld=xl,is.raycast(t,Xs);for(let a=0,o=Xs.length;a<o;a++){const l=Xs[a];l.instanceId=r,l.object=this,e.push(l)}Xs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _d(new Float32Array(s*this.count),s,this.count,Mo,fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const na=new D,Md=new D,yd=new Wt;class jn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=na.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yd.getNormalMatrix(t),s=this.coplanarPoint(na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new hi,Ys=new D;class Ao{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],S=s[13],x=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,g-f,v-p).normalize(),n[1].setComponents(l+r,d+c,g+f,v+p).normalize(),n[2].setComponents(l+a,d+h,g+m,v+S).normalize(),n[3].setComponents(l-a,d-h,g-m,v-S).normalize(),n[4].setComponents(l-o,d-u,g-_,v-x).normalize(),e===Tn)n[5].setComponents(l+o,d+u,g+_,v+x).normalize();else if(e===wr)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ys.x=s.normal.x>0?t.max.x:t.min.x,Ys.y=s.normal.y>0?t.max.y:t.min.y,Ys.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dh extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ar=new D,Cr=new D,yl=new Qt,rs=new Eo,$s=new hi,ia=new D,Sl=new D;class Sd extends xe{constructor(t=new ue,e=new dh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ar.fromBufferAttribute(e,s-1),Cr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ar.distanceTo(Cr);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),$s.radius+=r,t.ray.intersectsSphere($s)===!1)return;yl.copy(s).invert(),rs.copy(t.ray).applyMatrix4(yl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),S=h.getX(_+1),x=Ks(this,t,rs,l,p,S,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Ks(this,t,rs,l,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=Ks(this,t,rs,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Ks(this,t,rs,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ks(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ar.fromBufferAttribute(o,s),Cr.fromBufferAttribute(o,r),e.distanceSqToSegment(Ar,Cr,ia,Sl)>n)return;ia.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ia);if(!(c<t.near||c>t.far))return{distance:c,point:Sl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const bl=new D,wl=new D;class bd extends Sd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bl.fromBufferAttribute(e,s),wl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bl.distanceTo(wl);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fh extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Tl=new Qt,ao=new Eo,Zs=new hi,Js=new D;class wd extends xe{constructor(t=new ue,e=new fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;Tl.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Tl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);Js.fromBufferAttribute(u,g),El(Js,g,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Js.fromBufferAttribute(u,m),El(Js,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function El(i,t,e,n,s,r,a){const o=ao.distanceSqToPoint(i);if(o<e){const l=new D;ao.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ph extends Pe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mh extends Pe{constructor(t,e,n,s,r,a,o,l,c,h=Fi){if(h!==Fi&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fi&&(n=si),n===void 0&&h===Hi&&(n=Vi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new To(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new Qt;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Co extends mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Td extends Co{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ro(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const js=new D,sa=new Ro,ra=new Ro,aa=new Ro;class gh extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(js.subVectors(s[0],s[1]).add(s[0]),c=js);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(js.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),sa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),ra.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),aa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(sa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ra.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),aa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(sa.calc(l),ra.calc(l),aa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Al(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Ed(i,t){const e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Cd(i,t){return i*i*t}function ds(i,t,e,n){return Ed(i,t)+Ad(i,e)+Cd(i,n)}function Rd(i,t){const e=1-i;return e*e*e*t}function Pd(i,t){const e=1-i;return 3*e*e*i*t}function Ld(i,t){return 3*(1-i)*i*i*t}function Dd(i,t){return i*i*i*t}function fs(i,t,e,n,s){return Rd(i,t)+Pd(i,e)+Ld(i,n)+Dd(i,s)}class vh extends mn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,s.x,r.x,a.x,o.x),fs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Id extends mn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,s.x,r.x,a.x,o.x),fs(t,s.y,r.y,a.y,o.y),fs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _h extends mn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends mn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends mn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,s.x,r.x,a.x),ds(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends mn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,s.x,r.x,a.x),ds(t,s.y,r.y,a.y),ds(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Al(o,l.x,c.x,h.x,u.x),Al(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var oo=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:gh,CubicBezierCurve:vh,CubicBezierCurve3:Id,EllipseCurve:Co,LineCurve:_h,LineCurve3:Ud,QuadraticBezierCurve:xh,QuadraticBezierCurve3:Nd,SplineCurve:Mh});class Fd extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new oo[s.type]().fromJSON(s))}return this}}class Cl extends Fd{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _h(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new xh(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new vh(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Mh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Co(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ri extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $t extends ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;S(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function S(){const v=new D,E=new D;let w=0;const C=(e-t)/n;for(let R=0;R<=r;R++){const y=[],M=R/r,L=M*(e-t)+t;for(let F=0;F<=s;F++){const N=F/s,k=N*l+o,W=Math.sin(k),z=Math.cos(k);E.x=L*W,E.y=-M*n+g,E.z=L*z,u.push(E.x,E.y,E.z),v.set(W,C,z).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-M),y.push(m++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const M=_[y][R],L=_[y+1][R],F=_[y+1][R+1],N=_[y][R+1];(t>0||y!==0)&&(h.push(M,L,N),w+=3),(e>0||y!==r-1)&&(h.push(L,F,N),w+=3)}c.addGroup(p,w,0),p+=w}function x(v){const E=m,w=new ft,C=new D;let R=0;const y=v===!0?t:e,M=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;const L=m;for(let F=0;F<=s;F++){const k=F/s*l+o,W=Math.cos(k),z=Math.sin(k);C.x=y*z,C.y=g*M,C.z=y*W,u.push(C.x,C.y,C.z),d.push(0,M,0),w.x=W*.5+.5,w.y=z*.5*M+.5,f.push(w.x,w.y),m++}for(let F=0;F<s;F++){const N=E+F,k=L+F;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class be extends $t{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ws extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const x=new D,v=new D,E=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],x),f(e[w+1],v),f(e[w+2],E),l(x,v,E,S)}function l(S,x,v,E){const w=E+1,C=[];for(let R=0;R<=w;R++){C[R]=[];const y=S.clone().lerp(v,R/w),M=x.clone().lerp(v,R/w),L=w-R;for(let F=0;F<=L;F++)F===0&&R===w?C[R][F]=y:C[R][F]=y.clone().lerp(M,F/L)}for(let R=0;R<w;R++)for(let y=0;y<2*(w-R)-1;y++){const M=Math.floor(y/2);y%2===0?(d(C[R][M+1]),d(C[R+1][M]),d(C[R][M])):(d(C[R][M+1]),d(C[R+1][M+1]),d(C[R+1][M]))}}function c(S){const x=new D;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(S),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const S=new D;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];const v=g(S)/2/Math.PI+.5,E=p(S)/Math.PI+.5;a.push(v,1-E)}m(),u()}function u(){for(let S=0;S<a.length;S+=6){const x=a[S+0],v=a[S+2],E=a[S+4],w=Math.max(x,v,E),C=Math.min(x,v,E);w>.9&&C<.1&&(x<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),E<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,x){const v=S*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function m(){const S=new D,x=new D,v=new D,E=new D,w=new ft,C=new ft,R=new ft;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),w.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),E.copy(S).add(x).add(v).divideScalar(3);const L=g(E);_(w,M+0,S,L),_(C,M+2,x,L),_(R,M+4,v,L)}}function _(S,x,v,E){E<0&&S.x===1&&(a[x]=S.x-1),v.x===0&&v.z===0&&(a[x]=E/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.vertices,t.indices,t.radius,t.details)}}class xs extends ws{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xs(t.radius,t.detail)}}class yh extends Cl{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Cl().fromJSON(s))}return this}}class kd{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let a=Sh(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,m;if(s&&(a=Vd(t,e,a,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let _=n;_<r;_+=n)d=t[_],f=t[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);m=Math.max(h-l,u-c),m=m!==0?32767/m:0}return Ms(a,o,n,l,c,m,0),o}}function Sh(i,t,e,n,s){let r,a;if(s===Qd(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Rl(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Rl(r,i[r],i[r+1],a);return a&&Pr(a,a.next)&&(Ss(a),a=a.next),a}function ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||de(e.prev,e,e.next)===0)){if(Ss(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ms(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Yd(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Od(i,n,s,r):Bd(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ss(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zd(ai(i),t,e),Ms(i,t,e,n,s,r,2)):a===2&&Gd(i,t,e,n,s,r):Ms(ai(i),t,e,n,s,r,1);break}}}function Bd(i){const t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ii(s,o,r,l,a,c,m.x,m.y)&&de(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Od(i,t,e,n){const s=i.prev,r=i,a=i.next;if(de(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=lo(f,m,t,e,n),S=lo(_,g,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Ii(o,h,l,u,c,d,x.x,x.y)&&de(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Ii(o,h,l,u,c,d,v.x,v.y)&&de(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&Ii(o,h,l,u,c,d,x.x,x.y)&&de(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Ii(o,h,l,u,c,d,v.x,v.y)&&de(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zd(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Pr(s,r)&&bh(s,n,n.next,r)&&ys(s,r)&&ys(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ss(n),Ss(n.next),n=i=r),n=n.next}while(n!==i);return ai(n)}function Gd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zd(a,o)){let l=wh(a,o);a=ai(a,a.next),l=ai(l,l.next),Ms(a,t,e,n,s,r,0),Ms(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vd(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Sh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Kd(c));for(s.sort(Hd),r=0;r<s.length;r++)e=Wd(s[r],e);return e}function Hd(i,t){return i.x-t.x}function Wd(i,t){const e=Xd(i,t);if(!e)return t;const n=wh(e,i);return ai(n,n.next),ai(e,e.next)}function Xd(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ii(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ys(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&qd(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function qd(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function Yd(i,t,e,n){let s=i;do s.z===0&&(s.z=lo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$d(s)}function $d(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function lo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ii(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jd(i,t)&&(ys(i,t)&&ys(t,i)&&jd(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||Pr(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function bh(i,t,e,n){const s=tr(de(i,t,e)),r=tr(de(i,t,n)),a=tr(de(e,n,i)),o=tr(de(e,n,t));return!!(s!==r&&a!==o||s===0&&Qs(i,e,t)||r===0&&Qs(i,n,t)||a===0&&Qs(e,i,n)||o===0&&Qs(e,t,n))}function Qs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function tr(i){return i>0?1:i<0?-1:0}function Jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ys(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function jd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wh(i,t){const e=new co(i.i,i.x,i.y),n=new co(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rl(i,t,e,n){const s=new co(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ss(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function co(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ps{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ps.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Pl(t),Ll(n,t);let a=t.length;e.forEach(Pl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ll(n,e[l]);const o=kd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Pl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ll(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Po extends ue{constructor(t=new yh([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:tf;let x,v=!1,E,w,C,R;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,E=p.computeFrenetFrames(h,!1),w=new D,C=new D,R=new D),d||(g=0,f=0,m=0,_=0);const y=o.extractPoints(c);let M=y.shape;const L=y.holes;if(!ps.isClockWise(M)){M=M.reverse();for(let B=0,I=L.length;B<I;B++){const b=L[B];ps.isClockWise(b)&&(L[B]=b.reverse())}}const N=ps.triangulateShape(M,L),k=M;for(let B=0,I=L.length;B<I;B++){const b=L[B];M=M.concat(b)}function W(B,I,b){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(I,b)}const z=M.length,Y=N.length;function X(B,I,b){let st,Q,mt;const et=B.x-I.x,Rt=B.y-I.y,at=b.x-B.x,P=b.y-B.y,T=et*et+Rt*Rt,V=et*P-Rt*at;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(T),nt=Math.sqrt(at*at+P*P),tt=I.x-Rt/K,Lt=I.y+et/K,_t=b.x-P/nt,Ct=b.y+at/nt,Zt=((_t-tt)*P-(Ct-Lt)*at)/(et*P-Rt*at);st=tt+et*Zt-B.x,Q=Lt+Rt*Zt-B.y;const dt=st*st+Q*Q;if(dt<=2)return new ft(st,Q);mt=Math.sqrt(dt/2)}else{let K=!1;et>Number.EPSILON?at>Number.EPSILON&&(K=!0):et<-Number.EPSILON?at<-Number.EPSILON&&(K=!0):Math.sign(Rt)===Math.sign(P)&&(K=!0),K?(st=-Rt,Q=et,mt=Math.sqrt(T)):(st=et,Q=Rt,mt=Math.sqrt(T/2))}return new ft(st/mt,Q/mt)}const lt=[];for(let B=0,I=k.length,b=I-1,st=B+1;B<I;B++,b++,st++)b===I&&(b=0),st===I&&(st=0),lt[B]=X(k[B],k[b],k[st]);const J=[];let pt,At=lt.concat();for(let B=0,I=L.length;B<I;B++){const b=L[B];pt=[];for(let st=0,Q=b.length,mt=Q-1,et=st+1;st<Q;st++,mt++,et++)mt===Q&&(mt=0),et===Q&&(et=0),pt[st]=X(b[st],b[mt],b[et]);J.push(pt),At=At.concat(pt)}for(let B=0;B<g;B++){const I=B/g,b=f*Math.cos(I*Math.PI/2),st=m*Math.sin(I*Math.PI/2)+_;for(let Q=0,mt=k.length;Q<mt;Q++){const et=W(k[Q],lt[Q],st);ut(et.x,et.y,-b)}for(let Q=0,mt=L.length;Q<mt;Q++){const et=L[Q];pt=J[Q];for(let Rt=0,at=et.length;Rt<at;Rt++){const P=W(et[Rt],pt[Rt],st);ut(P.x,P.y,-b)}}}const Nt=m+_;for(let B=0;B<z;B++){const I=d?W(M[B],At[B],Nt):M[B];v?(C.copy(E.normals[0]).multiplyScalar(I.x),w.copy(E.binormals[0]).multiplyScalar(I.y),R.copy(x[0]).add(C).add(w),ut(R.x,R.y,R.z)):ut(I.x,I.y,0)}for(let B=1;B<=h;B++)for(let I=0;I<z;I++){const b=d?W(M[I],At[I],Nt):M[I];v?(C.copy(E.normals[B]).multiplyScalar(b.x),w.copy(E.binormals[B]).multiplyScalar(b.y),R.copy(x[B]).add(C).add(w),ut(R.x,R.y,R.z)):ut(b.x,b.y,u/h*B)}for(let B=g-1;B>=0;B--){const I=B/g,b=f*Math.cos(I*Math.PI/2),st=m*Math.sin(I*Math.PI/2)+_;for(let Q=0,mt=k.length;Q<mt;Q++){const et=W(k[Q],lt[Q],st);ut(et.x,et.y,u+b)}for(let Q=0,mt=L.length;Q<mt;Q++){const et=L[Q];pt=J[Q];for(let Rt=0,at=et.length;Rt<at;Rt++){const P=W(et[Rt],pt[Rt],st);v?ut(P.x,P.y+x[h-1].y,x[h-1].x+b):ut(P.x,P.y,u+b)}}}Z(),ht();function Z(){const B=s.length/3;if(d){let I=0,b=z*I;for(let st=0;st<Y;st++){const Q=N[st];Tt(Q[2]+b,Q[1]+b,Q[0]+b)}I=h+g*2,b=z*I;for(let st=0;st<Y;st++){const Q=N[st];Tt(Q[0]+b,Q[1]+b,Q[2]+b)}}else{for(let I=0;I<Y;I++){const b=N[I];Tt(b[2],b[1],b[0])}for(let I=0;I<Y;I++){const b=N[I];Tt(b[0]+z*h,b[1]+z*h,b[2]+z*h)}}n.addGroup(B,s.length/3-B,0)}function ht(){const B=s.length/3;let I=0;St(k,I),I+=k.length;for(let b=0,st=L.length;b<st;b++){const Q=L[b];St(Q,I),I+=Q.length}n.addGroup(B,s.length/3-B,1)}function St(B,I){let b=B.length;for(;--b>=0;){const st=b;let Q=b-1;Q<0&&(Q=B.length-1);for(let mt=0,et=h+g*2;mt<et;mt++){const Rt=z*mt,at=z*(mt+1),P=I+st+Rt,T=I+Q+Rt,V=I+Q+at,K=I+st+at;Vt(P,T,V,K)}}}function ut(B,I,b){l.push(B),l.push(I),l.push(b)}function Tt(B,I,b){Et(B),Et(I),Et(b);const st=s.length/3,Q=S.generateTopUV(n,s,st-3,st-2,st-1);rt(Q[0]),rt(Q[1]),rt(Q[2])}function Vt(B,I,b,st){Et(B),Et(I),Et(st),Et(I),Et(b),Et(st);const Q=s.length/3,mt=S.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);rt(mt[0]),rt(mt[1]),rt(mt[3]),rt(mt[1]),rt(mt[2]),rt(mt[3])}function Et(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function rt(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ef(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oo[s.type]().fromJSON(s)),new Po(n,t.options)}}const tf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-u),new ft(d,1-m),new ft(_,1-p)]:[new ft(o,1-l),new ft(h,1-u),new ft(f,1-m),new ft(g,1-p)]}};function ef(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Lo extends ws{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class Do extends ws{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Do(t.radius,t.detail)}}class Ve extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const S=p*d-a;for(let x=0;x<c;x++){const v=x*u-r;m.push(v,-S,0),_.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const x=S+c*p,v=S+c*(p+1),E=S+1+c*(p+1),w=S+1+c*p;f.push(x,v,w),f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}class Io extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new D,m=new ft;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const S=p+g,x=S,v=S+n+1,E=S+n+2,w=S+1;o.push(x,v,w),o.push(v,E,w)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class di extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const S=[],x=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+v,1-x),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const x=h[p][S+1],v=h[p][S],E=h[p+1][S],w=h[p+1][S+1];(p!==0||a>0)&&f.push(x,v,w),(p!==n-1||l<Math.PI)&&f.push(v,E,w)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;a.push(_,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class nf extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gt extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class er extends gt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class sf extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rf extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Uo extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class af extends Uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oa=new Qt,Dl=new D,Il=new D;class of{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dl),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class No extends hh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lf extends of{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ul extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new lf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cf extends Uo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class hf extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class uf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Nl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Nl(){return performance.now()}function Fl(i,t,e,n){const s=df(n);switch(e){case Kc:return i*t;case Jc:return i*t;case jc:return i*t*2;case Mo:return i*t/s.components*s.byteLength;case yo:return i*t/s.components*s.byteLength;case Qc:return i*t*2/s.components*s.byteLength;case So:return i*t*2/s.components*s.byteLength;case Zc:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case bo:return i*t*4/s.components*s.byteLength;case gr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _r:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case ka:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Fa:return Math.max(i,8)*Math.max(t,8)/2;case Ba:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mr:case eo:case no:return Math.ceil(i/4)*Math.ceil(t/4)*16;case th:case io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case so:case ro:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function df(i){switch(i){case Rn:case qc:return{byteLength:1,components:1};case gs:case Yc:case An:return{byteLength:2,components:1};case _o:case xo:return{byteLength:2,components:4};case si:case vo:case fn:return{byteLength:4,components:1};case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Th(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ff(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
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
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Af=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,dp=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,zm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:vf,alphatest_fragment:_f,alphatest_pars_fragment:xf,aomap_fragment:Mf,aomap_pars_fragment:yf,batching_pars_vertex:Sf,batching_vertex:bf,begin_vertex:wf,beginnormal_vertex:Tf,bsdfs:Ef,iridescence_fragment:Af,bumpmap_pars_fragment:Cf,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Pf,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:If,color_pars_fragment:Uf,color_pars_vertex:Nf,color_vertex:Ff,common:kf,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:Of,displacementmap_pars_vertex:zf,displacementmap_vertex:Gf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Hf,colorspace_fragment:Wf,colorspace_pars_fragment:Xf,envmap_fragment:qf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:$f,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:ap,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:jf,fog_fragment:Qf,fog_pars_fragment:tp,gradientmap_pars_fragment:ep,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:op,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:xp,map_fragment:Mp,map_pars_fragment:yp,map_particle_fragment:Sp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Tp,morphinstance_vertex:Ep,morphcolor_vertex:Ap,morphnormal_vertex:Cp,morphtarget_pars_vertex:Rp,morphtarget_vertex:Pp,normal_fragment_begin:Lp,normal_fragment_maps:Dp,normal_pars_fragment:Ip,normal_pars_vertex:Up,normal_vertex:Np,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:zp,opaque_fragment:Gp,packing:Vp,premultiplied_alpha_fragment:Hp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:jp,skinbase_vertex:Qp,skinning_pars_vertex:tm,skinning_vertex:em,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:hm,uv_vertex:um,worldpos_vertex:dm,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:vm,cube_frag:_m,depth_vert:xm,depth_frag:Mm,distanceRGBA_vert:ym,distanceRGBA_frag:Sm,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:Em,meshbasic_vert:Am,meshbasic_frag:Cm,meshlambert_vert:Rm,meshlambert_frag:Pm,meshmatcap_vert:Lm,meshmatcap_frag:Dm,meshnormal_vert:Im,meshnormal_frag:Um,meshphong_vert:Nm,meshphong_frag:Fm,meshphysical_vert:km,meshphysical_frag:Bm,meshtoon_vert:Om,meshtoon_frag:zm,points_vert:Gm,points_frag:Vm,shadow_vert:Hm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm},xt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},un={basic:{uniforms:Ue([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ue([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new vt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ue([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ue([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ue([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new vt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ue([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ue([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ue([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ue([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ue([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ue([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ue([xt.common,xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ue([xt.lights,xt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};un.physical={uniforms:Ue([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const nr={r:0,b:0,g:0},Kn=new hn,Ym=new Qt;function $m(i,t,e,n,s,r,a){const o=new vt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const E=m(x);E===null?p(o,l):E&&E.isColor&&(p(E,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,v){const E=m(v);E&&(E.isCubeTexture||E.mapping===Rr)?(h===void 0&&(h=new U(new ot(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Xi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Kn.copy(v.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(Kn)),h.material.toneMapped=ne.getTransfer(E.colorSpace)!==le,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new U(new Ve(2,2),new Te({name:"BackgroundMaterial",uniforms:Xi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ne.getTransfer(E.colorSpace)!==le,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(nr,ch(i)),n.buffers.color.setClear(nr.r,nr.g,nr.b,v,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:g,dispose:S}}function Km(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,L,F,N,k){let W=!1;const z=u(N,F,L);r!==z&&(r=z,c(r.object)),W=f(M,N,F,k),W&&m(M,N,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(M,L,F,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,F){const N=F.wireframe===!0;let k=n[M.id];k===void 0&&(k={},n[M.id]=k);let W=k[L.id];W===void 0&&(W={},k[L.id]=W);let z=W[N];return z===void 0&&(z=d(l()),W[N]=z),z}function d(M){const L=[],F=[],N=[];for(let k=0;k<e;k++)L[k]=0,F[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,L,F,N){const k=r.attributes,W=L.attributes;let z=0;const Y=F.getAttributes();for(const X in Y)if(Y[X].location>=0){const J=k[X];let pt=W[X];if(pt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),J===void 0||J.attribute!==pt||pt&&J.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function m(M,L,F,N){const k={},W=L.attributes;let z=0;const Y=F.getAttributes();for(const X in Y)if(Y[X].location>=0){let J=W[X];J===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));const pt={};pt.attribute=J,J&&J.data&&(pt.data=J.data),k[X]=pt,z++}r.attributes=k,r.attributesNum=z,r.index=N}function _(){const M=r.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){const F=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;F[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),k[M]!==L&&(i.vertexAttribDivisor(M,L),k[M]=L)}function S(){const M=r.newAttributes,L=r.enabledAttributes;for(let F=0,N=L.length;F<N;F++)L[F]!==M[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function x(M,L,F,N,k,W,z){z===!0?i.vertexAttribIPointer(M,L,F,k,W):i.vertexAttribPointer(M,L,F,N,k,W)}function v(M,L,F,N){_();const k=N.attributes,W=F.getAttributes(),z=L.defaultAttributeValues;for(const Y in W){const X=W[Y];if(X.location>=0){let lt=k[Y];if(lt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const J=lt.normalized,pt=lt.itemSize,At=t.get(lt);if(At===void 0)continue;const Nt=At.buffer,Z=At.type,ht=At.bytesPerElement,St=Z===i.INT||Z===i.UNSIGNED_INT||lt.gpuType===vo;if(lt.isInterleavedBufferAttribute){const ut=lt.data,Tt=ut.stride,Vt=lt.offset;if(ut.isInstancedInterleavedBuffer){for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et,ut.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Et=0;Et<X.locationSize;Et++)g(X.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let Et=0;Et<X.locationSize;Et++)x(X.location+Et,pt/X.locationSize,Z,J,Tt*ht,(Vt+pt/X.locationSize*Et)*ht,St)}else{if(lt.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)p(X.location+ut,lt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ut=0;ut<X.locationSize;ut++)g(X.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let ut=0;ut<X.locationSize;ut++)x(X.location+ut,pt/X.locationSize,Z,J,pt*ht,pt/X.locationSize*ut*ht,St)}}else if(z!==void 0){const J=z[Y];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(X.location,J);break;case 3:i.vertexAttrib3fv(X.location,J);break;case 4:i.vertexAttrib4fv(X.location,J);break;default:i.vertexAttrib1fv(X.location,J)}}}}S()}function E(){R();for(const M in n){const L=n[M];for(const F in L){const N=L[F];for(const k in N)h(N[k].object),delete N[k];delete L[F]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const F in L){const N=L[F];for(const k in N)h(N[k].object),delete N[k];delete L[F]}delete n[M.id]}function C(M){for(const L in n){const F=n[L];if(F[M.id]===void 0)continue;const N=F[M.id];for(const k in N)h(N[k].object),delete N[k];delete F[M.id]}}function R(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Zm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const R=C===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Rn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fn&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function jm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new jn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const S=r?0:n,x=S*4;let v=p.clippingState||null;l.value=v,v=h(m,d,x,f);for(let E=0;E!==x;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Qm(i){let t=new WeakMap;function e(a,o){return o===La?a.mapping=zi:o===Da&&(a.mapping=Gi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===La||o===Da)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new md(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ui=4,kl=[.125,.215,.35,.446,.526,.582],ei=20,la=new No,Bl=new vt;let ca=null,ha=0,ua=0,da=!1;const Qn=(1+Math.sqrt(5))/2,Ri=1/Qn,Ol=[new D(-Qn,Ri,0),new D(Qn,Ri,0),new D(-Ri,0,Qn),new D(Ri,0,Qn),new D(0,Qn,-Ri),new D(0,Qn,Ri),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],t0=new D;class zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=t0}=r;ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ca,ha,ua),this._renderer.xr.enabled=da,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:An,format:ln,colorSpace:Wi,depthBuffer:!1},s=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e0(r)),this._blurMaterial=n0(r,t,e)}return s}_compileMaterial(t){const e=new U(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,n,s,r){const l=new Je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Bl),u.toneMapping=zn,u.autoClear=!1;const m=new jt({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),_=new U(new ot,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Bl),g=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const v=this._cubeSize;ir(s,x*v,S>2?v:0,v,v),u.setRenderTarget(s),g&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zi||t.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new U(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,la)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ol[(s-r-1)%Ol.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new U(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ei-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ei;g>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ei}`);const p=[];let S=0;for(let C=0;C<ei;++C){const R=C/_,y=Math.exp(-R*R/2);p.push(y),C===0?S+=y:C<g&&(S+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const v=this._sizeLods[s],E=3*v*(s>x-Ui?s-x+Ui:0),w=4*(this._cubeSize-v);ir(e,E,w,3*v,2*v),l.setRenderTarget(e),l.render(u,la)}}function e0(i){const t=[],e=[],n=[];let s=i;const r=i-Ui+1+kl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ui?l=kl[a-i+Ui-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,R=w>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];S.set(y,_*m*w),x.set(d,g*m*w);const M=[w,w,w,w,w,w];v.set(M,p*m*w)}const E=new ue;E.setAttribute("position",new fe(S,_)),E.setAttribute("uv",new fe(x,g)),E.setAttribute("faceIndex",new fe(v,p)),t.push(E),s>Ui&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gl(i,t,e){const n=new cn(i,t,e);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function n0(i,t,e){const n=new Float32Array(ei),s=new D(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Vl(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Hl(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Fo(){return`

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
	`}function i0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===La||l===Da,h=l===zi||l===Gi;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new zl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new zl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function s0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Jn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r0(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let x=0,v=S.length;x<v;x+=3){const E=S[x+0],w=S[x+1],C=S[x+2];d.push(E,w,w,C,C,E)}}else if(m!==void 0){const S=m.array;_=m.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const E=x+0,w=x+1,C=x+2;d.push(E,w,w,C,C,E)}}else return;const g=new(ih(d)?lh:oh)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function a0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,t,e){const n=new WeakMap,s=new ge;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let E=o.attributes.position.count*v,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*w*4*u),R=new sh(C,E,w,u);R.type=fn,R.needsUpdate=!0;const y=v*4;for(let L=0;L<u;L++){const F=p[L],N=S[L],k=x[L],W=E*w*4*L;for(let z=0;z<F.count;z++){const Y=z*y;m===!0&&(s.fromBufferAttribute(F,z),C[W+Y+0]=s.x,C[W+Y+1]=s.y,C[W+Y+2]=s.z,C[W+Y+3]=0),_===!0&&(s.fromBufferAttribute(N,z),C[W+Y+4]=s.x,C[W+Y+5]=s.y,C[W+Y+6]=s.z,C[W+Y+7]=0),g===!0&&(s.fromBufferAttribute(k,z),C[W+Y+8]=s.x,C[W+Y+9]=s.y,C[W+Y+10]=s.z,C[W+Y+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ft(E,w)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Eh=new Pe,Wl=new mh(1,1),Ah=new sh,Ch=new Qu,Rh=new uh,Xl=[],ql=[],Yl=new Float32Array(16),$l=new Float32Array(9),Kl=new Float32Array(4);function Zi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Xl[s];if(r===void 0&&(r=new Float32Array(s),Xl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lr(i,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function p0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Kl.set(n),i.uniformMatrix2fv(this.addr,!1,Kl),ye(e,n)}}function m0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),ye(e,n)}}function g0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Yl.set(n),i.uniformMatrix4fv(this.addr,!1,Yl),ye(e,n)}}function v0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function T0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wl.compareFunction=nh,r=Wl):r=Eh,e.setTexture2D(t||r,s)}function E0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ch,s)}function A0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function C0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ah,s)}function R0(i){switch(i){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return v0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return M0;case 5125:return y0;case 36294:return S0;case 36295:return b0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}function P0(i,t){i.uniform1fv(this.addr,t)}function L0(i,t){const e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){const e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function I0(i,t){const e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function U0(i,t){const e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N0(i,t){const e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F0(i,t){const e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k0(i,t){i.uniform1iv(this.addr,t)}function B0(i,t){i.uniform2iv(this.addr,t)}function O0(i,t){i.uniform3iv(this.addr,t)}function z0(i,t){i.uniform4iv(this.addr,t)}function G0(i,t){i.uniform1uiv(this.addr,t)}function V0(i,t){i.uniform2uiv(this.addr,t)}function H0(i,t){i.uniform3uiv(this.addr,t)}function W0(i,t){i.uniform4uiv(this.addr,t)}function X0(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Eh,r[a])}function q0(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ch,r[a])}function Y0(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rh,r[a])}function $0(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ah,r[a])}function K0(i){switch(i){case 5126:return P0;case 35664:return L0;case 35665:return D0;case 35666:return I0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return k0;case 35667:case 35671:return B0;case 35668:case 35672:return O0;case 35669:case 35673:return z0;case 5125:return G0;case 36294:return V0;case 36295:return H0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return $0}}class Z0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R0(e.type)}}class J0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K0(e.type)}}class j0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function Zl(i,t){i.seq.push(t),i.map[t.id]=t}function Q0(i,t,e){const n=i.name,s=n.length;for(fa.lastIndex=0;;){const r=fa.exec(n),a=fa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zl(e,c===void 0?new Z0(o,i,t):new J0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new j0(o),Zl(e,u)),e=u}}}class yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Q0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Jl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const tg=37297;let eg=0;function ng(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const jl=new Wt;function ig(i){ne._getMatrix(jl,ne.workingColorSpace,i);const t=`mat3( ${jl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ql(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ng(i.getShaderSource(t),a)}else return s}function sg(i,t){const e=ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rg(i,t){let e;switch(t){case Oc:e="Linear";break;case zc:e="Reinhard";break;case Gc:e="Cineon";break;case go:e="ACESFilmic";break;case Hc:e="AgX";break;case Wc:e="Neutral";break;case Vc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new D;function ag(){ne.getLuminanceCoefficients(sr);const i=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function lg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cs(i){return i!==""}function tc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ec(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ho(i){return i.replace(hg,dg)}const ug=new Map;function dg(i,t){let e=qt[t];if(e===void 0){const n=ug.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ho(e)}const fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(i){return i.replace(fg,pg)}function pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function mg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function gg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Gi:t="ENVMAP_TYPE_CUBE";break;case Rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gi:t="ENVMAP_MODE_REFRACTION";break}return t}function _g(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bc:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function xg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=mg(e),c=gg(e),h=vg(e),u=_g(e),d=xg(e),f=og(e),m=lg(r),_=s.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cs).join(`
`),p.length>0&&(p+=`
`)):(g=[ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),p=[ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?qt.tonemapping_pars_fragment:"",e.toneMapping!==zn?rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,sg("linearToOutputTexel",e.outputColorSpace),ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),a=ho(a),a=tc(a,e),a=ec(a,e),o=ho(o),o=tc(o,e),o=ec(o,e),a=nc(a),o=nc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+g+a,v=S+p+o,E=Jl(s,s.VERTEX_SHADER,x),w=Jl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(E).trim(),k=s.getShaderInfoLog(w).trim();let W=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{const Y=Ql(s,E,"vertex"),X=Ql(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+Y+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||k==="")&&(z=!1);z&&(L.diagnostics={runnable:W,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(E),s.deleteShader(w),R=new yr(s,_),y=cg(s,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,tg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let yg=0;class Sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bg(t),e.set(t,n)),n}}class bg{constructor(t){this.id=yg++,this.code=t,this.usedTimes=0}}function wg(i,t,e,n,s,r,a){const o=new rh,l=new Sg,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,M,L,F,N){const k=F.fog,W=N.geometry,z=y.isMeshStandardMaterial?F.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),X=Y&&Y.mapping===Rr?Y.image.height:null,lt=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const J=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=J!==void 0?J.length:0;let At=0;W.morphAttributes.position!==void 0&&(At=1),W.morphAttributes.normal!==void 0&&(At=2),W.morphAttributes.color!==void 0&&(At=3);let Nt,Z,ht,St;if(lt){const oe=un[lt];Nt=oe.vertexShader,Z=oe.fragmentShader}else Nt=y.vertexShader,Z=y.fragmentShader,l.update(y),ht=l.getVertexShaderID(y),St=l.getFragmentShaderID(y);const ut=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,Et=N.isBatchedMesh===!0,rt=!!y.map,B=!!y.matcap,I=!!Y,b=!!y.aoMap,st=!!y.lightMap,Q=!!y.bumpMap,mt=!!y.normalMap,et=!!y.displacementMap,Rt=!!y.emissiveMap,at=!!y.metalnessMap,P=!!y.roughnessMap,T=y.anisotropy>0,V=y.clearcoat>0,K=y.dispersion>0,nt=y.iridescence>0,tt=y.sheen>0,Lt=y.transmission>0,_t=T&&!!y.anisotropyMap,Ct=V&&!!y.clearcoatMap,Zt=V&&!!y.clearcoatNormalMap,dt=V&&!!y.clearcoatRoughnessMap,Dt=nt&&!!y.iridescenceMap,Bt=nt&&!!y.iridescenceThicknessMap,Ot=tt&&!!y.sheenColorMap,It=tt&&!!y.sheenRoughnessMap,te=!!y.specularMap,Xt=!!y.specularColorMap,ce=!!y.specularIntensityMap,O=Lt&&!!y.transmissionMap,Mt=Lt&&!!y.thicknessMap,j=!!y.gradientMap,it=!!y.alphaMap,wt=y.alphaTest>0,bt=!!y.alphaHash,Ht=!!y.extensions;let pe=zn;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Ee={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:Nt,fragmentShader:Z,defines:y.defines,customVertexShaderID:ht,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Et,batchingColor:Et&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Wi,alphaToCoverage:!!y.alphaToCoverage,map:rt,matcap:B,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:X,aoMap:b,lightMap:st,bumpMap:Q,normalMap:mt,displacementMap:d&&et,emissiveMap:Rt,normalMapObjectSpace:mt&&y.normalMapType===Mu,normalMapTangentSpace:mt&&y.normalMapType===eh,metalnessMap:at,roughnessMap:P,anisotropy:T,anisotropyMap:_t,clearcoat:V,clearcoatMap:Ct,clearcoatNormalMap:Zt,clearcoatRoughnessMap:dt,dispersion:K,iridescence:nt,iridescenceMap:Dt,iridescenceThicknessMap:Bt,sheen:tt,sheenColorMap:Ot,sheenRoughnessMap:It,specularMap:te,specularColorMap:Xt,specularIntensityMap:ce,transmission:Lt,transmissionMap:O,thicknessMap:Mt,gradientMap:j,opaque:y.transparent===!1&&y.blending===Ni&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:wt,alphaHash:bt,combine:y.combine,mapUv:rt&&_(y.map.channel),aoMapUv:b&&_(y.aoMap.channel),lightMapUv:st&&_(y.lightMap.channel),bumpMapUv:Q&&_(y.bumpMap.channel),normalMapUv:mt&&_(y.normalMap.channel),displacementMapUv:et&&_(y.displacementMap.channel),emissiveMapUv:Rt&&_(y.emissiveMap.channel),metalnessMapUv:at&&_(y.metalnessMap.channel),roughnessMapUv:P&&_(y.roughnessMap.channel),anisotropyMapUv:_t&&_(y.anisotropyMap.channel),clearcoatMapUv:Ct&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(y.sheenRoughnessMap.channel),specularMapUv:te&&_(y.specularMap.channel),specularColorMapUv:Xt&&_(y.specularColorMap.channel),specularIntensityMapUv:ce&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:Mt&&_(y.thicknessMap.channel),alphaMapUv:it&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(mt||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(rt||it),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:At,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:rt&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:Rt&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ge,flipSided:y.side===Re,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(S(M,y),x(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const M=m[y.type];let L;if(M){const F=un[M];L=_s.clone(F.uniforms)}else L=y.uniforms;return L}function E(y,M){let L;for(let F=0,N=h.length;F<N;F++){const k=h[F];if(k.cacheKey===M){L=k,++L.usedTimes;break}}return L===void 0&&(L=new Mg(i,M,y,r),h.push(L)),L}function w(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:R}}function Tg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Eg),n.length>1&&n.sort(d||sc),s.length>1&&s.sort(d||sc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ag(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new rc,i.set(n,[a])):s>=r.length?(a=new rc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new vt};break;case"SpotLight":e={position:new D,direction:new D,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Pg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){const t=new Cg,e=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Qt,a=new Qt;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,S=0,x=0,v=0,E=0,w=0,C=0;c.sort(Lg);for(let y=0,M=c.length;y<M;y++){const L=c[y],F=L.color,N=L.intensity,k=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],N);C++}else if(L.isDirectionalLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,X=e.get(L);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=z,f++}else if(L.isSpotLight){const z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(F).multiplyScalar(N),z.distance=k,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[_]=z;const Y=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,Y.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=Y.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=W,v++}_++}else if(L.isRectAreaLight){const z=t.get(L);z.color.copy(F).multiplyScalar(N),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=z,g++}else if(L.isPointLight){const z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const Y=L.shadow,X=e.get(L);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=z,m++}else if(L.isHemisphereLight){const z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(N),z.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=C,n.version=Pg++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function ac(i){const t=new Dg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ig(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ac(i),t.set(s,[o])):r>=a.length?(o=new ac(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`;function Fg(i,t,e){let n=new Ao;const s=new ft,r=new ft,a=new ge,o=new sf({depthPacking:xu}),l=new rf,c={},h=e.maxTextureSize,u={[Vn]:Re,[Re]:Vn,[Ge]:Ge},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Ug,fragmentShader:Ng}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new ue;m.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new U(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let p=this.type;this.render=function(w,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(En),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=p!==bn&&this.type===bn,k=p===bn&&this.type!==bn;for(let W=0,z=w.length;W<z;W++){const Y=w[W],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const lt=X.getFrameExtents();if(s.multiply(lt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,X.mapSize.y=r.y)),X.map===null||N===!0||k===!0){const pt=this.type!==bn?{minFilter:Ye,magFilter:Ye}:{};X.map!==null&&X.map.dispose(),X.map=new cn(s.x,s.y,pt),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const J=X.getViewportCount();for(let pt=0;pt<J;pt++){const At=X.getViewport(pt);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),F.viewport(a),X.updateMatrices(Y,pt),n=X.getFrustum(),v(C,R,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===bn&&S(X,R),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,L)};function S(w,C){const R=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new cn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,R,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,R,f,_,null)}function x(w,C,R,y){let M=null;const L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=M.uuid,N=C.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let W=k[N];W===void 0&&(W=M.clone(),k[N]=W,C.addEventListener("dispose",E)),M=W}if(M.visible=C.visible,M.wireframe=C.wireframe,y===bn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=i.properties.get(M);F.light=R}return M}function v(w,C,R,y,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===bn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const N=t.update(w),k=w.material;if(Array.isArray(k)){const W=N.groups;for(let z=0,Y=W.length;z<Y;z++){const X=W[z],lt=k[X.materialIndex];if(lt&&lt.visible){const J=x(w,lt,y,M);w.onBeforeShadow(i,w,C,R,N,J,X),i.renderBufferDirect(R,null,N,J,w,X),w.onAfterShadow(i,w,C,R,N,J,X)}}}else if(k.visible){const W=x(w,k,y,M);w.onBeforeShadow(i,w,C,R,N,W,null),i.renderBufferDirect(R,null,N,W,w,null),w.onAfterShadow(i,w,C,R,N,W,null)}}const F=w.children;for(let N=0,k=F.length;N<k;N++)v(F[N],C,R,y,M)}function E(w){w.target.removeEventListener("dispose",E);for(const R in c){const y=c[R],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const kg={[wa]:Ta,[Ea]:Ra,[Aa]:Pa,[Oi]:Ca,[Ta]:wa,[Ra]:Ea,[Pa]:Aa,[Ca]:Oi};function Bg(i,t){function e(){let O=!1;const Mt=new ge;let j=null;const it=new ge(0,0,0,0);return{setMask:function(wt){j!==wt&&!O&&(i.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){O=wt},setClear:function(wt,bt,Ht,pe,Ee){Ee===!0&&(wt*=pe,bt*=pe,Ht*=pe),Mt.set(wt,bt,Ht,pe),it.equals(Mt)===!1&&(i.clearColor(wt,bt,Ht,pe),it.copy(Mt))},reset:function(){O=!1,j=null,it.set(-1,0,0,0)}}}function n(){let O=!1,Mt=!1,j=null,it=null,wt=null;return{setReversed:function(bt){if(Mt!==bt){const Ht=t.get("EXT_clip_control");Mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const pe=wt;wt=null,this.setClear(pe)}Mt=bt},getReversed:function(){return Mt},setTest:function(bt){bt?ut(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(bt){j!==bt&&!O&&(i.depthMask(bt),j=bt)},setFunc:function(bt){if(Mt&&(bt=kg[bt]),it!==bt){switch(bt){case wa:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=bt}},setLocked:function(bt){O=bt},setClear:function(bt){wt!==bt&&(Mt&&(bt=1-bt),i.clearDepth(bt),wt=bt)},reset:function(){O=!1,j=null,it=null,wt=null,Mt=!1}}}function s(){let O=!1,Mt=null,j=null,it=null,wt=null,bt=null,Ht=null,pe=null,Ee=null;return{setTest:function(oe){O||(oe?ut(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(oe){Mt!==oe&&!O&&(i.stencilMask(oe),Mt=oe)},setFunc:function(oe,tn,gn){(j!==oe||it!==tn||wt!==gn)&&(i.stencilFunc(oe,tn,gn),j=oe,it=tn,wt=gn)},setOp:function(oe,tn,gn){(bt!==oe||Ht!==tn||pe!==gn)&&(i.stencilOp(oe,tn,gn),bt=oe,Ht=tn,pe=gn)},setLocked:function(oe){O=oe},setClear:function(oe){Ee!==oe&&(i.clearStencil(oe),Ee=oe)},reset:function(){O=!1,Mt=null,j=null,it=null,wt=null,bt=null,Ht=null,pe=null,Ee=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,x=null,v=null,E=null,w=null,C=new vt(0,0,0),R=0,y=!1,M=null,L=null,F=null,N=null,k=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Y>=2);let lt=null,J={};const pt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Nt=new ge().fromArray(pt),Z=new ge().fromArray(At);function ht(O,Mt,j,it){const wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(O,bt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<j;Ht++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Mt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}const St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(Oi),Q(!1),mt($o),ut(i.CULL_FACE),b(En);function ut(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Tt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Vt(O,Mt){return u[O]!==Mt?(i.bindFramebuffer(O,Mt),u[O]=Mt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Mt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Et(O,Mt){let j=f,it=!1;if(O){j=d.get(Mt),j===void 0&&(j=[],d.set(Mt,j));const wt=O.textures;if(j.length!==wt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Ht=wt.length;bt<Ht;bt++)j[bt]=i.COLOR_ATTACHMENT0+bt;j.length=wt.length,it=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,it=!0);it&&i.drawBuffers(j)}function rt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const B={[ti]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};B[tu]=i.MIN,B[eu]=i.MAX;const I={[nu]:i.ZERO,[iu]:i.ONE,[su]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[lu]:i.DST_COLOR,[au]:i.DST_ALPHA,[ru]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[cu]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[uu]:i.CONSTANT_COLOR,[du]:i.ONE_MINUS_CONSTANT_COLOR,[fu]:i.CONSTANT_ALPHA,[pu]:i.ONE_MINUS_CONSTANT_ALPHA};function b(O,Mt,j,it,wt,bt,Ht,pe,Ee,oe){if(O===En){_===!0&&(Tt(i.BLEND),_=!1);return}if(_===!1&&(ut(i.BLEND),_=!0),O!==Jh){if(O!==g||oe!==y){if((p!==ti||v!==ti)&&(i.blendEquation(i.FUNC_ADD),p=ti,v=ti),oe)switch(O){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,x=null,E=null,w=null,C.set(0,0,0),R=0,g=O,y=oe}return}wt=wt||Mt,bt=bt||j,Ht=Ht||it,(Mt!==p||wt!==v)&&(i.blendEquationSeparate(B[Mt],B[wt]),p=Mt,v=wt),(j!==S||it!==x||bt!==E||Ht!==w)&&(i.blendFuncSeparate(I[j],I[it],I[bt],I[Ht]),S=j,x=it,E=bt,w=Ht),(pe.equals(C)===!1||Ee!==R)&&(i.blendColor(pe.r,pe.g,pe.b,Ee),C.copy(pe),R=Ee),g=O,y=!1}function st(O,Mt){O.side===Ge?Tt(i.CULL_FACE):ut(i.CULL_FACE);let j=O.side===Re;Mt&&(j=!j),Q(j),O.blending===Ni&&O.transparent===!1?b(En):b(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const it=O.stencilWrite;o.setTest(it),it&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function mt(O){O!==Kh?(ut(i.CULL_FACE),O!==L&&(O===$o?i.cullFace(i.BACK):O===Zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),L=O}function et(O){O!==F&&(z&&i.lineWidth(O),F=O)}function Rt(O,Mt,j){O?(ut(i.POLYGON_OFFSET_FILL),(N!==Mt||k!==j)&&(i.polygonOffset(Mt,j),N=Mt,k=j)):Tt(i.POLYGON_OFFSET_FILL)}function at(O){O?ut(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+W-1),lt!==O&&(i.activeTexture(O),lt=O)}function T(O,Mt,j){j===void 0&&(lt===null?j=i.TEXTURE0+W-1:j=lt);let it=J[j];it===void 0&&(it={type:void 0,texture:void 0},J[j]=it),(it.type!==O||it.texture!==Mt)&&(lt!==j&&(i.activeTexture(j),lt=j),i.bindTexture(O,Mt||St[O]),it.type=O,it.texture=Mt)}function V(){const O=J[lt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(O){Nt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Nt.copy(O))}function It(O){Z.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function te(O,Mt){let j=c.get(Mt);j===void 0&&(j=new WeakMap,c.set(Mt,j));let it=j.get(O);it===void 0&&(it=i.getUniformBlockIndex(Mt,O.name),j.set(O,it))}function Xt(O,Mt){const it=c.get(Mt).get(O);l.get(Mt)!==it&&(i.uniformBlockBinding(Mt,it,O.__bindingPointIndex),l.set(Mt,it))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,J={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,x=null,v=null,E=null,w=null,C=new vt(0,0,0),R=0,y=!1,M=null,L=null,F=null,N=null,k=null,Nt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Tt,bindFramebuffer:Vt,drawBuffers:Et,useProgram:rt,setBlending:b,setMaterial:st,setFlipSided:Q,setCullFace:mt,setLineWidth:et,setPolygonOffset:Rt,setScissorTest:at,activeTexture:P,bindTexture:T,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:nt,texImage2D:Dt,texImage3D:Bt,updateUBOMapping:te,uniformBlockBinding:Xt,texStorage2D:Zt,texStorage3D:dt,texSubImage2D:tt,texSubImage3D:Lt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ct,scissor:Ot,viewport:It,reset:ce}}function Og(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):Tr("canvas")}function _(P,T,V){let K=1;const nt=at(P);if((nt.width>V||nt.height>V)&&(K=V/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const tt=Math.floor(K*nt.width),Lt=Math.floor(K*nt.height);u===void 0&&(u=m(tt,Lt));const _t=T?m(tt,Lt):u;return _t.width=tt,_t.height=Lt,_t.getContext("2d").drawImage(P,0,0,tt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+tt+"x"+Lt+")."),_t}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,V,K,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=T;if(T===i.RED&&(V===i.FLOAT&&(tt=i.R32F),V===i.HALF_FLOAT&&(tt=i.R16F),V===i.UNSIGNED_BYTE&&(tt=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.R8UI),V===i.UNSIGNED_SHORT&&(tt=i.R16UI),V===i.UNSIGNED_INT&&(tt=i.R32UI),V===i.BYTE&&(tt=i.R8I),V===i.SHORT&&(tt=i.R16I),V===i.INT&&(tt=i.R32I)),T===i.RG&&(V===i.FLOAT&&(tt=i.RG32F),V===i.HALF_FLOAT&&(tt=i.RG16F),V===i.UNSIGNED_BYTE&&(tt=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RG8UI),V===i.UNSIGNED_SHORT&&(tt=i.RG16UI),V===i.UNSIGNED_INT&&(tt=i.RG32UI),V===i.BYTE&&(tt=i.RG8I),V===i.SHORT&&(tt=i.RG16I),V===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),V===i.UNSIGNED_INT&&(tt=i.RGB32UI),V===i.BYTE&&(tt=i.RGB8I),V===i.SHORT&&(tt=i.RGB16I),V===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),V===i.UNSIGNED_INT&&(tt=i.RGBA32UI),V===i.BYTE&&(tt=i.RGBA8I),V===i.SHORT&&(tt=i.RGBA16I),V===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),T===i.RGBA){const Lt=nt?br:ne.getTransfer(K);V===i.FLOAT&&(tt=i.RGBA32F),V===i.HALF_FLOAT&&(tt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(tt=Lt===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(P,T){let V;return P?T===null||T===si||T===Vi?V=i.DEPTH24_STENCIL8:T===fn?V=i.DEPTH32F_STENCIL8:T===gs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===si||T===Vi?V=i.DEPTH_COMPONENT24:T===fn?V=i.DEPTH_COMPONENT32F:T===gs&&(V=i.DEPTH_COMPONENT16),V}function E(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ye&&P.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){const T=P.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function C(P){const T=P.target;T.removeEventListener("dispose",C),M(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const V=P.source,K=d.get(V);if(K){const nt=K[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(P),Object.keys(K).length===0&&d.delete(V)}n.remove(P)}function y(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const V=P.source,K=d.get(V);delete K[T.__cacheKey],a.memory.textures--}function M(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let nt=0;nt<T.__webglFramebuffer[K].length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[K][nt]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=P.textures;for(let K=0,nt=V.length;K<nt;K++){const tt=n.get(V[K]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(P)}let L=0;function F(){L=0}function N(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function k(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function W(P,T){const V=n.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,P,T);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function z(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Y(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function X(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){ht(V,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}const lt={[ms]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},J={[Ye]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},pt={[yu]:i.NEVER,[Au]:i.ALWAYS,[Su]:i.LESS,[nh]:i.LEQUAL,[bu]:i.EQUAL,[Eu]:i.GEQUAL,[wu]:i.GREATER,[Tu]:i.NOTEQUAL};function At(P,T){if(T.type===fn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===dn||T.magFilter===Nr||T.magFilter===As||T.magFilter===ni||T.minFilter===dn||T.minFilter===Nr||T.minFilter===As||T.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,lt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,lt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,lt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,J[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ye||T.minFilter!==As&&T.minFilter!==ni||T.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Nt(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));const K=T.source;let nt=d.get(K);nt===void 0&&(nt={},d.set(K,nt));const tt=k(T);if(tt!==P.__cacheKey){nt[tt]===void 0&&(nt[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),nt[tt].usedTimes++;const Lt=nt[P.__cacheKey];Lt!==void 0&&(nt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&y(T)),P.__cacheKey=tt,P.__webglTexture=nt[tt].texture}return V}function Z(P,T,V){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);const nt=Nt(P,T),tt=T.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+V);const Lt=n.get(tt);if(tt.version!==Lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);const _t=ne.getPrimaries(ne.workingColorSpace),Ct=T.colorSpace===wn?null:ne.getPrimaries(T.colorSpace),Zt=T.colorSpace===wn||_t===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let dt=_(T.image,!1,s.maxTextureSize);dt=Rt(T,dt);const Dt=r.convert(T.format,T.colorSpace),Bt=r.convert(T.type);let Ot=x(T.internalFormat,Dt,Bt,T.colorSpace,T.isVideoTexture);At(K,T);let It;const te=T.mipmaps,Xt=T.isVideoTexture!==!0,ce=Lt.__version===void 0||nt===!0,O=tt.dataReady,Mt=E(T,dt);if(T.isDepthTexture)Ot=v(T.format===Hi,T.type),ce&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Ot,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,dt.width,dt.height,0,Dt,Bt,null));else if(T.isDataTexture)if(te.length>0){Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,Mt,Ot,te[0].width,te[0].height);for(let j=0,it=te.length;j<it;j++)It=te[j],Xt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,It.width,It.height,Dt,Bt,It.data):e.texImage2D(i.TEXTURE_2D,j,Ot,It.width,It.height,0,Dt,Bt,It.data);T.generateMipmaps=!1}else Xt?(ce&&e.texStorage2D(i.TEXTURE_2D,Mt,Ot,dt.width,dt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Dt,Bt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,dt.width,dt.height,0,Dt,Bt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ot,te[0].width,te[0].height,dt.depth);for(let j=0,it=te.length;j<it;j++)if(It=te[j],T.format!==ln)if(Dt!==null)if(Xt){if(O)if(T.layerUpdates.size>0){const wt=Fl(It.width,It.height,T.format,T.type);for(const bt of T.layerUpdates){const Ht=It.data.subarray(bt*wt/It.data.BYTES_PER_ELEMENT,(bt+1)*wt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,bt,It.width,It.height,1,Dt,Ht)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,It.width,It.height,dt.depth,Dt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ot,It.width,It.height,dt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,It.width,It.height,dt.depth,Dt,Bt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Ot,It.width,It.height,dt.depth,0,Dt,Bt,It.data)}else{Xt&&ce&&e.texStorage2D(i.TEXTURE_2D,Mt,Ot,te[0].width,te[0].height);for(let j=0,it=te.length;j<it;j++)It=te[j],T.format!==ln?Dt!==null?Xt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,It.width,It.height,Dt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Ot,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,It.width,It.height,Dt,Bt,It.data):e.texImage2D(i.TEXTURE_2D,j,Ot,It.width,It.height,0,Dt,Bt,It.data)}else if(T.isDataArrayTexture)if(Xt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ot,dt.width,dt.height,dt.depth),O)if(T.layerUpdates.size>0){const j=Fl(dt.width,dt.height,T.format,T.type);for(const it of T.layerUpdates){const wt=dt.data.subarray(it*j/dt.data.BYTES_PER_ELEMENT,(it+1)*j/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,dt.width,dt.height,1,Dt,Bt,wt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Dt,Bt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,dt.width,dt.height,dt.depth,0,Dt,Bt,dt.data);else if(T.isData3DTexture)Xt?(ce&&e.texStorage3D(i.TEXTURE_3D,Mt,Ot,dt.width,dt.height,dt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Dt,Bt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,dt.width,dt.height,dt.depth,0,Dt,Bt,dt.data);else if(T.isFramebufferTexture){if(ce)if(Xt)e.texStorage2D(i.TEXTURE_2D,Mt,Ot,dt.width,dt.height);else{let j=dt.width,it=dt.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ot,j,it,0,Dt,Bt,null),j>>=1,it>>=1}}else if(te.length>0){if(Xt&&ce){const j=at(te[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Ot,j.width,j.height)}for(let j=0,it=te.length;j<it;j++)It=te[j],Xt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Dt,Bt,It):e.texImage2D(i.TEXTURE_2D,j,Ot,Dt,Bt,It);T.generateMipmaps=!1}else if(Xt){if(ce){const j=at(dt);e.texStorage2D(i.TEXTURE_2D,Mt,Ot,j.width,j.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Bt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Dt,Bt,dt);g(T)&&p(K),Lt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ht(P,T,V){if(T.image.length!==6)return;const K=Nt(P,T),nt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const tt=n.get(nt);if(nt.version!==tt.__version||K===!0){e.activeTexture(i.TEXTURE0+V);const Lt=ne.getPrimaries(ne.workingColorSpace),_t=T.colorSpace===wn?null:ne.getPrimaries(T.colorSpace),Ct=T.colorSpace===wn||Lt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Zt=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,Dt=[];for(let it=0;it<6;it++)!Zt&&!dt?Dt[it]=_(T.image[it],!0,s.maxCubemapSize):Dt[it]=dt?T.image[it].image:T.image[it],Dt[it]=Rt(T,Dt[it]);const Bt=Dt[0],Ot=r.convert(T.format,T.colorSpace),It=r.convert(T.type),te=x(T.internalFormat,Ot,It,T.colorSpace),Xt=T.isVideoTexture!==!0,ce=tt.__version===void 0||K===!0,O=nt.dataReady;let Mt=E(T,Bt);At(i.TEXTURE_CUBE_MAP,T);let j;if(Zt){Xt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,te,Bt.width,Bt.height);for(let it=0;it<6;it++){j=Dt[it].mipmaps;for(let wt=0;wt<j.length;wt++){const bt=j[wt];T.format!==ln?Ot!==null?Xt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,bt.width,bt.height,Ot,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,te,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,bt.width,bt.height,Ot,It,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,te,bt.width,bt.height,0,Ot,It,bt.data)}}}else{if(j=T.mipmaps,Xt&&ce){j.length>0&&Mt++;const it=at(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,te,it.width,it.height)}for(let it=0;it<6;it++)if(dt){Xt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Dt[it].width,Dt[it].height,Ot,It,Dt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,te,Dt[it].width,Dt[it].height,0,Ot,It,Dt[it].data);for(let wt=0;wt<j.length;wt++){const Ht=j[wt].image[it].image;Xt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Ht.width,Ht.height,Ot,It,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,te,Ht.width,Ht.height,0,Ot,It,Ht.data)}}else{Xt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ot,It,Dt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,te,Ot,It,Dt[it]);for(let wt=0;wt<j.length;wt++){const bt=j[wt];Xt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Ot,It,bt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,te,Ot,It,bt.image[it])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),tt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function St(P,T,V,K,nt,tt){const Lt=r.convert(V.format,V.colorSpace),_t=r.convert(V.type),Ct=x(V.internalFormat,Lt,_t,V.colorSpace),Zt=n.get(T),dt=n.get(V);if(dt.__renderTarget=T,!Zt.__hasExternalTextures){const Dt=Math.max(1,T.width>>tt),Bt=Math.max(1,T.height>>tt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,tt,Ct,Dt,Bt,T.depth,0,Lt,_t,null):e.texImage2D(nt,tt,Ct,Dt,Bt,0,Lt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,nt,dt.__webglTexture,0,Q(T)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,nt,dt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(P,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const K=T.depthTexture,nt=K&&K.isDepthTexture?K.type:null,tt=v(T.stencilBuffer,nt),Lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=Q(T);mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,tt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,P)}else{const K=T.textures;for(let nt=0;nt<K.length;nt++){const tt=K[nt],Lt=r.convert(tt.format,tt.colorSpace),_t=r.convert(tt.type),Ct=x(tt.internalFormat,Lt,_t,tt.colorSpace),Zt=Q(T);V&&mt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Ct,T.width,T.height):mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,Ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);const nt=K.__webglTexture,tt=Q(T);if(T.depthTexture.format===Fi)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(T.depthTexture.format===Hi)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Vt(P){const T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){const nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Tt(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),ut(T.__webglDepthbuffer[K],P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ut(T.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(P,T,V){const K=n.get(P);T!==void 0&&St(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Vt(P)}function rt(P){const T=P.texture,V=n.get(P),K=n.get(T);P.addEventListener("dispose",C);const nt=P.textures,tt=P.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,a.memory.textures++),tt){V.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[_t]=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)V.__webglFramebuffer[_t][Ct]=i.createFramebuffer()}else V.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)V.__webglFramebuffer[_t]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let _t=0,Ct=nt.length;_t<Ct;_t++){const Zt=n.get(nt[_t]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&mt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _t=0;_t<nt.length;_t++){const Ct=nt[_t];V.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[_t]);const Zt=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),Dt=x(Ct.internalFormat,Zt,dt,Ct.colorSpace,P.isXRRenderTarget===!0),Bt=Q(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,V.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),At(i.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ct=0;Ct<T.mipmaps.length;Ct++)St(V.__webglFramebuffer[_t][Ct],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct);else St(V.__webglFramebuffer[_t],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let _t=0,Ct=nt.length;_t<Ct;_t++){const Zt=nt[_t],dt=n.get(Zt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),At(i.TEXTURE_2D,Zt),St(V.__webglFramebuffer,P,Zt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),g(Zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,K.__webglTexture),At(_t,T),T.mipmaps&&T.mipmaps.length>0)for(let Ct=0;Ct<T.mipmaps.length;Ct++)St(V.__webglFramebuffer[Ct],P,T,i.COLOR_ATTACHMENT0,_t,Ct);else St(V.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,_t,0);g(T)&&p(_t),e.unbindTexture()}P.depthBuffer&&Vt(P)}function B(P){const T=P.textures;for(let V=0,K=T.length;V<K;V++){const nt=T[V];if(g(nt)){const tt=S(P),Lt=n.get(nt).__webglTexture;e.bindTexture(tt,Lt),p(tt),e.unbindTexture()}}}const I=[],b=[];function st(P){if(P.samples>0){if(mt(P)===!1){const T=P.textures,V=P.width,K=P.height;let nt=i.COLOR_BUFFER_BIT;const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(P),_t=T.length>1;if(_t)for(let Ct=0;Ct<T.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<T.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const Zt=n.get(T[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,nt,i.NEAREST),l===!0&&(I.length=0,b.length=0,I.push(i.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(I.push(tt),b.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Ct=0;Ct<T.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);const Zt=n.get(T[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Q(P){return Math.min(s.maxSamples,P.samples)}function mt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Rt(P,T){const V=P.colorSpace,K=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Wi&&V!==wn&&(ne.getTransfer(V)===le?(K!==ln||nt!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function at(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=Et,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=mt}function zg(i,t){function e(n,s=wn){let r;const a=ne.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===ln)return i.RGBA;if(n===Jc)return i.LUMINANCE;if(n===jc)return i.LUMINANCE_ALPHA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Mo)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===So)return i.RG_INTEGER;if(n===bo)return i.RGBA_INTEGER;if(n===gr||n===vr||n===_r||n===xr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Fa||n===ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===Oa||n===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ba||n===Oa)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Ka||n===Za||n===Ja||n===ja||n===Qa||n===to)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mr||n===eo||n===no)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mr)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===io||n===so||n===ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`;class Hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Te({vertexShader:Gg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wg extends Ki{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new Hg,g=e.getContextAttributes();let p=null,S=null;const x=[],v=[],E=new ft;let w=null;const C=new Je;C.viewport=new ge;const R=new Je;R.viewport=new ge;const y=[C,R],M=new hf;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=x[Z];return ht===void 0&&(ht=new ea,x[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=x[Z];return ht===void 0&&(ht=new ea,x[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=x[Z];return ht===void 0&&(ht=new ea,x[Z]=ht),ht.getHandSpace()};function N(Z){const ht=v.indexOf(Z.inputSource);if(ht===-1)return;const St=x[ht];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<x.length;Z++){const ht=v[Z];ht!==null&&(v[Z]=null,x[Z].disconnect(ht))}L=null,F=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,ut=null,Tt=null;g.depth&&(Tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=g.stencil?Hi:Fi,ut=g.stencil?Vi:si);const Vt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new cn(d.textureWidth,d.textureHeight,{format:ln,type:Rn,depthTexture:new mh(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const St={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new cn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Z){for(let ht=0;ht<Z.removed.length;ht++){const St=Z.removed[ht],ut=v.indexOf(St);ut>=0&&(v[ut]=null,x[ut].disconnect(St))}for(let ht=0;ht<Z.added.length;ht++){const St=Z.added[ht];let ut=v.indexOf(St);if(ut===-1){for(let Vt=0;Vt<x.length;Vt++)if(Vt>=v.length){v.push(St),ut=Vt;break}else if(v[Vt]===null){v[Vt]=St,ut=Vt;break}if(ut===-1)break}const Tt=x[ut];Tt&&Tt.connect(St)}}const z=new D,Y=new D;function X(Z,ht,St){z.setFromMatrixPosition(ht.matrixWorld),Y.setFromMatrixPosition(St.matrixWorld);const ut=z.distanceTo(Y),Tt=ht.projectionMatrix.elements,Vt=St.projectionMatrix.elements,Et=Tt[14]/(Tt[10]-1),rt=Tt[14]/(Tt[10]+1),B=(Tt[9]+1)/Tt[5],I=(Tt[9]-1)/Tt[5],b=(Tt[8]-1)/Tt[0],st=(Vt[8]+1)/Vt[0],Q=Et*b,mt=Et*st,et=ut/(-b+st),Rt=et*-b;if(ht.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Rt),Z.translateZ(et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Tt[10]===-1)Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const at=Et+et,P=rt+et,T=Q-Rt,V=mt+(ut-Rt),K=B*rt/P*at,nt=I*rt/P*at;Z.projectionMatrix.makePerspective(T,V,K,nt,at,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function lt(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ht=Z.near,St=Z.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(St=_.depthFar)),M.near=R.near=C.near=ht,M.far=R.far=C.far=St,(L!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,F=M.far),C.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=C.layers.mask|R.layers.mask;const ut=Z.parent,Tt=M.cameras;lt(M,ut);for(let Vt=0;Vt<Tt.length;Vt++)lt(Tt[Vt],ut);Tt.length===2?X(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),J(Z,M,ut)};function J(Z,ht,St){St===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let pt=null;function At(Z,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){const St=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ut=!1;St.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Et=0;Et<St.length;Et++){const rt=St[Et];let B=null;if(f!==null)B=f.getViewport(rt);else{const b=u.getViewSubImage(d,rt);B=b.viewport,Et===0&&(t.setRenderTargetTextures(S,b.colorTexture,d.ignoreDepthValues?void 0:b.depthStencilTexture),t.setRenderTarget(S))}let I=y[Et];I===void 0&&(I=new Je,I.layers.enable(Et),I.viewport=new ge,y[Et]=I),I.matrix.fromArray(rt.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(rt.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(B.x,B.y,B.width,B.height),Et===0&&(M.matrix.copy(I.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(I)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Et=u.getDepthInformation(St[0]);Et&&Et.isValid&&Et.texture&&_.init(t,Et,s.renderState)}}for(let St=0;St<x.length;St++){const ut=v[St],Tt=x[St];ut!==null&&Tt!==void 0&&Tt.update(ut,ht,c||a)}pt&&pt(Z,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const Nt=new Th;Nt.setAnimationLoop(At),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}}const Zn=new hn,Xg=new Qt;function qg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ch(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Re&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Re&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),x=S.envMap,v=S.envMapRotation;x&&(g.envMap.value=x,Zn.copy(v),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),g.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Zn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Re&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const v=x.program;n.uniformBlockBinding(S,v)}function c(S,x){let v=s[S.id];v===void 0&&(m(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",g));const E=x.program;n.updateUBOMapping(S,E);const w=t.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function h(S){const x=u();S.__bindingPointIndex=x;const v=i.createBuffer(),E=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=s[S.id],v=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,C=v.length;w<C;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,M=R.length;y<M;y++){const L=R[y];if(f(L,w,y,E)===!0){const F=L.__offset,N=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let W=0;W<N.length;W++){const z=N[W],Y=_(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+k,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,x,v,E){const w=S.value,C=x+"_"+v;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{const R=E[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(S){const x=S.uniforms;let v=0;const E=16;for(let C=0,R=x.length;C<R;C++){const y=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,L=y.length;M<L;M++){const F=y[M],N=Array.isArray(F.value)?F.value:[F.value];for(let k=0,W=N.length;k<W;k++){const z=N[k],Y=_(z),X=v%E,lt=X%Y.boundary,J=X+lt;v+=lt,J!==0&&E-J<Y.storage&&(v+=E-J),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=Y.storage}}}const w=v%E;return w>0&&(v+=E-w),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function g(S){const x=S.target;x.removeEventListener("dispose",g);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class $g{constructor(t={}){const{canvas:e=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=zn,this.toneMappingExposure=1;const v=this;let E=!1,w=0,C=0,R=null,y=-1,M=null;const L=new ge,F=new ge;let N=null;const k=new vt(0);let W=0,z=e.width,Y=e.height,X=1,lt=null,J=null;const pt=new ge(0,0,z,Y),At=new ge(0,0,z,Y);let Nt=!1;const Z=new Ao;let ht=!1,St=!1;this.transmissionResolutionScale=1;const ut=new Qt,Tt=new Qt,Vt=new D,Et=new ge,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function I(){return R===null?X:1}let b=n;function st(A,G){return e.getContext(A,G)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mo}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),b===null){const G="webgl2";if(b=st(G,A),b===null)throw st(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,mt,et,Rt,at,P,T,V,K,nt,tt,Lt,_t,Ct,Zt,dt,Dt,Bt,Ot,It,te,Xt,ce,O;function Mt(){Q=new s0(b),Q.init(),Xt=new zg(b,Q),mt=new Jm(b,Q,t,Xt),et=new Bg(b,Q),mt.reverseDepthBuffer&&d&&et.buffers.depth.setReversed(!0),Rt=new o0(b),at=new Tg,P=new Og(b,Q,et,at,mt,Xt,Rt),T=new Qm(v),V=new i0(v),K=new ff(b),ce=new Km(b,K),nt=new r0(b,K,Rt,ce),tt=new c0(b,nt,K,Rt),Ot=new l0(b,mt,P),dt=new jm(at),Lt=new wg(v,T,V,Q,mt,ce,dt),_t=new qg(v,at),Ct=new Ag,Zt=new Ig(Q),Bt=new $m(v,T,V,et,tt,f,l),Dt=new Fg(v,tt,mt),O=new Yg(b,Rt,mt,et),It=new Zm(b,Q,Rt),te=new a0(b,Q,Rt),Rt.programs=Lt.programs,v.capabilities=mt,v.extensions=Q,v.properties=at,v.renderLists=Ct,v.shadowMap=Dt,v.state=et,v.info=Rt}Mt();const j=new Wg(v,b);this.xr=j,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(z,Y,!1))},this.getSize=function(A){return A.set(z,Y)},this.setSize=function(A,G,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,Y=G,e.width=Math.floor(A*X),e.height=Math.floor(G*X),q===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(z*X,Y*X).floor()},this.setDrawingBufferSize=function(A,G,q){z=A,Y=G,X=q,e.width=Math.floor(A*q),e.height=Math.floor(G*q),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(pt)},this.setViewport=function(A,G,q,$){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,G,q,$),et.viewport(L.copy(pt).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy(At)},this.setScissor=function(A,G,q,$){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,G,q,$),et.scissor(F.copy(At).multiplyScalar(X).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(A){et.setScissorTest(Nt=A)},this.setOpaqueSort=function(A){lt=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,q=!0){let $=0;if(A){let H=!1;if(R!==null){const ct=R.texture.format;H=ct===bo||ct===So||ct===yo}if(H){const ct=R.texture.type,yt=ct===Rn||ct===si||ct===gs||ct===Vi||ct===_o||ct===xo,Pt=Bt.getClearColor(),Ut=Bt.getClearAlpha(),zt=Pt.r,Gt=Pt.g,Ft=Pt.b;yt?(m[0]=zt,m[1]=Gt,m[2]=Ft,m[3]=Ut,b.clearBufferuiv(b.COLOR,0,m)):(_[0]=zt,_[1]=Gt,_[2]=Ft,_[3]=Ut,b.clearBufferiv(b.COLOR,0,_))}else $|=b.COLOR_BUFFER_BIT}G&&($|=b.DEPTH_BUFFER_BIT),q&&($|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Bt.dispose(),Ct.dispose(),Zt.dispose(),at.dispose(),T.dispose(),V.dispose(),tt.dispose(),ce.dispose(),O.dispose(),Lt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Go),j.removeEventListener("sessionend",Vo),Hn.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=Rt.autoReset,G=Dt.enabled,q=Dt.autoUpdate,$=Dt.needsUpdate,H=Dt.type;Mt(),Rt.autoReset=A,Dt.enabled=G,Dt.autoUpdate=q,Dt.needsUpdate=$,Dt.type=H}function bt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ht(A){const G=A.target;G.removeEventListener("dispose",Ht),pe(G)}function pe(A){Ee(A),at.remove(A)}function Ee(A){const G=at.get(A).programs;G!==void 0&&(G.forEach(function(q){Lt.releaseProgram(q)}),A.isShaderMaterial&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,q,$,H,ct){G===null&&(G=rt);const yt=H.isMesh&&H.matrixWorld.determinant()<0,Pt=Hh(A,G,q,$,H);et.setMaterial($,yt);let Ut=q.index,zt=1;if($.wireframe===!0){if(Ut=nt.getWireframeAttribute(q),Ut===void 0)return;zt=2}const Gt=q.drawRange,Ft=q.attributes.position;let ee=Gt.start*zt,re=(Gt.start+Gt.count)*zt;ct!==null&&(ee=Math.max(ee,ct.start*zt),re=Math.min(re,(ct.start+ct.count)*zt)),Ut!==null?(ee=Math.max(ee,0),re=Math.min(re,Ut.count)):Ft!=null&&(ee=Math.max(ee,0),re=Math.min(re,Ft.count));const ve=re-ee;if(ve<0||ve===1/0)return;ce.setup(H,$,Pt,q,Ut);let me,ie=It;if(Ut!==null&&(me=K.get(Ut),ie=te,ie.setIndex(me)),H.isMesh)$.wireframe===!0?(et.setLineWidth($.wireframeLinewidth*I()),ie.setMode(b.LINES)):ie.setMode(b.TRIANGLES);else if(H.isLine){let kt=$.linewidth;kt===void 0&&(kt=1),et.setLineWidth(kt*I()),H.isLineSegments?ie.setMode(b.LINES):H.isLineLoop?ie.setMode(b.LINE_LOOP):ie.setMode(b.LINE_STRIP)}else H.isPoints?ie.setMode(b.POINTS):H.isSprite&&ie.setMode(b.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Jn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ie.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const kt=H._multiDrawStarts,we=H._multiDrawCounts,ae=H._multiDrawCount,en=Ut?K.get(Ut).bytesPerElement:1,pi=at.get($).currentProgram.getUniforms();for(let He=0;He<ae;He++)pi.setValue(b,"_gl_DrawID",He),ie.render(kt[He]/en,we[He])}else if(H.isInstancedMesh)ie.renderInstances(ee,ve,H.count);else if(q.isInstancedBufferGeometry){const kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,we=Math.min(q.instanceCount,kt);ie.renderInstances(ee,ve,we)}else ie.render(ee,ve)};function oe(A,G,q){A.transparent===!0&&A.side===Ge&&A.forceSinglePass===!1?(A.side=Re,A.needsUpdate=!0,Es(A,G,q),A.side=Vn,A.needsUpdate=!0,Es(A,G,q),A.side=Ge):Es(A,G,q)}this.compile=function(A,G,q=null){q===null&&(q=A),p=Zt.get(q),p.init(G),x.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const $=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ct=H.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){const Pt=ct[yt];oe(Pt,q,H),$.add(Pt)}else oe(ct,q,H),$.add(ct)}),p=x.pop(),$},this.compileAsync=function(A,G,q=null){const $=this.compile(A,G,q);return new Promise(H=>{function ct(){if($.forEach(function(yt){at.get(yt).currentProgram.isReady()&&$.delete(yt)}),$.size===0){H(A);return}setTimeout(ct,10)}Q.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let tn=null;function gn(A){tn&&tn(A)}function Go(){Hn.stop()}function Vo(){Hn.start()}const Hn=new Th;Hn.setAnimationLoop(gn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(A){tn=A,j.setAnimationLoop(A),A===null?Hn.stop():Hn.start()},j.addEventListener("sessionstart",Go),j.addEventListener("sessionend",Vo),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(G),G=j.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,G,R),p=Zt.get(A,x.length),p.init(G),x.push(p),Tt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(Tt),St=this.localClippingEnabled,ht=dt.init(this.clippingPlanes,St),g=Ct.get(A,S.length),g.init(),S.push(g),j.enabled===!0&&j.isPresenting===!0){const ct=v.xr.getDepthSensingMesh();ct!==null&&Ir(ct,G,-1/0,v.sortObjects)}Ir(A,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(lt,J),B=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,B&&Bt.addToRenderList(g,A),this.info.render.frame++,ht===!0&&dt.beginShadows();const q=p.state.shadowsArray;Dt.render(q,A,G),ht===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,H=g.transmissive;if(p.setupLights(),G.isArrayCamera){const ct=G.cameras;if(H.length>0)for(let yt=0,Pt=ct.length;yt<Pt;yt++){const Ut=ct[yt];Wo($,H,A,Ut)}B&&Bt.render(A);for(let yt=0,Pt=ct.length;yt<Pt;yt++){const Ut=ct[yt];Ho(g,A,Ut,Ut.viewport)}}else H.length>0&&Wo($,H,A,G),B&&Bt.render(A),Ho(g,A,G);R!==null&&C===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,G),ce.resetDefaultState(),y=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],ht===!0&&dt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Ir(A,G,q,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){$&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);const yt=tt.update(A),Pt=A.material;Pt.visible&&g.push(A,yt,Pt,q,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const yt=tt.update(A),Pt=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Et.copy(yt.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(Pt)){const Ut=yt.groups;for(let zt=0,Gt=Ut.length;zt<Gt;zt++){const Ft=Ut[zt],ee=Pt[Ft.materialIndex];ee&&ee.visible&&g.push(A,yt,ee,q,Et.z,Ft)}}else Pt.visible&&g.push(A,yt,Pt,q,Et.z,null)}}const ct=A.children;for(let yt=0,Pt=ct.length;yt<Pt;yt++)Ir(ct[yt],G,q,$)}function Ho(A,G,q,$){const H=A.opaque,ct=A.transmissive,yt=A.transparent;p.setupLightsView(q),ht===!0&&dt.setGlobalState(v.clippingPlanes,q),$&&et.viewport(L.copy($)),H.length>0&&Ts(H,G,q),ct.length>0&&Ts(ct,G,q),yt.length>0&&Ts(yt,G,q),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Wo(A,G,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new cn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?An:Rn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ct=p.state.transmissionRenderTarget[$.id],yt=$.viewport||L;ct.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget();v.setRenderTarget(ct),v.getClearColor(k),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),B&&Bt.render(q);const Ut=v.toneMapping;v.toneMapping=zn;const zt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ht===!0&&dt.setGlobalState(v.clippingPlanes,$),Ts(A,q,$),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ft=0,ee=G.length;Ft<ee;Ft++){const re=G[Ft],ve=re.object,me=re.geometry,ie=re.material,kt=re.group;if(ie.side===Ge&&ve.layers.test($.layers)){const we=ie.side;ie.side=Re,ie.needsUpdate=!0,Xo(ve,q,$,me,ie,kt),ie.side=we,ie.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}v.setRenderTarget(Pt),v.setClearColor(k,W),zt!==void 0&&($.viewport=zt),v.toneMapping=Ut}function Ts(A,G,q){const $=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ct=A.length;H<ct;H++){const yt=A[H],Pt=yt.object,Ut=yt.geometry,zt=$===null?yt.material:$,Gt=yt.group;Pt.layers.test(q.layers)&&Xo(Pt,G,q,Ut,zt,Gt)}}function Xo(A,G,q,$,H,ct){A.onBeforeRender(v,G,q,$,H,ct),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(v,G,q,$,A,ct),H.transparent===!0&&H.side===Ge&&H.forceSinglePass===!1?(H.side=Re,H.needsUpdate=!0,v.renderBufferDirect(q,G,$,H,A,ct),H.side=Vn,H.needsUpdate=!0,v.renderBufferDirect(q,G,$,H,A,ct),H.side=Ge):v.renderBufferDirect(q,G,$,H,A,ct),A.onAfterRender(v,G,q,$,H,ct)}function Es(A,G,q){G.isScene!==!0&&(G=rt);const $=at.get(A),H=p.state.lights,ct=p.state.shadowsArray,yt=H.state.version,Pt=Lt.getParameters(A,H.state,ct,G,q),Ut=Lt.getProgramCacheKey(Pt);let zt=$.programs;$.environment=A.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(A.isMeshStandardMaterial?V:T).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",Ht),zt=new Map,$.programs=zt);let Gt=zt.get(Ut);if(Gt!==void 0){if($.currentProgram===Gt&&$.lightsStateVersion===yt)return Yo(A,Pt),Gt}else Pt.uniforms=Lt.getUniforms(A),A.onBeforeCompile(Pt,v),Gt=Lt.acquireProgram(Pt,Ut),zt.set(Ut,Gt),$.uniforms=Pt.uniforms;const Ft=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=dt.uniform),Yo(A,Pt),$.needsLights=Xh(A),$.lightsStateVersion=yt,$.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.lightProbe.value=H.state.probe,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.directionalShadowMap.value=H.state.directionalShadowMap,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotShadowMap.value=H.state.spotShadowMap,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMap.value=H.state.pointShadowMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Gt,$.uniformsList=null,Gt}function qo(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=yr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Yo(A,G){const q=at.get(A);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Hh(A,G,q,$,H){G.isScene!==!0&&(G=rt),P.resetTextureUnits();const ct=G.fog,yt=$.isMeshStandardMaterial?G.environment:null,Pt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Wi,Ut=($.isMeshStandardMaterial?V:T).get($.envMap||yt),zt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Gt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!q.morphAttributes.position,ee=!!q.morphAttributes.normal,re=!!q.morphAttributes.color;let ve=zn;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=v.toneMapping);const me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ie=me!==void 0?me.length:0,kt=at.get($),we=p.state.lights;if(ht===!0&&(St===!0||A!==M)){const Le=A===M&&$.id===y;dt.setState($,A,Le)}let ae=!1;$.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==we.state.version||kt.outputColorSpace!==Pt||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==Ut||$.fog===!0&&kt.fog!==ct||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==dt.numPlanes||kt.numIntersection!==dt.numIntersection)||kt.vertexAlphas!==zt||kt.vertexTangents!==Gt||kt.morphTargets!==Ft||kt.morphNormals!==ee||kt.morphColors!==re||kt.toneMapping!==ve||kt.morphTargetsCount!==ie)&&(ae=!0):(ae=!0,kt.__version=$.version);let en=kt.currentProgram;ae===!0&&(en=Es($,G,H));let pi=!1,He=!1,ji=!1;const he=en.getUniforms(),$e=kt.uniforms;if(et.useProgram(en.program)&&(pi=!0,He=!0,ji=!0),$.id!==y&&(y=$.id,He=!0),pi||M!==A){et.buffers.depth.getReversed()?(ut.copy(A.projectionMatrix),qu(ut),Yu(ut),he.setValue(b,"projectionMatrix",ut)):he.setValue(b,"projectionMatrix",A.projectionMatrix),he.setValue(b,"viewMatrix",A.matrixWorldInverse);const ke=he.map.cameraPosition;ke!==void 0&&ke.setValue(b,Vt.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&he.setValue(b,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&he.setValue(b,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,He=!0,ji=!0)}if(H.isSkinnedMesh){he.setOptional(b,H,"bindMatrix"),he.setOptional(b,H,"bindMatrixInverse");const Le=H.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),he.setValue(b,"boneTexture",Le.boneTexture,P))}H.isBatchedMesh&&(he.setOptional(b,H,"batchingTexture"),he.setValue(b,"batchingTexture",H._matricesTexture,P),he.setOptional(b,H,"batchingIdTexture"),he.setValue(b,"batchingIdTexture",H._indirectTexture,P),he.setOptional(b,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(b,"batchingColorTexture",H._colorsTexture,P));const Ke=q.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&Ot.update(H,q,en),(He||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,he.setValue(b,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&($e.envMap.value=Ut,$e.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&($e.envMapIntensity.value=G.environmentIntensity),He&&(he.setValue(b,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Wh($e,ji),ct&&$.fog===!0&&_t.refreshFogUniforms($e,ct),_t.refreshMaterialUniforms($e,$,X,Y,p.state.transmissionRenderTarget[A.id]),yr.upload(b,qo(kt),$e,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(yr.upload(b,qo(kt),$e,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&he.setValue(b,"center",H.center),he.setValue(b,"modelViewMatrix",H.modelViewMatrix),he.setValue(b,"normalMatrix",H.normalMatrix),he.setValue(b,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Le=$.uniformsGroups;for(let ke=0,Ur=Le.length;ke<Ur;ke++){const Wn=Le[ke];O.update(Wn,en),O.bind(Wn,en)}}return en}function Wh(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Xh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,G,q){at.get(A.texture).__webglTexture=G,at.get(A.depthTexture).__webglTexture=q;const $=at.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){const q=at.get(A);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};const qh=b.createFramebuffer();this.setRenderTarget=function(A,G=0,q=0){R=A,w=G,C=q;let $=!0,H=null,ct=!1,yt=!1;if(A){const Ut=at.get(A);if(Ut.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(b.FRAMEBUFFER,null),$=!1;else if(Ut.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ut.__hasExternalTextures)P.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ft=A.depthTexture;if(Ut.__boundDepthTexture!==Ft){if(Ft!==null&&at.has(Ft)&&(A.width!==Ft.image.width||A.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(yt=!0);const Gt=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?H=Gt[G][q]:H=Gt[G],ct=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?H=at.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?H=Gt[q]:H=Gt,L.copy(A.viewport),F.copy(A.scissor),N=A.scissorTest}else L.copy(pt).multiplyScalar(X).floor(),F.copy(At).multiplyScalar(X).floor(),N=Nt;if(q!==0&&(H=qh),et.bindFramebuffer(b.FRAMEBUFFER,H)&&$&&et.drawBuffers(A,H),et.viewport(L),et.scissor(F),et.setScissorTest(N),ct){const Ut=at.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ut.__webglTexture,q)}else if(yt){const Ut=at.get(A.texture),zt=G;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ut.__webglTexture,q,zt)}else if(A!==null&&q!==0){const Ut=at.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ut.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(A,G,q,$,H,ct,yt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){et.bindFramebuffer(b.FRAMEBUFFER,Pt);try{const Ut=A.texture,zt=Ut.format,Gt=Ut.type;if(!mt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&q>=0&&q<=A.height-H&&b.readPixels(G,q,$,H,Xt.convert(zt),Xt.convert(Gt),ct)}finally{const Ut=R!==null?at.get(R).__webglFramebuffer:null;et.bindFramebuffer(b.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,G,q,$,H,ct,yt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){const Ut=A.texture,zt=Ut.format,Gt=Ut.type;if(!mt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-$&&q>=0&&q<=A.height-H){et.bindFramebuffer(b.FRAMEBUFFER,Pt);const Ft=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Ft),b.bufferData(b.PIXEL_PACK_BUFFER,ct.byteLength,b.STREAM_READ),b.readPixels(G,q,$,H,Xt.convert(zt),Xt.convert(Gt),0);const ee=R!==null?at.get(R).__webglFramebuffer:null;et.bindFramebuffer(b.FRAMEBUFFER,ee);const re=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Xu(b,re,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Ft),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ct),b.deleteBuffer(Ft),b.deleteSync(re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,q=0){A.isTexture!==!0&&(Jn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);const $=Math.pow(2,-q),H=Math.floor(A.image.width*$),ct=Math.floor(A.image.height*$),yt=G!==null?G.x:0,Pt=G!==null?G.y:0;P.setTexture2D(A,0),b.copyTexSubImage2D(b.TEXTURE_2D,q,0,0,yt,Pt,H,ct),et.unbindTexture()};const Yh=b.createFramebuffer(),$h=b.createFramebuffer();this.copyTextureToTexture=function(A,G,q=null,$=null,H=0,ct=null){A.isTexture!==!0&&(Jn("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],G=arguments[2],ct=arguments[3]||0,q=null),ct===null&&(H!==0?(Jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=H,H=0):ct=0);let yt,Pt,Ut,zt,Gt,Ft,ee,re,ve;const me=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(q!==null)yt=q.max.x-q.min.x,Pt=q.max.y-q.min.y,Ut=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Gt=q.min.y,Ft=q.isBox3?q.min.z:0;else{const Ke=Math.pow(2,-H);yt=Math.floor(me.width*Ke),Pt=Math.floor(me.height*Ke),A.isDataArrayTexture?Ut=me.depth:A.isData3DTexture?Ut=Math.floor(me.depth*Ke):Ut=1,zt=0,Gt=0,Ft=0}$!==null?(ee=$.x,re=$.y,ve=$.z):(ee=0,re=0,ve=0);const ie=Xt.convert(G.format),kt=Xt.convert(G.type);let we;G.isData3DTexture?(P.setTexture3D(G,0),we=b.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),we=b.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),we=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,G.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,G.unpackAlignment);const ae=b.getParameter(b.UNPACK_ROW_LENGTH),en=b.getParameter(b.UNPACK_IMAGE_HEIGHT),pi=b.getParameter(b.UNPACK_SKIP_PIXELS),He=b.getParameter(b.UNPACK_SKIP_ROWS),ji=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,me.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,me.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,zt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Gt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ft);const he=A.isDataArrayTexture||A.isData3DTexture,$e=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const Ke=at.get(A),Le=at.get(G),ke=at.get(Ke.__renderTarget),Ur=at.get(Le.__renderTarget);et.bindFramebuffer(b.READ_FRAMEBUFFER,ke.__webglFramebuffer),et.bindFramebuffer(b.DRAW_FRAMEBUFFER,Ur.__webglFramebuffer);for(let Wn=0;Wn<Ut;Wn++)he&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,at.get(A).__webglTexture,H,Ft+Wn),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,at.get(G).__webglTexture,ct,ve+Wn)),b.blitFramebuffer(zt,Gt,yt,Pt,ee,re,yt,Pt,b.DEPTH_BUFFER_BIT,b.NEAREST);et.bindFramebuffer(b.READ_FRAMEBUFFER,null),et.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||at.has(A)){const Ke=at.get(A),Le=at.get(G);et.bindFramebuffer(b.READ_FRAMEBUFFER,Yh),et.bindFramebuffer(b.DRAW_FRAMEBUFFER,$h);for(let ke=0;ke<Ut;ke++)he?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ke.__webglTexture,H,Ft+ke):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ke.__webglTexture,H),$e?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Le.__webglTexture,ct,ve+ke):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Le.__webglTexture,ct),H!==0?b.blitFramebuffer(zt,Gt,yt,Pt,ee,re,yt,Pt,b.COLOR_BUFFER_BIT,b.NEAREST):$e?b.copyTexSubImage3D(we,ct,ee,re,ve+ke,zt,Gt,yt,Pt):b.copyTexSubImage2D(we,ct,ee,re,zt,Gt,yt,Pt);et.bindFramebuffer(b.READ_FRAMEBUFFER,null),et.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else $e?A.isDataTexture||A.isData3DTexture?b.texSubImage3D(we,ct,ee,re,ve,yt,Pt,Ut,ie,kt,me.data):G.isCompressedArrayTexture?b.compressedTexSubImage3D(we,ct,ee,re,ve,yt,Pt,Ut,ie,me.data):b.texSubImage3D(we,ct,ee,re,ve,yt,Pt,Ut,ie,kt,me):A.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ct,ee,re,yt,Pt,ie,kt,me.data):A.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ct,ee,re,me.width,me.height,ie,me.data):b.texSubImage2D(b.TEXTURE_2D,ct,ee,re,yt,Pt,ie,kt,me);b.pixelStorei(b.UNPACK_ROW_LENGTH,ae),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,en),b.pixelStorei(b.UNPACK_SKIP_PIXELS,pi),b.pixelStorei(b.UNPACK_SKIP_ROWS,He),b.pixelStorei(b.UNPACK_SKIP_IMAGES,ji),ct===0&&G.generateMipmaps&&b.generateMipmap(we),et.unbindTexture()},this.copyTextureToTexture3D=function(A,G,q=null,$=null,H=0){return A.isTexture!==!0&&(Jn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,A=arguments[2],G=arguments[3],H=arguments[4]||0),Jn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,q,$,H)},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),et.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,et.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const Ph=1,Lh="solaris_rush_save_v1",Jt={maxHullPips:5,invulnDuration:1.6,crashCoinSpillCount:6,comboDuration:3.4,maxCombo:8,speedTierThresholds:[0,20,50,95],speedTierBonus:.045,incompleteCoinRetention:.5,placementBonus:[120,85,60,42,30,22,16,12],medalBonus:{none:0,bronze:20,silver:45,gold:80},driftChargeTier1:.55,driftChargeTier2:1.25,driftTurboDurationTier1:.85,driftTurboDurationTier2:1.45,driftTurboBoostTier1:12,driftTurboBoostTier2:20,bigAirMinDuration:.55,bigAirNitroGain:28,bigAirCoinBonus:10,speedToKmh:3.15,rivalCount:7,gravity:42,offroadSpeedCapRatio:.58,magnetPullSpeed:28,startingCoins:60},Dr=[{id:"coral-sunset",name:"Coral Sunset",primary:"#ff5d47",secondary:"#ffb347",accent:"#fff3c4",stripe:"#fff7e8",rim:"#ffe1a8",glass:"#1a3654",metallic:.35,roughness:.24,previewCss:"linear-gradient(135deg, #ff5d47 0%, #ff8a4c 55%, #ffd166 100%)"},{id:"turquoise-wave",name:"Turquoise Wave",primary:"#00c2d1",secondary:"#007ea7",accent:"#b8f7ff",stripe:"#ffffff",rim:"#e0fbfc",glass:"#102a43",metallic:.4,roughness:.22,previewCss:"linear-gradient(135deg, #00e0d3 0%, #00b4d8 55%, #0077b6 100%)"},{id:"solar-gold",name:"Solar Gold",primary:"#ffb703",secondary:"#fb8500",accent:"#fff8d6",stripe:"#222831",rim:"#ffd166",glass:"#182436",metallic:.52,roughness:.2,previewCss:"linear-gradient(135deg, #ffe066 0%, #ffb703 55%, #fb8500 100%)"},{id:"mint-electric",name:"Mint Electric",primary:"#2de2a6",secondary:"#0fa3b1",accent:"#e6fff7",stripe:"#12263a",rim:"#d1fae5",glass:"#112d42",metallic:.38,roughness:.23,previewCss:"linear-gradient(135deg, #6fffe9 0%, #2de2a6 55%, #0fa3b1 100%)"},{id:"berry-punch",name:"Berry Punch",primary:"#ff3f81",secondary:"#9b2c9b",accent:"#ffd6e7",stripe:"#fff0f6",rim:"#ffcee1",glass:"#1b1d3d",metallic:.42,roughness:.22,previewCss:"linear-gradient(135deg, #ff5d9e 0%, #e62e7b 55%, #8a2be2 100%)"},{id:"pearl-cobalt",name:"Pearl Cobalt",primary:"#3d7eff",secondary:"#eef5ff",accent:"#5ce1e6",stripe:"#ff5d47",rim:"#f1f5f9",glass:"#0f2038",metallic:.48,roughness:.19,previewCss:"linear-gradient(135deg, #5c9bff 0%, #2563eb 55%, #eef5ff 100%)"}],bs=[{id:"solaris-gt",name:"Solaris GT",archetype:"Balanced GT",tagline:"Sun-chasing grand tourer built for smooth sweeps.",description:"Forgiving steering, strong acceleration, and generous drift stability make the Solaris GT ideal on every coastline and canyon pass.",price:0,unlockedByDefault:!0,bodyStyle:"gt",dimensions:{width:2.25,height:1.18,length:4.7},defaultPaintId:"coral-sunset",baseStats:{topSpeed:76,acceleration:34,handling:2.75,driftGrip:.92,nitroCapacity:100,nitroPower:25,nitroDuration:3.1,hullMax:3,magnetRadius:5.5},ratings:{speed:78,accel:80,handling:82,drift:80}},{id:"apex-coupe",name:"Apex Coupe",archetype:"Agile Drift Coupe",tagline:"Snappy tail-happy coupe that feasts on hairpins.",description:"Shorter wheelbase and razor turn-in build drift turbo faster than anything on the grid. Chain hairpins to stay permanently boosted.",price:0,unlockedByDefault:!0,bodyStyle:"coupe",dimensions:{width:2.15,height:1.16,length:4.35},defaultPaintId:"turquoise-wave",baseStats:{topSpeed:73,acceleration:37,handling:3.15,driftGrip:1.06,nitroCapacity:108,nitroPower:24,nitroDuration:3.2,hullMax:3,magnetRadius:6.2},ratings:{speed:72,accel:88,handling:94,drift:96}},{id:"hyperion-v12",name:"Hyperion V12",archetype:"High-Risk Hypercar",tagline:"Razor-low wedge with blistering top-end velocity.",description:"Built strictly for podium hunters. Explosive straight-line speed and vicious nitro thrust demand clean lines and sharp braking.",price:250,unlockedByDefault:!1,bodyStyle:"hyper",dimensions:{width:2.38,height:1.02,length:4.95},defaultPaintId:"solar-gold",baseStats:{topSpeed:84,acceleration:39,handling:2.6,driftGrip:.86,nitroCapacity:120,nitroPower:31,nitroDuration:3.4,hullMax:3,magnetRadius:5},ratings:{speed:96,accel:90,handling:76,drift:74}}],Dh=[{key:"topSpeed",name:"Top Speed",shortLabel:"SPD",description:"Higher redline gearing for faster straights and stronger acceleration.",maxLevel:4,costs:[50,95,155,230],bonusPerLevel:3.2,bonusUnit:"u/s"},{key:"nitro",name:"Nitro System",shortLabel:"NOS",description:"Expanded tank capacity and punchier afterburner thrust.",maxLevel:4,costs:[45,90,145,215],bonusPerLevel:14,bonusUnit:"cap"},{key:"hull",name:"Reinforced Hull",shortLabel:"HUL",description:"Extra chassis armor pips to survive aggressive rivals and hazards.",maxLevel:4,costs:[60,115,180,260],bonusPerLevel:.5,bonusUnit:"pip"},{key:"magnet",name:"Coin Magnet",shortLabel:"MAG",description:"Wider magnetic sweep pulls nearby coins cleanly into your line.",maxLevel:4,costs:[40,80,130,195],bonusPerLevel:2.4,bonusUnit:"m"}],On=[{id:"turquoise-coast",name:"Turquoise Coast",subtitle:"Sunlit Seaside Circuit",description:"Sweeping coastal boardwalks, palm-lined cliffs, turquoise coves, and a breezy boardwalk jump over shimmering water.",theme:"Coastal Paradise",difficulty:"Easy",laps:3,approximateLength:1080,initialCheckpointTime:24,checkpointTimeBonus:13,medalTimes:{gold:56,silver:66,bronze:79},unlockCost:0,unlockByFinishingAny:!1,unlockedByDefault:!0,previewGradient:"linear-gradient(135deg, #00c2d1 0%, #39a9db 45%, #ffbe76 100%)",badgeText:"OPEN",palette:{skyTop:"#0d6ec2",skyMid:"#37b6e3",skyHorizon:"#ffe4ad",sunColor:"#fff6c9",sunGlow:"#ffbe6b",fogColor:"#9ce2f2",fogNear:120,fogFar:520,waterOrVoid:"#00a6c7",terrainPrimary:"#f6d59b",terrainSecondary:"#65c481",roadSurface:"#344052",roadStripe:"#fff7e0",roadShoulder:"#f0b865",rumbleA:"#ff5d47",rumbleB:"#fff9ed",guardrail:"#e6f2ff",accent:"#00d2d3",foliageA:"#23b56c",foliageB:"#5ee07d",ambientColor:"#bfeaff",ambientIntensity:.72,hemisphereSky:"#7ee0ff",hemisphereGround:"#f5be78",hemisphereIntensity:.9,directionalColor:"#fff3d1",directionalIntensity:1.55}},{id:"coral-canyon",name:"Coral Canyon",subtitle:"Golden Sunset Mesa",description:"Terracotta arches, sunlit coral mesas, wide drifting sweepers, and daring ridge jumps blazing beneath an amber sky.",theme:"Desert Canyon",difficulty:"Medium",laps:3,approximateLength:1180,initialCheckpointTime:23,checkpointTimeBonus:13,medalTimes:{gold:62,silver:73,bronze:87},unlockCost:0,unlockByFinishingAny:!1,unlockedByDefault:!0,previewGradient:"linear-gradient(135deg, #ff6b4a 0%, #ff9f43 52%, #feca57 100%)",badgeText:"OPEN",palette:{skyTop:"#3e3d8f",skyMid:"#e86f52",skyHorizon:"#ffd38c",sunColor:"#fff0b3",sunGlow:"#ff7e4d",fogColor:"#f5aa7a",fogNear:115,fogFar:490,waterOrVoid:"#d97648",terrainPrimary:"#e36f4d",terrainSecondary:"#f3a45f",roadSurface:"#3b323d",roadStripe:"#ffe4a8",roadShoulder:"#d97d48",rumbleA:"#ffd166",rumbleB:"#e63946",guardrail:"#ffe6cc",accent:"#ff9f43",foliageA:"#4e9f63",foliageB:"#7bbd6e",ambientColor:"#ffd4b8",ambientIntensity:.68,hemisphereSky:"#ffba82",hemisphereGround:"#c95c3f",hemisphereIntensity:.85,directionalColor:"#ffe3b5",directionalIntensity:1.65}},{id:"golden-alpine",name:"Golden Alpine",subtitle:"High-Altitude Summit Pass",description:"Crisp emerald pines, gleaming autumn larches, elevated viaduct bridges, and fast mountain S-curves under crystal blue daylight.",theme:"Alpine Summit",difficulty:"Pro",laps:3,approximateLength:1260,initialCheckpointTime:22,checkpointTimeBonus:12.5,medalTimes:{gold:66,silver:78,bronze:92},unlockCost:150,unlockByFinishingAny:!0,unlockedByDefault:!1,previewGradient:"linear-gradient(135deg, #2ecc71 0%, #f1c40f 48%, #3498db 100%)",badgeText:"1 FINISH / 150",palette:{skyTop:"#1652a8",skyMid:"#59a9f5",skyHorizon:"#e9f6ff",sunColor:"#ffffff",sunGlow:"#ffe082",fogColor:"#bfe3ff",fogNear:125,fogFar:540,waterOrVoid:"#4aa3df",terrainPrimary:"#46a868",terrainSecondary:"#e8b941",roadSurface:"#2f3947",roadStripe:"#fffdf2",roadShoulder:"#d6e3ef",rumbleA:"#ff4757",rumbleB:"#ffffff",guardrail:"#f0f7ff",accent:"#ffd43b",foliageA:"#1e8449",foliageB:"#f4b41a",ambientColor:"#d6efff",ambientIntensity:.78,hemisphereSky:"#9cd8ff",hemisphereGround:"#59985a",hemisphereIntensity:.92,directionalColor:"#fff9e6",directionalIntensity:1.5}},{id:"sakura-sunrise",name:"Sakura Sunrise",subtitle:"Petals & Peaks",description:"Race through a dreamlike garden of glowing pink blossoms, pastel hills, and serene koi reflection ponds under a warm dawn sky.",theme:"Cherry Blossom",difficulty:"Medium",laps:3,approximateLength:1220,initialCheckpointTime:24,checkpointTimeBonus:13.5,medalTimes:{gold:64,silver:76,bronze:90},unlockCost:0,unlockByFinishingAny:!1,unlockedByDefault:!0,previewGradient:"linear-gradient(135deg, #ff99cc 0%, #ffd1dc 48%, #a2d2ff 100%)",badgeText:"NEW · OPEN",palette:{skyTop:"#e072b3",skyMid:"#ffb7d5",skyHorizon:"#fff2f7",sunColor:"#fffdf2",sunGlow:"#ffd1dc",fogColor:"#ffd9e6",fogNear:120,fogFar:520,waterOrVoid:"#8ecae6",terrainPrimary:"#f7c6d9",terrainSecondary:"#e9d88e",roadSurface:"#3d354d",roadStripe:"#fff5f9",roadShoulder:"#ffd6e7",rumbleA:"#ff69b4",rumbleB:"#fff7fa",guardrail:"#fff0f5",accent:"#ffd700",foliageA:"#ff74b7",foliageB:"#fff4f9",ambientColor:"#ffe4ef",ambientIntensity:.82,hemisphereSky:"#ffd6eb",hemisphereGround:"#c98eb0",hemisphereIntensity:.94,directionalColor:"#fff3df",directionalIntensity:1.48}},{id:"neon-metropolis",name:"Neon Metropolis",subtitle:"Electric Pulse",description:"Tear through a high-octane skyline illuminated by pulsing violet horizons, glowing towers, and electric cyan drift curves.",theme:"Synthwave City",difficulty:"Pro",laps:3,approximateLength:1300,initialCheckpointTime:22,checkpointTimeBonus:12.5,medalTimes:{gold:68,silver:80,bronze:94},unlockCost:0,unlockByFinishingAny:!1,unlockedByDefault:!0,previewGradient:"linear-gradient(135deg, #2d00f7 0%, #9d00ff 50%, #ff00d4 100%)",badgeText:"NEW · PRO",palette:{skyTop:"#23146b",skyMid:"#7218c9",skyHorizon:"#ff3dc7",sunColor:"#fff3b0",sunGlow:"#ff6ad5",fogColor:"#4c1d95",fogNear:115,fogFar:520,waterOrVoid:"#00d9ff",terrainPrimary:"#36137a",terrainSecondary:"#8c19b5",roadSurface:"#23183d",roadStripe:"#00f5ff",roadShoulder:"#572491",rumbleA:"#ccff00",rumbleB:"#ff00e6",guardrail:"#48e5ff",accent:"#00ffff",foliageA:"#ff4fd8",foliageB:"#00ffd5",ambientColor:"#b99cff",ambientIntensity:.78,hemisphereSky:"#ff70e2",hemisphereGround:"#24145c",hemisphereIntensity:.92,directionalColor:"#ffe0fa",directionalIntensity:1.52}}],rr=["turquoise-coast","coral-canyon","golden-alpine","sakura-sunrise","neon-metropolis"],Kg=[{id:"rival-vex",name:"VEX",color:"#ff4757",secondaryColor:"#fff2cc",accentColor:"#ffd166",bodyStyle:"hyper",baseSpeedFactor:.955,aggression:.85},{id:"rival-kira",name:"KIRA",color:"#00d2d3",secondaryColor:"#1b3a57",accentColor:"#a8fffa",bodyStyle:"coupe",baseSpeedFactor:.92,aggression:.65},{id:"rival-mako",name:"MAKO",color:"#ffb703",secondaryColor:"#222831",accentColor:"#fff3b0",bodyStyle:"gt",baseSpeedFactor:.895,aggression:.75},{id:"rival-nova",name:"NOVA",color:"#9b59b6",secondaryColor:"#ff70a6",accentColor:"#f5e1ff",bodyStyle:"hyper",baseSpeedFactor:.87,aggression:.6},{id:"rival-zoro",name:"JOLT",color:"#2ed573",secondaryColor:"#12263a",accentColor:"#d4ffe2",bodyStyle:"coupe",baseSpeedFactor:.845,aggression:.7},{id:"rival-sol",name:"SORA",color:"#ff7f50",secondaryColor:"#fff4e6",accentColor:"#ffd166",bodyStyle:"gt",baseSpeedFactor:.82,aggression:.5},{id:"rival-rio",name:"RIO",color:"#3d7eff",secondaryColor:"#e8f1ff",accentColor:"#5ce1e6",bodyStyle:"coupe",baseSpeedFactor:.795,aggression:.45}],qi=bs.reduce((i,t)=>(i[t.id]=t,i),{}),Gn=On.reduce((i,t)=>(i[t.id]=t,i),{}),uo=Dr.reduce((i,t)=>(i[t.id]=t,i),{}),Ih=Dh.reduce((i,t)=>(i[t.key]=t,i),{}),oc=.23,lc=.085,Zg=.56,Jg=.22,jg={"turquoise-coast":{bpm:122,chords:[[65,69,72,76],[67,71,74,79],[64,67,71,74],[69,72,76,79]],bassRoots:[41,43,40,45],arpPattern:[0,1,2,3,2,1,3,2,0,2,1,3,2,3,1,2],bassPattern:[0,-1,1,0,0,-1,1,-1,0,0,1,-1,0,-1,1,0],kicks:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hats:[1,0,2,0,1,0,2,0,1,0,2,0,1,1,2,0],arpWave:"triangle",bassCutoff:760,leadMelody:[81,null,null,79,null,null,76,null,74,null,76,null,79,null,null,null]},"coral-canyon":{bpm:128,chords:[[62,66,69,74],[60,64,67,72],[67,71,74,79],[69,73,76,81]],bassRoots:[38,36,43,45],arpPattern:[0,2,1,3,0,2,3,1,2,0,3,1,3,2,1,0],bassPattern:[0,0,1,0,-1,0,1,0,0,0,1,0,-1,1,0,1],kicks:[1,0,0,0,1,0,0,0,1,0,0,1,1,0,0,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0],hats:[1,1,2,0,1,1,2,0,1,1,2,0,1,1,2,1],arpWave:"sawtooth",bassCutoff:920,leadMelody:[78,null,81,null,79,null,76,null,74,null,null,78,79,null,81,null]},"golden-alpine":{bpm:132,chords:[[69,73,76,81],[64,68,71,76],[66,69,73,78],[62,66,69,73]],bassRoots:[45,40,42,38],arpPattern:[0,1,3,2,3,1,2,0,1,3,2,3,0,2,1,3],bassPattern:[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],kicks:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],hats:[1,0,2,1,1,0,2,1,1,0,2,1,1,1,2,1],arpWave:"sawtooth",bassCutoff:1050,leadMelody:[81,null,85,null,88,null,85,null,83,null,81,null,78,null,80,null]},"sakura-sunrise":{bpm:126,chords:[[65,69,72,76],[62,65,69,72],[67,71,74,79],[60,64,67,71]],bassRoots:[41,38,43,36],arpPattern:[0,2,1,3,2,3,1,2,0,1,3,2,3,2,1,0],bassPattern:[0,0,1,0,0,1,0,1,0,0,1,0,1,0,1,0],kicks:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hats:[1,0,2,0,1,0,2,1,1,0,2,0,1,0,2,1],arpWave:"triangle",bassCutoff:780,leadMelody:[77,null,81,null,84,null,81,null,79,null,77,null,76,null,79,null]},"neon-metropolis":{bpm:136,chords:[[61,64,68,71],[64,68,71,75],[59,63,66,71],[61,64,68,73]],bassRoots:[37,40,35,37],arpPattern:[0,1,2,3,2,1,3,2,0,2,3,1,3,2,1,0],bassPattern:[1,1,0,1,1,1,0,1,1,1,0,1,1,1,1,0],kicks:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0],snares:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],hats:[2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1],arpWave:"sawtooth",bassCutoff:1220,leadMelody:[73,null,76,80,null,78,76,null,75,null,71,null,73,76,80,null]}};function Pi(i){return 440*Math.pow(2,(i-69)/12)}const cc=[0,2,4,7,9,12,14,16];class Qg{ctx=null;masterGain=null;musicBus=null;musicSidechain=null;sfxBus=null;engineBus=null;noiseBuffer=null;engineOscA=null;engineOscB=null;engineWhine=null;engineFilter=null;engineToneGain=null;tireSource=null;tireFilter=null;tireGain=null;nitroSource=null;nitroFilter=null;nitroGain=null;currentTrackId=null;musicDucked=!1;musicRunning=!1;musicTimer=null;nextNoteTime=0;currentStep=0;currentBar=0;muted=!1;disposed=!1;unlock(){if(!this.disposed)try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.setupGraph(),this.setupEngineNodes()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.currentTrackId&&!this.musicRunning&&this.beginMusicLoop()}catch{}}setupGraph(){if(!this.ctx)return;const t=this.ctx,e=t.createDynamicsCompressor();e.threshold.value=-16,e.knee.value=18,e.ratio.value=4,e.attack.value=.006,e.release.value=.16,e.connect(t.destination);const n=t.createGain();n.gain.value=this.muted?0:.9,n.connect(e),this.masterGain=n;const s=t.createGain();s.gain.value=this.musicDucked?lc:oc,s.connect(n),this.musicBus=s;const r=t.createGain();r.gain.value=1,r.connect(s),this.musicSidechain=r;const a=t.createGain();a.gain.value=Zg,a.connect(n),this.sfxBus=a;const o=t.createGain();o.gain.value=0,o.connect(n),this.engineBus=o;const l=t.sampleRate,c=l*2,h=t.createBuffer(1,c,l),u=h.getChannelData(0);for(let d=0;d<c;d++)u[d]=Math.random()*2-1;this.noiseBuffer=h}setupEngineNodes(){if(!this.ctx||!this.engineBus||!this.noiseBuffer)return;const t=this.ctx,e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=340,e.Q.value=3.2;const n=t.createGain();n.gain.value=.42,e.connect(n),n.connect(this.engineBus);const s=t.createOscillator();s.type="sawtooth",s.frequency.value=65;const r=t.createOscillator();r.type="triangle",r.frequency.value=130;const a=t.createGain();a.gain.value=.55,r.connect(a);const o=t.createOscillator();o.type="sine",o.frequency.value=260;const l=t.createGain();l.gain.value=.14,o.connect(l),s.connect(e),a.connect(e),l.connect(n),s.start(),r.start(),o.start(),this.engineOscA=s,this.engineOscB=r,this.engineWhine=o,this.engineFilter=e,this.engineToneGain=n;const c=t.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=1450,h.Q.value=4.5;const u=t.createGain();u.gain.value=0,c.connect(h),h.connect(u),u.connect(this.engineBus),c.start(),this.tireSource=c,this.tireFilter=h,this.tireGain=u;const d=t.createBufferSource();d.buffer=this.noiseBuffer,d.loop=!0;const f=t.createBiquadFilter();f.type="bandpass",f.frequency.value=520,f.Q.value=.9;const m=t.createGain();m.gain.value=0,d.connect(f),f.connect(m),m.connect(this.engineBus),d.start(),this.nitroSource=d,this.nitroFilter=f,this.nitroGain=m}setMuted(t){this.muted=t;try{if(this.ctx&&this.masterGain){const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?0:.9,e,.03)}}catch{}}isMuted(){return this.muted}startMusic(t){if(this.disposed)return;const e=this.currentTrackId!==t;this.currentTrackId=t,e&&(this.currentStep=0,this.currentBar=0),this.ctx&&(e||!this.musicRunning)&&(this.stopMusicTimer(),this.beginMusicLoop())}stopMusic(){this.stopMusicTimer(),this.musicRunning=!1}stopMusicTimer(){this.musicTimer!==null&&(window.clearInterval(this.musicTimer),this.musicTimer=null),this.musicRunning=!1}setMusicDucking(t){this.musicDucked=t;try{if(this.ctx&&this.musicBus){const e=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(e),this.musicBus.gain.setTargetAtTime(t?lc:oc,e,.12)}}catch{}}beginMusicLoop(){!this.ctx||!this.currentTrackId||this.disposed||(this.musicRunning=!0,this.nextNoteTime=this.ctx.currentTime+.05,this.musicTimer=window.setInterval(()=>{this.scheduleMusicAhead()},25))}scheduleMusicAhead(){if(!this.ctx||!this.currentTrackId||this.disposed)return;if(this.ctx.state!=="running"){this.nextNoteTime=this.ctx.currentTime+.05;return}const t=jg[this.currentTrackId],e=60/t.bpm/4,n=.11;try{for(;this.nextNoteTime<this.ctx.currentTime+n;)this.scheduleStep(t,this.currentBar,this.currentStep,this.nextNoteTime,e),this.nextNoteTime+=e,this.currentStep+=1,this.currentStep>=16&&(this.currentStep=0,this.currentBar=(this.currentBar+1)%t.chords.length)}catch{}}scheduleStep(t,e,n,s,r){if(!this.ctx||!this.musicBus||!this.musicSidechain)return;if(t.kicks[n]){this.playKick(s);const h=this.musicSidechain.gain;h.cancelScheduledValues(s),h.setValueAtTime(.32,s),h.exponentialRampToValueAtTime(1,s+r*2.6)}t.snares[n]&&this.playSnare(s);const a=t.hats[n];a===1?this.playHat(s,.04,.075):a===2&&this.playHat(s,.13,.095);const o=t.bassPattern[n];if(o>=0){const h=t.bassRoots[e]+o*12;this.playBassNote(s,Pi(h),r*.88,t.bassCutoff)}const l=t.chords[e],c=t.arpPattern[n];if(c>=0){const h=l[c%l.length];this.playArpNote(s,Pi(h),r*.9,t.arpWave)}if(n===0&&this.playPadChord(s,l,r*15.5),e%2===0){const h=t.leadMelody[n];h!==null&&this.playLeadNote(s,Pi(h),r*1.9)}}playKick(t){if(!this.ctx||!this.musicBus)return;const e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(155,t),e.frequency.exponentialRampToValueAtTime(42,t+.13),n.gain.setValueAtTime(.68,t),n.gain.exponentialRampToValueAtTime(.001,t+.24),e.connect(n),n.connect(this.musicBus),e.start(t),e.stop(t+.26)}playSnare(t){if(!this.ctx||!this.musicBus||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1900,t),n.Q.value=.7;const s=this.ctx.createGain();s.gain.setValueAtTime(.28,t),s.gain.exponentialRampToValueAtTime(.001,t+.15),e.connect(n),n.connect(s),s.connect(this.musicBus),e.start(t,Math.random()*.5,.17);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(210,t),r.frequency.exponentialRampToValueAtTime(95,t+.08),a.gain.setValueAtTime(.2,t),a.gain.exponentialRampToValueAtTime(.001,t+.09),r.connect(a),a.connect(this.musicBus),r.start(t),r.stop(t+.1)}playHat(t,e,n){if(!this.ctx||!this.musicBus||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(7600,t);const a=this.ctx.createGain();a.gain.setValueAtTime(n,t),a.gain.exponentialRampToValueAtTime(.001,t+e),s.connect(r),r.connect(a),a.connect(this.musicBus),s.start(t,Math.random()*.8,e+.02)}playBassNote(t,e,n,s){if(!this.ctx||!this.musicSidechain)return;const r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(e,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(s*1.45,t),a.frequency.exponentialRampToValueAtTime(s*.35,t+n),a.Q.value=2.4;const o=this.ctx.createGain();o.gain.setValueAtTime(.26,t),o.gain.exponentialRampToValueAtTime(.001,t+n+.02),r.connect(a),a.connect(o),o.connect(this.musicSidechain),r.start(t),r.stop(t+n+.04)}playArpNote(t,e,n,s){if(!this.ctx||!this.musicSidechain)return;const r=this.ctx.createOscillator();r.type=s,r.frequency.setValueAtTime(e,t);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(3400,t),a.frequency.exponentialRampToValueAtTime(1100,t+n);const o=this.ctx.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.095,t+.008),o.gain.exponentialRampToValueAtTime(.001,t+n),r.connect(a),a.connect(o),o.connect(this.musicSidechain),r.start(t),r.stop(t+n+.03)}playPadChord(t,e,n){if(!this.ctx||!this.musicSidechain)return;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(1450,t);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.055,t+.25),r.gain.setValueAtTime(.055,t+Math.max(.26,n-.35)),r.gain.exponentialRampToValueAtTime(.001,t+n),s.connect(r),r.connect(this.musicSidechain);for(let a=0;a<3&&a<e.length;a++){const o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(Pi(e[a]-12),t),o.detune.setValueAtTime((a-1)*5,t),o.connect(s),o.start(t),o.stop(t+n+.05)}}playLeadNote(t,e,n){if(!this.ctx||!this.musicSidechain)return;const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(e,t);const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(e*2,t);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.075,t+.015),a.gain.exponentialRampToValueAtTime(.001,t+n);const o=this.ctx.createGain();o.gain.value=.28,s.connect(a),r.connect(o),o.connect(a),a.connect(this.musicSidechain),s.start(t),r.start(t),s.stop(t+n+.04),r.stop(t+n+.04)}updateEngine(t,e,n,s,r,a){if(!(!this.ctx||!this.engineBus||!this.engineOscA||!this.engineOscB||!this.engineWhine||!this.engineFilter||!this.engineToneGain||!this.tireGain||!this.tireFilter||!this.nitroGain||!this.nitroFilter))try{const o=this.ctx.currentTime;if(!a||this.ctx.state!=="running"){this.engineBus.gain.setTargetAtTime(0,o,.08);return}const l=Math.max(0,Math.min(1.4,t)),c=Math.max(0,Math.min(1.2,e));this.engineBus.gain.setTargetAtTime(Jg,o,.06);const h=58+c*125+l*48+(s?28:0);this.engineOscA.frequency.setTargetAtTime(h,o,.035),this.engineOscB.frequency.setTargetAtTime(h*1.99,o,.035),this.engineWhine.frequency.setTargetAtTime(h*3.5+(r?60:0),o,.05);const u=280+c*1150+l*520+(s?750:0)+(r?280:0);this.engineFilter.frequency.setTargetAtTime(Math.min(4800,u),o,.045);const d=.28+l*.22+c*.14+(s?.08:0);this.engineToneGain.gain.setTargetAtTime(d,o,.05);const f=n&&!r&&l>.2?Math.min(.42,.16+l*.26):0;this.tireGain.gain.setTargetAtTime(f,o,.04),this.tireFilter.frequency.setTargetAtTime(1250+l*650,o,.05);const m=s?.52:0;this.nitroGain.gain.setTargetAtTime(m,o,.05),this.nitroFilter.frequency.setTargetAtTime(480+l*420,o,.06)}catch{}}playEvent(t){if(!(!this.ctx||!this.sfxBus||this.disposed)&&this.ctx.state==="running")try{const e=this.ctx.currentTime;switch(t.type){case"countdown":this.sfxCountdown(e,t.value??3);break;case"go":this.sfxGo(e);break;case"coin":this.sfxCoin(e,t.value??1);break;case"nitro-start":this.sfxNitroStart(e);break;case"drift-turbo":this.sfxDriftTurbo(e,t.value??1);break;case"boost-pad":this.sfxBoostPad(e);break;case"big-air":this.sfxBigAir(e,t.label??"",t.intensity??1);break;case"checkpoint":this.sfxCheckpoint(e);break;case"lap":this.sfxLap(e,!1);break;case"final-lap":this.sfxLap(e,!0);break;case"overtake":this.sfxOvertake(e);break;case"crash":this.sfxCrash(e,t.intensity??1);break;case"wrong-way":this.sfxWrongWay(e);break}}catch{}}playTone(t,e,n,s,r,a="triangle",o=.008){if(!this.ctx||!this.sfxBus)return;const l=this.ctx.createOscillator();l.type=a,l.frequency.setValueAtTime(Math.max(20,e),t),Math.abs(n-e)>1&&l.frequency.exponentialRampToValueAtTime(Math.max(20,n),t+s);const c=this.ctx.createGain();c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(r,t+o),c.gain.exponentialRampToValueAtTime(.001,t+s),l.connect(c),c.connect(this.sfxBus),l.start(t),l.stop(t+s+.03)}playFilteredNoise(t,e,n,s,r,a,o=1){if(!this.ctx||!this.sfxBus||!this.noiseBuffer)return;const l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type=s,c.frequency.setValueAtTime(Math.max(40,r),t),Math.abs(a-r)>1&&c.frequency.exponentialRampToValueAtTime(Math.max(40,a),t+e),c.Q.value=o;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,t),h.gain.linearRampToValueAtTime(n,t+.01),h.gain.exponentialRampToValueAtTime(.001,t+e),l.connect(c),c.connect(h),h.connect(this.sfxBus),l.start(t,Math.random()*.4,e+.03)}sfxCountdown(t,e){const n=e===1?660:520;this.playTone(t,n,n*.98,.19,.34,"triangle",.005),this.playTone(t,n*2,n*2,.09,.14,"sine",.004)}sfxGo(t){const e=[523.25,659.25,783.99,1046.5,1174.66];for(let n=0;n<e.length;n++)this.playTone(t+n*.015,e[n],e[n]*1.01,.55,.16,"sawtooth",.01),this.playTone(t+n*.015,e[n],e[n],.62,.13,"triangle",.008);this.playTone(t,140,52,.28,.38,"sine",.004),this.playFilteredNoise(t,.35,.18,"highpass",1800,6200,.8)}sfxCoin(t,e){const n=Math.max(1,Math.min(cc.length,Math.floor(e))),r=76+cc[n-1],a=Pi(r),o=Pi(r+7);this.playTone(t,a,a*1.005,.16,.22,"sine",.003),this.playTone(t,a*2,a*2,.12,.09,"triangle",.003),this.playTone(t+.045,o,o*1.01,.24,.18,"sine",.003),this.playTone(t+.045,o*2,o*2,.16,.08,"sine",.003)}sfxNitroStart(t){this.playTone(t,120,48,.22,.36,"sine",.005),this.playTone(t,240,880,.36,.18,"sawtooth",.015),this.playFilteredNoise(t,.45,.32,"bandpass",380,2600,1.1)}sfxDriftTurbo(t,e){const n=e>=2,s=n?587.33:440;this.playFilteredNoise(t,.16,.24,"bandpass",900,3200,1.6),this.playTone(t,160,72,.14,.26,"sine",.003),this.playTone(t,s,s*1.65,.28,.2,"sawtooth",.008),n&&this.playTone(t+.06,s*1.5,s*2.25,.34,.18,"triangle",.008)}sfxBoostPad(t){const e=[523.25,659.25,783.99,1046.5,1318.5];for(let n=0;n<e.length;n++)this.playTone(t+n*.032,e[n],e[n]*1.04,.26,.15,"triangle",.005);this.playFilteredNoise(t,.32,.22,"bandpass",1200,4800,1.3)}sfxBigAir(t,e,n){const s=e.toUpperCase().includes("LAND"),r=Math.max(.6,Math.min(1.4,n));s?(this.playTone(t,125,42,.2,.38*r,"sine",.004),this.playFilteredNoise(t,.18,.2*r,"lowpass",720,180,.9),this.playTone(t+.05,587.33,880,.24,.16,"triangle",.008)):(this.playFilteredNoise(t,.38,.22*r,"bandpass",420,2200,1.2),this.playTone(t,120,48,.18,.26*r,"sine",.004),this.playTone(t+.03,523.25,1046.5,.32,.15,"sine",.01),this.playTone(t+.1,783.99,1318.5,.3,.12,"triangle",.008))}sfxCheckpoint(t){const e=[587.33,739.99,880,1174.66];for(let n=0;n<e.length;n++)this.playTone(t+n*.05,e[n],e[n],.34,.17,"triangle",.006),this.playTone(t+n*.05,e[n]*2,e[n]*2,.18,.06,"sine",.006)}sfxLap(t,e){const n=e?[659.25,830.61,987.77,1318.51,1661.22]:[523.25,659.25,783.99,1046.5];for(let s=0;s<n.length;s++){const r=t+s*(e?.055:.065);this.playTone(r,n[s],n[s]*1.005,.44,.18,"sawtooth",.01),this.playTone(r,n[s],n[s],.5,.14,"triangle",.008)}this.playTone(t,130.81,130.81,.35,.22,"sine",.01)}sfxOvertake(t){this.playFilteredNoise(t,.18,.16,"bandpass",700,3600,2.2),this.playTone(t,660,990,.13,.12,"sine",.004)}sfxCrash(t,e){const n=Math.max(.6,Math.min(1.5,e));this.playTone(t,150,36,.28,.48*n,"sine",.003),this.playFilteredNoise(t,.26,.4*n,"bandpass",1400,420,1.5),this.playTone(t,240,118,.18,.24*n,"square",.003);for(let s=0;s<4;s++){const r=t+.07+s*.055+Math.random()*.025,a=1480+Math.random()*880;this.playTone(r,a,a*.96,.11,.09,"sine",.002)}}sfxWrongWay(t){this.playTone(t,460,440,.09,.18,"square",.004),this.playTone(t+.11,370,350,.12,.18,"square",.004)}dispose(){this.disposed=!0,this.stopMusicTimer();try{this.engineOscA?.stop(),this.engineOscB?.stop(),this.engineWhine?.stop(),this.tireSource?.stop(),this.nitroSource?.stop()}catch{}try{this.ctx&&this.ctx.close().catch(()=>{})}catch{}this.ctx=null,this.masterGain=null,this.musicBus=null,this.musicSidechain=null,this.sfxBus=null,this.engineBus=null,this.noiseBuffer=null,this.engineOscA=null,this.engineOscB=null,this.engineWhine=null,this.engineFilter=null,this.engineToneGain=null,this.tireSource=null,this.tireFilter=null,this.tireGain=null,this.nitroSource=null,this.nitroFilter=null,this.nitroGain=null}}const Sn=new D(0,1,0);class tv{camera;currentPos=new D;currentLookAt=new D;targetPos=new D;targetLookAt=new D;desiredUp=new D(0,1,0);currentUp=new D(0,1,0);tmpVec=new D;tmpSide=new D;shakeOffset=new D;currentFov=60;currentRoll=0;initialized=!1;shakeIntensity=0;shakeTimer=0;shakeDuration=.25;elapsedAccum=0;constructor(t){this.camera=t,this.currentFov=t.fov||60}snapTo(t,e){this.currentPos.copy(t),this.currentLookAt.copy(e),this.currentUp.copy(Sn),this.currentRoll=0,this.initialized=!0,this.camera.position.copy(t),this.camera.up.copy(Sn),this.camera.lookAt(e)}triggerShake(t,e=.28){const n=Math.max(0,t);(n>=this.shakeIntensity||this.shakeTimer<=0)&&(this.shakeIntensity=Math.min(1.6,n),this.shakeDuration=Math.max(.06,e),this.shakeTimer=this.shakeDuration)}updateTitleOrbit(t,e,n){const s=Math.min(.05,Math.max(.001,n)),r=t.startTransform,a=Math.sin(e*.22)*26,o=t.sampleAtDistance((a%t.totalLength+t.totalLength)%t.totalLength),l=Math.cos(e*.28)*14.5,c=7.4+Math.sin(e*.36)*2.4;this.targetPos.copy(o.position).addScaledVector(o.tangent,-12).addScaledVector(o.binormal,l).addScaledVector(Sn,c),this.targetLookAt.copy(r.position).addScaledVector(r.tangent,16+Math.sin(e*.18)*8).addScaledVector(Sn,1.8);const h=this.initialized?1-Math.exp(-3.2*s):1,u=this.initialized?1-Math.exp(-3.8*s):1;this.currentPos.lerp(this.targetPos,h),this.currentLookAt.lerp(this.targetLookAt,u),this.currentUp.lerp(Sn,h).normalize(),this.initialized=!0;const d=54;this.currentFov+=(d-this.currentFov)*(1-Math.exp(-4*s)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix()),this.camera.position.copy(this.currentPos),this.camera.up.copy(this.currentUp),this.camera.lookAt(this.currentLookAt)}updateGarageOrbit(t,e,n){const s=Math.min(.05,Math.max(.001,n)),r=e*.34+.65,a=6.9+Math.sin(e*.45)*.35,o=1.95+Math.sin(e*.52)*.25;this.targetPos.set(t.x+Math.sin(r)*a,t.y+o,t.z+Math.cos(r)*a),this.targetLookAt.set(t.x,t.y+.72,t.z);const l=this.initialized?1-Math.exp(-6*s):1;this.currentPos.lerp(this.targetPos,l),this.currentLookAt.lerp(this.targetLookAt,l),this.currentUp.lerp(Sn,l).normalize(),this.initialized=!0;const c=44;this.currentFov+=(c-this.currentFov)*(1-Math.exp(-5*s)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix()),this.camera.position.copy(this.currentPos),this.camera.up.copy(this.currentUp),this.camera.lookAt(this.currentLookAt)}updateChase(t){const e=Math.min(.05,Math.max(.001,t.dt));this.elapsedAccum+=e;const n=Math.max(0,Math.min(1.4,t.speedRatio)),s=t.nitroActive?1:0,r=t.isAirborne?Math.min(2.6,t.verticalPos*.22+.9):0,a=7.4+n*1.45+s*1.15+r*.85,o=3.05+n*.25+r*.65-s*.16,l=t.isDrifting?-t.driftDir*1.15-t.slipAngle*1.35:-t.slipAngle*.9;this.targetPos.copy(t.carPos).addScaledVector(t.forward,-a).addScaledVector(Sn,o).addScaledVector(t.right,l);const c=11.5+n*4.5+s*2.5;this.targetLookAt.copy(t.carPos).addScaledVector(t.forward,c).addScaledVector(Sn,1.35+r*.15).addScaledVector(t.right,t.slipAngle*2.1);const h=t.isAirborne?6.5:10.5,u=this.initialized?1-Math.exp(-h*e):1,d=this.initialized?1-Math.exp(-13.5*e):1;this.currentPos.lerp(this.targetPos,u),this.currentLookAt.lerp(this.targetLookAt,d),this.initialized=!0;const f=Math.min(84,60+n*15.5+s*8.5+(t.isAirborne?2.5:0));this.currentFov+=(f-this.currentFov)*(1-Math.exp(-6.5*e)),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());const m=Fe.clamp(t.banking*.38-t.slipAngle*.18-(t.isDrifting?t.driftDir*.032:0),-.14,.14);if(this.currentRoll+=(m-this.currentRoll)*(1-Math.exp(-7.5*e)),this.desiredUp.copy(Sn).lerp(t.up,.25).normalize(),this.tmpSide.crossVectors(t.forward,this.desiredUp).normalize(),this.tmpSide.lengthSq()>.001&&this.desiredUp.addScaledVector(this.tmpSide,Math.sin(this.currentRoll)).normalize(),this.currentUp.lerp(this.desiredUp,1-Math.exp(-8.5*e)).normalize(),this.shakeOffset.set(0,0,0),this.shakeTimer>0){this.shakeTimer=Math.max(0,this.shakeTimer-e);const _=this.shakeTimer/this.shakeDuration,g=this.shakeIntensity*_*_;this.shakeOffset.x+=(Math.sin(this.elapsedAccum*73.1)+(Math.random()-.5))*g*.45,this.shakeOffset.y+=(Math.cos(this.elapsedAccum*61.7)+(Math.random()-.5))*g*.38}t.nitroActive&&(this.shakeOffset.x+=Math.sin(this.elapsedAccum*95)*.055,this.shakeOffset.y+=Math.cos(this.elapsedAccum*83)*.055*.8),this.tmpVec.copy(this.currentPos).add(this.shakeOffset),this.camera.position.copy(this.tmpVec),this.camera.up.copy(this.currentUp),this.camera.lookAt(this.currentLookAt)}}const ar=420,or=120,lr=160,cr=520,hc=22,ev=32,nv=new D(0,1,0),iv=new vt("#38d9ff"),uc=new vt("#ffaa22"),dc=new vt("#ff49db"),hr=new vt("#fff7ff"),pa=new vt("#ffd94a"),ma=new vt("#fff4b5"),sv=new vt("#42f2ff"),rv=new vt("#ff7a2b"),av=new vt("#28ffe5"),ov=new vt("#ff5722"),lv=new vt("#ffd447"),ur=new vt("#f7e8cc"),cv=new vt("#5a5662"),fc=new vt("#2a2f3d"),hv=new vt("#0c0e14");function ga(i){return{count:i,alive:new Uint8Array(i),pos:new Float32Array(i*3),vel:new Float32Array(i*3),age:new Float32Array(i),life:new Float32Array(i),scale0:new Float32Array(i),scale1:new Float32Array(i),rot:new Float32Array(i*3),rotVel:new Float32Array(i*3),groundY:new Float32Array(i),gravity:new Float32Array(i),cursor:0,dirty:!0}}class uv{scene;sparkMesh;coinMesh;dustMesh;skidMesh;sparkGeo;coinGeo;dustGeo;skidGeo;sparkMat;coinMat;dustMat;skidMat;sparks;coins;dust;skidCursor=0;tmpMat=new Qt;tmpQuat=new li;tmpPos=new D;tmpScale=new D;tmpDir=new D;tmpRight=new D;tmpNormal=new D;tmpBasis=new Qt;tmpColor=new vt;tmpEuler=new hn;zeroMat=new Qt().makeScale(0,0,0);constructor(t){this.scene=t,this.sparkGeo=new ot(.11,.11,.62),this.sparkMat=new jt({color:16777215,transparent:!0,opacity:.95,blending:je,depthWrite:!1,toneMapped:!1}),this.sparkMesh=new qs(this.sparkGeo,this.sparkMat,ar),this.sparkMesh.frustumCulled=!1,this.sparkMesh.instanceMatrix.setUsage(Cs),this.coinGeo=new $t(.26,.26,.07,10),this.coinGeo.rotateX(Math.PI*.5),this.coinMat=new jt({color:16777215,toneMapped:!1}),this.coinMesh=new qs(this.coinGeo,this.coinMat,or),this.coinMesh.frustumCulled=!1,this.coinMesh.instanceMatrix.setUsage(Cs),this.dustGeo=new Lo(.42,0),this.dustMat=new jt({color:16777215,transparent:!0,opacity:.68,depthWrite:!1}),this.dustMesh=new qs(this.dustGeo,this.dustMat,lr),this.dustMesh.frustumCulled=!1,this.dustMesh.instanceMatrix.setUsage(Cs),this.skidGeo=new Ve(.38,1.15),this.skidGeo.rotateX(-Math.PI*.5),this.skidMat=new jt({color:16777215,transparent:!0,opacity:.44,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.skidMesh=new qs(this.skidGeo,this.skidMat,cr),this.skidMesh.frustumCulled=!1,this.skidMesh.instanceMatrix.setUsage(Cs),this.sparks=ga(ar),this.coins=ga(or),this.dust=ga(lr),this.tmpColor.setHex(16777215);for(let e=0;e<ar;e++)this.sparkMesh.setMatrixAt(e,this.zeroMat),this.sparkMesh.setColorAt(e,this.tmpColor);for(let e=0;e<or;e++)this.coinMesh.setMatrixAt(e,this.zeroMat),this.coinMesh.setColorAt(e,pa);for(let e=0;e<lr;e++)this.dustMesh.setMatrixAt(e,this.zeroMat),this.dustMesh.setColorAt(e,ur);for(let e=0;e<cr;e++)this.skidMesh.setMatrixAt(e,this.zeroMat),this.skidMesh.setColorAt(e,fc);this.sparkMesh.instanceMatrix.needsUpdate=!0,this.coinMesh.instanceMatrix.needsUpdate=!0,this.dustMesh.instanceMatrix.needsUpdate=!0,this.skidMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0),this.coinMesh.instanceColor&&(this.coinMesh.instanceColor.needsUpdate=!0),this.dustMesh.instanceColor&&(this.dustMesh.instanceColor.needsUpdate=!0),this.skidMesh.instanceColor&&(this.skidMesh.instanceColor.needsUpdate=!0),this.scene.add(this.skidMesh),this.scene.add(this.dustMesh),this.scene.add(this.coinMesh),this.scene.add(this.sparkMesh)}allocSlot(t){const e=t.cursor;return t.cursor=(e+1)%t.count,t.alive[e]=1,t.age[e]=0,t.dirty=!0,e}spawnSpark(t,e,n,s,r,a,o,l,c,h,u){const d=this.allocSlot(this.sparks),f=d*3;this.sparks.pos[f]=t,this.sparks.pos[f+1]=e,this.sparks.pos[f+2]=n,this.sparks.vel[f]=s,this.sparks.vel[f+1]=r,this.sparks.vel[f+2]=a,this.sparks.life[d]=o,this.sparks.scale0[d]=l,this.sparks.scale1[d]=c,this.sparks.gravity[d]=h,this.sparkMesh.setColorAt(d,u),this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}spawnDust(t,e,n,s,r,a,o,l,c,h){const u=this.allocSlot(this.dust),d=u*3;this.dust.pos[d]=t,this.dust.pos[d+1]=e,this.dust.pos[d+2]=n,this.dust.vel[d]=s,this.dust.vel[d+1]=r,this.dust.vel[d+2]=a,this.dust.life[u]=o,this.dust.scale0[u]=l,this.dust.scale1[u]=c,this.dust.rot[d]=Math.random()*Math.PI*2,this.dust.rot[d+1]=Math.random()*Math.PI*2,this.dust.rot[d+2]=Math.random()*Math.PI*2,this.dust.rotVel[d]=(Math.random()-.5)*3,this.dust.rotVel[d+1]=(Math.random()-.5)*3,this.dust.rotVel[d+2]=(Math.random()-.5)*3,this.dust.gravity[u]=-2.2,this.dustMesh.setColorAt(u,h),this.dustMesh.instanceColor&&(this.dustMesh.instanceColor.needsUpdate=!0)}emitCoinSparkle(t,e){const n=Math.min(18,8+Math.floor(e*1.4));for(let s=0;s<n;s++){const r=s/n*Math.PI*2+Math.random()*.4,a=4.5+Math.random()*7.5,o=2.5+Math.random()*6.5;this.tmpColor.copy(s%2===0?pa:ma),e>=4&&s%3===0&&this.tmpColor.lerp(hr,.7),this.spawnSpark(t.x,t.y+.3,t.z,Math.cos(r)*a,o,Math.sin(r)*a,.28+Math.random()*.22,1.15,.05,12,this.tmpColor)}}emitCoinSpill(t,e){const n=Math.min(24,Math.max(1,e));for(let s=0;s<n;s++){const r=this.allocSlot(this.coins),a=r*3,o=s/n*Math.PI*2+(Math.random()-.5)*.65,l=5.5+Math.random()*9.5;this.coins.pos[a]=t.x+Math.cos(o)*.4,this.coins.pos[a+1]=t.y+.85,this.coins.pos[a+2]=t.z+Math.sin(o)*.4,this.coins.vel[a]=Math.cos(o)*l,this.coins.vel[a+1]=8.5+Math.random()*8.5,this.coins.vel[a+2]=Math.sin(o)*l,this.coins.life[r]=1.45+Math.random()*.55,this.coins.scale0[r]=1.05,this.coins.scale1[r]=.05,this.coins.groundY[r]=t.y+.12,this.coins.gravity[r]=ev,this.coins.rot[a]=Math.random()*Math.PI*2,this.coins.rot[a+1]=Math.random()*Math.PI*2,this.coins.rot[a+2]=Math.random()*Math.PI*2,this.coins.rotVel[a]=(Math.random()-.5)*18,this.coins.rotVel[a+1]=10+Math.random()*14,this.coins.rotVel[a+2]=(Math.random()-.5)*18,this.tmpColor.copy(s%2===0?pa:ma),this.coinMesh.setColorAt(r,this.tmpColor)}this.coinMesh.instanceColor&&(this.coinMesh.instanceColor.needsUpdate=!0)}emitDriftSparks(t,e,n,s){const r=Math.max(0,Math.min(1,n));r<.42?this.tmpColor.copy(iv).lerp(uc,r/.42):r<.82?this.tmpColor.copy(uc).lerp(dc,(r-.42)/.4):this.tmpColor.copy(dc).lerp(hr,Math.min(1,(r-.82)/.18)*.78);const a=r>.75?3:2,o=.85+r*.75,l=s*2.2;for(let c=0;c<2;c++){const h=c===0?t:e;for(let u=0;u<a;u++)this.spawnSpark(h.x+(Math.random()-.5)*.18,h.y+.08,h.z+(Math.random()-.5)*.18,(Math.random()-.5)*5.2+l,2.2+Math.random()*(3.5+r*3),(Math.random()-.5)*5.2,.16+Math.random()*.16,o,.08,hc,this.tmpColor)}if(Math.random()<.6){const c=Math.random()<.5?t:e;this.spawnDust(c.x,c.y+.22,c.z,(Math.random()-.5)*1.4,1.1+Math.random()*1,(Math.random()-.5)*1.4,.38+Math.random()*.18,.55,1.65,ur)}}emitNitroTrail(t,e){const n=-e.x,s=-e.y,r=-e.z;for(let a=0;a<3;a++){const o=12+Math.random()*10;this.tmpColor.copy(a===0?sv:a===1?hr:rv),this.spawnSpark(t.x+(Math.random()-.5)*.55,t.y+(Math.random()-.5)*.18,t.z+(Math.random()-.5)*.55,n*o+(Math.random()-.5)*2.2,s*o+(Math.random()-.5)*1.5,r*o+(Math.random()-.5)*2.2,.14+Math.random()*.12,1.45,.12,0,this.tmpColor)}}emitLandingDust(t,e){const n=Math.max(.4,Math.min(1.6,e)),s=Math.round(10+n*10);for(let r=0;r<s;r++){const a=r/s*Math.PI*2+Math.random()*.35,o=(3.5+Math.random()*5)*n;this.spawnDust(t.x+Math.cos(a)*.9,t.y+.25,t.z+Math.sin(a)*.9,Math.cos(a)*o,1.2+Math.random()*2.2*n,Math.sin(a)*o,.48+Math.random()*.35,.75*n,2.35*n,ur)}}emitCrashBurst(t){for(let e=0;e<28;e++){const n=Math.random()*Math.PI*2,s=Math.random()*Math.PI*.55,r=6+Math.random()*14,a=Math.cos(n)*Math.cos(s)*r,o=Math.sin(s)*r+2.5,l=Math.sin(n)*Math.cos(s)*r;this.tmpColor.copy(e%3===0?hr:e%2===0?lv:ov),this.spawnSpark(t.x,t.y+.7,t.z,a,o,l,.3+Math.random()*.28,1.65,.08,hc,this.tmpColor)}for(let e=0;e<12;e++){const n=e/12*Math.PI*2+Math.random()*.3,s=3.2+Math.random()*4.5;this.spawnDust(t.x,t.y+.6,t.z,Math.cos(n)*s,2+Math.random()*2.8,Math.sin(n)*s,.55+Math.random()*.35,.9,2.7,e%2===0?cv:ur)}}emitBoostBurst(t,e){const n=-e.x,s=-e.y,r=-e.z;for(let a=0;a<20;a++){const o=a/20*Math.PI*2,l=2.5+Math.random()*5,c=8+Math.random()*10;this.tmpColor.copy(a%2===0?av:ma),this.spawnSpark(t.x+Math.cos(o)*.65,t.y+.45+Math.sin(o)*.35,t.z+Math.sin(o)*.65,n*c+Math.cos(o)*l,s*c+1.5+Math.random()*3,r*c+Math.sin(o)*l,.26+Math.random()*.2,1.7,.08,4,this.tmpColor)}}addSkidMark(t,e,n,s){const r=this.skidCursor;this.skidCursor=(r+1)%cr,this.tmpNormal.copy(e).normalize(),this.tmpNormal.lengthSq()<.01&&this.tmpNormal.copy(nv),this.tmpDir.copy(n).normalize(),this.tmpRight.crossVectors(this.tmpNormal,this.tmpDir),this.tmpRight.lengthSq()<1e-4?this.tmpRight.set(1,0,0):this.tmpRight.normalize(),this.tmpDir.crossVectors(this.tmpRight,this.tmpNormal).normalize(),this.tmpBasis.makeBasis(this.tmpRight,this.tmpNormal,this.tmpDir),this.tmpQuat.setFromRotationMatrix(this.tmpBasis),this.tmpPos.copy(t).addScaledVector(this.tmpNormal,.045);const a=.8+Math.min(1,Math.max(.15,s))*.55;this.tmpScale.set(a,1,1.05),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.skidMesh.setMatrixAt(r,this.tmpMat),this.tmpColor.copy(fc).lerp(hv,Math.min(1,Math.max(0,s))),this.skidMesh.setColorAt(r,this.tmpColor),this.skidMesh.instanceMatrix.needsUpdate=!0,this.skidMesh.instanceColor&&(this.skidMesh.instanceColor.needsUpdate=!0)}update(t){const e=Math.min(.05,Math.max(0,t));e<=0||(this.updateSparks(e),this.updateCoins(e),this.updateDust(e))}updateSparks(t){const e=this.sparks;let n=e.dirty;e.dirty=!1;for(let s=0;s<e.count;s++){if(!e.alive[s])continue;n=!0;const r=e.age[s]+t;if(r>=e.life[s]){e.alive[s]=0,this.sparkMesh.setMatrixAt(s,this.zeroMat);continue}e.age[s]=r;const a=s*3,o=r/e.life[s];e.vel[a+1]-=e.gravity[s]*t,e.pos[a]+=e.vel[a]*t,e.pos[a+1]+=e.vel[a+1]*t,e.pos[a+2]+=e.vel[a+2]*t,this.tmpPos.set(e.pos[a],e.pos[a+1],e.pos[a+2]),this.tmpDir.set(e.vel[a],e.vel[a+1],e.vel[a+2]);const l=this.tmpDir.length();l>.01?(this.tmpDir.multiplyScalar(1/l),this.tmpQuat.setFromUnitVectors(dv,this.tmpDir)):this.tmpQuat.identity();const c=e.scale0[s]+(e.scale1[s]-e.scale0[s])*o,h=Math.min(2.6,.7+l*.085);this.tmpScale.set(c,c,c*h),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.sparkMesh.setMatrixAt(s,this.tmpMat)}n&&(this.sparkMesh.instanceMatrix.needsUpdate=!0)}updateCoins(t){const e=this.coins;let n=e.dirty;e.dirty=!1;for(let s=0;s<e.count;s++){if(!e.alive[s])continue;n=!0;const r=e.age[s]+t;if(r>=e.life[s]){e.alive[s]=0,this.coinMesh.setMatrixAt(s,this.zeroMat);continue}e.age[s]=r;const a=s*3,o=r/e.life[s];e.vel[a+1]-=e.gravity[s]*t,e.pos[a]+=e.vel[a]*t,e.pos[a+1]+=e.vel[a+1]*t,e.pos[a+2]+=e.vel[a+2]*t;const l=e.groundY[s];e.pos[a+1]<l&&(e.pos[a+1]=l,e.vel[a+1]<-1.5?(e.vel[a+1]=-e.vel[a+1]*.56,e.vel[a]*=.8,e.vel[a+2]*=.8):(e.vel[a+1]=0,e.vel[a]*=.9,e.vel[a+2]*=.9)),e.rot[a]+=e.rotVel[a]*t,e.rot[a+1]+=e.rotVel[a+1]*t,e.rot[a+2]+=e.rotVel[a+2]*t,this.tmpPos.set(e.pos[a],e.pos[a+1],e.pos[a+2]),this.tmpEuler.set(e.rot[a],e.rot[a+1],e.rot[a+2]),this.tmpQuat.setFromEuler(this.tmpEuler);const c=o<.75?e.scale0[s]:e.scale0[s]*(1-(o-.75)/.25);this.tmpScale.set(c,c,c),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.coinMesh.setMatrixAt(s,this.tmpMat)}n&&(this.coinMesh.instanceMatrix.needsUpdate=!0)}updateDust(t){const e=this.dust;let n=e.dirty;e.dirty=!1;for(let s=0;s<e.count;s++){if(!e.alive[s])continue;n=!0;const r=e.age[s]+t;if(r>=e.life[s]){e.alive[s]=0,this.dustMesh.setMatrixAt(s,this.zeroMat);continue}e.age[s]=r;const a=s*3,o=r/e.life[s];e.vel[a]*=Math.pow(.18,t),e.vel[a+2]*=Math.pow(.18,t),e.vel[a+1]-=e.gravity[s]*t,e.pos[a]+=e.vel[a]*t,e.pos[a+1]+=e.vel[a+1]*t,e.pos[a+2]+=e.vel[a+2]*t,e.rot[a]+=e.rotVel[a]*t,e.rot[a+1]+=e.rotVel[a+1]*t,e.rot[a+2]+=e.rotVel[a+2]*t,this.tmpPos.set(e.pos[a],e.pos[a+1],e.pos[a+2]),this.tmpEuler.set(e.rot[a],e.rot[a+1],e.rot[a+2]),this.tmpQuat.setFromEuler(this.tmpEuler);const l=Math.sin(o*Math.PI),c=(e.scale0[s]+(e.scale1[s]-e.scale0[s])*o)*Math.max(.05,l);this.tmpScale.set(c,c*.72,c),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.dustMesh.setMatrixAt(s,this.tmpMat)}n&&(this.dustMesh.instanceMatrix.needsUpdate=!0)}reset(){this.sparks.alive.fill(0),this.sparks.dirty=!0,this.coins.alive.fill(0),this.coins.dirty=!0,this.dust.alive.fill(0),this.dust.dirty=!0,this.skidCursor=0;for(let t=0;t<ar;t++)this.sparkMesh.setMatrixAt(t,this.zeroMat);for(let t=0;t<or;t++)this.coinMesh.setMatrixAt(t,this.zeroMat);for(let t=0;t<lr;t++)this.dustMesh.setMatrixAt(t,this.zeroMat);for(let t=0;t<cr;t++)this.skidMesh.setMatrixAt(t,this.zeroMat);this.sparkMesh.instanceMatrix.needsUpdate=!0,this.coinMesh.instanceMatrix.needsUpdate=!0,this.dustMesh.instanceMatrix.needsUpdate=!0,this.skidMesh.instanceMatrix.needsUpdate=!0}dispose(){this.scene.remove(this.sparkMesh),this.scene.remove(this.coinMesh),this.scene.remove(this.dustMesh),this.scene.remove(this.skidMesh),this.sparkGeo.dispose(),this.coinGeo.dispose(),this.dustGeo.dispose(),this.skidGeo.dispose(),this.sparkMat.dispose(),this.coinMat.dispose(),this.dustMat.dispose(),this.skidMat.dispose(),this.sparkMesh.dispose(),this.coinMesh.dispose(),this.dustMesh.dispose(),this.skidMesh.dispose()}}const dv=new D(0,0,1),Uh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ji{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fv=new No(-1,1,1,-1,0,1);class pv extends ue{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const mv=new pv;class ko{constructor(t){this._mesh=new U(mv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class gv extends Ji{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_s.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ko(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class pc extends Ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class vv extends Ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class _v{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ft);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gv(Uh),this.copyPass.material.blending=En,this.clock=new uf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}pc!==void 0&&(a instanceof pc?n=!0:a instanceof vv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const xv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Mv extends Ji{constructor(){super();const t=xv;this.uniforms=_s.clone(t.uniforms),this.material=new nf({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ko(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===go?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class yv extends Ji{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Sv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Yi extends Ji{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,a,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new cn(r,a,{type:An});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new cn(r,a,{type:An});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Sv;this.highPassUniforms=_s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ft(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Uh;this.copyUniforms=_s.clone(h.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:je,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new vt,this.oldClearAlpha=1,this.basic=new jt,this.fsQuad=new ko(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Te({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Yi.BlurDirectionX=new ft(1,0);Yi.BlurDirectionY=new ft(0,1);const mc=.86,gc=.28,vc=.42;class bv{composer;renderPass;bloomPass;outputPass;targetBoost=0;currentBoost=0;constructor(t,e,n,s,r){const a=Math.max(1,s),o=Math.max(1,r);t.toneMapping=go,t.toneMappingExposure=1.08,this.composer=new _v(t),this.composer.setSize(a,o),this.renderPass=new yv(e,n),this.composer.addPass(this.renderPass),this.bloomPass=new Yi(new ft(a,o),gc,vc,mc),this.composer.addPass(this.bloomPass),this.outputPass=new Mv,this.composer.addPass(this.outputPass)}setSize(t,e){const n=Math.max(1,t),s=Math.max(1,e);this.composer.setSize(n,s),this.bloomPass.resolution.set(n,s)}setBloomBoost(t){this.targetBoost=Math.max(0,Math.min(1,t))}render(){this.currentBoost+=(this.targetBoost-this.currentBoost)*.14,Math.abs(this.currentBoost)<.001&&(this.currentBoost=0),this.bloomPass.strength=gc+this.currentBoost*.2,this.bloomPass.threshold=mc-this.currentBoost*.16,this.bloomPass.radius=vc+this.currentBoost*.08,this.composer.render()}dispose(){this.bloomPass.dispose(),this.renderPass.dispose(),this.outputPass.dispose(),this.composer.dispose()}}const wv=200,_c=new vt("#FFD700"),Tv=new vt("#00F2FF"),xc=new vt;class Ev{object;geometry;material;positions;speeds;count;maxOpacity=.5;speedExponent=2.4;currentIntensity=0;constructor(t=wv){this.count=t,this.positions=new Float32Array(t*6),this.speeds=new Float32Array(t);for(let e=0;e<t;e++)this.speeds[e]=.75+Math.random()*.65,this.resetStreak(e,-Math.random()*34-2);this.geometry=new ue,this.geometry.setAttribute("position",new fe(this.positions,3)),this.material=new dh({color:_c.clone(),transparent:!0,opacity:0,depthWrite:!1,blending:je}),this.object=new bd(this.geometry,this.material),this.object.frustumCulled=!1,this.object.renderOrder=10,this.object.visible=!1}resetStreak(t,e){const n=Math.random()*Math.PI*2,s=3.2+Math.random()*5.2,r=Math.cos(n)*s*1.45,a=Math.sin(n)*s*.85,o=t*6;this.positions[o]=r,this.positions[o+1]=a,this.positions[o+2]=e,this.positions[o+3]=r,this.positions[o+4]=a,this.positions[o+5]=e-1.2}update(t,e,n,s){const r=Math.min(.05,Math.max(.001,s));let a=0;if(n){const c=Math.max(0,Math.min(1,(t-.5)/.85));a=Math.pow(c,this.speedExponent),e&&(a=Math.max(a,.88))}if(this.currentIntensity+=(a-this.currentIntensity)*Math.min(1,r*10),this.currentIntensity<.015){this.object.visible=!1,this.material.opacity=0;return}this.object.visible=!0,this.material.opacity=this.currentIntensity*this.maxOpacity,xc.copy(_c).lerp(Tv,e?.92:this.currentIntensity*.35),this.material.color.copy(xc);const o=1.4+this.currentIntensity*4.8,l=28+this.currentIntensity*68;for(let c=0;c<this.count;c++){const h=c*6;let u=this.positions[h+2]+l*this.speeds[c]*r;u>-1?this.resetStreak(c,-26-Math.random()*14):(this.positions[h+2]=u,this.positions[h+5]=u-o*this.speeds[c])}this.geometry.attributes.position.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Bi=()=>({topSpeed:0,nitro:0,hull:0,magnet:0});function Sr(){return{version:Ph,bankedCoins:Jt.startingCoins,selectedCar:"solaris-gt",selectedPaint:Dr[0].id,unlockedCars:bs.filter(i=>i.unlockedByDefault).map(i=>i.id),unlockedTracks:On.filter(i=>i.unlockedByDefault).map(i=>i.id),upgrades:{"solaris-gt":Bi(),"apex-coupe":Bi(),"hyperion-v12":Bi()},bestRaceTimes:{},bestLapTimes:{},medals:{},completedTracks:[],muted:!1,controlHintsDismissed:!1}}function Av(i,t){const e=typeof i=="number"&&Number.isFinite(i)?Math.floor(i):0;return Math.max(0,Math.min(t,e))}function Mc(i){return typeof i=="string"&&i in qi}function yc(i){return typeof i=="string"&&i in Gn}function Cv(i){return i==="none"||i==="bronze"||i==="silver"||i==="gold"}function Rv(i){const t=Sr();if(!i||typeof i!="object")return t;const e=i,n=new Set(t.unlockedCars);if(Array.isArray(e.unlockedCars))for(const m of e.unlockedCars)Mc(m)&&n.add(m);const s=new Set(t.unlockedTracks);if(Array.isArray(e.unlockedTracks))for(const m of e.unlockedTracks)yc(m)&&s.add(m);const r=new Set;if(Array.isArray(e.completedTracks))for(const m of e.completedTracks)yc(m)&&r.add(m);if(r.size>0)for(const m of On)m.unlockByFinishingAny&&s.add(m.id);const a={"solaris-gt":Bi(),"apex-coupe":Bi(),"hyperion-v12":Bi()};if(e.upgrades&&typeof e.upgrades=="object")for(const m of bs){const _=e.upgrades[m.id];if(_&&typeof _=="object")for(const g of["topSpeed","nitro","hull","magnet"])a[m.id][g]=Av(_[g],Ih[g].maxLevel)}const o={};if(e.bestRaceTimes&&typeof e.bestRaceTimes=="object")for(const m of On){const _=e.bestRaceTimes[m.id];typeof _=="number"&&Number.isFinite(_)&&_>0&&(o[m.id]=_)}const l={};if(e.bestLapTimes&&typeof e.bestLapTimes=="object")for(const m of On){const _=e.bestLapTimes[m.id];typeof _=="number"&&Number.isFinite(_)&&_>0&&(l[m.id]=_)}const c={};if(e.medals&&typeof e.medals=="object")for(const m of On){const _=e.medals[m.id];Cv(_)&&(c[m.id]=_)}const h=Mc(e.selectedCar)&&n.has(e.selectedCar)?e.selectedCar:t.selectedCar,u=new Set(Dr.map(m=>m.id)),d=typeof e.selectedPaint=="string"&&u.has(e.selectedPaint)?e.selectedPaint:t.selectedPaint,f=typeof e.bankedCoins=="number"&&Number.isFinite(e.bankedCoins)?Math.max(0,Math.floor(e.bankedCoins)):t.bankedCoins;return{version:Ph,bankedCoins:f,selectedCar:h,selectedPaint:d,unlockedCars:Array.from(n),unlockedTracks:Array.from(s),upgrades:a,bestRaceTimes:o,bestLapTimes:l,medals:c,completedTracks:Array.from(r),muted:!!e.muted,controlHintsDismissed:!!e.controlHintsDismissed}}function Pv(){try{if(typeof window>"u"||!window.localStorage)return Sr();const i=window.localStorage.getItem(Lh);if(!i)return Sr();const t=JSON.parse(i);return Rv(t)}catch{return Sr()}}function ii(i){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(Lh,JSON.stringify(i))}catch{}}function pn(i,t,e){return i.upgrades[t]?.[e]??0}function Nh(i,t,e){const n=Ih[e],s=pn(i,t,e);return s>=n.maxLevel?null:n.costs[s]??null}function as(i,t){const e=qi[t].baseStats,n=pn(i,t,"topSpeed"),s=pn(i,t,"nitro"),r=pn(i,t,"hull"),a=pn(i,t,"magnet"),o=Math.floor(r/2);return{topSpeed:e.topSpeed+n*3.2,acceleration:e.acceleration+n*2.2,handling:e.handling+n*.04,driftGrip:e.driftGrip,nitroCapacity:e.nitroCapacity+s*14,nitroPower:e.nitroPower+s*1.8,nitroDuration:e.nitroDuration+s*.28,hullMax:Math.min(Jt.maxHullPips,e.hullMax+o),magnetRadius:e.magnetRadius+a*2.4}}function Lv(i,t,e){const n=Nh(i,t,e);if(n===null||i.bankedCoins<n)return{save:i,ok:!1};const s=pn(i,t,e),r={...i,bankedCoins:i.bankedCoins-n,upgrades:{...i.upgrades,[t]:{...i.upgrades[t],[e]:s+1}}};return ii(r),{save:r,ok:!0}}function Dv(i,t){if(i.unlockedCars.includes(t))return{save:i,ok:!0};const e=qi[t];if(i.bankedCoins<e.price)return{save:i,ok:!1};const n={...i,bankedCoins:i.bankedCoins-e.price,unlockedCars:[...i.unlockedCars,t],selectedCar:t};return ii(n),{save:n,ok:!0}}function Iv(i,t){if(i.unlockedTracks.includes(t))return{save:i,ok:!0};const e=Gn[t];if(i.bankedCoins<e.unlockCost)return{save:i,ok:!1};const n={...i,bankedCoins:i.bankedCoins-e.unlockCost,unlockedTracks:[...i.unlockedTracks,t]};return ii(n),{save:n,ok:!0}}function Uv(i,t){const e=Gn[i].medalTimes;return t<=e.gold?"gold":t<=e.silver?"silver":t<=e.bronze?"bronze":"none"}function Sc(i){switch(i){case"gold":return 3;case"silver":return 2;case"bronze":return 1;default:return 0}}const Nv=new D(0,1,0);function Fv(i,t){if(t<=0)return 0;let e=i%t;return e<0&&(e+=t),e}function bc(i,t){if(!t||t.length===0)return!1;const e=(i%1+1)%1;for(let n=0;n<t.length;n++){const{start:s,end:r}=t[n];if(s<=r){if(e>=s&&e<=r)return!0}else if(e>=s||e<=r)return!0}return!1}function wc(i,t){const e=i.length,n=new Array(e);for(let s=0;s<e;s++){let r=0,a=0;for(let o=-t;o<=t;o++){const l=((s+o)%e+e)%e,c=t+1-Math.abs(o);r+=i[l]*c,a+=c}n[s]=r/a}return n}function kv(i){const t=i.points.map(([m,_,g])=>new D(m,_,g)),e=new gh(t,!0,"catmullrom",.5),n=e.getLength(),s=i.sampleCount,r=n/s,a=new Array(s),o=new Array(s);for(let m=0;m<s;m++){const _=m/s;a[m]=e.getPointAt(_),o[m]=e.getTangentAt(_).normalize()}const l=new Array(s),c=new D;for(let m=0;m<s;m++){const _=o[(m-1+s)%s],g=o[(m+1)%s];c.crossVectors(_,g);const p=-c.y;l[m]=p/(2*r)}const h=wc(l,5),u=new Array(s);for(let m=0;m<s;m++){const _=Fe.clamp(h[m]*i.bankFactor,-i.maxBank,i.maxBank);u[m]=_}const d=wc(u,7),f=new Array(s);for(let m=0;m<s;m++){const _=m/s,g=m*r,p=a[m],S=o[m],x=new D().crossVectors(S,Nv);x.lengthSq()<1e-6?x.set(1,0,0):x.normalize();const v=new D().crossVectors(x,S).normalize(),E=d[m],w=Math.cos(E),C=Math.sin(E),R=new D().addScaledVector(v,w).addScaledVector(x,C).normalize(),y=new D().crossVectors(S,R).normalize(),M=i.widthFn?i.widthFn(_):i.baseWidth,L=bc(_,i.bridgeRanges),F=bc(_,i.jumpGapRanges);f[m]={position:p,tangent:S,normal:R,binormal:y,width:M,bank:E,distance:g,curvature:h[m],isJumpGap:F,isTunnelOrBridge:L}}return{samples:f,totalLength:n}}function ze(i,t,e){const n=i.length,s=Fv(e,t),r=t/n,a=s/r,o=Math.floor(a)%n,l=(o+1)%n,c=a-Math.floor(a),h=i[o],u=i[l],d=new D().lerpVectors(h.position,u.position,c),f=new D().lerpVectors(h.tangent,u.tangent,c).normalize(),m=new D().lerpVectors(h.normal,u.normal,c).normalize(),_=new D().crossVectors(f,m).normalize();return{position:d,tangent:f,normal:m,binormal:_,width:Fe.lerp(h.width,u.width,c),bank:Fe.lerp(h.bank,u.bank,c),distance:s,curvature:Fe.lerp(h.curvature,u.curvature,c),isJumpGap:c<.5?h.isJumpGap:u.isJumpGap,isTunnelOrBridge:c<.5?h.isTunnelOrBridge:u.isTunnelOrBridge}}function Bv(i,t,e,n){const s=i.length;let r=0,a=1/0;for(let v=0;v<s;v++){const E=i[v].position,w=e-E.x,C=n-E.z,R=w*w+C*C;R<a&&(a=R,r=v)}const o=i[r],l=i[(r-1+s)%s],c=i[(r+1)%s],h=t/s,u=e-o.position.x,d=n-o.position.z,f=u*o.tangent.x+d*o.tangent.z;let m=o.distance;if(f>0){const v=o.position.distanceTo(c.position)||h,E=Fe.clamp(f/v,0,1);m=o.distance+E*h}else{const v=o.position.distanceTo(l.position)||h,E=Fe.clamp(-f/v,0,1);m=o.distance-E*h}const _=ze(i,t,m),g=e-_.position.x,p=n-_.position.z,S=g*_.binormal.x+p*_.binormal.z,x=g*g+p*p;return{sample:_,lateral:S,distanceSq:x}}function dr(i,t,e){let n=1/0,s=i[0],r=0;for(let h=0;h<i.length;h+=2){const u=i[h],d=t-u.position.x,f=e-u.position.z,m=d*d+f*f;m<n&&(n=m,s=u,r=h)}const a=i.length;for(const h of[-1,1]){const u=i[(r+h+a)%a],d=t-u.position.x,f=e-u.position.z,m=d*d+f*f;m<n&&(n=m,s=u)}const o=t-s.position.x,l=e-s.position.z,c=o*s.binormal.x+l*s.binormal.z;return{dist:Math.sqrt(n),sample:s,lateral:c}}function qe(i,t,e=0,n=new D){return n.copy(i.position),n.addScaledVector(i.binormal,t),n.addScaledVector(i.normal,e),n}function Ov(i,t=120){const e=i.length,n=Math.max(1,e/t),s=[];for(let r=0;r<e;r+=n){const a=i[Math.floor(r)%e];s.push({x:a.position.x,z:a.position.z,distance:a.distance})}return s}function Fh(i){return Math.atan2(i.x,i.z)}function zv(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ln(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function Dn(i,t,e){const n=new ph(i);return n.wrapS=ms,n.wrapT=ms,(e?.repeatX||e?.repeatY)&&n.repeat.set(e.repeatX??1,e.repeatY??1),n.colorSpace=e?.srgb===!1?wn:Ne,n.anisotropy=8,n.needsUpdate=!0,t.push(n),n}function Gv(i,t){const[e,n]=Ln(512,512);n.fillStyle=i.roadSurface,n.fillRect(0,0,512,512);const s=n.createLinearGradient(0,0,512,0);s.addColorStop(0,"rgba(0,0,0,0.22)"),s.addColorStop(.08,"rgba(0,0,0,0.0)"),s.addColorStop(.5,"rgba(255,255,255,0.03)"),s.addColorStop(.92,"rgba(0,0,0,0.0)"),s.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=s,n.fillRect(0,0,512,512),n.fillStyle="rgba(10, 14, 22, 0.16)",n.fillRect(108,0,54,512),n.fillRect(350,0,54,512),n.fillStyle="rgba(255, 255, 255, 0.03)",n.fillRect(172,0,168,512);let r=1337;const a=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let o=0;o<6500;o++){const l=a()*512,c=a()*512,h=a()>.85?2:1.2,u=a()>.5;n.fillStyle=u?`rgba(255,255,255,${.025+a()*.055})`:`rgba(0,0,0,${.05+a()*.09})`,n.fillRect(l,c,h,h)}n.fillStyle="rgba(255,255,255,0.16)";for(let o=0;o<512;o+=64)n.fillRect(148,o+12,4,28),n.fillRect(360,o+12,4,28);n.fillStyle=i.roadStripe,n.fillRect(16,0,12,512),n.fillRect(484,0,12,512),n.fillStyle=i.roadStripe;for(let o=24;o<512;o+=128)n.fillRect(249,o,14,72);n.fillStyle=i.accent,n.globalAlpha=.14;for(let o=24;o<512;o+=128)n.fillRect(246,o,3,72),n.fillRect(263,o,3,72);return n.globalAlpha=1,Dn(e,t,{repeatX:1,repeatY:1})}function Vv(i,t){const[e,n]=Ln(128,256);n.fillStyle=i.rumbleA,n.fillRect(0,0,128,256),n.fillStyle=i.rumbleB;const s=64;for(let a=-64;a<320;a+=s*2)n.beginPath(),n.moveTo(0,a),n.lineTo(128,a+26),n.lineTo(128,a+s+26),n.lineTo(0,a+s),n.closePath(),n.fill();const r=n.createLinearGradient(0,0,128,0);return r.addColorStop(0,"rgba(255,255,255,0.22)"),r.addColorStop(.5,"rgba(255,255,255,0.04)"),r.addColorStop(1,"rgba(0,0,0,0.25)"),n.fillStyle=r,n.fillRect(0,0,128,256),Dn(e,t)}function Hv(i,t){const[e,n]=Ln(512,128),s=16,r=4,a=e.width/s,o=e.height/r;for(let l=0;l<r;l++)for(let c=0;c<s;c++)n.fillStyle=(l+c)%2===0?"#fffdf5":"#18202c",n.fillRect(c*a,l*o,a,o);return n.fillStyle=i.rumbleA,n.fillRect(0,0,512,10),n.fillRect(0,118,512,10),Dn(e,t)}function Wv(i,t,e){const[n,s]=Ln(1024,192),r=s.createLinearGradient(0,0,1024,192);r.addColorStop(0,t.rumbleA),r.addColorStop(.5,"#ff9f43"),r.addColorStop(1,t.accent),s.fillStyle=r,s.fillRect(0,0,1024,192),s.fillStyle="rgba(255,255,255,0.18)";for(let o=-120;o<1100;o+=96)s.beginPath(),s.moveTo(o,192),s.lineTo(o+42,0),s.lineTo(o+68,0),s.lineTo(o+26,192),s.closePath(),s.fill();for(let o=0;o<2;o++){const l=o===0?0:944;for(let c=0;c<6;c++)for(let h=0;h<2;h++)s.fillStyle=(c+h)%2===0?"#ffffff":"#141a24",s.fillRect(l+h*40,c*32,40,32)}s.fillStyle="rgba(15, 22, 36, 0.78)",s.fillRect(92,24,840,144),s.strokeStyle="#fff3c4",s.lineWidth=6,s.strokeRect(92,24,840,144),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#ffd166",s.font="900 italic 30px system-ui, -apple-system, sans-serif",s.fillText("SOLARIS RUSH",512,62),s.fillStyle="#ffffff",s.font="900 italic 56px system-ui, -apple-system, sans-serif",s.fillText(i.toUpperCase(),512,122);const a=Dn(n,e);return a.wrapS=on,a.wrapT=on,a}function Xv(i,t){const[e,n]=Ln(256,256),s=n.createLinearGradient(0,0,256,0);s.addColorStop(0,"#072a3d"),s.addColorStop(.5,"#0b445e"),s.addColorStop(1,"#072a3d"),n.fillStyle=s,n.fillRect(0,0,256,256),n.fillStyle="#00f5ff",n.fillRect(0,0,18,256),n.fillRect(238,0,18,256);const r=(a,o,l)=>{n.strokeStyle=o,n.lineWidth=l,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(40,a+52),n.lineTo(128,a-20),n.lineTo(216,a+52),n.stroke()};for(let a=-1;a<=2;a++){const o=a*128+44;r(o,i.accent,34),r(o,"#ffd95e",20),r(o,"#ffffff",9)}return Dn(e,t)}function qv(i,t){const[e,n]=Ln(256,256),s=n.createLinearGradient(0,256,0,0);s.addColorStop(0,"#2c3545"),s.addColorStop(.65,"#3b4a5e"),s.addColorStop(1,"#ffb703"),n.fillStyle=s,n.fillRect(0,0,256,256),n.fillStyle="#ffd166",n.fillRect(0,0,24,256),n.fillRect(232,0,24,256),n.fillStyle=i.rumbleA;for(let a=0;a<256;a+=64)n.fillRect(0,a,24,32),n.fillRect(232,a,24,32);for(const a of[64,152,230])n.strokeStyle="#ffd166",n.lineWidth=24,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(52,a+36),n.lineTo(128,a-18),n.lineTo(204,a+36),n.stroke(),n.strokeStyle="#fff9e6",n.lineWidth=10,n.beginPath(),n.moveTo(52,a+36),n.lineTo(128,a-18),n.lineTo(204,a+36),n.stroke();n.fillStyle="#fff6c2",n.fillRect(0,0,256,18);const r=Dn(e,t);return r.wrapS=on,r.wrapT=on,r}function Yv(i){const[t,e]=Ln(512,512),n=e.createLinearGradient(0,0,512,512);n.addColorStop(0,"#009ec2"),n.addColorStop(.5,"#00bbd4"),n.addColorStop(1,"#008cb5"),e.fillStyle=n,e.fillRect(0,0,512,512);let s=4201;const r=()=>(s=s*16807%2147483647,(s-1)/2147483646);for(let a=0;a<95;a++){const o=r()*512,l=r()*512,c=48+r()*90,h=4+r()*8;e.fillStyle=r()>.35?"rgba(180, 252, 255, 0.22)":"rgba(0, 72, 108, 0.16)",e.beginPath(),e.ellipse(o,l,c*.5,h*.5,(r()-.5)*.2,0,Math.PI*2),e.fill()}for(let a=0;a<42;a++){const o=r()*512,l=r()*512;e.fillStyle="rgba(255, 255, 255, 0.35)",e.beginPath(),e.ellipse(o,l,8+r()*16,1.5+r()*2,0,0,Math.PI*2),e.fill()}return Dn(t,i,{repeatX:16,repeatY:16})}function $v(i,t,e){const[n,s]=Ln(512,512);s.fillStyle=t.terrainPrimary,s.fillRect(0,0,512,512);let r=i==="turquoise-coast"?101:i==="coral-canyon"?202:303;const a=()=>(r=r*16807%2147483647,(r-1)/2147483646);if(i==="coral-canyon"){for(let o=0;o<512;o+=32)s.fillStyle=o%64===0?"rgba(255, 198, 128, 0.20)":"rgba(176, 62, 38, 0.18)",s.fillRect(0,o,512,18+a()*14);for(let o=0;o<160;o++)s.fillStyle=a()>.5?"rgba(255,220,165,0.14)":"rgba(130,45,30,0.14)",s.beginPath(),s.ellipse(a()*512,a()*512,24+a()*64,5+a()*12,0,0,Math.PI*2),s.fill()}else if(i==="golden-alpine"){for(let o=0;o<180;o++)s.fillStyle=a()>.4?"rgba(30, 132, 73, 0.22)":"rgba(235, 185, 65, 0.22)",s.beginPath(),s.ellipse(a()*512,a()*512,18+a()*55,14+a()*44,a()*Math.PI,0,Math.PI*2),s.fill();for(let o=0;o<2500;o++)s.fillStyle=a()>.5?"rgba(255,255,255,0.06)":"rgba(18,70,40,0.09)",s.fillRect(a()*512,a()*512,2,2)}else if(i==="sakura-sunrise"){for(let o=0;o<190;o++)s.fillStyle=a()>.35?"rgba(255, 182, 212, 0.26)":"rgba(255, 240, 245, 0.28)",s.beginPath(),s.ellipse(a()*512,a()*512,16+a()*48,12+a()*34,a()*Math.PI,0,Math.PI*2),s.fill();for(let o=0;o<900;o++)s.fillStyle=a()>.45?"rgba(255, 105, 180, 0.22)":"rgba(255, 255, 255, 0.32)",s.fillRect(a()*512,a()*512,3,2)}else if(i==="neon-metropolis"){s.strokeStyle="rgba(0, 245, 255, 0.26)",s.lineWidth=2;for(let o=0;o<=512;o+=32)s.beginPath(),s.moveTo(o,0),s.lineTo(o,512),s.stroke(),s.beginPath(),s.moveTo(0,o),s.lineTo(512,o),s.stroke();s.strokeStyle="rgba(255, 0, 220, 0.16)",s.lineWidth=4;for(let o=0;o<=512;o+=128)s.beginPath(),s.moveTo(0,o),s.lineTo(512,o),s.stroke()}else{for(let o=0;o<512;o+=22)s.fillStyle=o%44===0?"rgba(255, 244, 214, 0.22)":"rgba(218, 165, 92, 0.16)",s.fillRect(0,o,512,10);for(let o=0;o<2600;o++)s.fillStyle=a()>.5?"rgba(255,255,255,0.12)":"rgba(195,140,70,0.12)",s.fillRect(a()*512,a()*512,2,2)}return Dn(n,e,{repeatX:12,repeatY:12})}function Kv(i){const[t,e]=Ln(256,128);e.fillStyle="#fffaf0",e.fillRect(0,0,256,128),e.fillStyle="#ff3b30";for(let n=-128;n<384;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n+32,0),e.lineTo(n+80,128),e.lineTo(n+48,128),e.closePath(),e.fill();return Dn(t,i)}function Zv(i,t,e){const n=[];return{asphalt:Gv(e,n),rumble:Vv(e,n),startFinish:Hv(e,n),gantryBanner:Wv(t,e,n),boostPad:Xv(e,n),ramp:qv(e,n),water:Yv(n),terrain:$v(i,e,n),hazardStripe:Kv(n),all:n}}const Jv={"turquoise-coast":{id:"turquoise-coast",sampleCount:440,baseWidth:18.5,maxBank:.24,bankFactor:5.8,basePlaneY:-2,sunPosition:[260,128,-320],points:[[0,2.5,0],[0,2.5,80],[27,3.8,156],[98,6.2,202],[186,8.8,194],[252,7.6,136],[268,5.2,54],[230,6.8,-22],[188,7.2,-100],[152,3.6,-172],[80,2.6,-202],[18,2.4,-154],[-6,2.5,-80]],bridgeRanges:[{start:.56,end:.72}],jumpGapRanges:[{start:.625,end:.648}],checkpointUs:[.2,.4,.6,.8],boostPads:[{u:.08,lateralFrac:0,width:5.2,length:10.5,boostSpeed:22,nitroGain:14},{u:.23,lateralFrac:-.35,width:4.8,length:9.5,boostSpeed:21,nitroGain:14},{u:.36,lateralFrac:.32,width:4.8,length:9.5,boostSpeed:22,nitroGain:15},{u:.48,lateralFrac:0,width:5.2,length:10.5,boostSpeed:24,nitroGain:16},{u:.59,lateralFrac:0,width:5,length:10,boostSpeed:23,nitroGain:15},{u:.76,lateralFrac:.35,width:4.8,length:9.5,boostSpeed:22,nitroGain:15},{u:.89,lateralFrac:-.2,width:5.2,length:10.5,boostSpeed:24,nitroGain:16}],ramps:[{u:.145,lateralFrac:0,width:8.4,length:11.5,height:2.25,launchSpeed:20,airCoins:6},{u:.63,lateralFrac:0,width:8.6,length:12.2,height:2.65,launchSpeed:23,airCoins:7},{u:.935,lateralFrac:0,width:8,length:11,height:2.1,launchSpeed:19,airCoins:5}],coinArcs:[{startU:.03,endU:.075,count:6,startLatFrac:0,endLatFrac:0},{startU:.1,endU:.135,count:5,startLatFrac:-.1,endLatFrac:0},{startU:.185,endU:.255,count:7,startLatFrac:.48,endLatFrac:.55,arcBend:.12},{startU:.285,endU:.345,count:7,startLatFrac:.45,endLatFrac:-.35,arcBend:.2},{startU:.39,endU:.455,count:7,startLatFrac:-.42,endLatFrac:.42},{startU:.505,endU:.56,count:6,startLatFrac:0,endLatFrac:.12},{startU:.665,endU:.725,count:7,startLatFrac:-.38,endLatFrac:.32,arcBend:-.15},{startU:.77,endU:.84,count:8,startLatFrac:.52,endLatFrac:.45,arcBend:.12},{startU:.855,endU:.91,count:6,startLatFrac:-.35,endLatFrac:0},{startU:.96,endU:.985,count:4,startLatFrac:0,endLatFrac:0}],hazards:[{u:.115,lateralFrac:.62,kind:"cone",cluster:2},{u:.215,lateralFrac:-.62,kind:"barrier",cluster:1},{u:.315,lateralFrac:.65,kind:"barrel",cluster:2},{u:.415,lateralFrac:-.58,kind:"crate",cluster:2},{u:.525,lateralFrac:.58,kind:"cone",cluster:3},{u:.575,lateralFrac:-.62,kind:"barrier",cluster:1},{u:.71,lateralFrac:.6,kind:"rock",cluster:1},{u:.79,lateralFrac:-.62,kind:"barrel",cluster:2},{u:.85,lateralFrac:.6,kind:"crate",cluster:1},{u:.905,lateralFrac:-.64,kind:"cone",cluster:2}],seed:1007},"coral-canyon":{id:"coral-canyon",sampleCount:470,baseWidth:18,maxBank:.27,bankFactor:6.4,basePlaneY:-2,sunPosition:[-290,92,-310],points:[[0,3,0],[0,3.5,92],[36,7.2,174],[118,11.8,212],[208,13.8,186],[268,10.4,118],[264,6.2,26],[216,4.4,-40],[230,7.4,-122],[194,11.4,-198],[110,8.8,-228],[30,4.8,-178],[-8,3.2,-94]],bridgeRanges:[{start:.67,end:.78}],jumpGapRanges:[{start:.34,end:.362}],checkpointUs:[.2,.4,.6,.8],archUs:[.095,.27,.56,.85],boostPads:[{u:.06,lateralFrac:0,width:5,length:10,boostSpeed:23,nitroGain:15},{u:.19,lateralFrac:-.35,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.31,lateralFrac:0,width:5,length:10,boostSpeed:24,nitroGain:16},{u:.44,lateralFrac:.36,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.54,lateralFrac:-.32,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.65,lateralFrac:0,width:5.2,length:10.5,boostSpeed:25,nitroGain:17},{u:.79,lateralFrac:.32,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.91,lateralFrac:-.15,width:5.2,length:10.5,boostSpeed:25,nitroGain:17}],ramps:[{u:.135,lateralFrac:0,width:8.2,length:11.5,height:2.35,launchSpeed:21,airCoins:6},{u:.345,lateralFrac:0,width:8.6,length:12.6,height:2.75,launchSpeed:24,airCoins:7},{u:.725,lateralFrac:0,width:8.2,length:12,height:2.55,launchSpeed:22,airCoins:6}],coinArcs:[{startU:.025,endU:.065,count:5,startLatFrac:0,endLatFrac:0},{startU:.165,endU:.23,count:7,startLatFrac:.5,endLatFrac:.46,arcBend:.12},{startU:.255,endU:.305,count:6,startLatFrac:-.45,endLatFrac:0},{startU:.385,endU:.445,count:7,startLatFrac:-.48,endLatFrac:.42,arcBend:-.18},{startU:.47,endU:.525,count:6,startLatFrac:.42,endLatFrac:-.4},{startU:.57,endU:.635,count:7,startLatFrac:-.42,endLatFrac:.4,arcBend:.15},{startU:.67,endU:.71,count:5,startLatFrac:0,endLatFrac:0},{startU:.76,endU:.825,count:7,startLatFrac:.5,endLatFrac:.45,arcBend:.12},{startU:.84,endU:.895,count:6,startLatFrac:-.42,endLatFrac:.15},{startU:.935,endU:.98,count:5,startLatFrac:0,endLatFrac:0}],hazards:[{u:.085,lateralFrac:.62,kind:"boulder",cluster:1},{u:.175,lateralFrac:-.62,kind:"barrel",cluster:2},{u:.265,lateralFrac:.62,kind:"barrier",cluster:1},{u:.39,lateralFrac:.62,kind:"rock",cluster:1},{u:.465,lateralFrac:-.6,kind:"crate",cluster:2},{u:.515,lateralFrac:.62,kind:"cone",cluster:3},{u:.605,lateralFrac:-.62,kind:"boulder",cluster:1},{u:.69,lateralFrac:.6,kind:"barrier",cluster:1},{u:.775,lateralFrac:-.6,kind:"barrel",cluster:2},{u:.845,lateralFrac:.62,kind:"rock",cluster:1},{u:.89,lateralFrac:-.62,kind:"crate",cluster:2},{u:.95,lateralFrac:.62,kind:"cone",cluster:2}],seed:2029},"golden-alpine":{id:"golden-alpine",sampleCount:490,baseWidth:17.5,maxBank:.29,bankFactor:6.8,basePlaneY:-3.5,sunPosition:[250,145,-340],points:[[0,4,0],[0,4.6,98],[44,9,186],[136,14.8,226],[232,16,196],[292,11.6,118],[278,6.4,24],[232,5.2,-48],[242,9.2,-138],[186,14,-220],[94,11.2,-242],[18,6.4,-184],[-10,4.2,-94]],bridgeRanges:[{start:.22,end:.34},{start:.68,end:.78}],jumpGapRanges:[{start:.48,end:.5}],checkpointUs:[.2,.4,.6,.8],boostPads:[{u:.055,lateralFrac:0,width:5,length:10,boostSpeed:24,nitroGain:16},{u:.175,lateralFrac:-.35,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.28,lateralFrac:0,width:5,length:10,boostSpeed:25,nitroGain:16},{u:.405,lateralFrac:.35,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.53,lateralFrac:-.32,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.635,lateralFrac:.32,width:4.8,length:9.5,boostSpeed:24,nitroGain:16},{u:.745,lateralFrac:0,width:5,length:10,boostSpeed:25,nitroGain:17},{u:.895,lateralFrac:0,width:5.2,length:10.5,boostSpeed:26,nitroGain:18}],ramps:[{u:.115,lateralFrac:0,width:8.2,length:11.5,height:2.35,launchSpeed:21,airCoins:6},{u:.485,lateralFrac:0,width:8.6,length:12.6,height:2.8,launchSpeed:24,airCoins:7},{u:.715,lateralFrac:0,width:8.2,length:12,height:2.55,launchSpeed:23,airCoins:6}],coinArcs:[{startU:.02,endU:.06,count:5,startLatFrac:0,endLatFrac:0},{startU:.145,endU:.21,count:7,startLatFrac:.48,endLatFrac:.45,arcBend:.12},{startU:.235,endU:.295,count:6,startLatFrac:-.4,endLatFrac:.12},{startU:.325,endU:.39,count:7,startLatFrac:.5,endLatFrac:.38,arcBend:.14},{startU:.415,endU:.465,count:6,startLatFrac:-.36,endLatFrac:0},{startU:.525,endU:.59,count:7,startLatFrac:-.46,endLatFrac:.46,arcBend:-.18},{startU:.61,endU:.665,count:6,startLatFrac:.45,endLatFrac:-.35},{startU:.75,endU:.82,count:8,startLatFrac:.52,endLatFrac:.42,arcBend:.14},{startU:.84,endU:.885,count:5,startLatFrac:-.35,endLatFrac:0},{startU:.925,endU:.975,count:6,startLatFrac:0,endLatFrac:0}],hazards:[{u:.08,lateralFrac:-.62,kind:"cone",cluster:2},{u:.165,lateralFrac:.62,kind:"barrier",cluster:1},{u:.245,lateralFrac:.62,kind:"crate",cluster:2},{u:.34,lateralFrac:-.62,kind:"boulder",cluster:1},{u:.435,lateralFrac:.62,kind:"barrel",cluster:2},{u:.545,lateralFrac:.62,kind:"barrier",cluster:1},{u:.6,lateralFrac:-.6,kind:"rock",cluster:1},{u:.675,lateralFrac:-.62,kind:"cone",cluster:3},{u:.765,lateralFrac:.6,kind:"crate",cluster:2},{u:.825,lateralFrac:-.62,kind:"boulder",cluster:1},{u:.875,lateralFrac:.62,kind:"barrel",cluster:2},{u:.945,lateralFrac:-.62,kind:"cone",cluster:2}],seed:3041},"sakura-sunrise":{id:"sakura-sunrise",sampleCount:470,baseWidth:18.2,maxBank:.26,bankFactor:6.2,basePlaneY:-2.6,sunPosition:[240,118,-320],points:[[0,2.8,0],[0,3,92],[34,5.2,174],[116,8.6,214],[212,9.4,198],[274,7,128],[280,4.4,42],[238,6.2,-38],[204,7.8,-124],[166,6.4,-206],[82,3.6,-228],[14,2.8,-166],[-8,2.8,-84]],bridgeRanges:[{start:.56,end:.72}],jumpGapRanges:[{start:.44,end:.462}],checkpointUs:[.2,.4,.6,.8],boostPads:[{u:.06,lateralFrac:0,width:5.2,length:10.2,boostSpeed:23,nitroGain:15},{u:.19,lateralFrac:-.34,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.34,lateralFrac:.32,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.5,lateralFrac:0,width:5.2,length:10.4,boostSpeed:24,nitroGain:16},{u:.63,lateralFrac:.25,width:5,length:10,boostSpeed:24,nitroGain:16},{u:.77,lateralFrac:-.32,width:4.8,length:9.5,boostSpeed:23,nitroGain:15},{u:.9,lateralFrac:0,width:5.2,length:10.5,boostSpeed:25,nitroGain:17}],ramps:[{u:.135,lateralFrac:0,width:8.4,length:11.8,height:2.35,launchSpeed:21,airCoins:6},{u:.445,lateralFrac:0,width:8.6,length:12.2,height:2.6,launchSpeed:23,airCoins:7},{u:.72,lateralFrac:0,width:8.2,length:11.4,height:2.25,launchSpeed:21,airCoins:6}],coinArcs:[{startU:.025,endU:.07,count:6,startLatFrac:0,endLatFrac:0},{startU:.16,endU:.23,count:7,startLatFrac:.48,endLatFrac:.42,arcBend:.14},{startU:.26,endU:.33,count:7,startLatFrac:-.45,endLatFrac:.38,arcBend:-.16},{startU:.37,endU:.42,count:6,startLatFrac:.4,endLatFrac:0},{startU:.52,endU:.59,count:7,startLatFrac:-.42,endLatFrac:.42,arcBend:.15},{startU:.65,endU:.7,count:6,startLatFrac:.35,endLatFrac:0},{startU:.79,endU:.86,count:7,startLatFrac:-.48,endLatFrac:.4,arcBend:-.14},{startU:.92,endU:.975,count:6,startLatFrac:0,endLatFrac:0}],hazards:[{u:.09,lateralFrac:-.62,kind:"cone",cluster:2},{u:.18,lateralFrac:.62,kind:"barrel",cluster:2},{u:.28,lateralFrac:-.62,kind:"crate",cluster:2},{u:.38,lateralFrac:.62,kind:"barrier",cluster:1},{u:.53,lateralFrac:-.62,kind:"rock",cluster:1},{u:.61,lateralFrac:.6,kind:"cone",cluster:3},{u:.75,lateralFrac:.62,kind:"barrel",cluster:2},{u:.83,lateralFrac:-.62,kind:"barrier",cluster:1},{u:.935,lateralFrac:.62,kind:"cone",cluster:2}],archUs:[.22,.48,.66,.88],seed:4087},"neon-metropolis":{id:"neon-metropolis",sampleCount:500,baseWidth:18,maxBank:.3,bankFactor:7,basePlaneY:-4,sunPosition:[260,110,-350],points:[[0,5,0],[0,5.5,106],[42,10.5,200],[142,16,238],[246,17.5,206],[304,13,122],[292,8,24],[240,7.2,-56],[248,12.2,-152],[188,16.5,-234],[90,12.8,-254],[14,7.6,-192],[-10,5.2,-98]],bridgeRanges:[{start:.18,end:.36},{start:.62,end:.8}],jumpGapRanges:[{start:.49,end:.514}],checkpointUs:[.2,.4,.6,.8],boostPads:[{u:.05,lateralFrac:0,width:5.2,length:10.6,boostSpeed:25,nitroGain:17},{u:.17,lateralFrac:-.35,width:5,length:10,boostSpeed:25,nitroGain:17},{u:.29,lateralFrac:0,width:5.2,length:10.4,boostSpeed:26,nitroGain:18},{u:.42,lateralFrac:.36,width:5,length:10,boostSpeed:25,nitroGain:17},{u:.54,lateralFrac:-.32,width:5,length:10,boostSpeed:25,nitroGain:17},{u:.66,lateralFrac:.32,width:5,length:10,boostSpeed:26,nitroGain:18},{u:.78,lateralFrac:0,width:5.2,length:10.4,boostSpeed:26,nitroGain:18},{u:.91,lateralFrac:0,width:5.4,length:11,boostSpeed:28,nitroGain:20}],ramps:[{u:.115,lateralFrac:0,width:8.6,length:12,height:2.5,launchSpeed:23,airCoins:6},{u:.495,lateralFrac:0,width:8.8,length:13,height:3,launchSpeed:26,airCoins:7},{u:.735,lateralFrac:0,width:8.4,length:12.4,height:2.7,launchSpeed:24,airCoins:6}],coinArcs:[{startU:.02,endU:.06,count:6,startLatFrac:0,endLatFrac:0},{startU:.145,endU:.215,count:7,startLatFrac:.5,endLatFrac:.42,arcBend:.14},{startU:.24,endU:.31,count:7,startLatFrac:-.45,endLatFrac:.45},{startU:.34,endU:.405,count:7,startLatFrac:.48,endLatFrac:-.32,arcBend:.16},{startU:.43,endU:.475,count:6,startLatFrac:-.35,endLatFrac:0},{startU:.535,endU:.6,count:7,startLatFrac:-.48,endLatFrac:.48,arcBend:-.18},{startU:.62,endU:.68,count:7,startLatFrac:.46,endLatFrac:-.36},{startU:.76,endU:.83,count:8,startLatFrac:.52,endLatFrac:.42,arcBend:.14},{startU:.85,endU:.895,count:5,startLatFrac:-.32,endLatFrac:0},{startU:.93,endU:.98,count:6,startLatFrac:0,endLatFrac:0}],hazards:[{u:.085,lateralFrac:-.62,kind:"cone",cluster:2},{u:.16,lateralFrac:.62,kind:"barrier",cluster:1},{u:.255,lateralFrac:.62,kind:"crate",cluster:2},{u:.35,lateralFrac:-.62,kind:"barrier",cluster:1},{u:.445,lateralFrac:.62,kind:"barrel",cluster:2},{u:.555,lateralFrac:.62,kind:"barrier",cluster:1},{u:.615,lateralFrac:-.62,kind:"cone",cluster:3},{u:.695,lateralFrac:-.62,kind:"crate",cluster:2},{u:.775,lateralFrac:.6,kind:"barrel",cluster:2},{u:.84,lateralFrac:-.62,kind:"barrier",cluster:1},{u:.945,lateralFrac:-.62,kind:"cone",cluster:2}],archUs:[.24,.46,.7,.89],seed:5199}};class jv{geometries=[];materials=[];geo(t){return this.geometries.push(t),t}mat(t){return this.materials.push(t),t}dispose(t){for(const e of this.geometries)e.dispose();for(const e of this.materials)e.dispose();if(t)for(const e of t.all)e.dispose();this.geometries.length=0,this.materials.length=0}}function fi(i){const t=i.binormal.clone().negate(),e=new Qt().makeBasis(t,i.normal,i.tangent);return new li().setFromRotationMatrix(e)}function Li(i,t,e,n,s,r,a,o){const l=i.length,c=(l+1)*2,h=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*2),f=[],m=new D;for(let g=0;g<=l;g++){const p=i[g%l],x=(g===l?t:p.distance)/a;if(qe(p,e(p),s(p),m),h[g*2*3]=m.x,h[g*2*3+1]=m.y,h[g*2*3+2]=m.z,u[g*2*3]=p.normal.x,u[g*2*3+1]=p.normal.y,u[g*2*3+2]=p.normal.z,d[g*2*2]=0,d[g*2*2+1]=x,qe(p,n(p),r(p),m),h[(g*2+1)*3]=m.x,h[(g*2+1)*3+1]=m.y,h[(g*2+1)*3+2]=m.z,u[(g*2+1)*3]=p.normal.x,u[(g*2+1)*3+1]=p.normal.y,u[(g*2+1)*3+2]=p.normal.z,d[(g*2+1)*2]=1,d[(g*2+1)*2+1]=x,g<l){const v=g*2,E=g*2+1,w=(g+1)*2,C=(g+1)*2+1;f.push(v,E,w),f.push(E,C,w)}}const _=new ue;return _.setAttribute("position",new fe(h,3)),_.setAttribute("normal",new fe(u,3)),_.setAttribute("uv",new fe(d,2)),_.setIndex(f),o.geo(_)}function Tc(i,t,e,n,s,r,a){const o=i.length,l=(o+1)*2,c=new Float32Array(l*3),h=new Float32Array(l*2),u=[],d=new D;for(let m=0;m<=o;m++){const _=i[m%o],g=m===o?t:_.distance,p=e*(_.width*.5+n);if(qe(_,p,s,d),c[m*2*3]=d.x,c[m*2*3+1]=d.y,c[m*2*3+2]=d.z,h[m*2*2]=g*.08,h[m*2*2+1]=1,qe(_,p,r,d),c[(m*2+1)*3]=d.x,c[(m*2+1)*3+1]=d.y,c[(m*2+1)*3+2]=d.z,h[(m*2+1)*2]=g*.08,h[(m*2+1)*2+1]=0,m<o){const S=m*2,x=m*2+1,v=(m+1)*2,E=(m+1)*2+1;e>0?(u.push(S,x,v),u.push(x,E,v)):(u.push(S,v,x),u.push(x,v,E))}}const f=new ue;return f.setAttribute("position",new fe(c,3)),f.setAttribute("uv",new fe(h,2)),f.setIndex(u),f.computeVertexNormals(),a.geo(f)}function Qv(i,t,e){const n=e.geo(new di(760,40,24)),s={uTopColor:{value:new vt(i.skyTop)},uMidColor:{value:new vt(i.skyMid)},uHorizonColor:{value:new vt(i.skyHorizon)},uSunColor:{value:new vt(i.sunColor)},uSunGlow:{value:new vt(i.sunGlow)},uSunDir:{value:t.clone().normalize()},uTime:{value:0}},r=e.mat(new Te({side:Re,depthWrite:!1,fog:!1,uniforms:s,vertexShader:`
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
      `})),a=new U(n,r);return a.name="skyDome",a.frustumCulled=!1,{mesh:a,uniforms:s}}function t_(i,t,e,n){const s=new Kt;s.position.copy(i.position),s.quaternion.copy(fi(i));const r=i.width,a=r+3.4,o=a*.5,l=10.6,c=n.geo(new Ve(r,4.4));c.rotateX(-Math.PI*.5);const h=n.mat(new gt({map:t.startFinish,roughness:.65,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),u=new U(c,h);u.position.y=.06,s.add(u);const d=n.mat(new gt({color:"#f4f7fb",roughness:.35,metalness:.3})),f=n.mat(new gt({color:e.rumbleA,emissive:e.rumbleA,emissiveIntensity:.25,roughness:.3})),m=n.geo(new ot(1.5,l,1.8)),_=n.geo(new ot(2.1,.9,2.2)),g=n.geo(new ot(2.5,1.2,2.8));for(const L of[-1,1]){const F=L*o,N=new U(m,d);N.position.set(F,l*.5,0),s.add(N);const k=new U(g,f);k.position.set(F,.6,0),s.add(k);const W=new U(_,f);W.position.set(F,l-2.2,0),s.add(W);const z=new U(n.geo(new be(1.1,1.8,4)),f);z.position.set(F,l+.9,0),z.rotation.y=Math.PI*.25,s.add(z)}const p=n.geo(new ot(a+1,2.9,1.1)),S=n.mat(new gt({map:t.gantryBanner,roughness:.3,metalness:.1,emissive:"#ffffff",emissiveMap:t.gantryBanner,emissiveIntensity:.16})),x=n.mat(new gt({color:"#1b2433",roughness:.45,metalness:.4})),v=new U(p,[x,x,x,x,S,S]);v.position.set(0,l-1.5,0),s.add(v);const E=n.mat(new gt({color:"#1a202c",roughness:.5,metalness:.3})),w=n.geo(new ot(1.15,.9,.9)),C=n.geo(new ri(.3,14)),R=n.mat(new jt({color:"#ffd166"}));for(let L=-2;L<=2;L++){const F=new U(w,E);F.position.set(L*2.4,l-3.35,0),s.add(F);const N=new U(C,R);N.position.set(L*2.4,l-3.35,-.47),N.rotation.y=Math.PI,s.add(N);const k=new U(C,R);k.position.set(L*2.4,l-3.35,.47),s.add(k)}const y=n.geo(new be(.42,1,3));y.rotateX(Math.PI);const M=["#ff5d47","#ffd166","#00d2d3","#ffffff"];for(let L=0;L<12;L++){const F=-o+1.4+L/11*(a-2.8),N=n.mat(new jt({color:M[L%M.length]})),k=new U(y,N);k.position.set(F,l+.55,0),s.add(k)}return s}function e_(i,t,e){const n=new Kt;n.position.copy(i.position),n.quaternion.copy(fi(i));const s=i.width,r=s*.5+1.15,a=8.4,o=e.mat(new gt({color:"#f7fbff",roughness:.35,metalness:.28})),l=e.mat(new gt({color:t.accent,emissive:t.accent,emissiveIntensity:.65,roughness:.25})),c=e.geo(new ot(.95,a,1.2));for(const S of[-1,1]){const x=new U(c,o);x.position.set(S*r,a*.5,0),x.rotation.z=S*.08,n.add(x);const v=new U(e.geo(new ot(1.08,1.3,1.32)),l);v.position.set(S*(r-S*.16),a*.72,0),v.rotation.z=S*.08,n.add(v)}const h=e.geo(new ot(s+2.4,.95,1)),u=new U(h,l);u.position.set(0,a+.15,0),n.add(u);const d=e.mat(new jt({color:t.accent,transparent:!0,opacity:.18,side:Ge,depthWrite:!1,blending:je})),f=e.geo(new Ve(s+.5,a-.3)),m=new U(f,d);m.position.set(0,(a-.3)*.5,0),n.add(m);const _=e.mat(new jt({color:"#fff4c2",transparent:!0,opacity:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),g=e.geo(new Ve(s-.5,1.4));g.rotateX(-Math.PI*.5);const p=new U(g,_);return p.position.y=.05,n.add(p),{archGroup:n,glowMat:d}}function n_(i,t,e,n,s,r,a){const o=new Kt,l=qe(i,t,.08);o.position.copy(l),o.quaternion.copy(fi(i));const c=a.geo(new Ve(e,n));c.rotateX(-Math.PI*.5),c.rotateY(Math.PI);const h=new U(c,s);h.position.y=.04,o.add(h);const u=a.geo(new ot(e+.16,.08,n+.1)),d=new U(u,a.mat(new gt({color:"#0c2736",roughness:.5})));o.add(d);const f=a.geo(new ot(.28,.24,n+.3));for(const m of[-1,1]){const _=new U(f,r);_.position.set(m*(e*.5+.12),.09,0),o.add(_)}return o}function i_(i,t,e,n,s,r,a,o,l){const c=new Kt;c.position.copy(qe(i,t,.02)),c.quaternion.copy(fi(i));const h=e*.5,u=n*.5,d=new ue,f=new Float32Array([-h,.05,-u,h,.05,-u,-h,s,u,h,s,u]),m=new Float32Array([0,0,1,0,0,1,1,1]);d.setAttribute("position",new fe(f,3)),d.setAttribute("uv",new fe(m,2)),d.setIndex([0,2,1,1,2,3]),d.computeVertexNormals(),c.add(new U(l.geo(d),r));const _=new ue,g=new Float32Array([-h,0,-u,-h,0,u,-h,s,u,h,0,-u,h,s,u,h,0,u,-h,0,u,h,0,u,-h,s,u,h,s,u]);_.setAttribute("position",new fe(g,3)),_.setIndex([0,1,2,3,4,5,6,7,8,7,9,8]),_.computeVertexNormals(),c.add(new U(l.geo(_),a));const p=new U(l.geo(new ot(e+.3,.24,.36)),o);p.position.set(0,s+.04,u),c.add(p);const S=Math.atan2(s-.05,n),x=Math.hypot(n,s-.05),v=l.geo(new ot(.26,.34,x));for(const E of[-1,1]){const w=new U(v,o);w.position.set(E*(h+.05),s*.5+.14,0),w.rotation.x=-S,c.add(w)}return c}function s_(i,t,e,n,s){const r=new Kt,a=new U(i,n);a.rotation.x=Math.PI*.5,r.add(a);const o=new U(t,n);r.add(o);const l=new U(e,s);return r.add(l),r}function r_(i,t,e,n){const s=new Kt;if(i==="cone"){const c=new U(e.geo(new ot(1.15,.16,1.15)),e.mat(new gt({color:"#1f2430",roughness:.7})));c.position.y=.08,s.add(c);const h=new U(e.geo(new be(.46,1.45,10)),e.mat(new gt({color:"#ff5d22",emissive:"#ff4500",emissiveIntensity:.18,roughness:.38})));h.position.y=.82,s.add(h);const u=new U(e.geo(new $t(.24,.34,.32,10)),e.mat(new jt({color:"#ffffff"})));return u.position.y=.86,s.add(u),{group:s,radius:.85,height:1.55}}if(i==="barrel"){const c=e.mat(new gt({color:"#ff3b47",emissive:"#ff2222",emissiveIntensity:.16,roughness:.35,metalness:.25})),h=e.mat(new jt({color:"#ffd43b"})),u=new U(e.geo(new $t(.68,.68,1.65,12)),c);u.position.y=.825,s.add(u);const d=new U(e.geo(new $t(.71,.71,.26,12)),h);d.position.y=1.15,s.add(d);const f=new U(e.geo(new $t(.71,.71,.22,12)),h);return f.position.y=.5,s.add(f),{group:s,radius:.95,height:1.65}}if(i==="barrier"){const c=e.mat(new gt({map:t.hazardStripe,roughness:.4,emissive:"#ff6b4a",emissiveIntensity:.08})),h=new U(e.geo(new ot(3.1,1.15,.95)),c);h.position.y=.82,s.add(h);const u=e.mat(new gt({color:"#2b3445",roughness:.6}));for(const d of[-1.1,1.1]){const f=new U(e.geo(new ot(.32,.6,1.2)),u);f.position.set(d,.3,0),s.add(f);const m=new U(e.geo(new di(.2,8,8)),e.mat(new jt({color:"#ffd166"})));m.position.set(d,1.56,0),s.add(m)}return{group:s,radius:1.55,height:1.6}}if(i==="crate"){const c=e.mat(new gt({color:"#e09f3e",roughness:.68})),h=e.mat(new gt({map:t.hazardStripe,roughness:.5})),u=new U(e.geo(new ot(1.55,1.45,1.55)),c);u.position.y=.725,s.add(u);const d=new U(e.geo(new ot(1.62,.28,1.62)),h);return d.position.y=1.18,s.add(d),{group:s,radius:1.08,height:1.45}}const r=i==="boulder"?1.38:1.02,a=e.geo(new xs(.95*r,0)),o=e.mat(new gt({color:i==="boulder"?"#c86646":"#9c806a",roughness:.85,flatShading:!0})),l=new U(a,o);return l.position.y=.68*r,l.rotation.set(n()*1.5,n()*Math.PI,n()*.5),l.scale.set(1.15,.88,1),s.add(l),{group:s,radius:1.05*r,height:1.45*r}}function a_(i,t,e){const n=new Kt,s=i.mat(new gt({color:"#b07b50",roughness:.85,flatShading:!0})),r=i.mat(new gt({color:t()>.4?e.foliageA:e.foliageB,roughness:.6,flatShading:!0,side:Ge})),a=9.5+t()*4.5,o=(t()-.5)*2.2;let l=0,c=0;const h=5;for(let f=0;f<h;f++){const m=f/h,_=(f+1)/h,g=Fe.lerp(.55,.24,m),p=Fe.lerp(.55,.24,_),S=a/h,x=new U(i.geo(new $t(p,g,S+.2,6)),s),v=o*(_-m)*(1+m);x.position.set(l+v*.5,c+S*.5,0),x.rotation.z=-Math.atan2(v,S),n.add(x),l+=v,c+=S}const u=i.geo(new ot(.95,.12,4.4));u.translate(0,0,2.1);const d=7;for(let f=0;f<d;f++){const m=f/d*Math.PI*2+t()*.25,_=new U(u,r);_.position.set(l,c,0),_.rotation.y=m,_.rotation.x=.22+t()*.35,n.add(_)}return n}function o_(i,t){const e=new Kt,n=["#fff5e4","#ffd6c9","#d6f5ff","#ffeaa7","#f7e1f7"],s=n[Math.floor(t()*n.length)],r=7+t()*5,a=5+t()*3.8,o=6+t()*4,l=i.mat(new gt({color:s,roughness:.72})),c=i.mat(new gt({color:"#e15f41",roughness:.62,flatShading:!0})),h=i.mat(new jt({color:"#1b3b5a"})),u=new U(i.geo(new ot(r,a,o)),l);u.position.y=a*.5,e.add(u);const d=new U(i.geo(new be(Math.max(r,o)*.78,2.8,4)),c);d.position.y=a+1.4,d.rotation.y=Math.PI*.25,e.add(d);const f=i.geo(new Ve(1.15,1.35));for(const m of[-1,1])for(const _ of[-r*.24,r*.24]){const g=new U(f,h);g.position.set(_,a*.58,m*(o*.5+.04)),m<0&&(g.rotation.y=Math.PI),e.add(g)}return e}function l_(i){const t=new Kt,e=i.mat(new gt({color:"#c4a178",roughness:.9,flatShading:!0})),n=new U(i.geo(new $t(11,18,9,9)),e);n.position.y=2,t.add(n);const s=i.mat(new gt({color:"#ffffff",roughness:.4})),r=i.mat(new gt({color:"#e63946",roughness:.45})),a=4.6;for(let d=0;d<5;d++){const f=Fe.lerp(4.2,2.4,d/5),m=Fe.lerp(4.2,2.4,(d+1)/5),_=new U(i.geo(new $t(m,f,a,12)),d%2===0?s:r);_.position.y=6.5+d*a+a*.5,t.add(_)}const o=new U(i.geo(new $t(2.1,2.1,2.5,10)),i.mat(new jt({color:"#fff3a1"})));o.position.y=30.8,t.add(o);const l=new U(i.geo(new be(2.7,3,10)),r);l.position.y=33.4,t.add(l);const c=new Kt;c.position.y=30.8;const h=i.geo(new be(5.5,36,12,1,!0));h.rotateX(Math.PI*.5),h.translate(0,0,18);const u=i.mat(new jt({color:"#fff6c2",transparent:!0,opacity:.16,side:Ge,depthWrite:!1,blending:je}));return c.add(new U(h,u)),t.add(c),{group:t,beam:c}}function c_(i,t){const e=new Kt,n=new U(i.geo(new ot(2.6,1,6.2)),i.mat(new gt({color:"#ffffff",roughness:.4})));n.position.y=.5,e.add(n);const s=new U(i.geo(new ot(2.7,.28,6.3)),i.mat(new gt({color:t,roughness:.4})));s.position.y=.92,e.add(s);const r=new U(i.geo(new $t(.1,.14,7.6,6)),i.mat(new gt({color:"#d8e2ec",roughness:.4})));r.position.y=4.5,e.add(r);const a=new ue;a.setAttribute("position",new fe(new Float32Array([0,1.8,0,0,7.8,0,0,2.2,-3.8]),3)),a.computeVertexNormals();const o=new U(i.geo(a),i.mat(new gt({color:"#fffdf7",side:Ge,roughness:.5})));return e.add(o),e}function h_(i,t){const e=new Kt;e.position.copy(i.position),e.quaternion.copy(fi(i));const n=i.width*.5+4.8,s=t.mat(new gt({color:"#c95b3c",roughness:.88,flatShading:!0})),r=t.mat(new gt({color:"#e58a54",roughness:.85,flatShading:!0})),a=t.geo(new $t(3.8,6.2,22,7));for(const l of[-1,1]){const c=new U(a,s);c.position.set(l*(n+2),8.5,0),c.scale.set(1,1,1.45),e.add(c)}const o=new U(t.geo(new Pn(n+2.2,3.6,6,16,Math.PI)),r);return o.position.set(0,12.2,0),o.scale.set(1,.72,1.45),e.add(o),e}function u_(i,t){const e=new Kt,n=i.mat(new gt({color:"#4c9b5d",roughness:.75,flatShading:!0})),s=4.2+t()*3,r=new U(i.geo(new $t(.42,.52,s,7)),n);r.position.y=s*.5,e.add(r);for(const a of[-1,1])if(t()>.25){const o=1.6+t()*1.6,l=new U(i.geo(new $t(.28,.32,1.4,6)),n);l.rotation.z=Math.PI*.5,l.position.set(a*.8,s*(.42+(a>0?.14:0)),0),e.add(l);const c=new U(i.geo(new $t(.26,.3,o,6)),n);c.position.set(a*1.4,s*(.42+(a>0?.14:0))+o*.5,0),e.add(c)}return e}function d_(i){const t=new Kt,e=new U(i.geo(new $t(1.1,2.2,22,8)),i.mat(new gt({color:"#edf2f7",roughness:.45})));e.position.y=11,t.add(e);const n=new U(i.geo(new $t(1.8,1.8,4.2,8)),i.mat(new jt({color:"#fff4c2"})));n.position.y=22.8,t.add(n);const s=i.mat(new gt({color:"#34588a",emissive:"#1e3a5f",emissiveIntensity:.25,metalness:.75,roughness:.22})),r=i.geo(new ot(3.2,.2,2.4));for(let a=0;a<6;a++){const o=a/6*Math.PI*2,l=new U(r,s);l.position.set(Math.cos(o)*6.5,1.8,Math.sin(o)*6.5),l.lookAt(0,22,0),t.add(l)}return t}function f_(i,t,e){const n=new Kt,s=new U(i.geo(new $t(.42,.65,3.8,6)),i.mat(new gt({color:"#6b442a",roughness:.9})));s.position.y=1.9,n.add(s);const r=e?t()>.4?"#f4b41a":"#e67e22":t()>.5?"#1e8449":"#27ae60",a=i.mat(new gt({color:r,roughness:.72,flatShading:!0})),o=3;for(let l=0;l<o;l++){const c=new U(i.geo(new be(3.6-l*.85,5.2-l*.7,7)),a);c.position.y=4.6+l*2.8,c.rotation.y=t()*Math.PI,n.add(c)}return n}function p_(i){const t=new Kt,e=i.mat(new gt({color:"#8d5b3a",roughness:.8})),n=i.mat(new gt({color:"#e8e2d5",roughness:.85})),s=i.mat(new gt({color:"#455a64",roughness:.65,flatShading:!0})),r=i.mat(new gt({color:"#f7fbff",roughness:.45})),a=i.mat(new jt({color:"#ffd97d"})),o=new U(i.geo(new ot(9.5,2.8,7.6)),n);o.position.y=1.4,t.add(o);const l=new U(i.geo(new ot(10,4.4,8)),e);l.position.y=4.8,t.add(l);const c=new U(i.geo(new be(7.9,4.2,4)),s);c.position.y=8.9,c.rotation.y=Math.PI*.25,t.add(c);const h=new U(i.geo(new be(7.6,1.35,4)),r);h.position.y=10.6,h.rotation.y=Math.PI*.25,t.add(h);const u=i.geo(new Ve(1.4,1.5));for(const d of[-2.4,0,2.4]){const f=new U(u,a);f.position.set(d,5,4.05),t.add(f)}return t}function m_(i,t,e){const n=new Kt,s=new U(i.geo(new di(6.8,14,12)),i.mat(new gt({color:t,roughness:.5})));s.scale.set(1,1.2,1),n.add(s);const r=new U(i.geo(new Pn(6.75,.9,6,16)),i.mat(new gt({color:e,roughness:.45})));r.rotation.x=Math.PI*.5,r.position.y=.6,n.add(r);const a=new U(i.geo(new ot(2.2,1.8,2.2)),i.mat(new gt({color:"#9c6644",roughness:.8})));return a.position.y=-10.8,n.add(a),n}function g_(i,t,e,n,s,r,a){const o=Li(t,e,y=>-y.width*.5,y=>y.width*.5,()=>0,()=>0,24,a),l=a.mat(new gt({map:r.asphalt,roughness:.82,metalness:.06})),c=new U(o,l);c.receiveShadow=!0,c.name="roadSurface",i.add(c);const h=a.mat(new gt({map:r.rumble,roughness:.68,metalness:.05})),u=.95,d=Li(t,e,y=>-y.width*.5-u,y=>-y.width*.5,()=>.06,()=>.02,8.5,a),f=Li(t,e,y=>y.width*.5,y=>y.width*.5+u,()=>.02,()=>.06,8.5,a);i.add(new U(d,h)),i.add(new U(f,h));const m=1.9,_=a.mat(new gt({color:s.roadShoulder,roughness:.9,metalness:.02}));i.add(new U(Li(t,e,y=>-y.width*.5-u-m,y=>-y.width*.5-u,()=>-.25,()=>.04,16,a),_)),i.add(new U(Li(t,e,y=>y.width*.5+u,y=>y.width*.5+u+m,()=>.04,()=>-.25,16,a),_));const g=n.id==="golden-alpine"?"#8c96a0":n.id==="coral-canyon"?"#a8533b":"#d6c6a8",p=a.mat(new gt({color:g,roughness:.88})),S=u+m;i.add(new U(Tc(t,e,-1,S,-.22,-2.6,a),p)),i.add(new U(Tc(t,e,1,S,-.22,-2.6,a),p)),i.add(new U(Li(t,e,y=>y.width*.5+S,y=>-y.width*.5-S,()=>-2.6,()=>-2.6,24,a),p));const x=a.mat(new gt({color:s.guardrail,roughness:.4,metalness:.35})),v=a.mat(new gt({color:s.rumbleA,roughness:.45})),E=a.geo(new ot(.32,1.15,.32)),w=a.geo(new ot(.24,.36,1)),C=new D,R=4;for(let y=0;y<t.length;y+=R){const M=t[y],L=t[(y+R)%t.length],F=M.position.y>n.basePlaneY+5.2,N=Math.abs(M.curvature)>.011;for(const k of[-1,1]){const W=k===-Math.sign(M.curvature)&&N;if(!M.isTunnelOrBridge&&!W)continue;const z=k*(M.width*.5+1.05);qe(M,z,.55,C);const Y=new U(E,v);Y.position.copy(C),Y.quaternion.copy(fi(M)),i.add(Y);const X=qe(L,z,.82),lt=qe(M,z,.82),J=lt.distanceTo(X);if(J<20){const pt=new U(w,x);pt.position.lerpVectors(lt,X,.5),pt.scale.set(1,1,J+.15),pt.lookAt(X),i.add(pt)}}if((M.isTunnelOrBridge||F)&&y%16===0){const k=Math.max(2,M.position.y-n.basePlaneY+3),W=a.geo(new ot(2.4,k,2.6));for(const z of[-1,1]){const Y=new U(W,p);qe(M,z*(M.width*.34),0,C),Y.position.set(C.x,M.position.y-k*.5-1.5,C.z),Y.rotation.y=Fh(M.tangent),i.add(Y)}}}}function v_(i,t,e,n,s,r,a,o,l,c,h,u){let d=null,f=null;const m=new D;for(const x of t)m.add(x.position);m.divideScalar(t.length);const _=a.geo(new Ve(1800,1800));if(_.rotateX(-Math.PI*.5),n.id==="turquoise-coast"){const x=a.mat(new gt({map:r.water,color:"#20c9e0",roughness:.18,metalness:.16}));f=new U(_,x),f.position.set(m.x,n.basePlaneY,m.z),i.add(f);const v=a.mat(new gt({map:r.terrain,roughness:.92}));for(let E=0;E<t.length;E+=14){const w=t[E];if(w.isTunnelOrBridge)continue;const C=new U(a.geo(new $t(24+o()*14,34+o()*16,4.5,9)),v);C.position.set(w.position.x,n.basePlaneY+.1,w.position.z),C.position.y=Math.min(C.position.y,w.position.y-2.6),i.add(C)}}else{const x=a.mat(new gt({map:r.terrain,roughness:.94})),v=new U(_,x);if(v.position.set(m.x,n.basePlaneY,m.z),i.add(v),n.id==="golden-alpine"||n.id==="sakura-sunrise"){const E=a.geo(new ri(78,28));E.rotateX(-Math.PI*.5);const w=a.mat(new gt({map:r.water,color:n.id==="sakura-sunrise"?"#95d5ff":"#2ec4e6",roughness:.16,metalness:.2}));f=new U(E,w),f.position.set(m.x-10,n.basePlaneY+.45,m.z-12),i.add(f)}}const g=30;for(let x=0;x<g;x++){const v=x/g*Math.PI*2+(o()-.5)*.12,E=340+o()*140,w=m.x+Math.cos(v)*E,C=m.z+Math.sin(v)*E;if(n.id==="neon-metropolis"){const R=60+o()*145,y=22+o()*26,M=22+o()*26,L=new U(a.geo(new ot(y,R,M)),a.mat(new gt({color:x%2===0?"#21134d":"#2d1466",emissive:x%3===0?"#7209b7":"#3a0ca3",emissiveIntensity:.35,roughness:.32,metalness:.65})));L.position.set(w,n.basePlaneY+R*.5-3,C),i.add(L);const F=new U(a.geo(new ot(y+1.4,2.8,M+1.4)),a.mat(new jt({color:x%2===0?"#00f5ff":"#ff2bd6"})));F.position.set(w,n.basePlaneY+R-4,C),i.add(F)}else if(n.id==="coral-canyon"){const R=42+o()*68,y=26+o()*26,M=y+18+o()*22,L=new U(a.geo(new $t(y,M,R,7)),a.mat(new gt({color:x%2===0?"#cc5c3c":"#e07a47",roughness:.9,flatShading:!0})));L.position.set(w,n.basePlaneY+R*.5-3,C),L.rotation.y=o()*Math.PI,i.add(L)}else if(n.id==="golden-alpine"){const R=75+o()*95,y=42+o()*34,M=new U(a.geo(new be(y,R,6)),a.mat(new gt({color:x%2===0?"#5b6f84":"#4a6078",roughness:.85,flatShading:!0})));M.position.set(w,n.basePlaneY+R*.5-4,C),M.rotation.y=o()*Math.PI,i.add(M);const L=new U(a.geo(new be(y*.42,R*.36,6)),a.mat(new gt({color:"#f7fbff",roughness:.5,flatShading:!0})));L.position.set(w,n.basePlaneY+R*.82-4,C),L.rotation.y=M.rotation.y,i.add(L)}else{const R=28+o()*44,y=36+o()*34,M=new U(a.geo(new be(y,R,7)),a.mat(new gt({color:x%3===0?"#52b788":x%3===1?"#e0a96d":"#4ea8de",roughness:.88,flatShading:!0})));M.position.set(w,n.basePlaneY+R*.5-4,C),M.rotation.y=o()*Math.PI,i.add(M)}}const p=new D,S=(x,v,E,w)=>{const C=v*(x.width*.5+E);return qe(x,C,0,p),dr(t,p.x,p.z).dist<x.width*.5+w?null:p.clone()};if(n.id==="turquoise-coast"){for(let E=0;E<t.length;E+=8){const w=t[E];if(!w.isTunnelOrBridge)for(const C of[-1,1]){if(o()>.72)continue;const R=S(w,C,7.5+o()*14,6.5);if(!R)continue;const y=a_(a,o,s),M=.85+o()*.45;y.scale.setScalar(M),y.position.set(R.x,Math.max(n.basePlaneY+1,w.position.y-1.5),R.z),y.rotation.y=o()*Math.PI*2,i.add(y),l.push({kind:"palm",distance:w.distance,lateral:C*12,scale:M,mesh:y}),c.push({mesh:y,phase:o()*Math.PI*2,baseRotZ:y.rotation.z,baseRotX:y.rotation.x})}}for(let E=14;E<t.length;E+=44){const w=t[E];if(w.isTunnelOrBridge)continue;const C=E%88===14?-1:1,R=S(w,C,20+o()*14,15);if(!R)continue;const y=o_(a,o);y.position.set(R.x,Math.max(n.basePlaneY+1.5,w.position.y-1.8),R.z),y.lookAt(w.position.x,y.position.y,w.position.z),i.add(y),l.push({kind:"villa",distance:w.distance,lateral:C*24,scale:1,mesh:y})}const x=l_(a);x.group.position.set(m.x+25,n.basePlaneY,m.z-22),i.add(x.group),d=x.beam;const v=["#ff5d47","#ffd166","#00d2d3","#3d7eff","#ff70a6"];for(let E=0;E<6;E++){const w=c_(a,v[E%v.length]),C=E/6*Math.PI*2,R=E<3?36+E*16:210+(E-3)*26,y=m.x+Math.cos(C)*R,M=m.z+Math.sin(C)*R;dr(t,y,M).dist<22||(w.position.set(y,n.basePlaneY+.1,M),i.add(w),h.push({mesh:w,baseY:n.basePlaneY+.1,phase:o()*Math.PI*2,radius:6+o()*5,angle:C,centerX:y,centerZ:M,speed:.15+o()*.12}))}}else if(n.id==="coral-canyon"){for(const v of n.archUs??[]){const E=ze(t,e,v*e),w=h_(E,a);i.add(w),l.push({kind:"sandstone-arch",distance:E.distance,lateral:0,scale:1,mesh:w})}for(let v=0;v<t.length;v+=9){const E=t[v];if(!E.isTunnelOrBridge)for(const w of[-1,1]){if(o()>.65)continue;const C=S(E,w,7.5+o()*18,6.8);if(!C)continue;const R=o()>.4?u_(a,o):new U(a.geo(new xs(2.4+o()*2.5,0)),a.mat(new gt({color:"#c45b3e",roughness:.9,flatShading:!0}))),y=n.basePlaneY+(R instanceof U?1:0);R.position.set(C.x,y,C.z),R.rotation.y=o()*Math.PI*2,i.add(R),l.push({kind:"desert-prop",distance:E.distance,lateral:w*14,scale:1,mesh:R})}}for(let v=0;v<4;v++){const E=v/4*Math.PI*2+.4,w=m.x+Math.cos(E)*44,C=m.z+Math.sin(E)*44;if(dr(t,w,C).dist<32)continue;const R=24+o()*20,y=new U(a.geo(new $t(16+o()*10,24+o()*12,R,7)),a.mat(new gt({color:v%2===0?"#d96b43":"#eb9854",roughness:.9,flatShading:!0})));y.position.set(w,n.basePlaneY+R*.5-1,C),i.add(y)}const x=[[m.x+8,m.z-10],[m.x-165,m.z+110]];for(const[v,E]of x){if(dr(t,v,E).dist<24)continue;const w=d_(a);w.position.set(v,n.basePlaneY,E),i.add(w)}}else if(n.id==="sakura-sunrise"){const x=a.mat(new gt({color:"#b22222",roughness:.42,metalness:.12})),v=a.mat(new gt({color:"#ffd700",emissive:"#ffaa00",emissiveIntensity:.35,roughness:.25,metalness:.78})),E=a.mat(new jt({color:"#ff9800"}));for(const y of n.archUs??[]){const M=ze(t,e,y*e),L=new Kt,F=M.width*.62,N=13.5;for(const X of[-1,1]){const lt=new U(a.geo(new $t(.68,.88,N,10)),x);lt.position.set(X*F,N*.5-.8,0),lt.castShadow=!0,L.add(lt);const J=new U(a.geo(new $t(.45,.42,1.35,10)),E);J.position.set(X*(F-1.9),N-3.9,0),L.add(J)}const k=new U(a.geo(new ot(F*2+4.2,.9,1)),x);k.position.set(0,N-2.3,0),L.add(k);const W=new U(a.geo(new ot(F*2+6.4,1.15,1.35)),x);W.position.set(0,N,0),L.add(W);const z=new U(a.geo(new ot(2.2,1.9,.55)),v);z.position.set(0,N-1.15,0),L.add(z);const Y=new Qt().makeBasis(M.binormal.clone().negate(),M.normal,M.tangent);L.position.copy(M.position),L.quaternion.setFromRotationMatrix(Y),i.add(L),l.push({kind:"torii-arch",distance:M.distance,lateral:0,scale:1,mesh:L})}const w=a.mat(new gt({color:"#4d3230",roughness:.9})),C=a.mat(new gt({color:"#ff7fb8",roughness:.72,flatShading:!0})),R=a.mat(new gt({color:"#ffd1e8",roughness:.72,flatShading:!0}));for(let y=0;y<t.length;y+=6){const M=t[y];if(!M.isTunnelOrBridge)for(const L of[-1,1]){if(o()>.74)continue;const F=S(M,L,7.2+o()*19,6.2);if(!F)continue;const N=new Kt,k=4.2+o()*2.8,W=new U(a.geo(new $t(.32,.54,k,7)),w);W.position.y=k*.5,N.add(W);const z=new U(a.geo(new xs(2.8+o()*1.4,1)),o()>.42?C:R);z.position.y=k+1.2,z.scale.set(1.25,.72,1.25),N.add(z),N.position.set(F.x,n.basePlaneY,F.z),N.rotation.y=o()*Math.PI*2,i.add(N),l.push({kind:"sakura-tree",distance:M.distance,lateral:L*14,scale:1,mesh:N})}}}else if(n.id==="neon-metropolis"){const x=a.mat(new gt({color:"#1a1a2e",roughness:.35,metalness:.75})),v=a.mat(new jt({color:"#39ff14"})),E=a.mat(new jt({color:"#00f3ff"}));for(const R of n.archUs??[]){const y=ze(t,e,R*e),M=new Kt,L=y.width*.62,F=13.8;for(const z of[-1,1]){const Y=new U(a.geo(new ot(1.1,F,1.3)),x);Y.position.set(z*L,F*.5-.8,0),M.add(Y);const X=new U(a.geo(new ot(.28,F-1.2,1.5)),z>0?E:v);X.position.set(z*(L-.62),F*.5-.4,0),M.add(X)}const N=new U(a.geo(new ot(L*2+2.4,1.2,1.4)),x);N.position.set(0,F-.4,0),M.add(N);const k=new U(a.geo(new ot(L*2+1.8,.32,1.6)),E);k.position.set(0,F-1,0),M.add(k);const W=new Qt().makeBasis(y.binormal.clone().negate(),y.normal,y.tangent);M.position.copy(y.position),M.quaternion.setFromRotationMatrix(W),i.add(M),l.push({kind:"neon-portal",distance:y.distance,lateral:0,scale:1,mesh:M})}const w=a.mat(new gt({color:"#1b1636",roughness:.4,metalness:.7})),C=a.mat(new jt({color:"#ff00ff"}));for(let R=0;R<t.length;R+=8){const y=t[R];for(const M of[-1,1]){const L=S(y,M,4.6,4.2);if(!L)continue;const F=new Kt,N=new U(a.geo(new $t(.18,.24,6.2,6)),w);N.position.y=3.1,F.add(N);const k=new U(a.geo(new $t(.28,.28,1.4,6)),R%16===0?E:C);k.position.y=5.6,F.add(k),F.position.set(L.x,y.position.y-.5,L.z),i.add(F)}}}else{for(let v=0;v<t.length;v+=6){const E=t[v];if(!E.isTunnelOrBridge)for(const w of[-1,1]){if(o()>.78)continue;const C=S(E,w,7.5+o()*22,6.8);if(!C)continue;const R=o()>.48,y=f_(a,o,R),M=.85+o()*.55;y.scale.setScalar(M),y.position.set(C.x,Math.max(n.basePlaneY,E.position.y-2.6),C.z),i.add(y),l.push({kind:R?"larch":"pine",distance:E.distance,lateral:w*14,scale:M,mesh:y})}}for(let v=20;v<t.length;v+=58){const E=t[v];if(E.isTunnelOrBridge)continue;const w=v%116===20?-1:1,C=S(E,w,22+o()*14,16);if(!C)continue;const R=p_(a);R.position.set(C.x,Math.max(n.basePlaneY,E.position.y-2),C.z),R.lookAt(E.position.x,R.position.y,E.position.z),i.add(R),l.push({kind:"chalet",distance:E.distance,lateral:w*24,scale:1,mesh:R})}const x=[["#ff5d47","#ffd166"],["#00c2d1","#ffffff"],["#ffb703","#fb8500"],["#9b59b6","#ff70a6"],["#2ed573","#fff8d6"]];for(let v=0;v<x.length;v++){const E=m_(a,x[v][0],x[v][1]),w=v/x.length*Math.PI*2,C=m.x+Math.cos(w)*(85+o()*65),R=m.z+Math.sin(w)*(85+o()*65),y=48+o()*24;E.position.set(C,y,R),i.add(E),u.push({mesh:E,basePos:E.position.clone(),phase:o()*Math.PI*2,orbitRadius:12+o()*10,speed:.25+o()*.18})}}return{beacon:d,waterMesh:f}}function Ec(i){const t=Gn[i],e=Jv[i],n=t.palette,s=zv(e.seed),r=new jv,{samples:a,totalLength:o}=kv({points:e.points,sampleCount:e.sampleCount,baseWidth:e.baseWidth,maxBank:e.maxBank,bankFactor:e.bankFactor,bridgeRanges:e.bridgeRanges,jumpGapRanges:e.jumpGapRanges}),l=Zv(i,t.name,n),c=new Kt;c.name=`track_${i}`;const h=new D(...e.sunPosition),{mesh:u,uniforms:d}=Qv(n,h,r);c.add(u),g_(c,a,o,e,n,l,r);const f=[],m=[],_=[],g=[],{beacon:p,waterMesh:S}=v_(c,a,o,e,n,l,r,s,f,m,_,g);let x=null,v=null,E=-1,w=0;const C=new D,R=[];if(e.id==="sakura-sunrise"||e.id==="neon-metropolis"){let rt=0,B=0;for(let at=0;at<a.length;at++)rt+=a[at].position.x,B+=a[at].position.z;C.set(rt/a.length,0,B/a.length);const I=e.id==="sakura-sunrise",b=I?1200:800;E=I?-1:1,w=I?4.2:7.5,v=new Float32Array(b*3);const st=new Float32Array(b*3),Q=new vt(I?"#f7a0c0":"#00f3ff"),mt=new vt(I?"#ffe6f0":"#ff00ff");for(let at=0;at<b;at++){v[at*3]=C.x+(s()-.5)*620,v[at*3+1]=s()*58+1,v[at*3+2]=C.z+(s()-.5)*620;const P=s()>.45?Q:mt;st[at*3]=P.r,st[at*3+1]=P.g,st[at*3+2]=P.b}const et=r.geo(new ue);et.setAttribute("position",new fe(v,3)),et.setAttribute("color",new fe(st,3));const Rt=r.mat(new fh({size:I?1.15:1.35,vertexColors:!0,transparent:!0,opacity:I?.88:.82,depthWrite:!1}));if(x=new wd(et,Rt),c.add(x),!I){const at=r.geo(new Pn(6.8,.24,10,48)),P=r.mat(new jt({color:"#ffffff",transparent:!0,opacity:.72}));for(const T of e.archUs??[]){const V=ze(a,o,T*o),K=new U(at,P);K.position.copy(V.position).addScaledVector(V.normal,7.2);const nt=new Qt().makeBasis(V.binormal.clone().negate(),V.normal,V.tangent);K.quaternion.setFromRotationMatrix(nt),c.add(K),R.push(K)}}}const y=ze(a,o,0),M=t_(y,l,n,r);c.add(M);const L=[],F=[];e.checkpointUs.forEach((rt,B)=>{const I=rt*o,b=ze(a,o,I),{archGroup:st,glowMat:Q}=e_(b,n,r);c.add(st),F.push(Q),L.push({index:B,distance:I,timeBonus:t.checkpointTimeBonus,width:b.width,triggered:!1,archGroup:st})});const N=[],k=r.mat(new gt({map:l.boostPad,emissive:"#00e5ff",emissiveMap:l.boostPad,emissiveIntensity:.72,roughness:.25,metalness:.2})),W=r.mat(new jt({color:"#7bfaff"}));e.boostPads.forEach((rt,B)=>{const I=rt.u*o,b=ze(a,o,I),st=rt.lateralFrac*(b.width*.5),Q=n_(b,st,rt.width,rt.length,k,W,r);c.add(Q),N.push({id:`${i}-boost-${B}`,distance:I,lateral:st,width:rt.width,length:rt.length,boostSpeed:rt.boostSpeed,nitroGain:rt.nitroGain,cooldown:0,mesh:Q})});const z=[],Y=[],X=[],lt=r.mat(new gt({map:l.ramp,emissive:"#ffaa00",emissiveMap:l.ramp,emissiveIntensity:.22,roughness:.35,metalness:.25})),J=r.mat(new gt({color:"#2b3648",roughness:.55,metalness:.3})),pt=r.mat(new jt({color:"#ffe169"})),At=r.geo(new $t(.82,.82,.2,16)),Nt=r.geo(new Pn(.82,.11,8,18)),Z=r.geo(new Do(.32,0)),ht=r.mat(new gt({color:"#ffd026",emissive:"#ff9d00",emissiveIntensity:.48,metalness:.82,roughness:.18})),St=r.mat(new jt({color:"#fff9d6"})),ut=(rt,B,I,b=5)=>{const st=ze(a,o,rt),Q=s_(At,Nt,Z,ht,St),mt=qe(st,B,I);Q.position.copy(mt),c.add(Q);const et={id:`${i}-coin-${Y.length}`,distance:st.distance,lateral:B,height:I,value:b,collected:!1,respawnTimer:0,mesh:Q};Y.push(et),X.push({coin:et,basePos:mt,phase:Y.length*.45})};e.ramps.forEach((rt,B)=>{const I=rt.u*o,b=ze(a,o,I),st=rt.lateralFrac*(b.width*.5),Q=i_(b,st,rt.width,rt.length,rt.height,lt,J,pt,r);c.add(Q),z.push({id:`${i}-ramp-${B}`,distance:I,lateral:st,width:rt.width,length:rt.length,height:rt.height,launchSpeed:rt.launchSpeed,mesh:Q});const mt=rt.airCoins??0;for(let et=0;et<mt;et++){const Rt=mt===1?.5:et/(mt-1),at=I+rt.length*.55+Rt*34,P=rt.height+.9+Math.sin(Rt*Math.PI)*3.8;ut(at,st,P,5)}});for(const rt of e.coinArcs){const B=rt.count,I=rt.baseHeight??1.05,b=rt.peakHeight??0;for(let st=0;st<B;st++){const Q=B===1?.5:st/(B-1),et=Fe.lerp(rt.startU,rt.endU,Q)*o,Rt=ze(a,o,et),at=Fe.lerp(rt.startLatFrac,rt.endLatFrac,Q)+Math.sin(Q*Math.PI)*(rt.arcBend??0),P=Fe.clamp(at,-.78,.78)*(Rt.width*.5),T=I+Math.sin(Q*Math.PI)*b;ut(et,P,T,rt.value??5)}}const Tt=[];for(const rt of e.hazards){const B=rt.cluster??1,I=rt.u*o,b=ze(a,o,I),st=rt.lateralFrac*(b.width*.5);for(let Q=0;Q<B;Q++){const mt=I+Q*2.8,et=ze(a,o,mt),Rt=Fe.clamp(st+(Q%2===0?0:rt.lateralFrac>=0?-.9:.9),-(et.width*.42),et.width*.42),{group:at,radius:P,height:T}=r_(rt.kind,l,r,s);at.position.copy(qe(et,Rt,0)),at.quaternion.copy(fi(et)),c.add(at),Tt.push({id:`${i}-hazard-${Tt.length}`,kind:rt.kind,distance:et.distance,lateral:Rt,radius:P,height:T,hit:!1,hitTimer:0,mesh:at})}}const Vt=Ov(a,128),Et={position:y.position.clone(),tangent:y.tangent.clone(),normal:y.normal.clone(),binormal:y.binormal.clone(),heading:Fh(y.tangent)};return{id:i,meta:t,group:c,samples:a,totalLength:o,sampleAtDistance:rt=>ze(a,o,rt),sampleAtWorldPos:(rt,B)=>Bv(a,o,rt,B),coins:Y,boostPads:N,ramps:z,hazards:Tt,checkpoints:L,props:f,minimapPoints:Vt,skyDome:u,sunPosition:h,startTransform:Et,resetCollectibles(){for(const rt of Y)rt.collected=!1,rt.respawnTimer=0,rt.mesh.visible=!0;for(const rt of L)rt.triggered=!1;for(const rt of Tt)rt.hit=!1,rt.hitTimer=0,rt.mesh.visible=!0;for(const rt of N)rt.cooldown=0},update(rt,B){d.uTime.value=B,l.boostPad.offset.y-=rt*1.45,S&&(l.water.offset.x=Math.sin(B*.14)*.35+B*.03,l.water.offset.y=B*.045);for(let I=0;I<X.length;I++){const b=X[I];if(b.coin.collected){b.coin.mesh.visible&&(b.coin.mesh.visible=!1);continue}b.coin.mesh.visible||(b.coin.mesh.visible=!0),b.coin.mesh.rotation.y=B*2.6+b.phase,b.coin.mesh.position.y=b.basePos.y+Math.sin(B*3.1+b.phase)*.24}for(let I=0;I<F.length;I++){const b=L[I];F[I].opacity=b.triggered?.06:.15+Math.sin(B*3.5+I)*.055}for(let I=0;I<m.length;I++){const b=m[I];b.mesh.rotation.z=b.baseRotZ+Math.sin(B*1.3+b.phase)*.035,b.mesh.rotation.x=b.baseRotX+Math.cos(B*1+b.phase)*.025}for(let I=0;I<_.length;I++){const b=_[I];b.mesh.position.y=b.baseY+Math.sin(B*1.6+b.phase)*.25,b.mesh.rotation.z=Math.sin(B*1.3+b.phase)*.05;const st=b.angle+B*b.speed*.12;b.mesh.position.x=b.centerX+Math.cos(st)*b.radius,b.mesh.position.z=b.centerZ+Math.sin(st)*b.radius,b.mesh.rotation.y=-st}p&&(p.rotation.y=B*.7);for(let I=0;I<g.length;I++){const b=g[I];b.mesh.position.x=b.basePos.x+Math.cos(B*b.speed*.2+b.phase)*b.orbitRadius,b.mesh.position.z=b.basePos.z+Math.sin(B*b.speed*.2+b.phase)*b.orbitRadius,b.mesh.position.y=b.basePos.y+Math.sin(B*.8+b.phase)*2.8,b.mesh.rotation.y=B*.12+b.phase}if(x&&v){const I=v.length/3;for(let b=0;b<I;b++){const st=b*3;v[st+1]+=E*w*rt,E<0?(v[st]+=Math.sin(B*.9+b*.37)*2.4*rt,v[st+1]<.5&&(v[st+1]=58)):v[st+1]>60&&(v[st+1]=1)}x.geometry.attributes.position.needsUpdate=!0}for(let I=0;I<R.length;I++){const b=.94+Math.sin(B*5.2+I*1.4)*.08;R[I].scale.setScalar(b)}},dispose(){r.dispose(l)}}}function __(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(64,64,10,64,64,64);s.addColorStop(0,"rgba(8, 14, 24, 0.72)"),s.addColorStop(.55,"rgba(10, 18, 30, 0.42)"),s.addColorStop(.82,"rgba(10, 18, 30, 0.14)"),s.addColorStop(1,"rgba(10, 18, 30, 0)"),e.fillStyle=s,e.fillRect(0,0,128,128)}const n=new ph(t);return n.colorSpace=Ne,n.needsUpdate=!0,n}function Ac(i,t){const e=new Kt,n=[],s=[],r=new be(.055,.42,4);r.rotateX(-Math.PI/2);for(let a=0;a<6;a++){const o=new U(r,i);o.position.set(t*(.04+a%3*.08),.06+a%2*.05,-.18-a*.12),o.rotation.set(a%3*.18-.12,t*(.18+a%3*.14),0),e.add(o),n.push(o),s.push(a*1.13)}return e.visible=!1,{group:e,shards:n,phases:s}}function $i(i,t,e=.09,n=.08,s=4){const r=new yh;r.moveTo(i[0][0],i[0][1]);for(let l=1;l<i.length;l++)r.lineTo(i[l][0],i[l][1]);r.closePath();const a=Math.max(.1,t-n*2),o=new Po(r,{depth:a,bevelEnabled:!0,bevelSegments:s,steps:1,bevelSize:e,bevelThickness:n});return o.translate(0,0,-a/2),o.rotateY(-Math.PI/2),o.computeVertexNormals(),o}function Qe(i,t,e,n,s,r,a,o){const l=new Pn(s,r,10,20,Math.PI);l.rotateY(Math.PI/2);const c=new U(l,a);c.position.set(t+o*.03,e+.02,n),c.scale.set(1.35,1.02,1.08),c.castShadow=!0,i.add(c)}function Bo(i,t,e,n,s,r,a){const o=new Kt;o.position.set(t,e,n);const l=new U(new ot(.18,.035,.06),r);l.position.set(a*.06,-.02,0),l.rotation.z=a*.28,o.add(l);const c=new di(.085,12,8);c.scale(1.55,.62,1.12);const h=new U(c,s);h.position.set(a*.16,.02,-.02),h.rotation.y=a*-.18,h.castShadow=!0,o.add(h);const u=new ri(.055,10);u.rotateY(Math.PI);const d=new U(u,r);d.position.set(a*.17,.02,-.1),o.add(d),i.add(o)}function kh(i,t,e,n,s,r,a){for(const o of[-1,1]){const l=new Kt;l.position.set(o*t,e,n),l.rotation.x=s,l.rotation.y=o*.12;const c=new U(new ot(.24,.03,.48),r);l.add(c);for(const h of[-.14,0,.14]){const u=new U(new ot(.22,.022,.035),a);u.position.set(0,.018,h),u.rotation.x=-.35,l.add(u)}i.add(l)}}function Oo(i,t,e,n,s){const r=new U(new ot(.14,.075,.06),n);r.position.set(0,t,e),i.add(r),s.push(r)}function Bh(i,t,e,n,s,r){const a=new U(new ot(t,.2,.12),s);a.position.set(0,e,n),i.add(a);const o=new U(new ot(t*.92,.032,.15),r);o.position.set(0,e,n+.01),i.add(o)}function x_(i,t,e,n,s,r,a){const o=new Kt,l=new Kt;o.add(l);const c=a?1:-1,h=new $t(i,i,t,18);h.rotateZ(Math.PI/2);const u=new U(h,e);u.castShadow=!0,u.receiveShadow=!0,l.add(u);const d=i*.68,f=new $t(d,d,t+.012,16);f.rotateZ(Math.PI/2);const m=new U(f,n);l.add(m);const _=new $t(d*.86,d*.86,t+.016,14);_.rotateZ(Math.PI/2);const g=new U(_,e);l.add(g);const p=5,S=new ot(.055,d*.92,i*.14);for(let C=0;C<p;C++){const R=C/p*Math.PI*2,y=new U(S,n);y.position.set(c*(t*.44),Math.cos(R)*(d*.42),Math.sin(R)*(d*.42)),y.rotation.x=R,l.add(y)}const x=new $t(i*.2,i*.22,.06,10);x.rotateZ(Math.PI/2);const v=new U(x,s);v.position.x=c*(t*.48),l.add(v);const E=new ot(t*.35,i*.42,i*.24),w=new U(E,s);return w.position.set(c*(t*.15),i*.16,r?-i*.28:i*.28),o.add(w),{pivot:o,spin:l}}function M_(i,t,e=1){const n=new Kt,s=new be(.18*e,1.35*e,10);s.rotateX(-Math.PI/2),s.translate(0,0,-.68*e);const r=new U(s,i);n.add(r);const a=new be(.1*e,.85*e,8);a.rotateX(-Math.PI/2),a.translate(0,0,-.42*e);const o=new U(a,t);return n.add(o),n.visible=!1,n}function y_(i="#fff4c8",t=4.6,e=.72){const n=new be(e,t,14,1,!0);n.rotateX(-Math.PI/2),n.translate(0,0,t/2);const s=new jt({color:i,transparent:!0,opacity:.085,depthWrite:!1,blending:je,side:Ge});return new U(n,s)}function S_(i,t){const e=new er({color:new vt(i.primary),metalness:i.metallic,roughness:i.roughness,clearcoat:.92,clearcoatRoughness:.12,reflectivity:.9}),n=new er({color:new vt(i.secondary),metalness:Math.min(.65,i.metallic+.08),roughness:Math.max(.18,i.roughness+.04),clearcoat:.75,clearcoatRoughness:.18}),s=new gt({color:new vt(t??i.accent),emissive:new vt(t??i.accent),emissiveIntensity:.25,metalness:.35,roughness:.3}),r=new er({color:new vt(i.stripe),metalness:.18,roughness:.2,clearcoat:.85,clearcoatRoughness:.14}),a=new gt({color:new vt(i.rim),metalness:.82,roughness:.22}),o=new er({color:new vt(i.glass),metalness:.25,roughness:.08,clearcoat:1,clearcoatRoughness:.05,reflectivity:1,transparent:!0,opacity:.88}),l=new gt({color:"#fff8de",emissive:"#fff0b8",emissiveIntensity:2,roughness:.1,metalness:.1}),c=new gt({color:"#ff2b3d",emissive:"#ff1e35",emissiveIntensity:1.3,roughness:.18}),h=new jt({color:"#ff8a1e",transparent:!0,opacity:.78,blending:je,depthWrite:!1}),u=new jt({color:"#c9fbff",transparent:!0,opacity:.95,blending:je,depthWrite:!1}),d=new jt({color:"#ffcf5c",transparent:!0,opacity:.92,blending:je,depthWrite:!1}),f=new gt({color:"#1b222e",metalness:.32,roughness:.62}),m=new gt({color:"#1d2129",metalness:.05,roughness:.88}),_=new gt({color:"#dde5f0",metalness:.92,roughness:.16}),g=__(),p=new jt({map:g,transparent:!0,depthWrite:!1,opacity:.88}),S=new jt({color:new vt(i.accent),transparent:!0,opacity:.18,blending:je,depthWrite:!1});return{mats:{primary:e,secondary:n,accent:s,stripe:r,rim:a,glass:o,headlight:l,brakeLight:c,nitroOuter:h,nitroInner:u,sparkMat:d},darkTrim:f,tire:m,chrome:_,shadow:p,underglow:S}}function b_(i,t,e,n){const s=[],r=$i([[-2.28,.24],[-2.34,.56],[-2.12,.84],[-1.18,.88],[.62,.81],[1.76,.64],[2.32,.42],[2.28,.22],[1.6,.18],[-1.7,.18]],2.04,.09,.08),a=new U(r,t.primary);a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new ot(2.14,.16,4.55),l=new U(o,e);l.position.set(0,.2,0),l.castShadow=!0,i.add(l);const c=new U(new ot(2.18,.08,.48),t.secondary);c.position.set(0,.22,2.2),i.add(c),Bh(i,1.32,.36,2.31,e,t.accent),kh(i,.56,.72,1.38,.16,e,t.secondary),Qe(i,1,.38,1.38,.43,.075,t.primary,1),Qe(i,-1,.38,1.38,.43,.075,t.primary,-1),Qe(i,1.03,.41,-1.36,.47,.088,t.primary,1),Qe(i,-1.03,.41,-1.36,.47,.088,t.primary,-1);const h=new ot(.24,.4,1.48);for(const x of[-1,1]){const v=new U(h,t.primary);v.position.set(x*.99,.58,-1.32),v.rotation.z=x*-.16,v.castShadow=!0,i.add(v);const E=new U(new ot(.08,.2,.72),e);E.position.set(x*1.05,.48,-.35),i.add(E),Bo(i,x*.94,.92,.48,t.secondary,e,x);const w=new U(new ot(.06,.08,2),t.accent);w.position.set(x*1.07,.27,0),i.add(w)}const u=$i([[-1.48,.8],[-.78,1.19],[.24,1.18],[.95,.79]],1.56,.06,.06),d=new U(u,t.glass);d.castShadow=!0,i.add(d);const f=new U(new ot(1.36,.075,1.14),t.primary);f.position.set(0,1.21,-.26),f.castShadow=!0,i.add(f);for(const x of[-.21,.21]){const v=new U(new ot(.22,.025,1.5),t.stripe);v.position.set(x,.75,1.54),v.rotation.x=.15,i.add(v);const E=new U(new ot(.22,.025,1.14),t.stripe);E.position.set(x,1.255,-.26),i.add(E);const w=new U(new ot(.22,.025,.85),t.stripe);w.position.set(x,.905,-1.78),w.rotation.x=-.05,i.add(w)}const m=new U(new ot(2.14,.065,.42),t.secondary);m.position.set(0,1.15,-2.06),m.rotation.x=.12,m.castShadow=!0,i.add(m);for(const x of[-1,1]){const v=new U(new ot(.06,.36,.2),e);v.position.set(x*.56,.98,-2.02),i.add(v);const E=new U(new ot(.05,.24,.52),t.accent);E.position.set(x*1.07,1.15,-2.06),i.add(E)}const _=new U(new ot(1.88,.2,.26),e);_.position.set(0,.28,-2.28),i.add(_);for(const x of[-.55,-.18,.18,.55]){const v=new U(new ot(.04,.18,.24),t.accent);v.position.set(x,.26,-2.38),i.add(v)}Oo(i,.28,-2.42,t.brakeLight,s);const g=new U(new ot(1.92,.1,.1),t.brakeLight);g.position.set(0,.68,-2.32),i.add(g),s.push(g);for(const x of[-1,1]){const v=new U(new ot(.46,.11,.18),t.headlight);v.position.set(x*.72,.54,2.24),v.rotation.y=x*-.16,i.add(v)}const p=[[-.52,.29,-2.42],[-.36,.29,-2.42],[.36,.29,-2.42],[.52,.29,-2.42]],S=new $t(.058,.068,.24,10);S.rotateX(Math.PI/2);for(const[x,v,E]of p){const w=new U(S,n);w.position.set(x,v,E+.08),i.add(w)}return{wheelPositions:[{x:1.03,y:.38,z:1.38,r:.38,w:.3,front:!0},{x:-1.03,y:.38,z:1.38,r:.38,w:.3,front:!0},{x:1.06,y:.41,z:-1.36,r:.41,w:.36,front:!1},{x:-1.06,y:.41,z:-1.36,r:.41,w:.36,front:!1}],exhaustCoords:[[-.44,.29,-2.44],[.44,.29,-2.44]],headlightCoords:[[.72,.54,2.3],[-.72,.54,2.3]],flameScale:1,brakeLights:s,shadowScale:[2.85,5.4]}}function w_(i,t,e,n){const s=[],r=$i([[-2.12,.22],[-2.14,.72],[-1.92,.86],[-1.08,.86],[.58,.82],[1.82,.68],[2.16,.5],[2.16,.22],[-2.12,.22]],1.94,.07,.07),a=new U(r,t.primary);a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new U(new ot(2.12,.14,4.32),e);o.position.set(0,.18,.02),i.add(o);const l=new U(new ot(2.24,.07,.55),t.secondary);l.position.set(0,.18,2.12),i.add(l);const c=new U(new ot(.92,.05,.62),e);c.position.set(0,.77,1.28),c.rotation.x=.12,i.add(c),Qe(i,.96,.37,1.24,.42,.082,t.secondary,1),Qe(i,-.96,.37,1.24,.42,.082,t.secondary,-1),Qe(i,.99,.39,-1.26,.45,.09,t.secondary,1),Qe(i,-.99,.39,-1.26,.45,.09,t.secondary,-1);for(const v of[-1,1]){const E=new U(new ot(.22,.045,.34),t.accent);E.position.set(v*1.07,.34,1.98),E.rotation.z=v*.28,i.add(E);const w=new U(new ot(.1,.1,1.62),t.stripe);w.position.set(v*1.03,.26,-.02),i.add(w),Bo(i,v*.91,.91,.48,t.accent,e,v)}const h=$i([[-1.38,.84],[-.58,1.22],[.34,1.21],[.88,.8]],1.54,.05,.05),u=new U(h,t.glass);u.castShadow=!0,i.add(u);const d=new U(new ot(1.38,.08,1.02),t.secondary);d.position.set(0,1.24,-.14),d.castShadow=!0,i.add(d);const f=new U(new ot(.32,.03,3.85),t.stripe);f.position.set(.38,.865,-.1),f.visible=!1,i.add(f);const m=new U(new ot(.36,.028,1.32),t.stripe);m.position.set(.38,.77,1.34),m.rotation.x=.12,i.add(m);const _=new U(new ot(.36,.028,1.02),t.stripe);_.position.set(.38,1.29,-.14),i.add(_);const g=new U(new ot(1.88,.14,.24),t.accent);g.position.set(0,.9,-2.02),g.rotation.x=-.38,i.add(g);const p=new U(new ot(2.18,.07,.38),t.secondary);p.position.set(0,1.32,-1.96),p.rotation.x=.14,p.castShadow=!0,i.add(p);for(const v of[-1,1]){const E=new U(new ot(.055,.5,.22),e);E.position.set(v*.62,1.07,-1.94),i.add(E);const w=new U(new ot(.05,.3,.5),t.accent);w.position.set(v*1.09,1.32,-1.96),i.add(w)}for(const v of[-.66,-.38,.38,.66]){const E=new U(new ot(.22,.14,.1),t.brakeLight);E.position.set(v,.66,-2.16),i.add(E),s.push(E)}for(const v of[-1,1]){const E=new U(new ot(.5,.13,.14),t.headlight);E.position.set(v*.64,.56,2.13),i.add(E)}Bh(i,1.18,.34,2.16,e,t.accent),Oo(i,.26,-2.18,t.brakeLight,s);const S=[[-.58,.28,-2.28],[.58,.28,-2.28]],x=new $t(.085,.092,.28,12);x.rotateX(Math.PI/2);for(const[v,E,w]of S){const C=new U(x,n);C.position.set(v,E,w+.08),C.rotation.y=v<0?-.14:.14,i.add(C)}return{wheelPositions:[{x:1,y:.37,z:1.24,r:.37,w:.3,front:!0},{x:-1,y:.37,z:1.24,r:.37,w:.3,front:!0},{x:1.03,y:.39,z:-1.26,r:.39,w:.34,front:!1},{x:-1.03,y:.39,z:-1.26,r:.39,w:.34,front:!1}],exhaustCoords:S,headlightCoords:[[.64,.56,2.18],[-.64,.56,2.18]],flameScale:1.05,brakeLights:s,shadowScale:[2.75,5.05]}}function T_(i,t,e,n){const s=[],r=$i([[-2.42,.24],[-2.46,.54],[-2.14,.72],[-.95,.76],[.52,.68],[1.92,.44],[2.48,.28],[2.44,.18],[-2.38,.18]],2.18,.08,.08),a=new U(r,t.primary);a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new U(new ot(2.34,.1,4.9),e);o.position.set(0,.17,0),i.add(o),Qe(i,1.02,.37,1.48,.43,.08,t.primary,1),Qe(i,-1.02,.37,1.48,.43,.08,t.primary,-1),Qe(i,1.09,.43,-1.44,.49,.095,t.secondary,1),Qe(i,-1.09,.43,-1.44,.49,.095,t.secondary,-1),kh(i,.48,.56,1.56,.22,e,t.accent),Oo(i,.26,-2.54,t.brakeLight,s);for(const p of[-1,1]){const S=new U(new ot(.4,.34,2.05),t.secondary);S.position.set(p*.99,.46,-.58),S.rotation.z=p*-.2,S.castShadow=!0,i.add(S);const x=new U(new ot(.08,.16,1.5),t.accent);x.position.set(p*1.18,.32,-.18),i.add(x);const v=new U(new ot(.14,.28,.58),e);v.position.set(p*1.04,.54,-.45),i.add(v),Bo(i,p*.95,.78,.62,t.secondary,e,p);const E=new U(new ot(.16,.03,1.68),t.stripe);E.position.set(p*.42,.62,1.45),E.rotation.x=.17,E.rotation.y=p*.08,i.add(E)}const l=$i([[-1.35,.72],[-.55,1.04],[.35,1],[1.22,.6]],1.34,.06,.06),c=new U(l,t.glass);c.castShadow=!0,i.add(c);const h=new U(new ot(.08,.34,1.58),t.secondary);h.position.set(0,.92,-1.48),h.rotation.x=-.09,i.add(h);const u=new U(new ot(.1,.04,1.55),t.accent);u.position.set(0,1.08,-1.48),u.rotation.x=-.09,i.add(u);const d=new U(new ot(2.38,.06,.38),t.secondary);d.position.set(0,1.02,-2.26),d.rotation.x=.09,d.castShadow=!0,i.add(d);const f=new U(new ot(2.42,.06,.32),t.primary);f.position.set(0,1.24,-2.38),f.rotation.x=.2,f.castShadow=!0,i.add(f);for(const p of[-1,1]){const S=new U(new ot(.06,.56,.62),t.accent);S.position.set(p*1.2,1.04,-2.28),i.add(S);const x=new U(new ot(.06,.36,.26),e);x.position.set(p*.44,.84,-2.22),i.add(x)}const m=new U(new ot(2.14,.24,.3),e);m.position.set(0,.26,-2.42),i.add(m);for(const p of[-.78,-.52,-.26,.26,.52,.78]){const S=new U(new ot(.045,.22,.32),t.accent);S.position.set(p,.26,-2.5),i.add(S)}for(const p of[-1,1]){const S=new U(new ot(.76,.08,.1),t.brakeLight);S.position.set(p*.68,.6,-2.45),S.rotation.z=p*-.09,i.add(S),s.push(S)}for(const p of[-1,1]){const S=new U(new ot(.58,.075,.22),t.headlight);S.position.set(p*.78,.44,2.34),S.rotation.y=p*-.28,i.add(S)}const _=[[-.22,.42,-2.5],[0,.46,-2.52],[.22,.42,-2.5]],g=new $t(.064,.072,.26,10);g.rotateX(Math.PI/2);for(const[p,S,x]of _){const v=new U(g,n);v.position.set(p,S,x+.08),i.add(v)}return{wheelPositions:[{x:1.07,y:.37,z:1.48,r:.37,w:.32,front:!0},{x:-1.07,y:.37,z:1.48,r:.37,w:.32,front:!0},{x:1.14,y:.43,z:-1.44,r:.43,w:.44,front:!1},{x:-1.14,y:.43,z:-1.44,r:.43,w:.44,front:!1}],exhaustCoords:_,headlightCoords:[[.78,.44,2.42],[-.78,.44,2.42]],flameScale:1.22,brakeLights:s,shadowScale:[3,5.75]}}function fo(i,t,e){const s=qi[i].bodyStyle,r=e?.isPlayer??!1,a=new Kt;a.name=`car-${i}`;const o=new Kt;o.name="bodyGroup",a.add(o);const{mats:l,darkTrim:c,tire:h,chrome:u,shadow:d,underglow:f}=S_(t,e?.rivalAccent);let m;s==="coupe"?m=w_(o,l,c,u):s==="hyper"?m=T_(o,l,c,u):m=b_(o,l,c,u);const _=new Ve(m.shadowScale[0],m.shadowScale[1]);_.rotateX(-Math.PI/2);const g=new U(_,d);g.position.y=.03,a.add(g);let p=null;if(r){const J=new Ve(m.shadowScale[0]*.72,m.shadowScale[1]*.74);J.rotateX(-Math.PI/2),p=new U(J,f),p.position.y=.04,a.add(p)}const S=[],x=[],v=[];for(const J of m.wheelPositions){const pt=J.x>0,{pivot:At,spin:Nt}=x_(J.r,J.w,h,l.rim,l.accent,J.front,pt);At.position.set(J.x,J.y,J.z),a.add(At),S.push(Nt),v.push(J.r),J.front&&x.push(At)}const E=[],w=[];for(const[J,pt,At]of m.exhaustCoords){const Nt=new xe;Nt.position.set(J,pt,At),o.add(Nt),E.push(Nt);const Z=M_(l.nitroOuter,l.nitroInner,m.flameScale);Nt.add(Z),w.push(Z)}const C=[];for(const[J,pt,At]of m.headlightCoords){const Nt=y_("#fff4cc",r?4.8:3.2,r?.76:.56);Nt.position.set(J,pt,At),o.add(Nt),C.push(Nt)}const R=m.wheelPositions[2].z-.16,y=m.wheelPositions[2].x,M=Ac(l.sparkMat,1);M.group.position.set(y,.08,R),a.add(M.group);const L=Ac(l.sparkMat,-1);L.group.position.set(-y,.08,R),a.add(L.group);let F=0,N=0,k=0,W=0,z=0;const Y=J=>{const pt=Math.min(.05,Math.max(.001,J.dt??.016)),At=J.speed??0,Nt=Math.max(1,J.maxSpeed??78),Z=J.steer??0,ht=J.throttle??0,St=J.brake??0,ut=!!J.isDrifting,Tt=J.driftDir??0,Vt=J.driftCharge??0,Et=!!J.nitroActive,rt=!!J.isAirborne,B=J.invulnTimer??0,I=J.elapsed??0,b=Math.min(1.6,Math.abs(At)/Nt),st=v[0]||.38;z+=At/st*pt;for(const V of S)V.rotation.x=z;const Q=-Z*.42;W+=(Q-W)*Math.min(1,pt*14);for(const V of x)V.rotation.y=W;const et=-(ut?Tt*.85+Z*.3:Z)*(.045+b*.055),Rt=Et?-.055:St>.1?.048*St:ht>.1?-.028*ht:0,at=rt?.06:Math.sin(I*(12+b*18))*.008*b,P=Math.min(1,pt*10);if(F+=(et-F)*P,N+=(Rt-N)*P,k+=(at-k)*P,o.rotation.z=F,o.rotation.x=N,o.position.y=k,rt?(d.opacity=.35,g.scale.setScalar(1.18)):(d.opacity=.86,g.scale.setScalar(1)),l.brakeLight.emissiveIntensity=St>.1?3.8:Et?2.1:1.2,Et){const V=.92+Math.sin(I*58)*.24+Math.cos(I*37)*.14;for(const K of w)K.visible=!0,K.scale.set(.95+(V-.9)*.35,.95+(V-.9)*.35,V*1.45)}else if(ht>.3&&At>Nt*.88){const V=Math.sin(I*44)>.55;for(const K of w)K.visible=V,K.scale.set(.55,.55,.48)}else for(const V of w)V.visible=!1;const T=ut&&!rt&&Math.abs(At)>14;if(M.group.visible=T,L.group.visible=T,T){Vt>=1.25?l.sparkMat.color.set("#5cf2ff"):Vt>=.55?l.sparkMat.color.set("#ff9933"):l.sparkMat.color.set("#ffe46b");const V=K=>{for(let nt=0;nt<K.shards.length;nt++){const tt=(I*18+K.phases[nt])%1,Lt=K.shards[nt],_t=.65+(1-tt)*1.25;Lt.scale.set(_t,_t,.8+tt*1.8),Lt.position.z=-.15-tt*(.8+Vt*.6),Lt.position.y=.04+Math.sin(tt*Math.PI)*.24}};V(M),V(L)}if(B>0){const V=Math.floor(B*14)%2===0;o.visible=V}else o.visible=!0;p&&(f.opacity=Et?.36:ut?.26:.14)},X=J=>{l.primary.color.set(J.primary),l.primary.metalness=J.metallic,l.primary.roughness=J.roughness,l.secondary.color.set(J.secondary),l.secondary.metalness=Math.min(.65,J.metallic+.08),l.secondary.roughness=Math.max(.18,J.roughness+.04),l.accent.color.set(J.accent),l.accent.emissive.set(J.accent),l.stripe.color.set(J.stripe),l.rim.color.set(J.rim),l.glass.color.set(J.glass),f.color.set(J.accent)},lt=()=>{const J=new Set,pt=new Set;a.traverse(At=>{if(At instanceof U){At.geometry&&!J.has(At.geometry)&&(J.add(At.geometry),At.geometry.dispose());const Nt=At.material;if(Array.isArray(Nt))for(const Z of Nt)pt.has(Z)||(pt.add(Z),Z.dispose());else Nt&&!pt.has(Nt)&&(pt.add(Nt),Nt===d&&d.map&&d.map.dispose(),Nt.dispose())}})};return{root:a,bodyGroup:o,wheels:S,frontWheelPivots:x,nitroFlames:w,brakeLights:m.brakeLights,driftSparksLeft:M.group,driftSparksRight:L.group,exhaustAnchors:E,headlightCones:C,updateVisuals:Y,applyPaint:X,dispose:lt}}const po=new WeakMap;function E_(i){let t=po.get(i);return t||(t={driftTurboTimer:0,driftTurboStrength:0,airTime:0,lateralVel:0,wrongWayTimer:0,prevNitroActive:!1,prevWrongWay:!1,boostCooldowns:new WeakMap,rampCooldowns:new WeakMap,hazardCooldowns:new WeakMap,coinOrigins:new WeakMap},po.set(i,t)),t}function Cc(i,t){return t<=0?0:(i%t+t)%t}function os(i,t,e){let n=t-i;const s=e*.5;for(;n>s;)n-=e;for(;n<-s;)n+=e;return n}function A_(i){const t=Jt.speedTierThresholds;let e=0;for(let n=1;n<t.length;n++)i>=t[n]&&(e=n);return e}function De(i,t,e){return i<t?t:i>e?e:i}function Rc(i,t){const e=t.sampleAtDistance(0),s={distance:0,lateral:0,speed:0,heading:Math.atan2(e.tangent.x,e.tangent.z),slipAngle:0,verticalPos:0,verticalVel:0,isAirborne:!1,isDrifting:!1,driftDir:0,driftCharge:0,nitro:i.nitroCapacity*.55,maxNitro:i.nitroCapacity,nitroActive:!1,hull:i.hullMax,maxHull:i.hullMax,invulnTimer:0,coinsRun:0,combo:1,comboTimer:0,speedTier:0,lap:1,totalLaps:t.meta.laps,checkpointIndex:0,checkpointTimer:t.meta.initialCheckpointTime,rank:Jt.rivalCount+1,raceTime:0,bestLapTime:null,currentLapStart:0,wrongWay:!1,finished:!1,finishReason:null,finishTime:null,distanceTraveled:0};return po.set(s,{driftTurboTimer:0,driftTurboStrength:0,airTime:0,lateralVel:0,wrongWayTimer:0,prevNitroActive:!1,prevWrongWay:!1,boostCooldowns:new WeakMap,rampCooldowns:new WeakMap,hazardCooldowns:new WeakMap,coinOrigins:new WeakMap}),s}function C_(i,t,e,n,s,r){const a=De(s,.001,.05),o=n.totalLength,l=E_(i),c=[],h=[],u=[],d=[],f=[];let m=!1,_=0;i.maxNitro=e.nitroCapacity,i.maxHull=e.hullMax,i.nitro>i.maxNitro&&(i.nitro=i.maxNitro);const g=new D,p=new D(0,0,1),S=(B=n.sampleAtDistance(i.distance))=>(g.copy(B.position).addScaledVector(B.binormal,i.lateral).addScaledVector(B.normal,i.verticalPos),p.copy(B.tangent).normalize(),i.heading=Math.atan2(B.tangent.x,B.tangent.z),B);if(i.finished)return i.speed*=Math.max(0,1-a*1.9),i.isDrifting=!1,i.nitroActive=!1,i.slipAngle*=Math.max(0,1-a*5),i.distance=Cc(i.distance+i.speed*a,o),i.isAirborne&&(i.verticalVel-=Jt.gravity*a,i.verticalPos+=i.verticalVel*a,i.verticalPos<=0&&(i.verticalPos=0,i.verticalVel=0,i.isAirborne=!1)),S(),{events:c,coinPickups:h,hitHazards:u,hitBoostPads:d,hitRamps:f,crashed:!1,coinsSpilled:0,worldPos:g,speedKmh:Math.abs(i.speed)*Jt.speedToKmh,forwardDir:p};i.raceTime+=a,i.checkpointTimer=Math.max(0,i.checkpointTimer-a),i.invulnTimer>0&&(i.invulnTimer=Math.max(0,i.invulnTimer-a)),i.comboTimer>0&&(i.comboTimer=Math.max(0,i.comboTimer-a),i.comboTimer<=0&&(i.combo=1)),l.driftTurboTimer>0&&(l.driftTurboTimer=Math.max(0,l.driftTurboTimer-a),l.driftTurboTimer<=0&&(l.driftTurboStrength=0));const x=i.distance,v=n.sampleAtDistance(i.distance),E=v.width*.5,w=De(t.steer,-1,1),C=De(t.throttle,0,1),R=De(t.brake,0,1);i.speedTier=A_(i.coinsRun);const y=1+i.speedTier*Jt.speedTierBonus,M=t.nitro&&i.nitro>1.2&&!i.wrongWay;if(i.nitroActive=M,i.nitroActive){const B=i.maxNitro/Math.max(1.2,e.nitroDuration);i.nitro=Math.max(0,i.nitro-B*a),l.prevNitroActive||c.push({type:"nitro-start",intensity:1})}l.prevNitroActive=i.nitroActive;const L=Math.abs(i.lateral)-E,F=!i.isAirborne&&L>.65,N=!i.isAirborne&&i.speed>20;if(t.drift&&N)if(!i.isDrifting)Math.abs(w)>.1&&(i.isDrifting=!0,i.driftDir=Math.sign(w),i.driftCharge=0);else{const B=w*i.driftDir>0?1.28:w*i.driftDir<-.2?.62:.92,I=De(i.speed/Math.max(1,e.topSpeed),.55,1.2),b=.85+(e.driftGrip-.85)*1.15;i.driftCharge=Math.min(2,i.driftCharge+a*B*I*b)}else i.isDrifting&&(i.driftCharge>=Jt.driftChargeTier2?(l.driftTurboTimer=Jt.driftTurboDurationTier2,l.driftTurboStrength=Jt.driftTurboBoostTier2,i.speed=Math.max(i.speed,i.speed+10),i.nitro=Math.min(i.maxNitro,i.nitro+18),c.push({type:"drift-turbo",label:"SUPER DRIFT",value:2,intensity:1})):i.driftCharge>=Jt.driftChargeTier1&&(l.driftTurboTimer=Jt.driftTurboDurationTier1,l.driftTurboStrength=Jt.driftTurboBoostTier1,i.speed=Math.max(i.speed,i.speed+6),i.nitro=Math.min(i.maxNitro,i.nitro+9),c.push({type:"drift-turbo",label:"DRIFT BOOST",value:1,intensity:.65})),i.isDrifting=!1,i.driftDir=0,i.driftCharge=0);let k=e.topSpeed*y;if(i.nitroActive&&(k+=e.nitroPower),l.driftTurboTimer>0&&(k+=l.driftTurboStrength*.82),F&&(k*=Math.max(Jt.offroadSpeedCapRatio,1-L*.14)),i.isDrifting&&(k*=.96),i.nitroActive){const B=e.acceleration*1.95+l.driftTurboStrength*1.2;i.speed+=B*a}else if(C>.01){const B=i.speed<28?1.48:i.speed<50?1.18:1,I=(e.acceleration*B+l.driftTurboStrength*.95)*C;i.speed<k?i.speed=Math.min(k+18,i.speed+I*a):i.speed-=(i.speed-k)*Math.min(1,a*1.65)}else if(R>.01)i.speed>.5?i.speed=Math.max(-14,i.speed-56*R*a):i.speed=Math.max(-16,i.speed-22*R*a);else{const B=i.isAirborne?.25:F?2.4:.78;i.speed*=Math.max(0,1-B*a),Math.abs(i.speed)<.05&&(i.speed=0)}R>.01&&C>.01&&i.speed>0&&(i.speed=Math.max(0,i.speed-24*R*a));const W=e.topSpeed*y+e.nitroPower+26;i.speed=De(i.speed,-16,W);const z=De(Math.abs(i.speed)/Math.max(1,e.topSpeed),0,1.35),Y=(.38+.62*Math.min(1,z*1.2))*(i.isAirborne?.42:1),X=11.4*e.handling*Y;let lt=0,J=0;i.isDrifting?(lt=(i.driftDir*.72+w*.68)*X*.92*De(e.driftGrip,.8,1.2),J=i.driftDir*(.28+De(i.driftCharge,0,1.4)*.1)+w*.14):(lt=w*X,J=w*.08*z);const pt=De(-v.curvature*i.speed*i.speed*.016,-9,9),At=Math.abs(w)<.08?.45:.65,Nt=i.isAirborne?0:pt*At,Z=i.isAirborne?2.2:i.isDrifting?6.8:9.5;l.lateralVel+=(lt-l.lateralVel)*Math.min(1,a*Z),i.lateral+=(l.lateralVel+Nt)*a,i.slipAngle+=(J-i.slipAngle)*Math.min(1,a*(i.isDrifting?8:10));const ht=E+1.85,St=B=>{if(i.invulnTimer>0)return!1;i.hull=Math.max(0,i.hull-1);const I=Math.min(i.coinsRun,Jt.crashCoinSpillCount);return i.coinsRun-=I,_+=I,i.combo=1,i.comboTimer=0,i.speed*=.62,i.invulnTimer=Jt.invulnDuration,l.driftTurboTimer=0,l.driftTurboStrength=0,i.isDrifting=!1,i.driftCharge=0,m=!0,c.push({type:"crash",label:I>0?`-${I} COINS`:"IMPACT",value:I,intensity:1,worldPos:B}),i.hull<=0&&(i.finished=!0,i.finishReason="wrecked",i.finishTime=i.raceTime),!0};if(Math.abs(i.lateral)>ht){const B=Math.sign(i.lateral),I=Math.abs(l.lateralVel);i.lateral=B*ht,l.lateralVel=-B*Math.max(3,I*.35),I>22&&i.speed>58&&!i.isDrifting&&i.invulnTimer<=0?(S(v),St({x:g.x,y:g.y,z:g.z})):i.speed*=Math.max(.84,1-a*2.2)}const ut=Math.cos(De(i.slipAngle,-.45,.45)*.55),Tt=i.speed*ut*a;i.distance=Cc(i.distance+Tt,o),Tt>0&&(i.distanceTraveled+=Tt),i.isAirborne&&(l.airTime+=a,i.verticalVel-=Jt.gravity*a,i.verticalPos+=i.verticalVel*a,i.verticalPos<=0&&(i.verticalPos=0,i.verticalVel=0,i.isAirborne=!1,l.airTime>=Jt.bigAirMinDuration&&(i.nitro=Math.min(i.maxNitro,i.nitro+Jt.bigAirNitroGain),i.coinsRun+=Jt.bigAirCoinBonus,i.speed=Math.min(W,i.speed+8),c.push({type:"big-air",label:"BIG AIR",value:Jt.bigAirCoinBonus,intensity:De(l.airTime/1.1,.6,1)})),l.airTime=0)),S();const Vt=i.speed<-3.5;Vt?(l.wrongWayTimer+=a,i.wrongWay=!0,(!l.prevWrongWay||l.wrongWayTimer>1.8)&&(l.wrongWayTimer=0,c.push({type:"wrong-way",label:"WRONG WAY"}))):(i.wrongWay=!1,l.wrongWayTimer=0),l.prevWrongWay=Vt;const Et=Math.max(3.4,e.magnetRadius),rt=Math.max(2.9,Et*.68);for(let B=0;B<n.coins.length;B++){const I=n.coins[B];if(I.collected)continue;const b=os(i.distance,I.distance,o);if(Math.abs(b)>Et+2)continue;const st=i.lateral-I.lateral,Q=I.height-.55,mt=i.verticalPos-Q,et=Math.sqrt(b*b+st*st+mt*mt*.45);if(et<=rt){const Rt=l.coinOrigins.get(I);Rt&&(I.mesh.position.copy(Rt),l.coinOrigins.delete(I)),I.collected=!0,I.respawnTimer=14,I.mesh.visible=!1,i.combo=Math.min(Jt.maxCombo,i.combo+1),i.comboTimer=Jt.comboDuration;const at=Math.round(I.value*(1+(i.combo-1)*.1));i.coinsRun+=at,i.nitro=Math.min(i.maxNitro,i.nitro+5.5),h.push(I),c.push({type:"coin",value:at,intensity:De(i.combo/Jt.maxCombo,.25,1),worldPos:{x:g.x,y:g.y+.8,z:g.z}})}else if(et<=Et){l.coinOrigins.has(I)||l.coinOrigins.set(I,I.mesh.position.clone());const Rt=De(Jt.magnetPullSpeed*a/Math.max(.5,et),0,.55);I.mesh.position.lerp(g,Rt)}}for(let B=0;B<n.boostPads.length;B++){const I=n.boostPads[B],b=l.boostCooldowns.get(I)??0;if(b>0){l.boostCooldowns.set(I,Math.max(0,b-a));continue}if(i.isAirborne)continue;const st=Math.abs(os(i.distance,I.distance,o)),Q=Math.abs(i.lateral-I.lateral);st<=I.length*.5+1.1&&Q<=I.width*.5+.9&&(l.boostCooldowns.set(I,.85),I.cooldown=.85,i.speed=Math.min(W,Math.max(i.speed+11,e.topSpeed*y+I.boostSpeed)),i.nitro=Math.min(i.maxNitro,i.nitro+I.nitroGain),l.driftTurboTimer=Math.max(l.driftTurboTimer,.65),l.driftTurboStrength=Math.max(l.driftTurboStrength,I.boostSpeed*.65),d.push(I),c.push({type:"boost-pad",label:"BOOST!",value:I.nitroGain,intensity:.95}))}for(let B=0;B<n.ramps.length;B++){const I=n.ramps[B],b=l.rampCooldowns.get(I)??0;if(b>0){l.rampCooldowns.set(I,Math.max(0,b-a));continue}if(i.isAirborne)continue;const st=Math.abs(os(i.distance,I.distance,o)),Q=Math.abs(i.lateral-I.lateral);if(st<=I.length*.5+1&&Q<=I.width*.5+.95&&i.speed>18){l.rampCooldowns.set(I,1),i.isAirborne=!0,l.airTime=0,i.verticalPos=Math.max(i.verticalPos,.45);const mt=De(i.speed/65,.75,1.35);i.verticalVel=Math.max(14.5,I.launchSpeed*.4*mt),i.speed=Math.min(W,i.speed+5),i.isDrifting=!1,i.driftCharge=0,f.push(I)}}if(!i.isAirborne&&!i.finished)for(let B=0;B<n.hazards.length;B++){const I=n.hazards[B],b=l.hazardCooldowns.get(I)??0;if(b>0){l.hazardCooldowns.set(I,Math.max(0,b-a));continue}I.hit||Math.abs(os(i.distance,I.distance,o))>I.radius+2.2||Math.abs(i.lateral-I.lateral)>I.radius+1.15||i.verticalPos>I.height+.25||(l.hazardCooldowns.set(I,2.2),I.hit=!0,I.hitTimer=2.4,u.push(I),I.kind==="cone"?(i.speed*=.93,I.mesh.visible=!1):(I.mesh.visible=!1,St({x:g.x,y:g.y+.5,z:g.z})))}if(Tt>0&&!i.finished){const B=Math.max(n.meta.initialCheckpointTime+6,n.meta.checkpointTimeBonus*2.5);for(let I=0;I<n.checkpoints.length;I++){const b=n.checkpoints[I];if(b.triggered)continue;const st=os(x,b.distance,o);st>=0&&st<=Tt+.8&&(b.triggered=!0,i.checkpointIndex=b.index+1,i.checkpointTimer=Math.min(B,i.checkpointTimer+b.timeBonus),c.push({type:"checkpoint",label:`+${Math.round(b.timeBonus)}s`,value:b.timeBonus,intensity:.75}))}}if(Tt>0&&x>o*.75&&i.distance<o*.25&&!i.finished){const B=i.raceTime-i.currentLapStart;if(B>5){(i.bestLapTime===null||B<i.bestLapTime)&&(i.bestLapTime=B),i.currentLapStart=i.raceTime,i.lap+=1,i.checkpointIndex=0;for(const I of n.checkpoints)I.triggered=!1;i.lap>i.totalLaps?(i.lap=i.totalLaps,i.finished=!0,i.finishReason="finished",i.finishTime=i.raceTime):i.lap===i.totalLaps?c.push({type:"final-lap",label:"FINAL LAP",value:i.lap,intensity:1}):c.push({type:"lap",label:`LAP ${i.lap}`,value:i.lap,intensity:.85})}}return!i.finished&&i.checkpointTimer<=0&&(i.checkpointTimer=0,i.finished=!0,i.finishReason="timeout",i.finishTime=i.raceTime),{events:c,coinPickups:h,hitHazards:u,hitBoostPads:d,hitRamps:f,crashed:m,coinsSpilled:_,worldPos:g,speedKmh:Math.max(0,Math.abs(i.speed))*Jt.speedToKmh,forwardDir:p}}const zo=new WeakMap,va=new D;function R_(i){switch(i){case"coupe":return"apex-coupe";case"hyper":return"hyperion-v12";default:return"solaris-gt"}}function Oh(i,t){return t<=0?0:(i%t+t)%t}function fr(i,t,e){let n=t-i;const s=e*.5;for(;n>s;)n-=e;for(;n<-s;)n+=e;return n}function Oe(i,t,e){return i<t?t:i>e?e:i}function zh(i,t,e=0){const n=t.sampleAtDistance(i.distance);va.copy(n.position).addScaledVector(n.binormal,i.lateral),i.carMesh.position.copy(va);const s=Math.atan2(n.tangent.x,n.tangent.z);i.carMesh.rotation.order="YXZ",i.carMesh.rotation.y=s-e;const r=Math.hypot(n.tangent.x,n.tangent.z)||1;return i.carMesh.rotation.x=-Math.atan2(n.tangent.y,r),i.carMesh.rotation.z=n.bank,va}function P_(i,t){const e=[],n=new Map;for(let s=0;s<i.length;s++){const r=i[s],a=R_(r.bodyStyle),o={id:`rival-${r.id}`,name:r.name,primary:r.color,secondary:r.secondaryColor,accent:r.accentColor,stripe:r.secondaryColor,rim:"#eef4ff",glass:"#142438",metallic:.42,roughness:.22,previewCss:r.color},l=fo(a,o,{isPlayer:!1,rivalAccent:r.accentColor});l.root.name=`rival-${r.id}`,n.set(r.id,l);const c=Math.floor((i.length-1-s)/2),h=s%2===0?-1:1,u=Oh(9+c*8.5+(h>0?2.5:0),t.totalLength),d=t.sampleAtDistance(u),f=Math.max(2.2,d.width*.5-2.6),m=Oe(h*3.1,-f,f),_={id:r.id,name:r.name,color:r.color,distance:u,lateral:m,speed:0,lap:1,progress:u,rank:s+1,carMesh:l.root,hitCooldown:0,laneTarget:m,aggression:r.aggression};zo.set(_,{rig:l,baseSpeedFactor:r.baseSpeedFactor,lateralVel:0,steerVisual:0,nitroTimer:0,nitroCooldown:4+s*1.9,laneDecisionTimer:.4+s%4*.25,bobPhase:s*1.37}),zh(_,t),e.push(_)}return{rivals:e,rigs:n}}function L_(i,t,e,n,s){const r=Oe(n,.001,.05),a=e.totalLength,o=[],l=(t.lap-1)*a+t.distance,c=76;for(let h=0;h<i.length;h++){const u=i[h],d=zo.get(u);if(!d)continue;u.hitCooldown>0&&(u.hitCooldown=Math.max(0,u.hitCooldown-r));const f=u.distance,m=e.sampleAtDistance(u.distance),_=Math.max(2.2,m.width*.5-2.4);if(d.laneDecisionTimer-=r,d.laneDecisionTimer<=0){d.laneDecisionTimer=.45+(1-u.aggression)*.45;let k=Math.sin(s*.35+d.bobPhase)*(_*.62);for(let W=0;W<e.hazards.length;W++){const z=e.hazards[W];if(z.hit)continue;const Y=fr(u.distance,z.distance,a);if(Y>4&&Y<42&&Math.abs(k-z.lateral)<z.radius+2.4){k=z.lateral>0?Math.max(-_,z.lateral-4.4):Math.min(_,z.lateral+4.4);break}}for(let W=0;W<i.length;W++){if(h===W)continue;const z=i[W],Y=fr(u.distance,z.distance,a);Y>3&&Y<18&&Math.abs(k-z.lateral)<2.8&&(k=z.lateral>0?Math.max(-_,z.lateral-3.6):Math.min(_,z.lateral+3.6))}u.laneTarget=Oe(k,-_,_)}const p=(u.lap-1)*a+u.distance-l;let S=1;p>110?S=Oe(1-(p-110)/280*.11,.89,1):p<-85&&(S=Oe(1+(-p-85)/260*.12,1,1.12));const x=Math.abs(m.curvature),v=Oe(1-x*12.5,.72,1);d.nitroCooldown-=r,d.nitroTimer>0?d.nitroTimer=Math.max(0,d.nitroTimer-r):d.nitroCooldown<=0&&x<.012&&!t.finished&&(d.nitroTimer=1.1+u.aggression*.7,d.nitroCooldown=8.5+(1-u.aggression)*5);const E=d.nitroTimer>0?11.5:0,w=c*d.baseSpeedFactor*S*v+E,C=u.speed,R=w>u.speed?26+u.aggression*8:34,y=w-u.speed;u.speed+=Oe(y,-R*r,R*r);const M=u.laneTarget-u.lateral,L=Oe(M*2.8,-8.5,8.5);d.lateralVel+=(L-d.lateralVel)*Math.min(1,r*6),u.lateral=Oe(u.lateral+d.lateralVel*r,-_,_),u.distance=Oh(u.distance+u.speed*r,a),f>a*.75&&u.distance<a*.25&&(u.lap+=1),u.progress=(u.lap-1)*a+u.distance;for(let k=h+1;k<i.length;k++){const W=i[k],z=fr(u.distance,W.distance,a),Y=u.lateral-W.lateral;if(Math.abs(z)<4.8&&Math.abs(Y)<2.55){const X=Y>=0?1:-1,lt=(2.55-Math.abs(Y))*.5;u.lateral=Oe(u.lateral+X*lt,-_,_),W.lateral=Oe(W.lateral-X*lt,-_,_)}}if(!t.isAirborne&&u.hitCooldown<=0&&!t.finished){const k=fr(t.distance,u.distance,a),W=t.lateral-u.lateral;if(Math.abs(k)<4.4&&Math.abs(W)<2.38){u.hitCooldown=.45;const z=Math.abs(W)>.08?Math.sign(W):t.lateral>0?-1:1,Y=2.48-Math.abs(W)+.55,X=Math.abs(t.speed-u.speed)+Math.abs(d.lateralVel)*.5,lt=X>26&&t.speed>40&&t.invulnTimer<=0;t.lateral+=z*Y*.55,u.lateral=Oe(u.lateral-z*Y*.45,-_,_),k>.6&&t.speed>u.speed?(u.speed=Math.min(92,u.speed+4.5),t.speed*=.92):t.speed*=.96,o.push({rivalId:u.id,rivalName:u.name,pushLateral:z*Y,impactSpeed:X,hardHit:lt})}}const F=Oe(d.lateralVel/7.5+m.curvature*14,-1,1);d.steerVisual+=(F-d.steerVisual)*Math.min(1,r*10);const N=Oe(d.steerVisual*x*4.5,-.2,.2);zh(u,e,N),d.rig.updateVisuals({speed:u.speed,maxSpeed:c,steer:d.steerVisual,throttle:u.speed>=C-.1?1:0,brake:u.speed<C-.6?.85:0,isDrifting:x>.022&&u.speed>36,driftDir:Math.sign(d.steerVisual),driftCharge:x>.022?.7:0,nitroActive:d.nitroTimer>0,isAirborne:!1,invulnTimer:0,dt:r,elapsed:s})}return{collisions:o}}function Pc(i,t,e){const s=[{progress:(i.lap-1)*e+i.distance,assign:r=>{i.rank=r}}];for(let r=0;r<t.length;r++){const a=t[r];a.progress=(a.lap-1)*e+a.distance,s.push({progress:a.progress,assign:o=>{a.rank=o}})}s.sort((r,a)=>a.progress-r.progress);for(let r=0;r<s.length;r++)s[r].assign(r+1)}function D_(i){for(const t of i){const e=zo.get(t);e&&e.rig.dispose()}}class I_{element;canvas;ctx;lastPointsRef=null;lastPointsLen=0;cachedWidth=0;cachedHeight=0;cachedDpr=0;bounds=null;trackPath=null;startX=0;startY=0;constructor(){this.element=document.createElement("div"),this.element.className="sr-minimap-wrap sr-glass",this.canvas=document.createElement("canvas"),this.canvas.className="sr-minimap-canvas",this.element.appendChild(this.canvas);const t=this.canvas.getContext("2d");if(!t)throw new Error("Could not initialize 2D context for MinimapCanvas");this.ctx=t}render(t,e,n,s,r){const a=this.canvas.clientWidth||134,o=this.canvas.clientHeight||134,l=Math.min(window.devicePixelRatio||1,2);(a!==this.cachedWidth||o!==this.cachedHeight||l!==this.cachedDpr)&&(this.cachedWidth=a,this.cachedHeight=o,this.cachedDpr=l,this.canvas.width=Math.max(1,Math.round(a*l)),this.canvas.height=Math.max(1,Math.round(o*l)),this.lastPointsRef=null),(t!==this.lastPointsRef||t.length!==this.lastPointsLen||!this.bounds)&&(this.lastPointsRef=t,this.lastPointsLen=t.length,this.rebuildCache(t,a,o));const h=this.ctx;h.setTransform(l,0,0,l,0,0),h.clearRect(0,0,a,o);const u=this.bounds,d=this.trackPath;if(!u||!d||t.length<2)return;h.lineJoin="round",h.lineCap="round",h.strokeStyle="rgba(8, 18, 34, 0.78)",h.lineWidth=Math.max(7,Math.min(10,a*.068)),h.stroke(d),h.strokeStyle="rgba(255, 244, 214, 0.38)",h.lineWidth=Math.max(4,Math.min(6,a*.042)),h.stroke(d),h.strokeStyle="rgba(255, 255, 255, 0.72)",h.lineWidth=1.4,h.stroke(d),h.fillStyle="#ffd166",h.strokeStyle="#101d33",h.lineWidth=1.5,h.beginPath(),h.arc(this.startX,this.startY,3.4,0,Math.PI*2),h.fill(),h.stroke();for(let _=0;_<r.length;_++){const g=r[_],p=(g.x-u.minX)*u.scale+u.offsetX,S=(g.z-u.minZ)*u.scale+u.offsetY;h.fillStyle=g.color,h.strokeStyle="rgba(8, 18, 34, 0.9)",h.lineWidth=1.4,h.beginPath(),h.arc(p,S,3.3,0,Math.PI*2),h.fill(),h.stroke()}const f=(e-u.minX)*u.scale+u.offsetX,m=(n-u.minZ)*u.scale+u.offsetY;h.save(),h.translate(f,m),h.rotate(-s),h.fillStyle="rgba(255, 209, 102, 0.35)",h.beginPath(),h.arc(0,0,8.2,0,Math.PI*2),h.fill(),h.fillStyle="#ffffff",h.strokeStyle="#ff5d47",h.lineWidth=1.8,h.beginPath(),h.moveTo(0,6.6),h.lineTo(5,-4.4),h.lineTo(0,-1.8),h.lineTo(-5,-4.4),h.closePath(),h.fill(),h.stroke(),h.restore()}rebuildCache(t,e,n){if(t.length<2){this.bounds=null,this.trackPath=null;return}let s=1/0,r=-1/0,a=1/0,o=-1/0;for(let p=0;p<t.length;p++){const S=t[p];S.x<s&&(s=S.x),S.x>r&&(r=S.x),S.z<a&&(a=S.z),S.z>o&&(o=S.z)}const l=Math.max(1,r-s),c=Math.max(1,o-a),h=14,u=Math.max(10,e-h*2),d=Math.max(10,n-h*2),f=Math.min(u/l,d/c),m=(e-l*f)*.5,_=(n-c*f)*.5;this.bounds={minX:s,maxX:r,minZ:a,maxZ:o,scale:f,offsetX:m,offsetY:_};const g=new Path2D;for(let p=0;p<t.length;p++){const S=t[p],x=(S.x-s)*f+m,v=(S.z-a)*f+_;p===0?(g.moveTo(x,v),this.startX=x,this.startY=v):g.lineTo(x,v)}g.closePath(),this.trackPath=g}dispose(){this.trackPath=null,this.bounds=null,this.lastPointsRef=null,this.element.remove()}}const U_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffd166" stroke="#b86b00" stroke-width="1.8"/><circle cx="12" cy="12" r="6.8" fill="#ffe899" stroke="#e09a12" stroke-width="1.2"/><path d="M12 7.6l1.3 2.8 3 .4-2.2 2.1.6 3-2.7-1.5-2.7 1.5.6-3-2.2-2.1 3-.4z" fill="#d97706"/></svg>',Lc='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',N_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',F_='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5"/></svg>',k_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>',B_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',O_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',_a=2*Math.PI*18;function z_(i){const t=i%100;if(t>=11&&t<=13)return"TH";switch(i%10){case 1:return"ST";case 2:return"ND";case 3:return"RD";default:return"TH"}}function G_(i){const t=Math.max(0,i),e=Math.floor(t/60),n=Math.floor(t%60),s=Math.floor(t%1*100);return`${e}:${n.toString().padStart(2,"0")}.${s.toString().padStart(2,"0")}`}class V_{element;callbacks;minimap;speedFx;nitroLines;damageFlash;rankNumEl;rankSuffixEl;rankOfEl;lapValEl;timeEl;timerCardEl;timerValEl;timerFillEl;coinIconEl;coinValEl;comboRingEl;comboFgEl;comboValEl;hullStripEl;cleanClipBtnEl;cleanClipToastEl;muteBtnEl;pauseBtnEl;cleanClipMode=!1;cleanClipToastTimer=null;driftWrapEl;driftLabelEl;driftFillEl;tierBadgeEl;gearEl;speedNumEl;nitroBarEl;nitroFillEl;nitroStateEl;countdownEl;wrongWayEl;eventStackEl;touchBtns=[];activeLeft=!1;activeRight=!1;hullPipEls=[];lastRank=-1;lastTotalRacers=-1;lastLapText="";lastTimeText="";lastTimerText="";lastTimerUrgent=!1;lastCoins=-1;lastCombo=-1;lastHull=-1;lastMaxHull=-1;lastInvuln=!1;lastMuted=null;lastSpeed=-1;lastGear=-1;lastTier=-1;lastNitroActive=!1;lastNitroReady=!1;lastDriftVisible=!1;lastDriftTier=0;lastWrongWay=!1;lastCountdownShown=-1;lastMode="title";activeDriftTouch=!1;activeNitroTouch=!1;cleanupFns=[];pendingTimers=new Set;constructor(t){this.callbacks=t,this.element=document.createElement("div"),this.element.className="sr-hud",this.speedFx=document.createElement("div"),this.speedFx.className="sr-speed-fx",this.element.appendChild(this.speedFx),this.nitroLines=document.createElement("div"),this.nitroLines.className="sr-nitro-lines",this.element.appendChild(this.nitroLines),this.damageFlash=document.createElement("div"),this.damageFlash.className="sr-damage-flash",this.element.appendChild(this.damageFlash);const e=document.createElement("div");e.className="sr-hud-pad",this.element.appendChild(e);const n=document.createElement("div");n.className="sr-hud-tl",e.appendChild(n);const s=document.createElement("div");s.className="sr-hud-rank-card sr-glass",this.rankNumEl=document.createElement("span"),this.rankNumEl.className="sr-rank-num sr-num",this.rankNumEl.textContent="1",this.rankSuffixEl=document.createElement("span"),this.rankSuffixEl.className="sr-rank-suffix",this.rankSuffixEl.textContent="ST",this.rankOfEl=document.createElement("span"),this.rankOfEl.className="sr-rank-of sr-num",this.rankOfEl.textContent="/8",s.append(this.rankNumEl,this.rankSuffixEl,this.rankOfEl);const r=document.createElement("div");r.className="sr-hud-lap-card sr-glass";const a=document.createElement("div");a.className="sr-hud-lap-row";const o=document.createElement("span");o.className="sr-hud-micro",o.textContent="LAP",this.lapValEl=document.createElement("span"),this.lapValEl.className="sr-hud-lap-val sr-num",this.lapValEl.textContent="1/3",a.append(o,this.lapValEl),this.timeEl=document.createElement("span"),this.timeEl.className="sr-hud-time sr-num",this.timeEl.textContent="0:00.00",r.append(a,this.timeEl),n.append(s,r);const l=document.createElement("div");l.className="sr-hud-tc",this.timerCardEl=document.createElement("div"),this.timerCardEl.className="sr-timer-card sr-glass";const c=document.createElement("span");c.className="sr-hud-micro",c.textContent="CHECKPOINT",this.timerValEl=document.createElement("span"),this.timerValEl.className="sr-timer-val sr-num",this.timerValEl.textContent="24.0s";const h=document.createElement("div");h.className="sr-timer-bar",this.timerFillEl=document.createElement("div"),this.timerFillEl.className="sr-timer-fill",h.appendChild(this.timerFillEl),this.timerCardEl.append(c,this.timerValEl,h),l.appendChild(this.timerCardEl),e.appendChild(l);const u=document.createElement("div");u.className="sr-hud-tr",e.appendChild(u);const d=document.createElement("div");d.className="sr-hud-tr-top",u.appendChild(d);const f=document.createElement("div");f.className="sr-hud-coin-box sr-coin-chip",this.coinIconEl=document.createElement("span"),this.coinIconEl.className="sr-coin-icon",this.coinIconEl.innerHTML=U_,this.coinValEl=document.createElement("span"),this.coinValEl.className="sr-num",this.coinValEl.textContent="0",f.append(this.coinIconEl,this.coinValEl),this.comboRingEl=document.createElement("div"),this.comboRingEl.className="sr-combo-ring";const m="http://www.w3.org/2000/svg",_=document.createElementNS(m,"svg");_.setAttribute("viewBox","0 0 44 44");const g=document.createElementNS(m,"circle");g.setAttribute("cx","22"),g.setAttribute("cy","22"),g.setAttribute("r","18"),g.setAttribute("class","sr-combo-ring-bg"),this.comboFgEl=document.createElementNS(m,"circle"),this.comboFgEl.setAttribute("cx","22"),this.comboFgEl.setAttribute("cy","22"),this.comboFgEl.setAttribute("r","18"),this.comboFgEl.setAttribute("class","sr-combo-ring-fg"),this.comboFgEl.setAttribute("stroke-dasharray",String(_a)),this.comboFgEl.setAttribute("stroke-dashoffset",String(_a)),_.append(g,this.comboFgEl),this.comboValEl=document.createElement("span"),this.comboValEl.className="sr-combo-val sr-num",this.comboValEl.textContent="x1",this.comboRingEl.append(_,this.comboValEl),this.cleanClipBtnEl=document.createElement("button"),this.cleanClipBtnEl.type="button",this.cleanClipBtnEl.className="sr-btn sr-btn-icon sr-sm sr-btn-ghost sr-clean-clip-btn",this.cleanClipBtnEl.title="Clean Clip (H)",this.cleanClipBtnEl.setAttribute("aria-label","Clean Clip"),this.cleanClipBtnEl.setAttribute("aria-pressed","false"),this.cleanClipBtnEl.innerHTML=k_,this.muteBtnEl=document.createElement("button"),this.muteBtnEl.type="button",this.muteBtnEl.className="sr-btn sr-btn-icon sr-sm sr-btn-ghost",this.muteBtnEl.title="Toggle Audio",this.muteBtnEl.setAttribute("aria-label","Toggle Audio"),this.muteBtnEl.innerHTML=Lc,this.pauseBtnEl=document.createElement("button"),this.pauseBtnEl.type="button",this.pauseBtnEl.className="sr-btn sr-btn-icon sr-sm sr-btn-ghost",this.pauseBtnEl.title="Pause (P)",this.pauseBtnEl.setAttribute("aria-label","Pause"),this.pauseBtnEl.innerHTML=F_,d.append(f,this.comboRingEl,this.cleanClipBtnEl,this.muteBtnEl,this.pauseBtnEl),this.cleanClipToastEl=document.createElement("div"),this.cleanClipToastEl.className="sr-clean-clip-toast",this.cleanClipToastEl.textContent="Cinematic Mode Active · H to exit",this.element.appendChild(this.cleanClipToastEl),this.hullStripEl=document.createElement("div"),this.hullStripEl.className="sr-hull-strip sr-glass",u.appendChild(this.hullStripEl),this.rebuildHullPips(3);const p=document.createElement("div");p.className="sr-hud-bl",this.minimap=new I_,p.appendChild(this.minimap.element),e.appendChild(p);const S=document.createElement("div");S.className="sr-hud-br",e.appendChild(S),this.driftWrapEl=document.createElement("div"),this.driftWrapEl.className="sr-drift-wrap sr-glass";const x=document.createElement("div");x.className="sr-drift-label-row",this.driftLabelEl=document.createElement("span"),this.driftLabelEl.textContent="DRIFT";const v=document.createElement("span");v.textContent="RELEASE FOR TURBO",x.append(this.driftLabelEl,v);const E=document.createElement("div");E.className="sr-drift-bar",this.driftFillEl=document.createElement("div"),this.driftFillEl.className="sr-drift-fill",E.appendChild(this.driftFillEl),this.driftWrapEl.append(x,E);const w=document.createElement("div");w.className="sr-speed-panel sr-glass";const C=document.createElement("div");C.className="sr-speed-top",this.tierBadgeEl=document.createElement("span"),this.tierBadgeEl.className="sr-tier-badge",this.tierBadgeEl.textContent="TIER 1",this.gearEl=document.createElement("span"),this.gearEl.className="sr-gear-pill sr-num",this.gearEl.textContent="G1",C.append(this.tierBadgeEl,this.gearEl);const R=document.createElement("div");R.className="sr-speed-readout",this.speedNumEl=document.createElement("span"),this.speedNumEl.className="sr-speed-num sr-num",this.speedNumEl.textContent="0";const y=document.createElement("span");y.className="sr-speed-unit",y.textContent="KM/H",R.append(this.speedNumEl,y);const M=document.createElement("div");M.className="sr-nitro-wrap";const L=document.createElement("div");L.className="sr-nitro-meta",this.nitroStateEl=document.createElement("span"),this.nitroStateEl.textContent="NITRO";const F=document.createElement("span");F.className="sr-nitro-key",F.textContent="SPACE",L.append(this.nitroStateEl,F),this.nitroBarEl=document.createElement("div"),this.nitroBarEl.className="sr-nitro-bar",this.nitroFillEl=document.createElement("div"),this.nitroFillEl.className="sr-nitro-fill",this.nitroFillEl.style.width="100%",this.nitroBarEl.appendChild(this.nitroFillEl),M.append(L,this.nitroBarEl),w.append(C,R,M),S.append(this.driftWrapEl,w),this.countdownEl=document.createElement("div"),this.countdownEl.className="sr-countdown-center",this.element.appendChild(this.countdownEl),this.wrongWayEl=document.createElement("div"),this.wrongWayEl.className="sr-wrongway-banner sr-hidden",this.wrongWayEl.textContent="WRONG WAY",this.element.appendChild(this.wrongWayEl),this.eventStackEl=document.createElement("div"),this.eventStackEl.className="sr-event-stack",this.element.appendChild(this.eventStackEl);const N=this.buildTouchControls();this.element.appendChild(N);const k=()=>this.toggleCleanClip(),W=()=>this.callbacks.onToggleMute(),z=()=>this.callbacks.onPauseToggle(),Y=X=>{X.repeat||X.code!=="KeyH"||(this.lastMode==="racing"||this.lastMode==="countdown")&&this.toggleCleanClip()};this.cleanClipBtnEl.addEventListener("click",k),this.muteBtnEl.addEventListener("click",W),this.pauseBtnEl.addEventListener("click",z),window.addEventListener("keydown",Y),this.cleanupFns.push(()=>{this.cleanClipBtnEl.removeEventListener("click",k),this.muteBtnEl.removeEventListener("click",W),this.pauseBtnEl.removeEventListener("click",z),window.removeEventListener("keydown",Y),this.cleanClipToastTimer!==null&&(window.clearTimeout(this.cleanClipToastTimer),this.cleanClipToastTimer=null)})}toggleCleanClip(){this.cleanClipMode=!this.cleanClipMode,this.element.classList.toggle("sr-clean-clip",this.cleanClipMode),this.cleanClipBtnEl.setAttribute("aria-pressed",String(this.cleanClipMode)),this.cleanClipToastTimer!==null&&(window.clearTimeout(this.cleanClipToastTimer),this.cleanClipToastTimer=null),this.cleanClipMode?(this.cleanClipToastEl.classList.add("sr-show"),this.cleanClipToastTimer=window.setTimeout(()=>{this.cleanClipToastEl.classList.remove("sr-show"),this.cleanClipToastTimer=null},1500)):this.cleanClipToastEl.classList.remove("sr-show")}setMode(t){this.lastMode=t;const e=t==="countdown"||t==="racing"||t==="paused";this.element.classList.toggle("sr-active",e),this.element.classList.toggle("sr-touch-ready",t==="racing"||t==="countdown"),e||(this.speedFx.style.opacity="0",this.nitroLines.classList.remove("sr-active"),this.wrongWayEl.classList.add("sr-hidden"),this.lastWrongWay=!1,this.lastCountdownShown=-1,this.resetTouchInputs()),t==="paused"&&this.resetTouchInputs()}setMuted(t){this.lastMuted!==t&&(this.lastMuted=t,this.muteBtnEl.innerHTML=t?N_:Lc,this.muteBtnEl.setAttribute("aria-pressed",String(t)))}update(t){this.setMuted(t.muted),t.rank!==this.lastRank&&(this.lastRank=t.rank,this.rankNumEl.textContent=String(t.rank),this.rankSuffixEl.textContent=z_(t.rank)),t.totalRacers!==this.lastTotalRacers&&(this.lastTotalRacers=t.totalRacers,this.rankOfEl.textContent=`/${t.totalRacers}`);const e=`${Math.min(t.lap,t.totalLaps)}/${t.totalLaps}`;e!==this.lastLapText&&(this.lastLapText=e,this.lapValEl.textContent=e);const n=G_(t.raceTime);n!==this.lastTimeText&&(this.lastTimeText=n,this.timeEl.textContent=n);const s=Math.max(0,t.checkpointTimer),r=`${s.toFixed(1)}s`;r!==this.lastTimerText&&(this.lastTimerText=r,this.timerValEl.textContent=r);const a=Math.max(0,Math.min(1,t.checkpointMaxTime>0?s/t.checkpointMaxTime:0));this.timerFillEl.style.transform=`scaleX(${a.toFixed(3)})`;const o=s<10&&t.mode==="racing";o!==this.lastTimerUrgent&&(this.lastTimerUrgent=o,this.timerCardEl.classList.toggle("sr-urgent",o)),t.coinsRun!==this.lastCoins&&(this.lastCoins=t.coinsRun,this.coinValEl.textContent=String(t.coinsRun));const l=Math.max(1,Math.round(t.combo));if(l!==this.lastCombo){this.lastCombo=l,this.comboValEl.textContent=`x${l}`,this.comboRingEl.classList.toggle("sr-active",l>1);const S=l>=6?"#ff3f81":l>=4?"#22d3ee":l>=2?"#ffd166":"rgba(255,255,255,0.45)";this.comboFgEl.style.stroke=S}const c=l>1?Math.max(0,Math.min(1,t.comboTimer/Jt.comboDuration)):0,h=_a*(1-c);if(this.comboFgEl.setAttribute("stroke-dashoffset",h.toFixed(1)),t.maxHull!==this.lastMaxHull&&(this.lastMaxHull=t.maxHull,this.rebuildHullPips(t.maxHull),this.lastHull=-1),t.hull!==this.lastHull){this.lastHull=t.hull;const S=t.hull<=1;for(let x=0;x<this.hullPipEls.length;x++){const v=this.hullPipEls[x];v.classList.toggle("sr-full",x<t.hull),v.classList.toggle("sr-low",S&&x<t.hull)}}t.invulnActive!==this.lastInvuln&&(this.lastInvuln=t.invulnActive,this.hullStripEl.classList.toggle("sr-invuln",t.invulnActive));const u=Math.max(0,Math.round(t.speedKmh));u!==this.lastSpeed&&(this.lastSpeed=u,this.speedNumEl.textContent=String(u)),t.gear!==this.lastGear&&(this.lastGear=t.gear,this.gearEl.textContent=`G${Math.max(1,t.gear)}`);const d=Math.max(1,Math.min(5,t.speedTier<=3?t.speedTier+1:t.speedTier));d!==this.lastTier&&(this.lastTier=d,this.tierBadgeEl.textContent=`TIER ${d}`,this.tierBadgeEl.className=`sr-tier-badge sr-t${d}`);const f=Math.max(0,Math.min(100,t.maxNitro>0?t.nitro/t.maxNitro*100:0));this.nitroFillEl.style.width=`${f.toFixed(1)}%`;const m=f>=25&&!t.nitroActive;t.nitroActive!==this.lastNitroActive&&(this.lastNitroActive=t.nitroActive,this.nitroBarEl.classList.toggle("sr-active",t.nitroActive),this.nitroStateEl.textContent=t.nitroActive?"BOOSTING!":"NITRO",this.speedFx.classList.toggle("sr-nitro-on",t.nitroActive),this.nitroLines.classList.toggle("sr-active",t.nitroActive)),m!==this.lastNitroReady&&(this.lastNitroReady=m,this.nitroBarEl.classList.toggle("sr-ready",m));const _=t.isDrifting||t.driftCharge>.02;if(_!==this.lastDriftVisible&&(this.lastDriftVisible=_,this.driftWrapEl.classList.toggle("sr-visible",_)),_){const S=Math.max(0,Math.min(1,t.driftCharge/Jt.driftChargeTier2));this.driftFillEl.style.transform=`scaleX(${S.toFixed(3)})`;const x=t.driftCharge>=Jt.driftChargeTier2?2:t.driftCharge>=Jt.driftChargeTier1?1:0;x!==this.lastDriftTier&&(this.lastDriftTier=x,this.driftFillEl.classList.toggle("sr-tier2",x===2),this.driftLabelEl.textContent=x===2?"SUPER TURBO!":x===1?"TURBO READY":"DRIFT")}const g=t.nitroActive?1:Math.max(0,Math.min(.85,(t.speedRatio-.62)/.38));this.speedFx.style.opacity=t.mode==="racing"?g.toFixed(2):"0";const p=t.wrongWay&&t.mode==="racing";if(p!==this.lastWrongWay&&(this.lastWrongWay=p,this.wrongWayEl.classList.toggle("sr-hidden",!p)),t.mode==="countdown"&&t.countdownValue>0){const S=Math.ceil(t.countdownValue);S!==this.lastCountdownShown&&S>=1&&S<=3&&(this.lastCountdownShown=S,this.showCountdown(String(S),!1))}else t.mode!=="countdown"&&(this.lastCountdownShown=-1);this.minimap.render(t.minimapPoints,t.playerMapX,t.playerMapZ,t.playerHeading,t.rivalMapPoints)}handleEvent(t){switch(t.type){case"countdown":{const e=t.label??(t.value?String(Math.ceil(t.value)):"");e&&this.showCountdown(e,!1);break}case"go":this.showCountdown(t.label??"GO!",!0);break;case"coin":this.pulseCoinIcon();break;case"crash":this.triggerDamageFlash(),this.spawnToast(t.label??"CRASH!","sr-ev-crash");break;case"checkpoint":{const e=t.value?` +${Math.round(t.value)}s`:"";this.spawnToast(t.label??`CHECKPOINT${e}!`,"sr-ev-checkpoint");break}case"lap":this.spawnToast(t.label??`LAP ${t.value??""}`.trim(),"sr-ev-checkpoint");break;case"final-lap":this.spawnToast(t.label??"FINAL LAP!","sr-ev-final-lap");break;case"drift-turbo":this.spawnToast(t.label??"DRIFT TURBO!","sr-ev-drift-turbo");break;case"big-air":this.spawnToast(t.label??"BIG AIR!","sr-ev-big-air");break;case"boost-pad":this.spawnToast(t.label??"OVERDRIVE!","sr-ev-boost-pad");break;case"overtake":this.spawnToast(t.label??"OVERTAKE!","sr-ev-overtake");break;case"nitro-start":this.spawnToast(t.label??"NITRO!","sr-ev-big-air");break;case"wrong-way":this.wrongWayEl.classList.remove("sr-hidden"),this.lastWrongWay=!0;break}}rebuildHullPips(t){const e=Math.max(1,Math.min(6,Math.round(t)));this.hullStripEl.innerHTML="",this.hullPipEls=[];for(let n=0;n<e;n++){const s=document.createElement("span");s.className="sr-hull-pip sr-full",this.hullStripEl.appendChild(s),this.hullPipEls.push(s)}}pulseCoinIcon(){this.coinIconEl.classList.remove("sr-pop"),this.coinIconEl.offsetWidth,this.coinIconEl.classList.add("sr-pop")}triggerDamageFlash(){this.damageFlash.classList.remove("sr-flash"),this.damageFlash.offsetWidth,this.damageFlash.classList.add("sr-flash")}showCountdown(t,e){this.countdownEl.textContent=t,this.countdownEl.classList.toggle("sr-go",e),this.countdownEl.classList.remove("sr-pop"),this.countdownEl.offsetWidth,this.countdownEl.classList.add("sr-pop")}spawnToast(t,e){if(this.lastMode!=="racing"&&this.lastMode!=="countdown")return;for(;this.eventStackEl.children.length>=3;)this.eventStackEl.firstElementChild?.remove();const n=document.createElement("div");n.className=`sr-event-toast ${e}`,n.textContent=t,this.eventStackEl.appendChild(n);const s=window.setTimeout(()=>{this.pendingTimers.delete(s),n.remove()},1280);this.pendingTimers.add(s)}buildTouchControls(){const t=document.createElement("div");t.className="sr-touch-controls";const e=document.createElement("div");e.className="sr-touch-cluster";const n=this.makeTouchBtn(B_,"Steer Left"),s=this.makeTouchBtn(O_,"Steer Right");e.append(n,s);const r=document.createElement("div");r.className="sr-touch-cluster";const a=this.makeTouchBtn("DRIFT","Drift","sr-touch-drift"),o=this.makeTouchBtn("NITRO","Nitro","sr-touch-nitro");return r.append(a,o),t.append(e,r),this.bindTouchButton(n,l=>{this.activeLeft=l,this.emitSteer()}),this.bindTouchButton(s,l=>{this.activeRight=l,this.emitSteer()}),this.bindTouchButton(a,l=>{this.activeDriftTouch=l,this.callbacks.onTouchInput({drift:l})}),this.bindTouchButton(o,l=>{this.activeNitroTouch=l,this.callbacks.onTouchInput({nitro:l})}),t}makeTouchBtn(t,e,n=""){const s=document.createElement("button");return s.type="button",s.className=`sr-touch-btn ${n}`.trim(),s.setAttribute("aria-label",e),s.innerHTML=t,this.touchBtns.push(s),s}bindTouchButton(t,e){let n=null;const s=o=>{if(o.preventDefault(),n===null){n=o.pointerId;try{t.setPointerCapture(o.pointerId)}catch{}t.classList.add("sr-pressed"),e(!0)}},r=o=>{n===o.pointerId&&(n=null,t.classList.remove("sr-pressed"),e(!1))},a=o=>o.preventDefault();t.addEventListener("pointerdown",s),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("lostpointercapture",r),t.addEventListener("contextmenu",a),this.cleanupFns.push(()=>{t.removeEventListener("pointerdown",s),t.removeEventListener("pointerup",r),t.removeEventListener("pointercancel",r),t.removeEventListener("lostpointercapture",r),t.removeEventListener("contextmenu",a)})}emitSteer(){const t=(this.activeRight?1:0)-(this.activeLeft?1:0);this.callbacks.onTouchInput({steer:t})}resetTouchInputs(){const t=this.activeLeft||this.activeRight||this.activeDriftTouch||this.activeNitroTouch;this.activeLeft=!1,this.activeRight=!1,this.activeDriftTouch=!1,this.activeNitroTouch=!1;for(const e of this.touchBtns)e.classList.remove("sr-pressed");t&&this.callbacks.onTouchInput({steer:0,drift:!1,nitro:!1})}dispose(){for(const t of this.pendingTimers)window.clearTimeout(t);this.pendingTimers.clear();for(const t of this.cleanupFns)t();this.cleanupFns=[],this.minimap.dispose(),this.element.remove()}}const H_='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffd166" stroke="#b86b00" stroke-width="1.8"/><circle cx="12" cy="12" r="6.8" fill="#ffe899" stroke="#e09a12" stroke-width="1.2"/><path d="M12 7.6l1.3 2.8 3 .4-2.2 2.1.6 3-2.7-1.5-2.7 1.5.6-3-2.2-2.1 3-.4z" fill="#d97706"/></svg>',xa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',W_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fill-opacity="0.2"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',pr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',ls='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>',Ma='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Dc='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',X_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4h12l-2 4 2 4H4"/></svg>',Ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';function Uc(i){const e={gold:{outer:"#ffd166",inner:"#fff3b0",ribbon:"#ff5d47"},silver:{outer:"#d9e2ec",inner:"#ffffff",ribbon:"#3d7eff"},bronze:{outer:"#e08d57",inner:"#ffd1a8",ribbon:"#8b4513"},none:{outer:"rgba(255,255,255,0.22)",inner:"rgba(255,255,255,0.12)",ribbon:"rgba(255,255,255,0.18)"}}[i];return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h3l1 6-2 1-2-7zM16 2h-3l-1 6 2 1 2-7z" fill="${e.ribbon}"/><circle cx="12" cy="14" r="7" fill="${e.outer}" stroke="rgba(0,0,0,0.28)" stroke-width="1"/><circle cx="12" cy="14" r="4.6" fill="${e.inner}"/><path d="M12 10.9l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z" fill="${e.outer}"/></svg>`}function mr(i){if(i==null||!Number.isFinite(i)||i<=0)return"--:--.--";const t=Math.floor(i/60),e=Math.floor(i%60),n=Math.floor(i%1*100);return`${t}:${e.toString().padStart(2,"0")}.${n.toString().padStart(2,"0")}`}function q_(i){const t=i%100;if(t>=11&&t<=13)return`${i}TH`;switch(i%10){case 1:return`${i}ST`;case 2:return`${i}ND`;case 3:return`${i}RD`;default:return`${i}TH`}}class Y_{element;callbacks;save;selectedTrackId;focusedCarId;lastResult=null;mode="title";titleScreen;garageScreen;tracksScreen;pauseOverlay;resultOverlay;titleCoinVal;titleMuteBtn;titleTrackLabel;garageCoinVal;garageCarsEl;garagePanelEl;tracksCoinVal;tracksGridEl;pauseMuteBtn;resultCardEl;cleanupFns=[];constructor(t,e){this.callbacks=t,this.save=e,this.selectedTrackId=e.unlockedTracks[0]??"turquoise-coast",this.focusedCarId=e.selectedCar,this.element=document.createElement("div"),this.element.style.position="absolute",this.element.style.inset="0",this.element.style.pointerEvents="none";const n=this.buildTitleScreen();this.titleScreen=n.screen,this.titleCoinVal=n.coinVal,this.titleMuteBtn=n.muteBtn,this.titleTrackLabel=n.trackLabel,this.element.appendChild(this.titleScreen);const s=this.buildGarageScreen();this.garageScreen=s.screen,this.garageCoinVal=s.coinVal,this.garageCarsEl=s.carsEl,this.garagePanelEl=s.panelEl,this.element.appendChild(this.garageScreen);const r=this.buildTracksScreen();this.tracksScreen=r.screen,this.tracksCoinVal=r.coinVal,this.tracksGridEl=r.gridEl,this.element.appendChild(this.tracksScreen);const a=this.buildPauseOverlay();this.pauseOverlay=a.overlay,this.pauseMuteBtn=a.muteBtn,this.element.appendChild(this.pauseOverlay);const o=this.buildResultOverlay();this.resultOverlay=o.overlay,this.resultCardEl=o.card,this.element.appendChild(this.resultOverlay),this.syncAll()}setMode(t){this.mode=t,t==="garage"?(this.focusedCarId=this.save.selectedCar,this.renderGarage()):t==="tracks"?this.renderTracks():t==="title"&&this.syncTitle(),this.titleScreen.classList.toggle("sr-active",t==="title"),this.garageScreen.classList.toggle("sr-active",t==="garage"),this.tracksScreen.classList.toggle("sr-active",t==="tracks"),this.pauseOverlay.classList.toggle("sr-active",t==="paused");const e=t==="finished"||t==="wrecked"||t==="timeout";this.resultOverlay.classList.toggle("sr-active",e),e&&this.lastResult&&this.renderResult(this.lastResult)}updateSave(t){this.save=t,t.unlockedCars.includes(t.selectedCar)&&this.mode!=="garage"&&(this.focusedCarId=t.selectedCar),this.syncAll()}showResult(t,e){this.save=e,this.lastResult=t,this.renderResult(t),this.syncAll()}syncAll(){this.syncTitle(),this.syncMuteButtons(),this.garageCoinVal.textContent=String(this.save.bankedCoins),this.tracksCoinVal.textContent=String(this.save.bankedCoins),this.mode==="garage"?this.renderGarage():this.mode==="tracks"&&this.renderTracks()}syncTitle(){this.titleCoinVal.textContent=String(this.save.bankedCoins);const t=Gn[this.selectedTrackId]??On[0];this.titleTrackLabel.textContent=t.name}syncMuteButtons(){const t=this.save.muted?W_:xa;this.titleMuteBtn.innerHTML=t,this.titleMuteBtn.setAttribute("aria-pressed",String(this.save.muted)),this.pauseMuteBtn.innerHTML=`${t}<span>${this.save.muted?"Audio: Muted":"Audio: On"}</span>`}listen(t,e,n){t.addEventListener(e,n),this.cleanupFns.push(()=>t.removeEventListener(e,n))}makeCoinChip(){const t=document.createElement("div");t.className="sr-chip sr-coin-chip";const e=document.createElement("span");e.className="sr-coin-icon",e.innerHTML=H_;const n=document.createElement("span");return n.className="sr-num",n.textContent=String(this.save.bankedCoins),t.append(e,n),{el:t,val:n}}buildTitleScreen(){const t=document.createElement("div");t.className="sr-screen sr-title-screen";const e=document.createElement("div");e.className="sr-topbar";const n=document.createElement("div"),s=document.createElement("div");s.className="sr-topbar-group";const r=this.makeCoinChip(),a=document.createElement("button");a.type="button",a.className="sr-btn sr-btn-icon sr-btn-ghost",a.title="Toggle Audio",a.setAttribute("aria-label","Toggle Audio"),a.innerHTML=xa,this.listen(a,"click",()=>this.callbacks.onToggleMute()),s.append(r.el,a),e.append(n,s);const o=document.createElement("div");o.className="sr-title-hero";const l=document.createElement("div");l.className="sr-wordmark-wrap";const c=document.createElement("div");c.className="sr-wordmark-kicker",c.textContent="HIGH-SPEED HORIZON";const h=document.createElement("h1");h.className="sr-wordmark",h.textContent="SOLARIS RUSH";const u=document.createElement("div");u.className="sr-wordmark-subtitle",u.textContent="Coastal Arcade Racing",l.append(c,h,u);const d=document.createElement("div");d.className="sr-title-actions";const f=document.createElement("button");f.type="button",f.className="sr-btn sr-btn-primary sr-btn-play-hero",f.innerHTML=`${ls}<span>PLAY</span>`,this.listen(f,"click",()=>this.callbacks.onPlay(this.selectedTrackId));const m=document.createElement("div");m.className="sr-title-secondary";const _=document.createElement("button");_.type="button",_.className="sr-btn",_.innerHTML=`${Dc}<span>GARAGE</span>`,this.listen(_,"click",()=>this.callbacks.onOpenGarage());const g=document.createElement("button");g.type="button",g.className="sr-btn",g.innerHTML=`${X_}<span>TRACKS</span>`,this.listen(g,"click",()=>this.callbacks.onOpenTracks()),m.append(_,g);const p=document.createElement("div");p.className="sr-title-track-pill";const S=document.createElement("span");S.className="sr-title-track-dot";const x=document.createElement("span");x.textContent=Gn[this.selectedTrackId].name,p.append(S,x),d.append(f,m,p),o.append(l,d);const v=document.createElement("div");return v.className="sr-controls-legend",v.innerHTML=['<span class="sr-legend-item"><kbd class="sr-kbd">A</kbd><kbd class="sr-kbd">D</kbd> or <kbd class="sr-kbd">←</kbd><kbd class="sr-kbd">→</kbd> Steer</span>','<span class="sr-legend-item"><kbd class="sr-kbd">W</kbd>/<kbd class="sr-kbd">↑</kbd> Gas</span>','<span class="sr-legend-item"><kbd class="sr-kbd">SHIFT</kbd> Drift</span>','<span class="sr-legend-item"><kbd class="sr-kbd">SPACE</kbd> Nitro</span>','<span class="sr-legend-item"><kbd class="sr-kbd">P</kbd> Pause</span>'].join(""),t.append(e,o,v),{screen:t,coinVal:r.val,muteBtn:a,trackLabel:x}}buildGarageScreen(){const t=document.createElement("div");t.className="sr-screen sr-garage-screen";const e=document.createElement("div");e.className="sr-topbar";const n=document.createElement("div");n.className="sr-topbar-group";const s=document.createElement("button");s.type="button",s.className="sr-btn sr-btn-ghost",s.innerHTML=`${pr}<span>BACK</span>`,this.listen(s,"click",()=>this.callbacks.onBackToTitle());const r=document.createElement("h2");r.className="sr-screen-title",r.textContent="GARAGE",n.append(s,r);const a=document.createElement("div");a.className="sr-topbar-group";const o=this.makeCoinChip(),l=document.createElement("button");l.type="button",l.className="sr-btn sr-btn-primary",l.innerHTML=`${ls}<span>RACE</span>`,this.listen(l,"click",()=>this.callbacks.onPlay(this.selectedTrackId)),a.append(o.el,l),e.append(n,a);const c=document.createElement("div");c.className="sr-garage-body";const h=document.createElement("div");h.className="sr-garage-cars";const u=document.createElement("div");u.className="sr-garage-panel sr-glass-strong",c.append(h,u);const d=document.createElement("div");return d.className="sr-garage-hint",d.textContent="Select your ride · Tune upgrades · Hit the coast",t.append(e,c,d),{screen:t,coinVal:o.val,carsEl:h,panelEl:u}}renderGarage(){this.garageCoinVal.textContent=String(this.save.bankedCoins),this.garageCarsEl.innerHTML="";for(const x of bs){const v=this.save.unlockedCars.includes(x.id),E=this.focusedCarId===x.id,w=this.save.selectedCar===x.id,C=document.createElement("button");C.type="button",C.className=`sr-car-pill${E?" sr-selected":""}`;const R=w?'<span class="sr-badge sr-badge-teal">EQUIPPED</span>':v?'<span class="sr-badge sr-badge-gold">OWNED</span>':`<span class="sr-badge sr-badge-coral">${x.price}</span>`;C.innerHTML=`
        <div class="sr-car-pill-top">
          <span class="sr-car-pill-name">${x.name}</span>
          ${R}
        </div>
        <span class="sr-car-pill-arch">${x.archetype}</span>
      `,C.addEventListener("click",()=>{this.focusedCarId=x.id,v&&this.callbacks.onSelectCar(x.id),this.renderGarage()}),this.garageCarsEl.appendChild(C)}const t=qi[this.focusedCarId]??bs[0],e=this.save.unlockedCars.includes(t.id),n=pn(this.save,t.id,"topSpeed"),s=pn(this.save,t.id,"nitro"),r=pn(this.save,t.id,"hull"),a=pn(this.save,t.id,"magnet"),o=[{label:"Speed",val:Math.min(100,t.ratings.speed+n*4)},{label:"Accel",val:Math.min(100,t.ratings.accel+n*2)},{label:"Handling",val:Math.min(100,t.ratings.handling+r)},{label:"Drift",val:Math.min(100,t.ratings.drift+Math.round(s*1.5))}];this.garagePanelEl.innerHTML="";const l=document.createElement("div");l.className="sr-garage-header";const c=document.createElement("h3");c.className="sr-garage-car-name",c.textContent=t.name;const h=document.createElement("p");h.className="sr-garage-car-tagline",h.textContent=t.tagline,l.append(c,h),this.garagePanelEl.appendChild(l);const u=document.createElement("div");u.className="sr-stat-list";for(const x of o){const v=document.createElement("div");v.className="sr-stat-item",v.innerHTML=`
        <div class="sr-stat-label-row">
          <span>${x.label}</span>
          <span class="sr-num">${x.val}</span>
        </div>
        <div class="sr-stat-track">
          <div class="sr-stat-fill" style="width: ${x.val}%"></div>
        </div>
      `,u.appendChild(v)}if(this.garagePanelEl.appendChild(u),!e){const x=document.createElement("div");x.className="sr-lock-banner";const v=this.save.bankedCoins>=t.price,E=document.createElement("div");E.className="sr-lock-banner-text",E.textContent=v?`Ready to unlock ${t.name} for ${t.price} coins.`:`Need ${t.price-this.save.bankedCoins} more coins to unlock ${t.name}.`;const w=document.createElement("button");w.type="button",w.className="sr-btn sr-btn-primary",w.disabled=!v,w.innerHTML=`${Ma}<span>UNLOCK · ${t.price}</span>`,w.addEventListener("click",()=>{this.callbacks.onUnlockCar(t.id)}),x.append(E,w),this.garagePanelEl.appendChild(x)}const d=document.createElement("div"),f=document.createElement("div");f.className="sr-section-label",f.textContent="Paint Livery";const m=document.createElement("div");m.className="sr-swatches";for(const x of Dr){const v=document.createElement("button");v.type="button",v.className=`sr-swatch${this.save.selectedPaint===x.id?" sr-active":""}`,v.style.background=x.previewCss,v.title=x.name,v.setAttribute("aria-label",x.name),v.addEventListener("click",()=>{this.callbacks.onSelectPaint(x.id)}),m.appendChild(v)}d.append(f,m),this.garagePanelEl.appendChild(d);const _=document.createElement("div"),g=document.createElement("div");g.className="sr-section-label",g.textContent="Performance Upgrades";const p=document.createElement("div");p.className="sr-upgrade-list";const S={topSpeed:n,nitro:s,hull:r,magnet:a};for(const x of Dh){const v=S[x.key],E=Nh(this.save,t.id,x.key),w=E===null,C=e&&!w&&this.save.bankedCoins>=E,R=x.key==="hull"?`+${Math.floor(v/2)} pip`:`+${(v*x.bonusPerLevel).toFixed(x.bonusPerLevel%1===0?0:1)} ${x.bonusUnit}`,y=document.createElement("div");y.className="sr-upgrade-row";const M=document.createElement("div");M.className="sr-upgrade-meta";const L=document.createElement("div");L.className="sr-upgrade-name-row",L.innerHTML=`<span class="sr-upgrade-name">${x.name}</span><span class="sr-upgrade-bonus sr-num">${R}</span>`;const F=document.createElement("div");F.className="sr-level-pips";for(let k=0;k<x.maxLevel;k++){const W=document.createElement("span");W.className=`sr-pip${k<v?" sr-filled":""}`,F.appendChild(W)}M.append(L,F);const N=document.createElement("button");N.type="button",N.className=`sr-btn sr-upgrade-btn${C?" sr-btn-teal":" sr-btn-ghost"}`,N.disabled=!C,N.textContent=w?"MAX":e?`${E}`:"LOCKED",N.addEventListener("click",()=>{C&&this.callbacks.onBuyUpgrade(t.id,x.key)}),y.append(M,N),p.appendChild(y)}_.append(g,p),this.garagePanelEl.appendChild(_)}buildTracksScreen(){const t=document.createElement("div");t.className="sr-screen sr-tracks-screen";const e=document.createElement("div");e.className="sr-topbar";const n=document.createElement("div");n.className="sr-topbar-group";const s=document.createElement("button");s.type="button",s.className="sr-btn sr-btn-ghost",s.innerHTML=`${pr}<span>BACK</span>`,this.listen(s,"click",()=>this.callbacks.onBackToTitle());const r=document.createElement("h2");r.className="sr-screen-title",r.textContent="SELECT TRACK",n.append(s,r);const a=this.makeCoinChip();e.append(n,a.el);const o=document.createElement("div");o.className="sr-tracks-grid";const l=document.createElement("div");return l.className="sr-garage-hint",l.textContent="Earn Gold medals · Unlock summit circuits",t.append(e,o,l),{screen:t,coinVal:a.val,gridEl:o}}renderTracks(){this.tracksCoinVal.textContent=String(this.save.bankedCoins),this.tracksGridEl.innerHTML="";for(const t of On){const e=this.save.unlockedTracks.includes(t.id),n=this.selectedTrackId===t.id,s=this.save.medals[t.id]??"none",r=this.save.bestRaceTimes[t.id],a=t.difficulty==="Easy"?"sr-diff-easy":t.difficulty==="Medium"?"sr-diff-medium":"sr-diff-pro",o=document.createElement("article");o.className=`sr-track-card sr-glass-strong${n?" sr-selected":""}`;const l=document.createElement("div");l.className="sr-track-hero",l.style.background=t.previewGradient,l.innerHTML=`
        <div class="sr-track-hero-row">
          <span class="sr-diff-pill ${a}">${t.difficulty}</span>
          ${e?`<span class="sr-medal-badge" title="Best medal: ${s}">${Uc(s)}</span>`:`<span class="sr-track-lock-overlay">${Ma}<span>LOCKED</span></span>`}
        </div>
        <div class="sr-track-hero-title">
          <h3 class="sr-track-name">${t.name}</h3>
          <div class="sr-track-subtitle">${t.subtitle}</div>
        </div>
      `;const c=document.createElement("div");c.className="sr-track-body",c.innerHTML=`
        <p class="sr-track-desc">${t.description}</p>
        <div class="sr-track-stats">
          <div class="sr-track-stat">
            <span class="sr-track-stat-k">Laps</span>
            <span class="sr-track-stat-v sr-num">${t.laps}</span>
          </div>
          <div class="sr-track-stat">
            <span class="sr-track-stat-k">Best</span>
            <span class="sr-track-stat-v sr-num">${mr(r)}</span>
          </div>
          <div class="sr-track-stat">
            <span class="sr-track-stat-k">Gold</span>
            <span class="sr-track-stat-v sr-num">${mr(t.medalTimes.gold)}</span>
          </div>
        </div>
      `;const h=document.createElement("div");if(h.className="sr-track-actions",e){const u=document.createElement("button");u.type="button",u.className="sr-btn sr-btn-primary",u.innerHTML=`${ls}<span>RACE</span>`,u.addEventListener("click",d=>{d.stopPropagation(),this.selectedTrackId=t.id,this.callbacks.onSelectTrack(t.id),this.callbacks.onPlay(t.id)}),h.appendChild(u)}else{const u=this.save.bankedCoins>=t.unlockCost,d=document.createElement("button");if(d.type="button",d.className=`sr-btn${u?" sr-btn-teal":" sr-btn-ghost"}`,d.disabled=!u,d.innerHTML=`${Ma}<span>UNLOCK · ${t.unlockCost}</span>`,d.addEventListener("click",f=>{f.stopPropagation(),u&&this.callbacks.onUnlockTrack(t.id)}),h.appendChild(d),t.unlockByFinishingAny){const f=document.createElement("div");f.className="sr-track-unlock-note",f.textContent="Or finish any race to unlock free",h.appendChild(f)}}c.appendChild(h),o.append(l,c),o.addEventListener("click",()=>{e&&(this.selectedTrackId=t.id,this.callbacks.onSelectTrack(t.id),this.renderTracks())}),this.tracksGridEl.appendChild(o)}}buildPauseOverlay(){const t=document.createElement("div");t.className="sr-modal-backdrop";const e=document.createElement("div");e.className="sr-modal-card sr-glass-strong";const n=document.createElement("h2");n.className="sr-modal-title",n.textContent="PAUSED";const s=document.createElement("div");s.className="sr-modal-actions-col";const r=document.createElement("button");r.type="button",r.className="sr-btn sr-btn-primary",r.innerHTML=`${ls}<span>RESUME</span>`,this.listen(r,"click",()=>this.callbacks.onResume());const a=document.createElement("button");a.type="button",a.className="sr-btn",a.innerHTML=`${Ic}<span>RESTART</span>`,this.listen(a,"click",()=>this.callbacks.onRestart());const o=document.createElement("button");o.type="button",o.className="sr-btn sr-btn-ghost",o.innerHTML=`${xa}<span>Audio: On</span>`,this.listen(o,"click",()=>this.callbacks.onToggleMute());const l=document.createElement("button");return l.type="button",l.className="sr-btn sr-btn-ghost",l.innerHTML=`${pr}<span>QUIT TO MENU</span>`,this.listen(l,"click",()=>this.callbacks.onQuitToMenu()),s.append(r,a,o,l),e.append(n,s),t.appendChild(e),{overlay:t,muteBtn:o}}buildResultOverlay(){const t=document.createElement("div");t.className="sr-modal-backdrop";const e=document.createElement("div");return e.className="sr-modal-card sr-result-card sr-glass-strong",t.appendChild(e),{overlay:t,card:e}}renderResult(t){const e=t.reason==="finished",n=t.reason==="finished"?"FINISH!":t.reason==="wrecked"?"WRECKED!":"TIME OUT!";this.resultCardEl.innerHTML="";const s=document.createElement("h2");s.className=`sr-modal-title${e?"":" sr-danger"}`,s.textContent=n,this.resultCardEl.appendChild(s);const r=document.createElement("div");r.className="sr-result-hero",r.innerHTML=`
      <span class="sr-result-rank-pill sr-num">${q_(t.rank)}</span>
      ${e?`<span class="sr-result-medal">${Uc(t.medal)}</span>`:""}
      ${t.isNewBest?'<span class="sr-new-best-ribbon">NEW BEST</span>':""}
    `,this.resultCardEl.appendChild(r);const a=document.createElement("div");if(a.className="sr-result-grid",a.innerHTML=`
      <div class="sr-result-stat">
        <span class="sr-result-stat-k">Race Time</span>
        <span class="sr-result-stat-v sr-num">${mr(t.raceTime)}</span>
      </div>
      <div class="sr-result-stat">
        <span class="sr-result-stat-k">Best Lap</span>
        <span class="sr-result-stat-v sr-num">${mr(t.bestLapTime)}</span>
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
    `,this.resultCardEl.appendChild(a),t.newlyUnlockedTracks.length>0||t.newlyUnlockedCars.length>0){const f=document.createElement("div");f.className="sr-unlock-pills";for(const m of t.newlyUnlockedTracks){const _=document.createElement("span");_.className="sr-badge sr-badge-teal",_.textContent=`NEW TRACK: ${Gn[m].name}`,f.appendChild(_)}for(const m of t.newlyUnlockedCars){const _=document.createElement("span");_.className="sr-badge sr-badge-gold",_.textContent=`NEW CAR: ${qi[m].name}`,f.appendChild(_)}this.resultCardEl.appendChild(f)}const o=document.createElement("div");o.className="sr-result-buttons";const l=document.createElement("button");l.type="button",l.className="sr-btn sr-btn-primary",l.innerHTML=`${Ic}<span>RETRY</span>`,l.addEventListener("click",()=>this.callbacks.onRestart()),o.appendChild(l);const c=t.nextTrackId,h=c?this.save.unlockedTracks.includes(c):!1;if(c&&(h||t.newlyUnlockedTracks.includes(c))){const f=document.createElement("button");f.type="button",f.className="sr-btn sr-btn-teal",f.innerHTML=`${ls}<span>NEXT TRACK</span>`,f.addEventListener("click",()=>{this.selectedTrackId=c,this.callbacks.onSelectTrack(c),this.callbacks.onPlay(c)}),o.appendChild(f)}const u=document.createElement("button");u.type="button",u.className="sr-btn",u.innerHTML=`${Dc}<span>GARAGE</span>`,u.addEventListener("click",()=>this.callbacks.onOpenGarage()),o.appendChild(u);const d=document.createElement("button");d.type="button",d.className="sr-btn sr-btn-ghost",d.innerHTML=`${pr}<span>MENU</span>`,d.addEventListener("click",()=>this.callbacks.onQuitToMenu()),o.appendChild(d),this.resultCardEl.appendChild(o)}dispose(){for(const t of this.cleanupFns)t();this.cleanupFns=[],this.element.remove()}}class $_{shell;hud;menu;constructor(t,e,n){this.shell=document.createElement("div"),this.shell.className="sr-shell",t.appendChild(this.shell),this.hud=new V_({onPauseToggle:()=>e.onPauseToggle(),onToggleMute:()=>e.onToggleMute(),onTouchInput:s=>e.onTouchInput(s)}),this.menu=new Y_({onPlay:s=>e.onPlay(s),onOpenGarage:()=>e.onOpenGarage(),onOpenTracks:()=>e.onOpenTracks(),onBackToTitle:()=>e.onBackToTitle(),onSelectCar:s=>e.onSelectCar(s),onUnlockCar:s=>e.onUnlockCar(s),onSelectPaint:s=>e.onSelectPaint(s),onBuyUpgrade:(s,r)=>e.onBuyUpgrade(s,r),onSelectTrack:s=>e.onSelectTrack(s),onUnlockTrack:s=>e.onUnlockTrack(s),onResume:()=>e.onResume(),onRestart:()=>e.onRestart(),onQuitToMenu:()=>e.onQuitToMenu(),onToggleMute:()=>e.onToggleMute()},n),this.shell.appendChild(this.hud.element),this.shell.appendChild(this.menu.element),this.setMode("title")}setMode(t){this.hud.setMode(t),this.menu.setMode(t)}updateSave(t){this.hud.setMuted(t.muted),this.menu.updateSave(t)}updateHud(t){this.hud.update(t)}handleRaceEvent(t){this.hud.handleEvent(t)}showRaceResult(t,e){this.hud.setMuted(e.muted),this.menu.showResult(t,e),this.setMode(t.reason)}dispose(){this.hud.dispose(),this.menu.dispose(),this.shell.remove()}}const K_=3,Z_=.65,Nc=.05,J_=.032;function Be(i,t,e){return i<t?t:i>e?e:i}function ya(i){return uo[i]??uo["coral-sunset"]}class j_{canvas;renderer;scene;camera;postFX;cameraRig;particles;warpLines;audio;ui;ambientLight;hemiLight;sunLight;garageGroup;garageCarMount;garageRimLight;garageTurntableAngle=0;track;activeTrackId;playerRig;playerState;rivals=[];rivalGroup=new Kt;save;mode="title";rafId=null;lastTimestamp=0;elapsed=0;countdownTimer=0;lastCountdownStep=4;goBannerTimer=0;resultShown=!1;bloomBoost=0;skidAccum=0;overtakeCooldown=0;previousRank=8;currentBankAngle=0;currentPitchAngle=0;audioUnlocked=!1;disposed=!1;keys=new Set;isTouchDevice=typeof window<"u"&&(typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0);touchInput={};inputState={steer:0,throttle:0,brake:0,drift:!1,nitro:!1,pause:!1};tmpVecA=new D;tmpVecB=new D;tmpVecC=new D;tmpForward=new D(0,0,1);tmpRight=new D(-1,0,0);tmpUp=new D(0,1,0);garageCenter=new D(0,0,0);rivalMapPoints=[];constructor(t,e){this.canvas=t,this.save=Pv(),this.activeTrackId=this.save.unlockedTracks.includes("turquoise-coast")?"turquoise-coast":this.save.unlockedTracks[0]??"turquoise-coast",this.renderer=new $g({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=kc,this.renderer.outputColorSpace=Ne,this.scene=new vd,this.camera=new Je(60,window.innerWidth/Math.max(1,window.innerHeight),.5,1200),this.postFX=new bv(this.renderer,this.scene,this.camera,window.innerWidth,window.innerHeight),this.cameraRig=new tv(this.camera),this.warpLines=new Ev(200),this.camera.add(this.warpLines.object),this.scene.add(this.camera),this.particles=new uv(this.scene),this.audio=new Qg,this.audio.setMuted(this.save.muted),this.ambientLight=new cf("#bfeaff",.72),this.scene.add(this.ambientLight),this.hemiLight=new af("#7ee0ff","#f5be78",.9),this.scene.add(this.hemiLight),this.sunLight=new Ul("#fff3d1",1.55),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const n=58;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.garageRimLight=new Ul("#ffbe76",.95),this.garageRimLight.position.set(-12,8,-14),this.garageGroup=this.buildGarageStage(),this.garageCarMount=new Kt,this.garageCarMount.position.set(0,.42,0),this.garageGroup.add(this.garageCarMount),this.garageGroup.add(this.garageRimLight),this.garageGroup.visible=!1,this.scene.add(this.garageGroup),this.scene.add(this.rivalGroup),this.track=Ec(this.activeTrackId),this.scene.add(this.track.group),this.applyTrackLighting(this.track);const s=as(this.save,this.save.selectedCar);this.playerState=Rc(s,this.track),this.playerRig=fo(this.save.selectedCar,ya(this.save.selectedPaint),{isPlayer:!0}),this.scene.add(this.playerRig.root),this.spawnRivals(),this.placePlayerOnStart();const r={onPlay:a=>this.startRace(a),onOpenGarage:()=>this.openGarage(),onOpenTracks:()=>this.openTracks(),onBackToTitle:()=>this.goToTitle(),onSelectCar:a=>this.selectCar(a),onUnlockCar:a=>this.handleUnlockCar(a),onSelectPaint:a=>this.selectPaint(a),onBuyUpgrade:(a,o)=>this.handleBuyUpgrade(a,o),onSelectTrack:a=>this.previewTrack(a),onUnlockTrack:a=>this.handleUnlockTrack(a),onPauseToggle:()=>this.togglePause(),onResume:()=>this.resumeRace(),onRestart:()=>this.restartRace(),onQuitToMenu:()=>this.goToTitle(),onToggleMute:()=>this.toggleMute(),onTouchInput:a=>this.handleTouchInput(a)};this.ui=new $_(e,r,this.save),this.setMode("title"),this.cameraRig.updateTitleOrbit(this.track,0,Nc),window.addEventListener("resize",this.handleResize),window.addEventListener("keydown",this.handleKeyDown,{passive:!1}),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("pointerdown",this.handleFirstGesture,{passive:!0}),window.addEventListener("blur",this.handleWindowBlur),this.lastTimestamp=performance.now(),this.rafId=requestAnimationFrame(this.loop)}buildGarageStage(){const t=new Kt,e=new di(160,32,20),n=new Te({side:Re,depthWrite:!1,uniforms:{topColor:{value:new vt("#1a6fb8")},midColor:{value:new vt("#53c4e6")},bottomColor:{value:new vt("#ffe2b0")}},vertexShader:`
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
      `}),s=new U(e,n);t.add(s);const r=new ri(140,64);r.rotateX(-Math.PI/2);const a=new gt({color:"#174c74",roughness:.36,metalness:.25}),o=new U(r,a);o.position.y=-.02,o.receiveShadow=!0,t.add(o);const l=new Io(4.45,7.6,64);l.rotateX(-Math.PI/2);const c=new jt({color:"#5ce1e6",transparent:!0,opacity:.22,depthWrite:!1}),h=new U(l,c);h.position.y=.02,t.add(h);const u=new $t(4.35,4.75,.42,64),d=new gt({color:"#233144",roughness:.28,metalness:.55}),f=new U(u,d);f.position.y=.21,f.receiveShadow=!0,f.castShadow=!0,t.add(f);const m=new ri(4.15,64);m.rotateX(-Math.PI/2);const _=new gt({color:"#2f4259",roughness:.16,metalness:.42}),g=new U(m,_);g.position.y=.425,g.receiveShadow=!0,t.add(g);const p=new Pn(4.34,.06,12,72);p.rotateX(Math.PI/2);const S=new jt({color:"#ffd166",toneMapped:!1}),x=new U(p,S);x.position.y=.42,t.add(x);const v=new gt({color:"#ff6b4a",roughness:.35,metalness:.2}),E=new Pn(9.2,.18,12,64,Math.PI),w=new U(E,v);return w.position.set(0,0,-9.5),t.add(w),t}applyTrackLighting(t){const e=t.meta.palette;this.scene.background=new vt(e.skyHorizon),this.scene.fog=new Er(e.fogColor,e.fogNear,e.fogFar),this.ambientLight.color.set(e.ambientColor),this.ambientLight.intensity=e.ambientIntensity,this.hemiLight.color.set(e.hemisphereSky),this.hemiLight.groundColor.set(e.hemisphereGround),this.hemiLight.intensity=e.hemisphereIntensity,this.sunLight.color.set(e.directionalColor),this.sunLight.intensity=e.directionalIntensity,this.sunLight.position.copy(t.startTransform.position).addScaledVector(this.tmpVecA.copy(t.sunPosition).sub(t.startTransform.position).normalize(),120),this.sunLight.position.y=Math.max(70,this.sunLight.position.y),this.sunLight.target.position.copy(t.startTransform.position)}loadTrack(t){this.activeTrackId!==t&&(this.scene.remove(this.track.group),this.track.dispose(),this.clearRivals(),this.activeTrackId=t,this.track=Ec(t),this.scene.add(this.track.group),this.applyTrackLighting(this.track),this.spawnRivals(),this.resetRaceEntities())}clearRivals(){D_(this.rivals),this.rivalGroup.clear(),this.rivals=[]}spawnRivals(){this.clearRivals();const{rivals:t}=P_(Kg,this.track);this.rivals=t;for(let e=0;e<t.length;e++)this.rivalGroup.add(t[e].carMesh)}rebuildPlayerCar(){const t=this.playerRig.root.parent===this.garageCarMount;this.playerRig.root.parent?.remove(this.playerRig.root),this.playerRig.dispose(),this.playerRig=fo(this.save.selectedCar,ya(this.save.selectedPaint),{isPlayer:!0}),t?(this.playerRig.root.position.set(0,0,0),this.playerRig.root.rotation.set(0,0,0),this.garageCarMount.add(this.playerRig.root)):(this.scene.add(this.playerRig.root),this.placePlayerOnStart())}placePlayerOnStart(){const t=this.track.sampleAtDistance(this.playerState.distance);this.tmpVecA.copy(t.position).addScaledVector(t.binormal,this.playerState.lateral).addScaledVector(t.normal,this.playerState.verticalPos),this.playerRig.root.position.copy(this.tmpVecA),this.playerRig.root.rotation.order="YXZ",this.playerRig.root.rotation.y=this.playerState.heading-this.playerState.slipAngle;const e=Math.hypot(t.tangent.x,t.tangent.z)||1;this.currentPitchAngle=-Math.atan2(t.tangent.y,e),this.currentBankAngle=t.bank,this.playerRig.root.rotation.x=this.currentPitchAngle,this.playerRig.root.rotation.z=this.currentBankAngle}resetRaceEntities(){this.track.resetCollectibles?.(),this.particles.reset();const t=as(this.save,this.save.selectedCar);this.playerState=Rc(t,this.track),this.spawnRivals(),Pc(this.playerState,this.rivals,this.track.totalLength),this.previousRank=this.playerState.rank,this.overtakeCooldown=0,this.resultShown=!1,this.goBannerTimer=0,this.bloomBoost=0,this.skidAccum=0,this.playerRig.root.parent!==this.scene&&(this.playerRig.root.parent?.remove(this.playerRig.root),this.playerRig.root.position.set(0,0,0),this.playerRig.root.rotation.set(0,0,0),this.scene.add(this.playerRig.root)),this.placePlayerOnStart()}setMode(t){this.mode=t,document.body.dataset.mode=t,this.ui.setMode(t);const e=t==="garage";if(this.garageGroup.visible=e,this.track.group.visible=!e,this.rivalGroup.visible=!e,e)this.scene.fog=new Er("#5dbde3",28,125),this.scene.background=new vt("#53c4e6"),this.ambientLight.color.set("#dceeff"),this.ambientLight.intensity=.85,this.hemiLight.color.set("#9ce2ff"),this.hemiLight.groundColor.set("#2c4b6e"),this.hemiLight.intensity=.95,this.sunLight.color.set("#fff5dc"),this.sunLight.intensity=1.65,this.sunLight.position.set(14,18,12),this.sunLight.target.position.set(0,.5,0),this.particles.reset(),this.playerRig.root.parent!==this.garageCarMount&&(this.playerRig.root.parent?.remove(this.playerRig.root),this.playerRig.root.position.set(0,0,0),this.playerRig.root.rotation.set(0,0,0),this.garageCarMount.add(this.playerRig.root)),this.audio.setMusicDucking(!0);else{this.applyTrackLighting(this.track),this.playerRig.root.parent!==this.scene&&(this.playerRig.root.parent?.remove(this.playerRig.root),this.scene.add(this.playerRig.root),this.placePlayerOnStart());const n=t==="paused"||t==="finished"||t==="wrecked"||t==="timeout";this.audio.setMusicDucking(n)}}goToTitle(){this.unlockAudioIfNeeded(),this.resetRaceEntities(),this.setMode("title"),this.audio.startMusic(this.activeTrackId),this.audio.setMusicDucking(!0),this.pushHudSnapshot()}openGarage(){this.unlockAudioIfNeeded(),this.garageTurntableAngle=.25,this.setMode("garage"),this.pushHudSnapshot()}openTracks(){this.unlockAudioIfNeeded(),this.resetRaceEntities(),this.setMode("tracks"),this.pushHudSnapshot()}previewTrack(t){this.unlockAudioIfNeeded(),this.loadTrack(t),this.mode==="tracks"&&(this.audio.startMusic(t),this.audio.setMusicDucking(!0)),this.pushHudSnapshot()}startRace(t){if(this.unlockAudioIfNeeded(),!this.save.unlockedTracks.includes(t))return;this.activeTrackId!==t?this.loadTrack(t):this.resetRaceEntities(),this.countdownTimer=K_,this.lastCountdownStep=4,this.setMode("countdown"),this.audio.startMusic(this.activeTrackId),this.audio.setMusicDucking(!1);const e=this.track.sampleAtDistance(this.playerState.distance),n=this.tmpVecA.copy(this.playerRig.root.position).addScaledVector(e.tangent,-8.5).add(new D(0,3.4,0)),s=this.tmpVecB.copy(this.playerRig.root.position).addScaledVector(e.tangent,12).add(new D(0,1.3,0));this.cameraRig.snapTo(n,s),this.pushHudSnapshot()}restartRace(){this.startRace(this.activeTrackId)}togglePause(){this.mode==="racing"||this.mode==="countdown"?(this.setMode("paused"),this.keys.clear(),this.pushHudSnapshot()):this.mode==="paused"&&this.resumeRace()}resumeRace(){if(this.mode!=="paused")return;const t=this.countdownTimer>0?"countdown":"racing";this.setMode(t),this.pushHudSnapshot()}selectCar(t){this.unlockAudioIfNeeded(),this.save.unlockedCars.includes(t)&&this.save.selectedCar!==t&&(this.save={...this.save,selectedCar:t},ii(this.save),this.rebuildPlayerCar(),this.ui.updateSave(this.save))}handleUnlockCar(t){this.unlockAudioIfNeeded();const e=Dv(this.save,t);e.ok&&(this.save=e.save,this.rebuildPlayerCar(),this.ui.updateSave(this.save),this.audio.playEvent({type:"checkpoint",label:"UNLOCKED",intensity:1}))}selectPaint(t){this.unlockAudioIfNeeded(),t in uo&&(this.save={...this.save,selectedPaint:t},ii(this.save),this.playerRig.applyPaint(ya(t)),this.ui.updateSave(this.save))}handleBuyUpgrade(t,e){this.unlockAudioIfNeeded();const n=Lv(this.save,t,e);n.ok&&(this.save=n.save,this.ui.updateSave(this.save),this.audio.playEvent({type:"coin",value:10,intensity:.8}))}handleUnlockTrack(t){this.unlockAudioIfNeeded();const e=Iv(this.save,t);e.ok&&(this.save=e.save,this.ui.updateSave(this.save),this.loadTrack(t),this.audio.playEvent({type:"checkpoint",label:"UNLOCKED",intensity:1}))}toggleMute(){this.unlockAudioIfNeeded();const t=!this.save.muted;this.save={...this.save,muted:t},ii(this.save),this.audio.setMuted(t),this.ui.updateSave(this.save)}handleTouchInput(t){this.isTouchDevice=!0,this.unlockAudioIfNeeded(),Object.assign(this.touchInput,t)}unlockAudioIfNeeded(){this.audioUnlocked||(this.audioUnlocked=!0,this.audio.unlock(),(this.mode==="title"||this.mode==="tracks")&&(this.audio.startMusic(this.activeTrackId),this.audio.setMusicDucking(!0)))}handleFirstGesture=()=>{this.unlockAudioIfNeeded()};handleKeyDown=t=>{const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),this.unlockAudioIfNeeded(),!t.repeat){if(e==="KeyP"||e==="Escape"){(this.mode==="racing"||this.mode==="countdown"||this.mode==="paused")&&this.togglePause();return}if(e==="KeyM"){this.toggleMute();return}if(e==="KeyR"&&(this.mode==="racing"||this.mode==="paused"||this.mode==="finished"||this.mode==="wrecked"||this.mode==="timeout")){this.restartRace();return}}this.keys.add(e)};handleKeyUp=t=>{this.keys.delete(t.code)};handleWindowBlur=()=>{this.keys.clear()};handleResize=()=>{const t=window.innerWidth,e=Math.max(1,window.innerHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.postFX.setSize(t,e)};readPlayerInput(){const t=this.keys.has("ArrowLeft")||this.keys.has("KeyA"),e=this.keys.has("ArrowRight")||this.keys.has("KeyD"),n=this.keys.has("ArrowUp")||this.keys.has("KeyW"),s=this.keys.has("ArrowDown")||this.keys.has("KeyS"),r=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),a=this.keys.has("Space"),o=(e?1:0)-(t?1:0),l=this.touchInput.steer??0,c=o!==0?o:l,h=this.touchInput.brake??0,u=s?1:h,d=this.isTouchDevice&&this.mode==="racing"&&u===0?1:0,f=n?1:this.touchInput.throttle??d,m=r||!!this.touchInput.drift,_=a||!!this.touchInput.nitro;return this.inputState.steer=Be(c,-1,1),this.inputState.throttle=Be(f,0,1),this.inputState.brake=Be(u,0,1),this.inputState.drift=m,this.inputState.nitro=_,this.inputState.pause=!1,this.inputState}loop=t=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const e=(t-this.lastTimestamp)*.001;this.lastTimestamp=t;const n=Be(e,.001,Nc);switch(this.mode!=="paused"&&(this.elapsed+=n),this.mode){case"title":case"tracks":this.stepTitleMode(n);break;case"garage":this.stepGarageMode(n);break;case"countdown":this.stepCountdownMode(n);break;case"racing":this.stepRacingMode(n);break;case"paused":this.audio.updateEngine(0,0,!1,!1,!1,!1);break;case"finished":case"wrecked":case"timeout":this.stepPostRaceMode(n);break}this.bloomBoost=Math.max(0,this.bloomBoost-n*1.4);const s=as(this.save,this.save.selectedCar),r=Be(Math.abs(this.playerState.speed)/Math.max(1,s.topSpeed),0,1.45),a=this.mode==="racing";this.warpLines.update(r,this.playerState.nitroActive,a,n);const o=a?Math.max(0,Math.min(1,Math.pow(Math.max(0,(r-.5)/.85),2.4))):0;this.postFX.setBloomBoost(this.playerState.nitroActive?Math.max(.85,o):Math.max(this.bloomBoost,o)),this.postFX.render()};stepTitleMode(t){this.track.update?.(t,this.elapsed),this.playerRig.updateVisuals({speed:0,maxSpeed:80,throttle:.15,dt:t,elapsed:this.elapsed}),this.updateSunShadowFocus(this.track.startTransform.position),this.cameraRig.updateTitleOrbit(this.track,this.elapsed,t),this.audio.updateEngine(0,0,!1,!1,!1,!1),this.pushHudSnapshot()}stepGarageMode(t){this.garageTurntableAngle+=t*.24,this.garageCarMount.rotation.y=this.garageTurntableAngle,this.playerRig.updateVisuals({speed:0,maxSpeed:80,throttle:0,dt:t,elapsed:this.elapsed}),this.cameraRig.updateGarageOrbit(this.garageCenter,this.elapsed*.6,t),this.audio.updateEngine(0,0,!1,!1,!1,!1)}stepCountdownMode(t){this.track.update?.(t,this.elapsed);const e=this.readPlayerInput();this.countdownTimer=Math.max(0,this.countdownTimer-t);const n=Math.ceil(this.countdownTimer);if(n<this.lastCountdownStep&&n>=1&&n<=3){this.lastCountdownStep=n;const r={type:"countdown",label:String(n),value:n,intensity:.7};this.audio.playEvent(r),this.ui.handleRaceEvent(r)}this.playerRig.updateVisuals({speed:0,maxSpeed:80,steer:e.steer,throttle:e.throttle,brake:e.brake,nitroActive:e.throttle>.6&&Math.sin(this.elapsed*28)>.35,dt:t,elapsed:this.elapsed}),this.audio.updateEngine(0,e.throttle>0?.55+Math.sin(this.elapsed*22)*.12:.18,!1,!1,!1,!0);const s=this.track.sampleAtDistance(this.playerState.distance);if(this.cameraRig.updateChase({carPos:this.playerRig.root.position,forward:s.tangent,up:s.normal,right:s.binormal,speedRatio:0,slipAngle:0,isDrifting:!1,driftDir:0,nitroActive:!1,isAirborne:!1,verticalPos:0,banking:s.bank,dt:t}),this.updateSunShadowFocus(this.playerRig.root.position),this.pushHudSnapshot(),this.countdownTimer<=0){const r={type:"go",label:"GO!",intensity:1};this.audio.playEvent(r),this.ui.handleRaceEvent(r),this.goBannerTimer=Z_,this.bloomBoost=.5,this.setMode("racing")}}stepRacingMode(t){const e=this.readPlayerInput(),n=as(this.save,this.save.selectedCar);this.goBannerTimer>0&&(this.goBannerTimer=Math.max(0,this.goBannerTimer-t)),this.overtakeCooldown>0&&(this.overtakeCooldown=Math.max(0,this.overtakeCooldown-t)),this.track.update?.(t,this.elapsed);const s=C_(this.playerState,e,n,this.track,t,this.elapsed),r=this.track.sampleAtDistance(this.playerState.distance);this.playerRig.root.position.copy(s.worldPos),this.playerRig.root.rotation.order="YXZ",this.playerRig.root.rotation.y=this.playerState.heading-this.playerState.slipAngle;const a=Math.hypot(r.tangent.x,r.tangent.z)||1,o=this.playerState.isAirborne?Be(-this.playerState.verticalVel*.022,-.35,.28):-Math.atan2(r.tangent.y,a),l=this.playerState.isAirborne?r.bank*.35:r.bank,c=1-Math.exp(-12*t);this.currentPitchAngle+=(o-this.currentPitchAngle)*c,this.currentBankAngle+=(l-this.currentBankAngle)*c,this.playerRig.root.rotation.x=this.currentPitchAngle,this.playerRig.root.rotation.z=this.currentBankAngle;const h=L_(this.rivals,this.playerState,this.track,t,this.elapsed);if(Pc(this.playerState,this.rivals,this.track.totalLength),this.playerState.rank<this.previousRank&&this.playerState.raceTime>2.5&&this.overtakeCooldown<=0){this.overtakeCooldown=1.6;const f={type:"overtake",label:`P${this.playerState.rank}`,value:this.playerState.rank,intensity:.7};this.audio.playEvent(f),this.ui.handleRaceEvent(f)}this.previousRank=this.playerState.rank;for(let f=0;f<h.collisions.length;f++)h.collisions[f].hardHit&&(this.cameraRig.triggerShake(.65,.22),this.particles.emitCrashBurst(s.worldPos),this.audio.playEvent({type:"crash",intensity:.65}));this.playerRig.updateVisuals({speed:this.playerState.speed,maxSpeed:n.topSpeed,steer:e.steer,throttle:e.throttle,brake:e.brake,isDrifting:this.playerState.isDrifting,driftDir:this.playerState.driftDir,driftCharge:this.playerState.driftCharge,nitroActive:this.playerState.nitroActive,isAirborne:this.playerState.isAirborne,invulnTimer:this.playerState.invulnTimer,dt:t,elapsed:this.elapsed}),this.playerRig.root.updateMatrixWorld(!0);for(let f=0;f<s.coinPickups.length;f++)s.coinPickups[f].mesh.getWorldPosition(this.tmpVecA),this.particles.emitCoinSparkle(this.tmpVecA,this.playerState.combo);s.coinsSpilled>0&&this.particles.emitCoinSpill(s.worldPos,s.coinsSpilled),s.crashed&&(this.particles.emitCrashBurst(s.worldPos),this.cameraRig.triggerShake(1.15,.36),this.bloomBoost=.4),s.hitBoostPads.length>0&&(this.particles.emitBoostBurst(s.worldPos,s.forwardDir),this.cameraRig.triggerShake(.45,.22),this.bloomBoost=.9);for(let f=0;f<s.events.length;f++){const m=s.events[f];this.audio.playEvent(m),this.ui.handleRaceEvent(m),m.type==="big-air"?(this.particles.emitLandingDust(s.worldPos,1),this.cameraRig.triggerShake(.55,.25),this.bloomBoost=Math.max(this.bloomBoost,.55)):m.type==="drift-turbo"?(this.particles.emitBoostBurst(s.worldPos,s.forwardDir),this.cameraRig.triggerShake(.38,.2),this.bloomBoost=Math.max(this.bloomBoost,.72)):m.type==="nitro-start"?(this.cameraRig.triggerShake(.28,.16),this.bloomBoost=Math.max(this.bloomBoost,.85)):m.type==="checkpoint"&&(this.bloomBoost=Math.max(this.bloomBoost,.45))}if(this.playerState.isDrifting&&!this.playerState.isAirborne&&this.playerState.speed>18){const f=Be(this.playerState.driftCharge/Jt.driftChargeTier2,0,1);this.playerRig.driftSparksLeft.getWorldPosition(this.tmpVecA),this.playerRig.driftSparksRight.getWorldPosition(this.tmpVecB),this.particles.emitDriftSparks(this.tmpVecA,this.tmpVecB,f,this.playerState.driftDir),this.skidAccum+=t,this.skidAccum>=J_&&(this.skidAccum=0,this.particles.addSkidMark(this.tmpVecA,r.normal,s.forwardDir,.45+f*.5),this.particles.addSkidMark(this.tmpVecB,r.normal,s.forwardDir,.45+f*.5))}else this.skidAccum=0;if(this.playerState.nitroActive)for(let f=0;f<this.playerRig.exhaustAnchors.length;f++)this.playerRig.exhaustAnchors[f].getWorldPosition(this.tmpVecA),this.particles.emitNitroTrail(this.tmpVecA,s.forwardDir);this.particles.update(t);const u=Be(Math.abs(this.playerState.speed)/Math.max(1,n.topSpeed),0,1.35),d=Be(u*5%1*.72+u*.35,.12,1);this.audio.updateEngine(u,d,this.playerState.isDrifting,this.playerState.nitroActive,this.playerState.isAirborne,!0),this.tmpForward.copy(s.forwardDir).normalize(),this.tmpUp.copy(r.normal).normalize(),this.tmpRight.crossVectors(this.tmpForward,this.tmpUp).normalize(),this.cameraRig.updateChase({carPos:s.worldPos,forward:this.tmpForward,up:this.tmpUp,right:this.tmpRight,speedRatio:u,slipAngle:this.playerState.slipAngle,isDrifting:this.playerState.isDrifting,driftDir:this.playerState.driftDir,nitroActive:this.playerState.nitroActive,isAirborne:this.playerState.isAirborne,verticalPos:this.playerState.verticalPos,banking:r.bank,dt:t}),this.updateSunShadowFocus(s.worldPos),this.pushHudSnapshot(),this.playerState.finished&&!this.resultShown&&this.finishRace()}stepPostRaceMode(t){this.track.update?.(t,this.elapsed),this.particles.update(t),this.audio.updateEngine(0,0,!1,!1,!1,!1);const e=this.elapsed*.42,n=8.4,s=this.tmpVecA.set(this.playerRig.root.position.x+Math.sin(e)*n,this.playerRig.root.position.y+3.2,this.playerRig.root.position.z+Math.cos(e)*n),r=this.tmpVecB.set(this.playerRig.root.position.x,this.playerRig.root.position.y+.9,this.playerRig.root.position.z);this.cameraRig.snapTo(this.tmpVecC.copy(this.camera.position).lerp(s,1-Math.exp(-3.5*t)),r),this.updateSunShadowFocus(this.playerRig.root.position)}updateSunShadowFocus(t){this.sunLight.target.position.copy(t),this.sunLight.position.set(t.x+55,t.y+82,t.z+42),this.sunLight.target.updateMatrixWorld()}finishRace(){this.resultShown=!0;const t=this.playerState.finishReason??"finished",e=this.playerState.finishTime??this.playerState.raceTime,n=this.playerState.bestLapTime,s=this.activeTrackId;let r="none",a=this.playerState.coinsRun,o=0,l=!1;const c=[],h=[],u={...this.save.bestRaceTimes},d={...this.save.bestLapTimes},f={...this.save.medals},m=new Set(this.save.completedTracks),_=new Set(this.save.unlockedTracks);if(n!==null){const v=d[s];(v===void 0||n<v)&&(d[s]=n)}if(t==="finished"){r=Uv(s,e);const v=Be(this.playerState.rank-1,0,Jt.placementBonus.length-1),E=Jt.placementBonus[v],w=Jt.medalBonus[r];a=this.playerState.coinsRun+E+w,o=a;const C=u[s];(C===void 0||e<C)&&(u[s]=e,l=!0),Sc(r)>Sc(f[s])&&(f[s]=r),m.add(s);for(const R of rr)Gn[R].unlockByFinishingAny&&!_.has(R)&&(_.add(R),c.push(R));this.audio.playEvent({type:"lap",label:"FINISH!",intensity:1})}else o=Math.floor(this.playerState.coinsRun*Jt.incompleteCoinRetention),this.audio.playEvent({type:"crash",intensity:.9});const g=this.save.bankedCoins+o;this.save={...this.save,bankedCoins:g,unlockedTracks:Array.from(_),completedTracks:Array.from(m),bestRaceTimes:u,bestLapTimes:d,medals:f},ii(this.save),this.ui.updateSave(this.save);const p=rr.indexOf(s),S=p>=0&&p<rr.length-1?rr[p+1]:null,x={reason:t,rank:this.playerState.rank,raceTime:e,bestLapTime:n,coinsEarned:a,coinsBanked:o,medal:r,isNewBest:l,trackId:s,nextTrackId:S,newlyUnlockedTracks:c,newlyUnlockedCars:h};this.setMode(t),this.ui.showRaceResult(x,this.save)}pushHudSnapshot(){const t=as(this.save,this.save.selectedCar),e=Math.max(1,this.track.totalLength),n=Math.round(Math.max(0,Math.abs(this.playerState.speed))*Jt.speedToKmh),s=Be(Math.abs(this.playerState.speed)/Math.max(1,t.topSpeed),0,1.35),r=Be(Math.floor(s*5.2)+1,1,6),a=Be(s*5.2%1*.72+s*.3,.08,1);this.rivalMapPoints.length=0;for(let u=0;u<this.rivals.length;u++){const d=this.rivals[u];this.rivalMapPoints.push({x:d.carMesh.position.x,z:d.carMesh.position.z,color:d.color,rank:d.rank})}const o=Math.max(1,e*this.playerState.totalLaps),l=Be(((this.playerState.lap-1)*e+this.playerState.distance)/o*100,0,100);let c=100;for(let u=0;u<this.track.checkpoints.length;u++)if(!this.track.checkpoints[u].triggered){c=this.track.checkpoints[u].distance/e*100;break}const h={mode:this.mode,trackId:this.activeTrackId,trackName:this.track.meta.name,speedKmh:n,speedRatio:s,rpmRatio:a,gear:r,speedTier:this.playerState.speedTier,lap:this.playerState.lap,totalLaps:this.playerState.totalLaps,rank:this.playerState.rank,totalRacers:this.rivals.length+1,raceTime:this.playerState.raceTime,currentLapTime:Math.max(0,this.playerState.raceTime-this.playerState.currentLapStart),bestLapTime:this.playerState.bestLapTime,checkpointTimer:this.playerState.checkpointTimer,checkpointMaxTime:Math.max(this.track.meta.initialCheckpointTime,this.track.meta.checkpointTimeBonus*2.2),nitro:this.playerState.nitro,maxNitro:this.playerState.maxNitro,nitroActive:this.playerState.nitroActive,driftCharge:this.playerState.driftCharge,isDrifting:this.playerState.isDrifting,isAirborne:this.playerState.isAirborne,hull:this.playerState.hull,maxHull:this.playerState.maxHull,invulnActive:this.playerState.invulnTimer>0,coinsRun:this.playerState.coinsRun,bankedCoins:this.save.bankedCoins,combo:this.playerState.combo,comboTimer:this.playerState.comboTimer,wrongWay:this.playerState.wrongWay,countdownValue:this.mode==="countdown"?Math.ceil(this.countdownTimer):this.goBannerTimer>0?0:-1,playerMapX:this.playerRig.root.position.x,playerMapZ:this.playerRig.root.position.z,playerHeading:this.playerState.heading-this.playerState.slipAngle,rivalMapPoints:this.rivalMapPoints,minimapPoints:this.track.minimapPoints,muted:this.save.muted,progressPct:l,nextCheckpointPct:c};this.ui.updateHud(h)}dispose(){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResize),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("pointerdown",this.handleFirstGesture),window.removeEventListener("blur",this.handleWindowBlur),this.clearRivals(),this.playerRig.dispose(),this.track.dispose(),this.particles.dispose(),this.warpLines.dispose(),this.postFX.dispose(),this.audio.dispose(),this.ui.dispose(),this.renderer.dispose()}}const Gh=document.getElementById("game-canvas"),Vh=document.getElementById("ui-root");if(!Gh||!Vh)throw new Error("Solaris Rush failed to initialize: missing #game-canvas or #ui-root.");const Q_=new j_(Gh,Vh);window.addEventListener("beforeunload",()=>{Q_.dispose()});
