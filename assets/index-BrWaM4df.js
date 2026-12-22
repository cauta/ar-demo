(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1014,d=1015,f=1016,p=1020,m=1023,h=1026,g=1027,_=1028,v=2300,y=2301,b=2302,x=2400,S=2401,C=2402,w=3200,T=3201,E=`srgb`,D=`srgb-linear`,O=`display-p3`,k=`display-p3-linear`,A=`linear`,j=`srgb`,ee=`rec709`,M=7680,N=35044,te=35048,ne=1035,re=2e3,ie=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},ae=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),oe=1234567,se=Math.PI/180,ce=180/Math.PI;function le(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ae[e&255]+ae[e>>8&255]+ae[e>>16&255]+ae[e>>24&255]+`-`+ae[t&255]+ae[t>>8&255]+`-`+ae[t>>16&15|64]+ae[t>>24&255]+`-`+ae[n&63|128]+ae[n>>8&255]+`-`+ae[n>>16&255]+ae[n>>24&255]+ae[r&255]+ae[r>>8&255]+ae[r>>16&255]+ae[r>>24&255]).toLowerCase()}function P(e,t,n){return Math.max(t,Math.min(n,e))}function ue(e,t){return(e%t+t)%t}function de(e,t,n){return(1-n)*e+n*t}function fe(e){return!(e&e-1)&&e!==0}function pe(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function me(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function he(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var ge={DEG2RAD:se,RAD2DEG:ce,generateUUID:le,clamp:P,euclideanModulo:ue,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:de,damp:function(e,t,n,r){return de(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ue(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(oe=e);let t=oe+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*se},radToDeg:function(e){return e*ce},isPowerOfTwo:fe,ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:pe,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:he,denormalize:me},F=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(P(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},I=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(L.makeScale(e,t)),this}rotate(e){return this.premultiply(L.makeRotation(-e)),this}translate(e,t){return this.premultiply(L.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},L=new I;function _e(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ve(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ye(){let e=ve(`canvas`);return e.style.display=`block`,e}var be={};function R(e){e in be||(be[e]=!0,console.warn(e))}var xe=new I().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Se=new I().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),z={[D]:{transfer:A,primaries:ee,toReference:e=>e,fromReference:e=>e},[E]:{transfer:j,primaries:ee,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[k]:{transfer:A,primaries:`p3`,toReference:e=>e.applyMatrix3(Se),fromReference:e=>e.applyMatrix3(xe)},[O]:{transfer:j,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Se),fromReference:e=>e.applyMatrix3(xe).convertLinearToSRGB()}},Ce=new Set([D,k]),we={enabled:!0,_workingColorSpace:D,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Ce.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=z[t].toReference;return(0,z[n].fromReference)(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return z[e].primaries},getTransfer:function(e){return e===``?A:z[e].transfer}};function Te(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ee(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var et,tt=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{et===void 0&&(et=ve(`canvas`)),et.width=e.width,et.height=e.height;let n=et.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=et}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ve(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Te(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Te(t[e]/255)*255):t[e]=Te(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nt=0,rt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nt++}),this.uuid=le(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(it(r[t].image)):e.push(it(r[t]))}else e=it(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var at=0,ot=class r extends ie{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=m,f=l,p=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:at++}),this.uuid=le(),this.name=``,this.source=new rt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new I,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};ot.DEFAULT_IMAGE=null,ot.DEFAULT_MAPPING=300,ot.DEFAULT_ANISOTROPY=1;var st=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ct=class extends ie{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let i=new ot(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new rt(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},lt=class extends ct{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ut=class extends ot{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dt=class extends ot{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(P(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pt.copy(this).projectOnVector(e),this.sub(pt)}reflect(e){return this.sub(pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(P(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pt=new B,mt=new ft,ht=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_t):_t.fromBufferAttribute(r,t),_t.applyMatrix4(e.matrixWorld),this.expandByPoint(_t);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),vt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),vt.copy(e.boundingBox)),vt.applyMatrix4(e.matrixWorld),this.union(vt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,_t),_t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tt),Et.subVectors(this.max,Tt),yt.subVectors(e.a,Tt),bt.subVectors(e.b,Tt),xt.subVectors(e.c,Tt),St.subVectors(bt,yt),Ct.subVectors(xt,bt),wt.subVectors(yt,xt);let t=[0,-St.z,St.y,0,-Ct.z,Ct.y,0,-wt.z,wt.y,St.z,0,-St.x,Ct.z,0,-Ct.x,wt.z,0,-wt.x,-St.y,St.x,0,-Ct.y,Ct.x,0,-wt.y,wt.x,0];return!nn(t,yt,bt,xt,Et)||(t=[1,0,0,0,1,0,0,0,1],!nn(t,yt,bt,xt,Et))?!1:(en.crossVectors(St,Ct),t=[en.x,en.y,en.z],nn(t,yt,bt,xt,Et))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gt=[new B,new B,new B,new B,new B,new B,new B,new B],_t=new B,vt=new ht,yt=new B,bt=new B,xt=new B,St=new B,Ct=new B,wt=new B,Tt=new B,Et=new B,en=new B,tn=new B;function nn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tn.fromArray(e,a);let o=i.x*Math.abs(tn.x)+i.y*Math.abs(tn.y)+i.z*Math.abs(tn.z),s=t.dot(tn),c=n.dot(tn),l=r.dot(tn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rn=new ht,an=new B,on=new B,sn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;an.subVectors(e,this.center);let t=an.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(an,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(on.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(an.copy(e.center).add(on)),this.expandByPoint(an.copy(e.center).sub(on))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},cn=new B,ln=new B,un=new B,dn=new B,fn=new B,pn=new B,mn=new B,hn=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.origin).addScaledVector(this.direction,t),cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ln.copy(e).add(t).multiplyScalar(.5),un.copy(t).sub(e).normalize(),dn.copy(this.origin).sub(ln);let i=e.distanceTo(t)*.5,a=-this.direction.dot(un),o=dn.dot(this.direction),s=-dn.dot(un),c=dn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ln).addScaledVector(un,d),f}intersectSphere(e,t){cn.subVectors(e.center,this.origin);let n=cn.dot(this.direction),r=cn.dot(cn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,n,r,i){fn.subVectors(t,e),pn.subVectors(n,e),mn.crossVectors(fn,pn);let a=this.direction.dot(mn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dn.subVectors(this.origin,e);let s=o*this.direction.dot(pn.crossVectors(dn,pn));if(s<0)return null;let c=o*this.direction.dot(fn.cross(dn));if(c<0||s+c>a)return null;let l=-o*dn.dot(mn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/_n.setFromMatrixColumn(e,0).length(),i=1/_n.setFromMatrixColumn(e,1).length(),a=1/_n.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yn,e,bn)}lookAt(e,t,n){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),xn.crossVectors(n,Cn),xn.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),xn.crossVectors(n,Cn)),xn.normalize(),Sn.crossVectors(Cn,xn),r[0]=xn.x,r[4]=Sn.x,r[8]=Cn.x,r[1]=xn.y,r[5]=Sn.y,r[9]=Cn.y,r[2]=xn.z,r[6]=Sn.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=_n.set(r[0],r[1],r[2]).length(),a=_n.set(r[4],r[5],r[6]).length(),o=_n.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],vn.copy(this);let s=1/i,c=1/a,l=1/o;return vn.elements[0]*=s,vn.elements[1]*=s,vn.elements[2]*=s,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=l,vn.elements[9]*=l,vn.elements[10]*=l,t.setFromRotationMatrix(vn),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=re){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=re){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_n=new B,vn=new gn,yn=new B(0,0,0),bn=new B(1,1,1),xn=new B,Sn=new B,Cn=new B,wn=new gn,Tn=new ft,En=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(P(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-P(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(P(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-P(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(P(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-P(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tn.setFromEuler(this),this.setFromQuaternion(Tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER=`XYZ`;var er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tr=0,nr=new B,rr=new ft,ir=new gn,ar=new B,or=new B,sr=new B,cr=new ft,lr=new B(1,0,0),ur=new B(0,1,0),dr=new B(0,0,1),fr={type:`added`},pr={type:`removed`},mr={type:`childadded`,child:null},hr={type:`childremoved`,child:null},gr=class e extends ie{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=le(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new En,r=new ft,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gn},normalMatrix:{value:new I}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(lr,e)}rotateY(e){return this.rotateOnAxis(ur,e)}rotateZ(e){return this.rotateOnAxis(dr,e)}translateOnAxis(e,t){return nr.copy(e).applyQuaternion(this.quaternion),this.position.add(nr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lr,e)}translateY(e){return this.translateOnAxis(ur,e)}translateZ(e){return this.translateOnAxis(dr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(or,ar,this.up):ir.lookAt(ar,or,this.up),this.quaternion.setFromRotationMatrix(ir),r&&(ir.extractRotation(r.matrixWorld),rr.setFromRotationMatrix(ir),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(fr),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pr),hr.child=e,this.dispatchEvent(hr),hr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(ir),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};gr.DEFAULT_UP=new B(0,1,0),gr.DEFAULT_MATRIX_AUTO_UPDATE=!0,gr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _r=new B,vr=new B,yr=new B,br=new B,xr=new B,Sr=new B,Cr=new B,wr=new B,Tr=new B,Er=new B,ei=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_r.subVectors(e,t),r.cross(_r);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_r.subVectors(r,t),vr.subVectors(n,t),yr.subVectors(e,t);let a=_r.dot(_r),o=_r.dot(vr),s=_r.dot(yr),c=vr.dot(vr),l=vr.dot(yr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,br)!==null&&br.x>=0&&br.y>=0&&br.x+br.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,br)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,br.x),s.addScaledVector(a,br.y),s.addScaledVector(o,br.z),s)}static isFrontFacing(e,t,n,r){return _r.subVectors(n,t),vr.subVectors(e,t),_r.cross(vr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _r.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),_r.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xr.subVectors(r,n),Sr.subVectors(i,n),wr.subVectors(e,n);let s=xr.dot(wr),c=Sr.dot(wr);if(s<=0&&c<=0)return t.copy(n);Tr.subVectors(e,r);let l=xr.dot(Tr),u=Sr.dot(Tr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(xr,a);Er.subVectors(e,i);let f=xr.dot(Er),p=Sr.dot(Er);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ni={h:0,s:0,l:0},ri={h:0,s:0,l:0};function ii(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=E){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=we.workingColorSpace){return this.r=e,this.g=t,this.b=n,we.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=we.workingColorSpace){if(e=ue(e,1),t=P(t,0,1),n=P(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ii(i,r,e+1/3),this.g=ii(i,r,e),this.b=ii(i,r,e-1/3)}return we.toWorkingColorSpace(this,r),this}setStyle(e,t=E){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=E){let n=ti[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Te(e.r),this.g=Te(e.g),this.b=Te(e.b),this}copyLinearToSRGB(e){return this.r=Ee(e.r),this.g=Ee(e.g),this.b=Ee(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=E){return we.fromWorkingColorSpace(ai.copy(this),e),Math.round(P(ai.r*255,0,255))*65536+Math.round(P(ai.g*255,0,255))*256+Math.round(P(ai.b*255,0,255))}getHexString(e=E){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=we.workingColorSpace){we.fromWorkingColorSpace(ai.copy(this),t);let n=ai.r,r=ai.g,i=ai.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=we.workingColorSpace){return we.fromWorkingColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=E){we.fromWorkingColorSpace(ai.copy(this),e);let t=ai.r,n=ai.g,r=ai.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(ri);let n=de(ni.h,ri.h,t),r=de(ni.s,ri.s,t),i=de(ni.l,ri.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new V;V.NAMES=ti;var oi=0,si=class extends ie{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=le(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=M,this.stencilZFail=M,this.stencilZPass=M,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},li=new B,ui=new F,di=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=N,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=d,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return R(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXY(t,ui.x,ui.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=me(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=he(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=me(t,this.array)),t}setX(e,t){return this.normalized&&(t=he(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=me(t,this.array)),t}setY(e,t){return this.normalized&&(t=he(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=me(t,this.array)),t}setZ(e,t){return this.normalized&&(t=he(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=me(t,this.array)),t}setW(e,t){return this.normalized&&(t=he(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=he(t,this.array),n=he(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=he(t,this.array),n=he(n,this.array),r=he(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=he(t,this.array),n=he(n,this.array),r=he(r,this.array),i=he(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},fi=class extends di{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pi=class extends di{constructor(e,t,n){super(new Uint32Array(e),t,n)}},H=class extends di{constructor(e,t,n){super(new Float32Array(e),t,n)}},mi=0,hi=new gn,gi=new gr,_i=new B,vi=new ht,yi=new ht,bi=new B,xi=class e extends ie{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=le(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_e(e)?pi:fi)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new I().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return gi.lookAt(e),gi.updateMatrix(),this.applyMatrix4(gi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new H(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vi.setFromBufferAttribute(n),this.morphTargetsRelative?(bi.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(bi),bi.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(bi)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yi.setFromBufferAttribute(n),this.morphTargetsRelative?(bi.addVectors(vi.min,yi.min),vi.expandByPoint(bi),bi.addVectors(vi.max,yi.max),vi.expandByPoint(bi)):(vi.expandByPoint(yi.min),vi.expandByPoint(yi.max))}vi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bi.fromBufferAttribute(a,t),o&&(_i.fromBufferAttribute(e,t),bi.add(_i)),r=Math.max(r,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new di(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let c=new B,l=new B,u=new B,d=new F,f=new F,p=new F,m=new B,h=new B;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new B,y=new B,b=new B,x=new B;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new di(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new di(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Si=new gn,Ci=new hn,wi=new sn,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new F,aa=new F,oa=new F,sa=new B,ca=new B,la=new B,ua=new B,da=new B,fa=class extends gr{constructor(e=new xi,t=new ci){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ra.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(na.fromBufferAttribute(s,e),a?ra.addScaledVector(na,r):ra.addScaledVector(na.sub(t),r))}t.add(ra)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wi.copy(n.boundingSphere),wi.applyMatrix4(i),Ci.copy(e.ray).recast(e.near),wi.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(wi,Ti)===null||Ci.origin.distanceToSquared(Ti)>(e.far-e.near)**2)||(Si.copy(i).invert(),Ci.copy(e.ray).applyMatrix4(Si),(n.boundingBox===null||Ci.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ma(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ma(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ma(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ma(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pa(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;da.copy(s),da.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(da);return c<n.near||c>n.far?null:{distance:c,point:da.clone(),object:e}}function ma(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ei),e.getVertexPosition(c,ea),e.getVertexPosition(l,ta);let u=pa(e,t,n,r,Ei,ea,ta,ua);if(u){i&&(ia.fromBufferAttribute(i,s),aa.fromBufferAttribute(i,c),oa.fromBufferAttribute(i,l),u.uv=ei.getInterpolation(ua,Ei,ea,ta,ia,aa,oa,new F)),a&&(ia.fromBufferAttribute(a,s),aa.fromBufferAttribute(a,c),oa.fromBufferAttribute(a,l),u.uv1=ei.getInterpolation(ua,Ei,ea,ta,ia,aa,oa,new F)),o&&(sa.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,c),la.fromBufferAttribute(o,l),u.normal=ei.getInterpolation(ua,Ei,ea,ta,sa,ca,la,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new B,materialIndex:0};ei.getNormal(Ei,ea,ta,e.normal),u.face=e}return u}var ha=class e extends xi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ga(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function _a(e){let t={};for(let n=0;n<e.length;n++){let r=ga(e[n]);for(let e in r)t[e]=r[e]}return t}function va(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ya(e){return e.getRenderTarget()===null?e.outputColorSpace:we.workingColorSpace}var ba={clone:ga,merge:_a},xa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ca=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xa,this.fragmentShader=Sa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=va(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wa=class extends gr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=re}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ta=new B,Ea=new F,eo=new F,to=class extends wa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ce*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(se*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ce*2*Math.atan(Math.tan(se*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z),Ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ta.x,Ta.y).multiplyScalar(-e/Ta.z)}getViewSize(e,t){return this.getViewBounds(e,Ea,eo),t.subVectors(eo,Ea)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(se*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},no=-90,ro=1,io=class extends gr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new to(no,ro,e,t);r.layers=this.layers,this.add(r);let i=new to(no,ro,e,t);i.layers=this.layers,this.add(i);let a=new to(no,ro,e,t);a.layers=this.layers,this.add(a);let o=new to(no,ro,e,t);o.layers=this.layers,this.add(o);let s=new to(no,ro,e,t);s.layers=this.layers,this.add(s);let c=new to(no,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ao=class extends ot{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oo=class extends lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ao(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?o:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ha(5,5,5),i=new Ca({name:`CubemapFromEquirect`,uniforms:ga(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fa(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new io(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},so=new B,co=new B,lo=new I,uo=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=so.subVectors(n,t).cross(co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(so),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lo.getNormalMatrix(e),r=this.coplanarPoint(so).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fo=new sn,po=new B,mo=class{constructor(e=new uo,t=new uo,n=new uo,r=new uo,i=new uo,a=new uo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=re){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fo)}intersectsSprite(e){return fo.center.set(0,0,0),fo.radius=.7071067811865476,fo.applyMatrix4(e.matrixWorld),this.intersectsSphere(fo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(po.x=r.normal.x>0?e.max.x:e.min.x,po.y=r.normal.y>0?e.max.y:e.min.y,po.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ho(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function go(e,t){let n=t.isWebGL2,r=new WeakMap;function i(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer(),c;if(e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback(),i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}function a(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))},update:function(e,t){if(e.isGLBufferAttribute){let t=r.get(e);(!t||t.version<e.version)&&r.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}e.isInterleavedBufferAttribute&&(e=e.data);let n=r.get(e);if(n===void 0)r.set(e,i(e,t));else if(n.version<e.version){if(n.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);a(n.buffer,e,t),n.version=e.version}}}}var _o=class e extends xi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},W={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},vo={basic:{uniforms:_a([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:_a([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:_a([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:_a([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:_a([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new V(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:_a([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:_a([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:_a([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:_a([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:_a([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:_a([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distanceRGBA:{uniforms:_a([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distanceRGBA_vert,fragmentShader:U.distanceRGBA_frag},shadow:{uniforms:_a([W.lights,W.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};vo.physical={uniforms:_a([vo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var yo={r:0,b:0,g:0},bo=new En,xo=new gn;function So(e,t,n,r,i,a,o){let s=new V(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(t,n){t.getRGB(yo,ya(e)),r.buffers.color.setClear(yo.r,yo.g,yo.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,m(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,m(s,c)},render:function(a,h){let g=!1,_=h.isScene===!0?h.background:null;_&&_.isTexture&&(_=(h.backgroundBlurriness>0?n:t).get(_)),_===null?m(s,c):_&&_.isColor&&(m(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new fa(new ha(1,1,1),new Ca({name:`BackgroundCubeMaterial`,uniforms:ga(vo.backgroundCube.uniforms),vertexShader:vo.backgroundCube.vertexShader,fragmentShader:vo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),bo.copy(h.backgroundRotation),bo.x*=-1,bo.y*=-1,bo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bo.y*=-1,bo.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xo.makeRotationFromEuler(bo)),u.material.toneMapped=we.getTransfer(_.colorSpace)!==j,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new fa(new _o(2,2),new Ca({name:`BackgroundMaterial`,uniforms:ga(vo.background.uniforms),vertexShader:vo.background.vertexShader,fragmentShader:vo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,l.material.toneMapped=we.getTransfer(_.colorSpace)!==j,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}}}function Co(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=m(null),l=c,u=!1;function d(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function f(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function p(t,n,i){let o=i.wireframe===!0,c=s[t.id];c===void 0&&(c={},s[t.id]=c);let l=c[n.id];l===void 0&&(l={},c[n.id]=l);let u=l[o];return u===void 0&&(u=m(r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()),l[o]=u),u}function m(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function h(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}function g(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}function _(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function v(e){y(e,0)}function y(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function b(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function x(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function S(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;_();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)y(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)v(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)x(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)y(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)v(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)x(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}b()}function C(){w(),u=!0,l!==c&&(l=c,d(l.object))}function w(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(t,r,i,a,s){let c=!1;if(o){let e=p(a,i,r);l!==e&&(l=e,d(l.object)),(c=h(t,a,i,s))&&g(t,a,i,s)}else{let e=r.wireframe===!0;(l.geometry!==a.id||l.program!==i.id||l.wireframe!==e)&&(l.geometry=a.id,l.program=i.id,l.wireframe=e,c=!0)}s!==null&&n.update(s,e.ELEMENT_ARRAY_BUFFER),(c||u)&&(u=!1,S(t,r,i,a),s!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(s).buffer))},reset:C,resetDefaultState:w,dispose:function(){C();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)f(n[e].object),delete n[e];delete t[e]}delete s[e]}},releaseStatesOfGeometry:function(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)f(n[e].object),delete n[e];delete t[e]}delete s[e.id]},releaseStatesOfProgram:function(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)f(r[e].object),delete r[e];delete n[e.id]}},initAttributes:_,enableAttribute:v,disableUnusedAttributes:b}}function wo(e,t,n,r){let i=r.isWebGL2,a;this.setMode=function(e){a=e},this.render=function(t,r){e.drawArrays(a,t,r),n.update(r,a,1)},this.renderInstances=function(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)},this.renderMultiDraw=function(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}}function To(e,t,n){let r;function i(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let a=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,o=n.precision===void 0?`highp`:n.precision,s=i(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=a||t.has(`WEBGL_draw_buffers`),l=n.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=a||t.has(`OES_texture_float`),b=v&&y,x=a?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:b,maxSamples:x}}function Eo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new uo,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function es(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new oo(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var ts=class extends wa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ns=4,rs=[.125,.215,.35,.446,.526,.582],is=20,as=new ts,os=new V,ss=null,cs=0,ls=0,us=(1+Math.sqrt(5))/2,ds=1/us,fs=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,us,ds),new B(0,us,-ds),new B(ds,0,us),new B(-ds,0,us),new B(us,ds,0),new B(-us,ds,0)],ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){ss=this._renderer.getRenderTarget(),cs=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ys(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ss,cs,ls),e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ss=this._renderer.getRenderTarget(),cs=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:f,format:m,colorSpace:D,depthBuffer:!1},r=hs(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hs(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ms(r)),this._blurMaterial=_s(r,e,t)}return r}_compileMaterial(e){let t=new fa(this._lodPlanes[0],e);this._renderer.compile(t,as)}_sceneToCubeUV(e,t,n,r){let i=new to(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(os),s.toneMapping=0,s.autoClear=!1;let u=new ci({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new fa(new ha,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(os),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;gs(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ys()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vs());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new fa(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;gs(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,as)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=fs[(t-1)%fs.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new fa(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):is;m>is&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let h=[],g=0;for(let e=0;e<is;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];gs(t,3*v*(r>_-ns?r-_+ns:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,as)}};function ms(e){let t=[],n=[],r=[],i=e,a=e-ns+1+rs.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-ns?s=rs[o-e+ns-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new xi;h.setAttribute(`position`,new di(f,3)),h.setAttribute(`uv`,new di(p,2)),h.setAttribute(`faceIndex`,new di(m,1)),t.push(h),i>ns&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function hs(e,t,n){let r=new lt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function gs(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _s(e,t,n){let r=new Float32Array(is),i=new B(0,1,0);return new Ca({name:`SphericalGaussianBlur`,defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function vs(){return new Ca({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ys(){return new Ca({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bs(){return`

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
	`}function xs(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let r=t.get(a);return n===null&&(n=new ps(e)),r=s?n.fromEquirectangular(a,r):n.fromCubemap(a,r),t.set(a,r),r.texture}if(t.has(a))return t.get(a).texture;{let o=a.image;if(s&&o&&o.height>0||c&&o&&r(o)){n===null&&(n=new ps(e));let r=s?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,r),a.addEventListener(`dispose`,i),r.texture}return null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Ss(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Cs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(_e(n)?pi:fi)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ws(e,t,n,r){let i=r.isWebGL2,a,o,s;this.setMode=function(e){a=e},this.setIndex=function(e){o=e.type,s=e.bytesPerElement},this.render=function(t,r){e.drawElements(a,r,o,t*s),n.update(r,a,1)},this.renderInstances=function(r,c,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,c,o,r*s,l),n.update(c,a,l)},this.renderMultiDraw=function(e,r,i){if(i===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<i;t++)this.render(e[t]/s,r[t]);else{c.multiDrawElementsWEBGL(a,r,0,o,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}}function Ts(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function Es(e,t){return e[0]-t[0]}function ec(e,t){return Math.abs(t[1])-Math.abs(e[1])}function tc(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new st,s=[];for(let e=0;e<8;e++)s[e]=[e,0];return{update:function(c,l,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],f=l.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),r===!0&&(p=3);let m=l.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*i),_=new ut(g,m,h,i);_.type=d,_.needsUpdate=!0;let v=p*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=f[t],l=m*h*4*t;for(let t=0;t<i.count;t++){let c=t*v;e===!0&&(o.fromBufferAttribute(i,t),g[l+c+0]=o.x,g[l+c+1]=o.y,g[l+c+2]=o.z,g[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),g[l+c+4]=o.x,g[l+c+5]=o.y,g[l+c+6]=o.z,g[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),g[l+c+8]=o.x,g[l+c+9]=o.y,g[l+c+10]=o.z,g[l+c+11]=s.itemSize===4?o.w:1)}}s={count:i,texture:_,size:new F(m,h)},a.set(l,s);function y(){_.dispose(),a.delete(l),l.removeEventListener(`dispose`,y)}l.addEventListener(`dispose`,y)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(e,`morphTexture`,c.morphTexture,n);else{let t=0;for(let e=0;e<f.length;e++)t+=f[e];let n=l.morphTargetsRelative?1:1-t;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),u.getUniforms().setValue(e,`morphTargetInfluences`,f)}u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=f===void 0?0:f.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=f[e]}n.sort(ec);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(Es);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let d=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,d),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}}}function nc(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var rc=class extends ot{constructor(e,t,n,i,a,o,s,c,l,d){if((d=d===void 0?h:d)!==1026&&d!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&d===1026&&(n=u),n===void 0&&d===1027&&(n=p),super(null,i,a,o,s,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s===void 0?r:s,this.minFilter=c===void 0?r:c,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ic=new ot,ac=new rc(1,1);ac.compareFunction=515;var oc=new ut,sc=new dt,cc=new ao,lc=[],uc=[],dc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function mc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lc[i];if(a===void 0&&(a=new Float32Array(i),lc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _c(e,t){let n=uc[t];n===void 0&&(n=new Int32Array(t),uc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hc(n,t))return;e.uniform2fv(this.addr,t),gc(n,t)}}function bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hc(n,t))return;e.uniform3fv(this.addr,t),gc(n,t)}}function xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hc(n,t))return;e.uniform4fv(this.addr,t),gc(n,t)}}function Sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gc(n,t)}else{if(hc(n,r))return;pc.set(r),e.uniformMatrix2fv(this.addr,!1,pc),gc(n,r)}}function Cc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gc(n,t)}else{if(hc(n,r))return;fc.set(r),e.uniformMatrix3fv(this.addr,!1,fc),gc(n,r)}}function wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gc(n,t)}else{if(hc(n,r))return;dc.set(r),e.uniformMatrix4fv(this.addr,!1,dc),gc(n,r)}}function Tc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hc(n,t))return;e.uniform2iv(this.addr,t),gc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hc(n,t))return;e.uniform3iv(this.addr,t),gc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hc(n,t))return;e.uniform4iv(this.addr,t),gc(n,t)}}function nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hc(n,t))return;e.uniform2uiv(this.addr,t),gc(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hc(n,t))return;e.uniform3uiv(this.addr,t),gc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hc(n,t))return;e.uniform4uiv(this.addr,t),gc(n,t)}}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?ac:ic;n.setTexture2D(t||a,i)}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sc,i)}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||cc,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||oc,i)}function ul(e){switch(e){case 5126:return vc;case 35664:return yc;case 35665:return bc;case 35666:return xc;case 35674:return Sc;case 35675:return Cc;case 35676:return wc;case 5124:case 35670:return Tc;case 35667:case 35671:return Ec;case 35668:case 35672:return el;case 35669:case 35673:return tl;case 5125:return nl;case 36294:return rl;case 36295:return il;case 36296:return al;case 35678:case 36198:case 36298:case 36306:case 35682:return ol;case 35679:case 36299:case 36307:return sl;case 35680:case 36300:case 36308:case 36293:return cl;case 36289:case 36303:case 36311:case 36292:return ll}}function dl(e,t){e.uniform1fv(this.addr,t)}function fl(e,t){let n=mc(t,this.size,2);e.uniform2fv(this.addr,n)}function pl(e,t){let n=mc(t,this.size,3);e.uniform3fv(this.addr,n)}function ml(e,t){let n=mc(t,this.size,4);e.uniform4fv(this.addr,n)}function hl(e,t){let n=mc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gl(e,t){let n=mc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _l(e,t){let n=mc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vl(e,t){e.uniform1iv(this.addr,t)}function yl(e,t){e.uniform2iv(this.addr,t)}function bl(e,t){e.uniform3iv(this.addr,t)}function xl(e,t){e.uniform4iv(this.addr,t)}function Sl(e,t){e.uniform1uiv(this.addr,t)}function Cl(e,t){e.uniform2uiv(this.addr,t)}function wl(e,t){e.uniform3uiv(this.addr,t)}function Tl(e,t){e.uniform4uiv(this.addr,t)}function El(e,t,n){let r=this.cache,i=t.length,a=_c(n,i);hc(r,a)||(e.uniform1iv(this.addr,a),gc(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||ic,a[e])}function eu(e,t,n){let r=this.cache,i=t.length,a=_c(n,i);hc(r,a)||(e.uniform1iv(this.addr,a),gc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sc,a[e])}function tu(e,t,n){let r=this.cache,i=t.length,a=_c(n,i);hc(r,a)||(e.uniform1iv(this.addr,a),gc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||cc,a[e])}function nu(e,t,n){let r=this.cache,i=t.length,a=_c(n,i);hc(r,a)||(e.uniform1iv(this.addr,a),gc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||oc,a[e])}function ru(e){switch(e){case 5126:return dl;case 35664:return fl;case 35665:return pl;case 35666:return ml;case 35674:return hl;case 35675:return gl;case 35676:return _l;case 5124:case 35670:return vl;case 35667:case 35671:return yl;case 35668:case 35672:return bl;case 35669:case 35673:return xl;case 5125:return Sl;case 36294:return Cl;case 36295:return wl;case 36296:return Tl;case 35678:case 36198:case 36298:case 36306:case 35682:return El;case 35679:case 36299:case 36307:return eu;case 35680:case 36300:case 36308:case 36293:return tu;case 36289:case 36303:case 36311:case 36292:return nu}}var iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ul(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ru(t.type)}},ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function cu(e,t){e.seq.push(t),e.map[t.id]=t}function lu(e,t,n){let r=e.name,i=r.length;for(su.lastIndex=0;;){let a=su.exec(r),o=su.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cu(n,l===void 0?new iu(s,e,t):new au(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ou(s),cu(n,e)),n=e}}}var uu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lu(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function du(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fu=37297,pu=0;function mu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function hu(e){let t=we.getPrimaries(we.workingColorSpace),n=we.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case D:case k:return[r,`LinearTransferOETF`];case E:case O:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}function gu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mu(e.getShaderSource(t),r)}return i}function _u(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function vu(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.alphaToCoverage||e.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(xu).join(`
`)}function yu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function bu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xu(e){return e!==``}function Su(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(e){return e.replace(wu,ed)}var Eu=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function ed(e,t){let n=U[t];if(n===void 0){let e=Eu.get(t);if(e!==void 0)n=U[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Tu(n)}var td=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(e){return e.replace(td,rd)}function rd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function id(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	`;return e.isWebGL2&&(t+=`precision ${e.precision} sampler3D;
		precision ${e.precision} sampler2DArray;
		precision ${e.precision} sampler2DShadow;
		precision ${e.precision} samplerCubeShadow;
		precision ${e.precision} sampler2DArrayShadow;
		precision ${e.precision} isampler2D;
		precision ${e.precision} isampler3D;
		precision ${e.precision} isamplerCube;
		precision ${e.precision} isampler2DArray;
		precision ${e.precision} usampler2D;
		precision ${e.precision} usampler3D;
		precision ${e.precision} usamplerCube;
		precision ${e.precision} usampler2DArray;
		`),e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function ad(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function od(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function sd(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function cd(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function ld(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=ad(n),d=od(n),f=sd(n),p=cd(n),m=n.isWebGL2?``:vu(n),h=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xu).join(`
`),g=yu(o),_=a.createProgram(),v,y,b=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(xu).join(`
`)).length>0&&(v+=`
`),(y=[m,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(xu).join(`
`)).length>0&&(y+=`
`)):(v=[id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xu).join(`
`),y=[m,id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:_u(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=hu(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xu).join(`
`)),s=Tu(s),s=Su(s,n),s=Cu(s,n),c=Tu(c),c=Su(c,n),c=Cu(c,n),s=nd(s),c=nd(c),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,v=[h,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+v,y=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+y);let x=b+v+s,S=b+y+c,C=du(a,a.VERTEX_SHADER,x),w=du(a,a.FRAGMENT_SHADER,S);a.attachShader(_,C),a.attachShader(_,w),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(_,0,`position`):a.bindAttribLocation(_,0,n.index0AttributeName),a.linkProgram(_);function T(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(_).trim(),r=a.getShaderInfoLog(C).trim(),i=a.getShaderInfoLog(w).trim(),o=!0,s=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,_,C,w);else{let e=gu(a,C,`vertex`),r=gu(a,w,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?(r===``||i===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:v},fragmentShader:{log:i,prefix:y}})}a.deleteShader(C),a.deleteShader(w),E=new uu(a,_),D=bu(a,_)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let D;this.getAttributes=function(){return D===void 0&&T(this),D};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=a.getProgramParameter(_,fu)),O},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pu++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}var ud=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=ud++,this.code=e,this.usedTimes=0}};function pd(e,t,n,r,i,a,o){let s=new er,c=new dd,l=new Set,u=[],d=i.isWebGL2,f=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,h={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function g(e){return l.add(e),e===0?`uv`:`uv${e}`}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.instancingMorph&&s.enable(4),t.matcap&&s.enable(5),t.envMap&&s.enable(6),t.normalMapObjectSpace&&s.enable(7),t.normalMapTangentSpace&&s.enable(8),t.clearcoat&&s.enable(9),t.iridescence&&s.enable(10),t.alphaTest&&s.enable(11),t.vertexColors&&s.enable(12),t.vertexAlphas&&s.enable(13),t.vertexUv1s&&s.enable(14),t.vertexUv2s&&s.enable(15),t.vertexUv3s&&s.enable(16),t.vertexTangents&&s.enable(17),t.anisotropy&&s.enable(18),t.alphaHash&&s.enable(19),t.batching&&s.enable(20),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.alphaToCoverage&&s.enable(20),e.push(s.mask)}return{getParameters:function(a,s,u,_,v){let y=_.fog,b=v.geometry,x=a.isMeshStandardMaterial?_.environment:null,S=(a.isMeshStandardMaterial?n:t).get(a.envMap||x),C=S&&S.mapping===306?S.image.height:null,w=h[a.type];a.precision!==null&&(m=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,m,`instead.`);let T=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,E=T===void 0?0:T.length,O=0,k,A,j,ee;if(b.morphAttributes.position!==void 0&&(O=1),b.morphAttributes.normal!==void 0&&(O=2),b.morphAttributes.color!==void 0&&(O=3),w){let e=vo[w];k=e.vertexShader,A=e.fragmentShader}else k=a.vertexShader,A=a.fragmentShader,c.update(a),j=c.getVertexShaderID(a),ee=c.getFragmentShaderID(a);let M=e.getRenderTarget(),N=v.isInstancedMesh===!0,te=v.isBatchedMesh===!0,ne=!!a.map,re=!!a.matcap,ie=!!S,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,ce=!!a.normalMap,le=!!a.displacementMap,P=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,me=a.iridescence>0,he=a.sheen>0,ge=a.transmission>0,F=fe&&!!a.anisotropyMap,I=pe&&!!a.clearcoatMap,L=pe&&!!a.clearcoatNormalMap,_e=pe&&!!a.clearcoatRoughnessMap,ve=me&&!!a.iridescenceMap,ye=me&&!!a.iridescenceThicknessMap,be=he&&!!a.sheenColorMap,R=he&&!!a.sheenRoughnessMap,xe=!!a.specularMap,Se=!!a.specularColorMap,z=!!a.specularIntensityMap,Ce=ge&&!!a.transmissionMap,Te=ge&&!!a.thicknessMap,Ee=!!a.gradientMap,et=!!a.alphaMap,tt=a.alphaTest>0,nt=!!a.alphaHash,rt=!!a.extensions,it=0;a.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(it=e.toneMapping);let at={isWebGL2:d,shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:k,fragmentShader:A,defines:a.defines,customVertexShaderID:j,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:m,batching:te,instancing:N,instancingColor:N&&v.instanceColor!==null,instancingMorph:N&&v.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:D,alphaToCoverage:!!a.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&S.mapping,envMapCubeUVHeight:C,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:p&&le,emissiveMap:P,normalMapObjectSpace:ce&&a.normalMapType===1,normalMapTangentSpace:ce&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:F,clearcoat:pe,clearcoatMap:I,clearcoatNormalMap:L,clearcoatRoughnessMap:_e,iridescence:me,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:he,sheenColorMap:be,sheenRoughnessMap:R,specularMap:xe,specularColorMap:Se,specularIntensityMap:z,transmission:ge,transmissionMap:Ce,thicknessMap:Te,gradientMap:Ee,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:nt,combine:a.combine,mapUv:ne&&g(a.map.channel),aoMapUv:ae&&g(a.aoMap.channel),lightMapUv:oe&&g(a.lightMap.channel),bumpMapUv:se&&g(a.bumpMap.channel),normalMapUv:ce&&g(a.normalMap.channel),displacementMapUv:le&&g(a.displacementMap.channel),emissiveMapUv:P&&g(a.emissiveMap.channel),metalnessMapUv:ue&&g(a.metalnessMap.channel),roughnessMapUv:de&&g(a.roughnessMap.channel),anisotropyMapUv:F&&g(a.anisotropyMap.channel),clearcoatMapUv:I&&g(a.clearcoatMap.channel),clearcoatNormalMapUv:L&&g(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&g(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&g(a.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&g(a.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(a.sheenColorMap.channel),sheenRoughnessMapUv:R&&g(a.sheenRoughnessMap.channel),specularMapUv:xe&&g(a.specularMap.channel),specularColorMapUv:Se&&g(a.specularColorMap.channel),specularIntensityMapUv:z&&g(a.specularIntensityMap.channel),transmissionMapUv:Ce&&g(a.transmissionMap.channel),thicknessMapUv:Te&&g(a.thicknessMap.channel),alphaMapUv:et&&g(a.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(ce||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!b.attributes.uv&&(ne||et),fog:!!y,useFog:a.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:v.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:O,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,useLegacyLights:e._useLegacyLights,decodeVideoTexture:ne&&a.map.isVideoTexture===!0&&we.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:rt&&a.extensions.derivatives===!0,extensionFragDepth:rt&&a.extensions.fragDepth===!0,extensionDrawBuffers:rt&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:rt&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:rt&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:rt&&a.extensions.multiDraw===!0&&r.has(`WEBGL_multi_draw`),rendererExtensionFragDepth:d||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:d||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:d||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=h[e.type],n;if(t){let e=vo[t];n=ba.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new ld(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function md(){let e=new WeakMap;return{get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _d(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hd),r.length>1&&r.sort(t||gd),i.length>1&&i.sort(t||gd)}}}function vd(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _d,e.set(t,[i])):n>=r.length?(i=new _d,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function bd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xd=0;function Sd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cd(e,t){let n=new yd,r=bd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new B);let a=new B,o=new gn,s=new gn;return{setup:function(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(Sd);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=W.LTC_FLOAT_1,i.rectAreaLTC2=W.LTC_FLOAT_2):(i.rectAreaLTC1=W.LTC_HALF_1,i.rectAreaLTC2=W.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=W.LTC_FLOAT_1,i.rectAreaLTC2=W.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=W.LTC_HALF_1,i.rectAreaLTC2=W.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=xd++)},setupView:function(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:i}}function wd(e,t){let n=new Cd(e,t),r=[],i=[];return{init:function(){r.length=0,i.length=0},state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:function(e){n.setup(r,e)},setupLightsView:function(e){n.setupView(r,e)},pushLight:function(e){r.push(e)},pushShadow:function(e){i.push(e)}}}function Td(e,t){let n=new WeakMap;return{get:function(r,i=0){let a=n.get(r),o;return a===void 0?(o=new wd(e,t),n.set(r,[o])):i>=a.length?(o=new wd(e,t),a.push(o)):o=a[i],o},dispose:function(){n=new WeakMap}}}var Ed=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=w,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ef=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},tf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nf=`uniform sampler2D shadow_pass;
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
}`;function rf(e,t,n){let i=new mo,a=new F,o=new F,s=new st,c=new Ed({depthPacking:T}),l=new ef,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:tf,fragmentShader:nf}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new xi;h.setAttribute(`position`,new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new fa(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new lt(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new lt(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function af(e,t,n){let r=n.isWebGL2,i=new function(){let t=!1,n=new st,r=null,i=new st(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},a=new function(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}},o=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},s=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new V(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ee=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),j=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(M)[1]),j=ee>=1);let N=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new st().fromArray(ne),ae=new st().fromArray(re);function oe(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(e.DEPTH_TEST),a.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){l[t]!==!0&&(e.enable(t),l[t]=!0)}function le(t){l[t]!==!1&&(e.disable(t),l[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)P[103]=e.MIN,P[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(P[103]=e.MIN_EXT,P[104]=e.MAX_EXT)}let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(le(e.BLEND),m=!1);else if(m===!1&&(ce(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(P[n],P[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function fe(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function me(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(e.polygonOffset(n,r),O=n,k=r)):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:a,stencil:o},enable:ce,disable:le,bindFramebuffer:function(t,n){return u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=n)),!0)},drawBuffers:function(r,i){let a=f,o=!1;if(r){(a=d.get(i))===void 0&&(a=[],d.set(i,a));let t=r.textures;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);if(o){if(n.isWebGL2)e.drawBuffers(a);else if(t.has(`WEBGL_draw_buffers`)===!0)t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a);else throw Error(`THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension`)}},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:de,setMaterial:function(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),a.setFunc(t.depthFunc),a.setTest(t.depthTest),a.setMask(t.depthWrite),i.setMask(t.colorWrite);let s=t.stencilWrite;o.setTest(s),s&&(o.setMask(t.stencilWriteMask),o.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),o.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=c.get(n);r===void 0&&(r=new WeakMap,c.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=c.get(n).get(t);s.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),s.set(n,r))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),l={},N=null,te={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new V(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),i.reset(),a.reset(),o.reset()}}}function of(l,d,f,m,h,g,_){let v=h.isWebGL2,y=d.has(`WEBGL_multisampled_render_to_texture`)?d.get(`WEBGL_multisampled_render_to_texture`):null,b=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),x=new F,S=new WeakMap,C,w=new WeakMap,T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ve(`canvas`)}function D(e,t,n,r){let i=1,a=z(e);if((a.width>r||a.height>r)&&(i=r/Math.max(a.width,a.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let r=t?pe:Math.floor,o=r(i*a.width),s=r(i*a.height);C===void 0&&(C=E(o,s));let c=n?E(o,s):C;return c.width=o,c.height=s,c.getContext(`2d`).drawImage(e,0,0,o,s),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+a.width+`x`+a.height+`) to (`+o+`x`+s+`).`),c}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+a.width+`x`+a.height+`).`),e}return e}function O(e){let t=z(e);return fe(t.width)&&fe(t.height)}function k(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function j(e){l.generateMipmap(e)}function ee(e,t,n,r,i=!1){if(v===!1)return t;if(e!==null){if(l[e]!==void 0)return l[e];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===l.RED&&(n===l.FLOAT&&(a=l.R32F),n===l.HALF_FLOAT&&(a=l.R16F),n===l.UNSIGNED_BYTE&&(a=l.R8)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.R8UI),n===l.UNSIGNED_SHORT&&(a=l.R16UI),n===l.UNSIGNED_INT&&(a=l.R32UI),n===l.BYTE&&(a=l.R8I),n===l.SHORT&&(a=l.R16I),n===l.INT&&(a=l.R32I)),t===l.RG&&(n===l.FLOAT&&(a=l.RG32F),n===l.HALF_FLOAT&&(a=l.RG16F),n===l.UNSIGNED_BYTE&&(a=l.RG8)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RG8UI),n===l.UNSIGNED_SHORT&&(a=l.RG16UI),n===l.UNSIGNED_INT&&(a=l.RG32UI),n===l.BYTE&&(a=l.RG8I),n===l.SHORT&&(a=l.RG16I),n===l.INT&&(a=l.RG32I)),t===l.RGBA){let e=i?A:we.getTransfer(r);n===l.FLOAT&&(a=l.RGBA32F),n===l.HALF_FLOAT&&(a=l.RGBA16F),n===l.UNSIGNED_BYTE&&(a=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT_4_4_4_4&&(a=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(a=l.RGB5_A1)}return(a===l.R16F||a===l.R32F||a===l.RG16F||a===l.RG32F||a===l.RGBA16F||a===l.RGBA32F)&&d.get(`EXT_color_buffer_float`),a}function M(e,t,n){return k(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){return e===1003||e===1004||e===1005?l.NEAREST:l.LINEAR}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),ie(t),t.isVideoTexture&&S.delete(t)}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),oe(t)}function ie(e){let t=m.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=w.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&w.delete(n)}m.remove(e)}function ae(e){let t=m.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=w.get(n);delete r[t.__cacheKey],_.memory.textures--}function oe(e){let t=m.get(e);if(e.depthTexture&&e.depthTexture.dispose(),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=m.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),_.memory.textures--),m.remove(n[e])}m.remove(e)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=m.get(e);if(e.isVideoTexture&&function(e){let t=_.render.frame;S.get(e)!==t&&(S.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(n,e,t);return}}f.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}let P={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ue={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},de={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t,n){if(t.type===1015&&d.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),n?(l.texParameteri(e,l.TEXTURE_WRAP_S,P[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,P[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,P[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ue[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ue[t.minFilter])):(l.texParameteri(e,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(e,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,l.CLAMP_TO_EDGE),(t.wrapS!==1001||t.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),l.texParameteri(e,l.TEXTURE_MAG_FILTER,N(t.magFilter)),l.texParameteri(e,l.TEXTURE_MIN_FILTER,N(t.minFilter)),t.minFilter!==1003&&t.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,de[t.compareFunction])),d.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&d.has(`OES_texture_float_linear`)===!1||v===!1&&t.type===1016&&d.has(`OES_texture_half_float_linear`)===!1)return;if(t.anisotropy>1||m.get(t).__currentAnisotropy){let n=d.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,h.getMaxAnisotropy())),m.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te));let r=t.source,i=w.get(r);i===void 0&&(i={},w.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},_.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;f.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=m.get(a);if(a.version!==o.__version||i===!0){f.activeTexture(l.TEXTURE0+n);let e=we.getPrimaries(we.workingColorSpace),s=t.colorSpace===``?null:we.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===s?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let d=function(e){return v?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}(t)&&O(t.image)===!1,m=D(t.image,d,!1,h.maxTextureSize);m=Se(t,m);let _=O(m)||v,y=g.convert(t.format,t.colorSpace),b=g.convert(t.type),x=ee(t.internalFormat,y,b,t.colorSpace,t.isVideoTexture);me(r,t,_);let S,C=t.mipmaps,w=v&&t.isVideoTexture!==!0&&x!==36196,T=o.__version===void 0||i===!0,E=a.dataReady,A=M(t,m,_);if(t.isDepthTexture)x=l.DEPTH_COMPONENT,v?x=t.type===1015?l.DEPTH_COMPONENT32F:t.type===1014?l.DEPTH_COMPONENT24:t.type===1020?l.DEPTH24_STENCIL8:l.DEPTH_COMPONENT16:t.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),t.format===1026&&x===l.DEPTH_COMPONENT&&t.type!==1012&&t.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),t.type=u,b=g.convert(t.type)),t.format===1027&&x===l.DEPTH_COMPONENT&&(x=l.DEPTH_STENCIL,t.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),t.type=p,b=g.convert(t.type))),T&&(w?f.texStorage2D(l.TEXTURE_2D,1,x,m.width,m.height):f.texImage2D(l.TEXTURE_2D,0,x,m.width,m.height,0,y,b,null));else if(t.isDataTexture){if(C.length>0&&_){w&&T&&f.texStorage2D(l.TEXTURE_2D,A,x,C[0].width,C[0].height);for(let e=0,t=C.length;e<t;e++)S=C[e],w?E&&f.texSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,b,S.data):f.texImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,y,b,S.data);t.generateMipmaps=!1}else w?(T&&f.texStorage2D(l.TEXTURE_2D,A,x,m.width,m.height),E&&f.texSubImage2D(l.TEXTURE_2D,0,0,0,m.width,m.height,y,b,m.data)):f.texImage2D(l.TEXTURE_2D,0,x,m.width,m.height,0,y,b,m.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){w&&T&&f.texStorage3D(l.TEXTURE_2D_ARRAY,A,x,C[0].width,C[0].height,m.depth);for(let e=0,n=C.length;e<n;e++)S=C[e],t.format===1023?w?E&&f.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,m.depth,y,b,S.data):f.texImage3D(l.TEXTURE_2D_ARRAY,e,x,S.width,S.height,m.depth,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?E&&f.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,S.width,S.height,m.depth,y,S.data,0,0):f.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,x,S.width,S.height,m.depth,0,S.data,0,0)}else{w&&T&&f.texStorage2D(l.TEXTURE_2D,A,x,C[0].width,C[0].height);for(let e=0,n=C.length;e<n;e++)S=C[e],t.format===1023?w?E&&f.texSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,b,S.data):f.texImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,y,b,S.data):y===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):w?E&&f.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,S.width,S.height,y,S.data):f.compressedTexImage2D(l.TEXTURE_2D,e,x,S.width,S.height,0,S.data)}}else if(t.isDataArrayTexture)w?(T&&f.texStorage3D(l.TEXTURE_2D_ARRAY,A,x,m.width,m.height,m.depth),E&&f.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,m.width,m.height,m.depth,y,b,m.data)):f.texImage3D(l.TEXTURE_2D_ARRAY,0,x,m.width,m.height,m.depth,0,y,b,m.data);else if(t.isData3DTexture)w?(T&&f.texStorage3D(l.TEXTURE_3D,A,x,m.width,m.height,m.depth),E&&f.texSubImage3D(l.TEXTURE_3D,0,0,0,0,m.width,m.height,m.depth,y,b,m.data)):f.texImage3D(l.TEXTURE_3D,0,x,m.width,m.height,m.depth,0,y,b,m.data);else if(t.isFramebufferTexture){if(T){if(w)f.texStorage2D(l.TEXTURE_2D,A,x,m.width,m.height);else{let e=m.width,t=m.height;for(let n=0;n<A;n++)f.texImage2D(l.TEXTURE_2D,n,x,e,t,0,y,b,null),e>>=1,t>>=1}}}else if(C.length>0&&_){if(w&&T){let e=z(C[0]);f.texStorage2D(l.TEXTURE_2D,A,x,e.width,e.height)}for(let e=0,t=C.length;e<t;e++)S=C[e],w?E&&f.texSubImage2D(l.TEXTURE_2D,e,0,0,y,b,S):f.texImage2D(l.TEXTURE_2D,e,x,y,b,S);t.generateMipmaps=!1}else if(w){if(T){let e=z(m);f.texStorage2D(l.TEXTURE_2D,A,x,e.width,e.height)}E&&f.texSubImage2D(l.TEXTURE_2D,0,0,0,y,b,m)}else f.texImage2D(l.TEXTURE_2D,0,x,y,b,m);k(t,_)&&j(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function I(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;f.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=m.get(i);if(i.version!==a.__version||r===!0){f.activeTexture(l.TEXTURE0+n);let e=we.getPrimaries(we.workingColorSpace),o=t.colorSpace===``?null:we.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,d=[];for(let e=0;e<6;e++)!c&&!u?d[e]=D(t.image[e],!1,!0,h.maxCubemapSize):d[e]=u?t.image[e].image:t.image[e],d[e]=Se(t,d[e]);let p=d[0],m=O(p)||v,_=g.convert(t.format,t.colorSpace),y=g.convert(t.type),b=ee(t.internalFormat,_,y,t.colorSpace),x=v&&t.isVideoTexture!==!0,S=a.__version===void 0||r===!0,C=i.dataReady,w=M(t,p,m),T;if(me(l.TEXTURE_CUBE_MAP,t,m),c){x&&S&&f.texStorage2D(l.TEXTURE_CUBE_MAP,w,b,p.width,p.height);for(let e=0;e<6;e++){T=d[e].mipmaps;for(let n=0;n<T.length;n++){let r=T[n];t.format===1023?x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,y,r.data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,b,r.width,r.height,0,_,y,r.data):_===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?C&&f.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,r.data):f.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,b,r.width,r.height,0,r.data)}}}else{if(T=t.mipmaps,x&&S){T.length>0&&w++;let e=z(d[0]);f.texStorage2D(l.TEXTURE_CUBE_MAP,w,b,e.width,e.height)}for(let e=0;e<6;e++)if(u){x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,d[e].width,d[e].height,_,y,d[e].data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,d[e].width,d[e].height,0,_,y,d[e].data);for(let t=0;t<T.length;t++){let n=T[t].image[e].image;x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,_,y,n.data):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,b,n.width,n.height,0,_,y,n.data)}}else{x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,y,d[e]):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,b,_,y,d[e]);for(let t=0;t<T.length;t++){let n=T[t];x?C&&f.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,_,y,n.image[e]):f.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,b,_,y,n.image[e])}}}k(t,m)&&j(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function L(e,t,n,r,i,a){let o=g.convert(n.format,n.colorSpace),s=g.convert(n.type),c=ee(n.internalFormat,o,s,n.colorSpace);if(!m.get(t).__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?f.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):f.texImage2D(i,a,c,e,n,0,o,s,null)}f.bindFramebuffer(l.FRAMEBUFFER,e),xe(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,m.get(n).__webglTexture,0,R(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,m.get(n).__webglTexture,a),f.bindFramebuffer(l.FRAMEBUFFER,null)}function _e(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer&&!t.stencilBuffer){let r=v===!0?l.DEPTH_COMPONENT24:l.DEPTH_COMPONENT16;if(n||xe(t)){let e=t.depthTexture;e&&e.isDepthTexture&&(e.type===1015?r=l.DEPTH_COMPONENT32F:e.type===1014&&(r=l.DEPTH_COMPONENT24));let n=R(t);xe(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,n,r,t.width,t.height):l.renderbufferStorageMultisample(l.RENDERBUFFER,n,r,t.width,t.height)}else l.renderbufferStorage(l.RENDERBUFFER,r,t.width,t.height);l.framebufferRenderbuffer(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.RENDERBUFFER,e)}else if(t.depthBuffer&&t.stencilBuffer){let r=R(t);n&&xe(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,r,l.DEPTH24_STENCIL8,t.width,t.height):xe(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,r,l.DEPTH24_STENCIL8,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,l.DEPTH_STENCIL,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=g.convert(i.format,i.colorSpace),o=g.convert(i.type),s=ee(i.internalFormat,a,o,i.colorSpace),c=R(t);n&&xe(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,t.width,t.height):xe(t)?y.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,c,s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ye(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(f.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);m.get(t.depthTexture).__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),le(t.depthTexture,0);let n=m.get(t.depthTexture).__webglTexture,r=R(t);if(t.depthTexture.format===1026)xe(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,n,0,r):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,n,0);else if(t.depthTexture.format===1027)xe(t)?y.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,n,0,r):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,n,0);else throw Error(`Unknown depthTexture format`)}function be(e){let t=m.get(e),n=e.isWebGLCubeRenderTarget===!0;if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);ye(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)f.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]=l.createRenderbuffer(),_e(t.__webglDepthbuffer[n],e,!1)}else f.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer=l.createRenderbuffer(),_e(t.__webglDepthbuffer,e,!1);f.bindFramebuffer(l.FRAMEBUFFER,null)}function R(e){return Math.min(h.maxSamples,e.samples)}function xe(e){let t=m.get(e);return v&&e.samples>0&&d.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||n!==`srgb-linear`&&n!==``&&(we.getTransfer(n)===`srgb`?v===!1?d.has(`EXT_sRGB`)===!0&&r===1023?(e.format=ne,e.minFilter=o,e.generateMipmaps=!1):t=tt.sRGBToLinear(t):(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function z(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(x.width=e.naturalWidth||e.width,x.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(x.width=e.displayWidth,x.height=e.displayHeight):(x.width=e.width,x.height=e.height),x}this.allocateTextureUnit=function(){let e=se;return e>=h.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+h.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?ge(n,e,t):f.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)},this.setTexture3D=function(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?ge(n,e,t):f.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=function(e,t){let n=m.get(e);e.version>0&&n.__version!==e.version?I(n,e,t):f.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)},this.rebindTextures=function(e,t,n){let r=m.get(e);t!==void 0&&L(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&be(e)},this.setupRenderTarget=function(e){let t=e.texture,n=m.get(e),r=m.get(t);e.addEventListener(`dispose`,re);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1,s=O(e)||v;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,_.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(v&&t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(v&&t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o){if(h.drawBuffers)for(let e=0,t=i.length;e<t;e++){let t=m.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),_.memory.textures++)}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(v&&e.samples>0&&xe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],f.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=g.convert(r.format,r.colorSpace),o=g.convert(r.type),s=ee(r.internalFormat,a,o,r.colorSpace,e.isXRRenderTarget===!0),c=R(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),_e(n.__webglDepthRenderbuffer,e,!0)),f.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){f.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t,s);for(let r=0;r<6;r++)if(v&&t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)L(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else L(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t,s)&&j(l.TEXTURE_CUBE_MAP),f.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=m.get(r);f.bindTexture(l.TEXTURE_2D,a.__webglTexture),me(l.TEXTURE_2D,r,s),L(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,l.TEXTURE_2D,0),k(r,s)&&j(l.TEXTURE_2D)}f.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(v?i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),f.bindTexture(i,r.__webglTexture),me(i,t,s),v&&t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)L(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else L(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t,s)&&j(i),f.unbindTexture()}e.depthBuffer&&be(e)},this.updateRenderTargetMipmap=function(e){let t=O(e)||v,n=e.textures;for(let r=0,i=n.length;r<i;r++){let i=n[r];if(k(i,t)){let t=e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:l.TEXTURE_2D,n=m.get(i).__webglTexture;f.bindTexture(t,n),j(t),f.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(v&&e.samples>0&&xe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=[],o=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,s=m.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)f.bindFramebuffer(l.FRAMEBUFFER,s.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),f.bindFramebuffer(l.FRAMEBUFFER,s.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);f.bindFramebuffer(l.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),f.bindFramebuffer(l.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let u=0;u<t.length;u++){a.push(l.COLOR_ATTACHMENT0+u),e.depthBuffer&&a.push(o);let d=s.__ignoreDepthValues!==void 0&&s.__ignoreDepthValues;if(d===!1&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),c&&l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,s.__webglColorRenderbuffer[u]),d===!0&&(l.invalidateFramebuffer(l.READ_FRAMEBUFFER,[o]),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[o])),c){let e=m.get(t[u]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),b&&l.invalidateFramebuffer(l.READ_FRAMEBUFFER,a)}if(f.bindFramebuffer(l.READ_FRAMEBUFFER,null),f.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){f.bindFramebuffer(l.FRAMEBUFFER,s.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,s.__webglColorRenderbuffer[e]);let n=m.get(t[e]).__webglTexture;f.bindFramebuffer(l.FRAMEBUFFER,s.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}f.bindFramebuffer(l.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=L,this.useMultisampledRTT=xe}function sf(e,t,n){let r=n.isWebGL2;return{convert:function(n,i=``){let a,o=we.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`))===null?null:a.HALF_FLOAT_OES;if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return(a=t.get(`EXT_sRGB`))===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if((a=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((a=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((a=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return(a=t.get(`WEBGL_compressed_texture_etc1`))===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if((a=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((a=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((a=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((a=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`))===null?null:a.UNSIGNED_INT_24_8_WEBGL:e[n]===void 0?null:e[n]}}}var cf=class extends to{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},lf=class extends gr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},uf={type:`move`},df=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ff=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new ot,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Ca({extensions:{fragDepth:!0},vertexShader:ff,fragmentShader:pf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fa(new _o(20,20),n)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},hf=class extends ie{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,d=null,f=null,_=null,v=null,y=null,b=new mf,x=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new F,D=null,O=new to;O.layers.enable(1),O.viewport=new st;let k=new to;k.layers.enable(2),k.viewport=new st;let A=[O,k],j=new cf;j.layers.enable(1),j.layers.enable(2);let ee=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new df,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new df,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new df,w[e]=t),t.getHandSpace()};function N(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}ee=null,M=null,b.reset(),e.setRenderTarget(S),v=null,_=null,f=null,r=null,C=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),C=new lt(v.framebufferWidth,v.framebufferHeight,{format:m,type:l,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let n=null,a=null,o=null;x.depth&&(o=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?g:h,a=x.stencil?p:u);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=new XRWebGLBinding(r,t),_=f.createProjectionLayer(s),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),C=new lt(_.textureWidth,_.textureHeight,{format:m,type:l,depthTexture:new rc(_.textureWidth,_.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let c=e.properties.get(C);c.__ignoreDepthValues=_.ignoreDepthValues}C.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let re=new B,ie=new B;function ae(e,t,n){re.setFromMatrixPosition(t.matrixWorld),ie.setFromMatrixPosition(n.matrixWorld);let r=re.distanceTo(ie),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;b.texture!==null&&(e.near=b.depthNear,e.far=b.depthFar),j.near=k.near=O.near=e.near,j.far=k.far=O.far=e.far,(ee!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,M=j.far,O.near=ee,O.far=M,k.near=ee,k.far=M,O.updateProjectionMatrix(),k.updateProjectionMatrix(),e.updateProjectionMatrix());let t=e.parent,n=j.cameras;oe(j,t);for(let e=0;e<n.length;e++)oe(n[e],t);n.length===2?ae(j,O,k):j.projectionMatrix.copy(O.projectionMatrix),se(e,j,t)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(_!==null||v!==null)return s},this.setFoveation=function(e){s=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null};let le=null,P=new ho;P.setAnimationLoop(function(t,i){if(d=i.getViewerPose(c||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(C,v.framebuffer),e.setRenderTarget(C));let n=!1;t.length!==j.cameras.length&&(j.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(v!==null)a=v.getViewport(i);else{let t=f.getViewSubImage(_,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(C,t.colorTexture,_.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(C))}let o=A[r];o===void 0&&(o=new to,o.layers.enable(r),o.viewport=new st,A[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),n===!0&&j.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=f.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&b.init(e,n,r.renderState)}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}b.render(e,j),le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},gf=new En,_f=new gn;function vf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i),o=a.envMap,s=a.envMapRotation;if(o&&(r.envMap.value=o,gf.copy(s),gf.x*=-1,gf.y*=-1,gf.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(gf.y*=-1,gf.z*=-1),r.envMapRotation.value.setFromMatrix4(_f.makeRotationFromEuler(gf)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ya(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function yf(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16;a!==0&&16-a<r.boundary&&(n+=16-a),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var bf=class{constructor(e={}){let{canvas:t=ye(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let m;m=n===null?a:n.getContextAttributes().alpha;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=E,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let x=this,S=!1,C=0,w=0,T=null,O=-1,k=null,A=new st,j=new st,ee=null,M=new V(0),N=0,te=t.width,ne=t.height,re=1,ie=null,ae=null,oe=new st(0,0,te,ne),se=new st(0,0,te,ne),ce=!1,le=new mo,P=!1,ue=!1,de=null,fe=new gn,me=new F,he=new B,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function I(){return T===null?re:1}let L=n;function _e(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r162`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),L===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(x.isWebGL1Renderer===!0&&t.shift(),(L=_e(t,e))===null)throw _e(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&L instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ve,be,R,xe,Se,z,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,ct,ut,dt,ft,pt,mt,ht;function gt(){ve=new Ss(L),be=new To(L,ve,e),ve.init(be),pt=new sf(L,ve,be),R=new af(L,ve,be),xe=new Ts(L),Se=new md,z=new of(L,ve,R,Se,be,pt,xe),Ce=new es(x),we=new xs(x),Te=new go(L,be),mt=new Co(L,ve,Te,be),Ee=new Cs(L,Te,xe,mt),et=new nc(L,Ee,Te,xe),ut=new tc(L,be,z),at=new Eo(Se),tt=new pd(x,Ce,we,ve,be,mt,at),nt=new vf(x,Se),rt=new vd,it=new Td(ve,be),ct=new So(x,Ce,we,R,et,m,s),ot=new rf(x,et,be),ht=new yf(L,xe,be,R),dt=new wo(L,ve,xe,be),ft=new ws(L,ve,xe,be),xe.programs=tt.programs,x.capabilities=be,x.extensions=ve,x.properties=Se,x.renderLists=rt,x.shadowMap=ot,x.state=R,x.info=xe}gt();let _t=new hf(x,L);this.xr=_t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(e){e!==void 0&&(re=e,this.setSize(te,ne,!1))},this.getSize=function(e){return e.set(te,ne)},this.setSize=function(e,n,r=!0){_t.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(te=e,ne=n,t.width=Math.floor(e*re),t.height=Math.floor(n*re),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(te*re,ne*re).floor()},this.setDrawingBufferSize=function(e,n,r){te=e,ne=n,re=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(A)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),R.viewport(A.copy(oe).multiplyScalar(re).round())},this.getScissor=function(e){return e.copy(se)},this.setScissor=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),R.scissor(j.copy(se).multiplyScalar(re).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){R.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(T!==null){let t=T.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=T.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,L.clearBufferuiv(L.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,L.clearBufferiv(L.COLOR,0,g))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),rt.dispose(),it.dispose(),Se.dispose(),Ce.dispose(),we.dispose(),et.dispose(),mt.dispose(),ht.dispose(),tt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,wt),_t.removeEventListener(`sessionend`,Tt),de&&=(de.dispose(),null),Et.stop()};function vt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),S=!0}function yt(){console.log(`THREE.WebGLRenderer: Context Restored.`),S=!1;let e=xe.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;gt(),xe.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function bt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=Se.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial&&tt.releaseShaderCache(e))})(e),Se.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=ln(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=Te.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*I()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*I()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh)g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,n),e.side=0,e.needsUpdate=!0,on(e,t,n),e.side=2):on(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=it.get(n),v.init(),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights(x._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];St(a,n,e),r.add(a)}else St(t,n,e),r.add(t)}}),b.pop(),v=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){Se.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new ho;Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?Et.stop():Et.start()},_t.addEventListener(`sessionstart`,wt),_t.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(S===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,T),v=it.get(e,b.length),v.init(),b.push(v),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),le.setFromProjectionMatrix(fe),ue=this.localClippingEnabled,P=at.init(this.clippingPlanes,ue),_=rt.get(e,y.length),_.init(),y.push(_),en(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ie,ae),this.info.render.frame++,P===!0&&at.beginShadows();let n=v.state.shadowsArray;if(ot.render(n,e,t),P===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset(),(_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&ct.render(_,e),v.setupLights(x._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];tn(_,e,r,r.viewport)}}else tn(_,e,t);T!==null&&(z.updateMultisampleRenderTarget(T),z.updateRenderTargetMipmap(T)),e.isScene===!0&&e.onAfterRender(x,e,t),mt.resetDefaultState(),O=-1,k=null,b.pop(),v=b.length>0?b[b.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null};function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||le.intersectsSprite(e)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let t=et.update(e),i=e.material;i.visible&&_.push(e,t,i,n,he.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||le.intersectsObject(e))){let t=et.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),he.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,he.z,o)}}else i.visible&&_.push(e,t,i,n,he.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),P===!0&&at.setGlobalState(x.clippingPlanes,n),a.length>0&&nn(i,a,t,n),r&&R.viewport(A.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=be.isWebGL2;de===null&&(de=new lt(1,1,{generateMipmaps:!0,type:ve.has(`EXT_color_buffer_half_float`)?f:l,minFilter:c,samples:i?4:0})),x.getDrawingBufferSize(me),i?de.setSize(me.x,me.y):de.setSize(pe(me.x),pe(me.y));let a=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(M),(N=x.getClearAlpha())<1&&x.setClearColor(0xffffff,.5),x.clear();let o=x.toneMapping;x.toneMapping=0,rn(e,n,r),z.updateMultisampleRenderTarget(de),z.updateRenderTargetMipmap(de);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,an(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(z.updateMultisampleRenderTarget(de),z.updateRenderTargetMipmap(de)),x.setRenderTarget(a),x.setClearColor(M,N),x.toneMapping=o}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&an(o,t,n,s,c,l)}}function an(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function on(e,t,n){t.isScene!==!0&&(t=ge);let r=Se.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?we:Ce).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return cn(e,s),u}else s.uniforms=tt.getUniforms(e),e.onBuild(n,s,x),e.onBeforeCompile(s,x),u=tt.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=at.uniform),cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cn(e,t){let n=Se.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e,t,n,r,i){t.isScene!==!0&&(t=ge),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:D,c=(r.isMeshStandardMaterial?we:Ce).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(m=x.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=Se.get(r),y=v.state.lights;if(P===!0&&(ue===!0||e!==k)){let t=e===k&&r.id===O;at.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==at.numPlanes||_.numIntersection!==at.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?be.isWebGL2===!0&&_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=on(r,t,i));let C=!1,w=!1,E=!1,A=S.getUniforms(),j=_.uniforms;if(R.useProgram(S.program)&&(E=w=C=!0),r.id!==O&&(O=r.id,w=!0),C||k!==e){A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,he.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),k!==e&&(k=e,E=w=!0)}if(i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(be.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,z)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0&&be.isWebGL2===!0)&&ut.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(j.envMap.value=c,j.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),w&&(A.setValue(L,`toneMappingExposure`,x.toneMappingExposure),_.needsLights&&un(j,E),a&&r.fog===!0&&nt.refreshFogUniforms(j,a),nt.refreshMaterialUniforms(j,r,re,ne,de),uu.upload(L,sn(_),j,z)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uu.upload(L,sn(_),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(be.isWebGL2){let n=e[t];ht.update(n,S),ht.bind(n,S)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return S}function un(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(e,t,n){Se.get(e.texture).__webglTexture=t,Se.get(e.depthTexture).__webglTexture=n;let r=Se.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||ve.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=Se.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){T=e,C=t,w=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=Se.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?z.setupRenderTarget(e):s.__hasExternalTextures&&z.rebindTextures(e,Se.get(e.texture).__webglTexture,Se.get(e.depthTexture).__webglTexture):(R.bindFramebuffer(L.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=Se.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=be.isWebGL2&&e.samples>0&&z.useMultisampledRTT(e)===!1?Se.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,A.copy(e.viewport),j.copy(e.scissor),ee=e.scissorTest}else A.copy(oe).multiplyScalar(re).floor(),j.copy(se).multiplyScalar(re).floor(),ee=ce;if(R.bindFramebuffer(L.FRAMEBUFFER,i)&&be.drawBuffers&&r&&R.drawBuffers(e,i),R.viewport(A),R.scissor(j),R.setScissorTest(ee),a){let r=Se.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=Se.get(e.texture),i=t||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}O=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){R.bindFramebuffer(L.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&pt.convert(s)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(ve.has(`EXT_color_buffer_half_float`)||be.isWebGL2&&ve.has(`EXT_color_buffer_float`));if(c!==1009&&pt.convert(c)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(be.isWebGL2||ve.has(`OES_texture_float`)||ve.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,pt.convert(s),pt.convert(c),a)}finally{let e=T===null?null:Se.get(T).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);z.setTexture2D(t,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,e.x,e.y,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=pt.convert(n.format),s=pt.convert(n.type);z.setTexture2D(n,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,n.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),R.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(x.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=Math.round(e.max.x-e.min.x),o=Math.round(e.max.y-e.min.y),s=e.max.z-e.min.z+1,c=pt.convert(r.format),l=pt.convert(r.type),u;if(r.isData3DTexture)z.setTexture3D(r,0),u=L.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)z.setTexture2DArray(r,0),u=L.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,r.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,r.unpackAlignment);let d=L.getParameter(L.UNPACK_ROW_LENGTH),f=L.getParameter(L.UNPACK_IMAGE_HEIGHT),p=L.getParameter(L.UNPACK_SKIP_PIXELS),m=L.getParameter(L.UNPACK_SKIP_ROWS),h=L.getParameter(L.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,g.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,g.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,e.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,e.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?L.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):r.isCompressedArrayTexture?L.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data):L.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),L.pixelStorei(L.UNPACK_ROW_LENGTH,d),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,f),L.pixelStorei(L.UNPACK_SKIP_PIXELS,p),L.pixelStorei(L.UNPACK_SKIP_ROWS,m),L.pixelStorei(L.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&L.generateMipmap(u),R.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){C=0,w=0,T=null,R.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return re}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=we.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},xf=class extends bf{};xf.prototype.isWebGL1Renderer=!0;var Sf=class extends gr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cf=class extends ot{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wf=class extends di{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tf=new gn,Ef=new gn,ep=[],tp=new ht,np=new gn,rp=new fa,ip=new sn,ap=class extends fa{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tf),tp.copy(e.boundingBox).applyMatrix4(Tf),this.boundingBox.union(tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tf),ip.copy(e.boundingSphere).applyMatrix4(Tf),this.boundingSphere.union(ip)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rp.geometry=this.geometry,rp.material=this.material,rp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ip.copy(this.boundingSphere),ip.applyMatrix4(n),e.ray.intersectsSphere(ip)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tf),Ef.multiplyMatrices(n,Tf),rp.matrixWorld=Ef,rp.raycast(e,ep);for(let e=0,n=ep.length;e<n;e++){let n=ep[e];n.instanceId=i,n.object=this,t.push(n)}ep.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wf(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cf(new Float32Array(r*this.count),r,this.count,_,d));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},op=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sp=new B,cp=new B,lp=new gn,up=new hn,dp=new sn,fp=class extends gr{constructor(e=new xi,t=new op){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)sp.fromBufferAttribute(t,e-1),cp.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=sp.distanceTo(cp);e.setAttribute(`lineDistance`,new H(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dp.copy(n.boundingSphere),dp.applyMatrix4(r),dp.radius+=i,e.ray.intersectsSphere(dp)===!1)return;lp.copy(r).invert(),up.copy(e.ray).applyMatrix4(lp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=new B,l=new B,u=new B,d=new B,f=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let n=Math.max(0,a.start),r=Math.min(p.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){let n=p.getX(i),r=p.getX(i+1);if(c.fromBufferAttribute(m,n),l.fromBufferAttribute(m,r),up.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let a=e.ray.origin.distanceTo(d);a<e.near||a>e.far||t.push({distance:a,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}else{let n=Math.max(0,a.start),r=Math.min(m.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){if(c.fromBufferAttribute(m,i),l.fromBufferAttribute(m,i+1),up.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let n=e.ray.origin.distanceTo(d);n<e.near||n>e.far||t.push({distance:n,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},pp=new B,mp=new B,hp=class extends fp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pp.fromBufferAttribute(t,e),mp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pp.distanceTo(mp);e.setAttribute(`lineDistance`,new H(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gp=class extends ot{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_p=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new F:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,r=[],i=[],a=[],o=new B,s=new gn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(P(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(P(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vp=class extends _p{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new F){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yp=class extends vp{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function bp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var xp=new B,Sp=new bp,Cp=new bp,wp=new bp,Tp=class extends _p{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(xp.subVectors(r[0],r[1]).add(r[0]),c=xp);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(xp.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=xp),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Sp.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Cp.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),wp.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Sp.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Cp.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),wp.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Sp.calc(s),Cp.calc(s),wp.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ep(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function em(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function tm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var nm=class extends _p{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(tm(e,r.x,i.x,a.x,o.x),tm(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rm=class extends _p{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(tm(e,r.x,i.x,a.x,o.x),tm(e,r.y,i.y,a.y,o.y),tm(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},im=class extends _p{constructor(e=new F,t=new F){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},am=class extends _p{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},om=class extends _p{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(em(e,r.x,i.x,a.x),em(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sm=class extends _p{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(em(e,r.x,i.x,a.x),em(e,r.y,i.y,a.y),em(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cm=class extends _p{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new F){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ep(o,s.x,c.x,l.x,u.x),Ep(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this}},lm=Object.freeze({__proto__:null,ArcCurve:yp,CatmullRomCurve3:Tp,CubicBezierCurve:nm,CubicBezierCurve3:rm,EllipseCurve:vp,LineCurve:im,LineCurve3:am,QuadraticBezierCurve:om,QuadraticBezierCurve3:sm,SplineCurve:cm}),um=class extends _p{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new lm[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new lm[n.type]().fromJSON(n))}return this}},dm=class extends um{constructor(e){super(),this.type=`Path`,this.currentPoint=new F,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new im(this.currentPoint.clone(),new F(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new om(this.currentPoint.clone(),new F(e,t),new F(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new nm(this.currentPoint.clone(),new F(e,t),new F(n,r),new F(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new vp(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fm=class e extends xi{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=P(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new F,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`uv`,new H(o,2)),this.setAttribute(`normal`,new H(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},pm=class e extends xi{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new F;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`normal`,new H(o,3)),this.setAttribute(`uv`,new H(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mm=class e extends xi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function _(n){let i=p,a=new F,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hm=class extends dm{constructor(e){super(e),this.uuid=le(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new dm().fromJSON(n))}return this}},gm={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_m(e,0,i,n,!0),o=[],s,c,l,u,d,f,p;if(!a||a.next===a.prev)return o;if(r&&(a=wm(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return ym(a,o,n,s,c,p,0),o}};function _m(e,t,n,r,i){let a,o;if(i===bh(e,t,n,r)>0)for(a=t;a<n;a+=r)o=_h(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=_h(a,e[a],e[a+1],o);return o&&lh(o,o.next)&&(vh(o),o=o.next),o}function vm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(lh(n,n.next)||ch(n.prev,n,n.next)===0)){if(vh(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ym(e,t,n,r,i,a,o){if(!e)return;!o&&a&&nh(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;)if(c=e.prev,l=e.next,a?xm(e,r,i,a):bm(e))t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),vh(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Sm(vm(e),t,n),ym(e,t,n,r,i,a,2)):o===2&&Cm(e,t,n,r,i,a):ym(vm(e),t,n,r,i,a,1);break}}function bm(e){let t=e.prev,n=e,r=e.next;if(ch(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&oh(i,s,a,c,o,l,m.x,m.y)&&ch(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xm(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ch(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=ih(p,m,t,n,r),v=ih(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&oh(s,u,c,d,l,f,y.x,y.y)&&ch(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&oh(s,u,c,d,l,f,b.x,b.y)&&ch(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&oh(s,u,c,d,l,f,y.x,y.y)&&ch(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&oh(s,u,c,d,l,f,b.x,b.y)&&ch(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sm(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!lh(i,a)&&uh(i,r,r.next,a)&&mh(i,a)&&mh(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),vh(r),vh(r.next),r=e=a),r=r.next}while(r!==e);return vm(r)}function Cm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&sh(o,e)){let s=gh(o,e);o=vm(o,o.next),s=vm(s,s.next),ym(o,t,n,r,i,a,0),ym(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wm(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,(l=_m(e,s,c,r,!1))===l.next&&(l.steiner=!0),i.push(ah(l));for(i.sort(Tm),a=0;a<i.length;a++)n=Em(i[a],n);return n}function Tm(e,t){return e.x-t.x}function Em(e,t){let n=eh(e,t);if(!n)return t;let r=gh(n,e);return vm(r,r.next),vm(n,n.next)}function eh(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&oh(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),mh(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&th(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function th(e,t){return ch(e.prev,e,t.prev)<0&&ch(t.next,e,e.next)<0}function nh(e,t,n,r){let i=e;do i.z===0&&(i.z=ih(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,rh(i)}function rh(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,a=e=null,o=0;n;){for(o++,r=n,t=s=0;t<l&&(s++,r=r.nextZ);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function ih(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ah(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function oh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function sh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ph(e,t)&&(mh(e,t)&&mh(t,e)&&hh(e,t)&&(ch(e.prev,e,t.prev)||ch(e,t.prev,t))||lh(e,t)&&ch(e.prev,e,e.next)>0&&ch(t.prev,t,t.next)>0)}function ch(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lh(e,t){return e.x===t.x&&e.y===t.y}function uh(e,t,n,r){let i=fh(ch(e,t,n)),a=fh(ch(e,t,r)),o=fh(ch(n,r,e)),s=fh(ch(n,r,t));return!!(i!==a&&o!==s||i===0&&dh(e,n,t)||a===0&&dh(e,r,t)||o===0&&dh(n,e,r)||s===0&&dh(n,t,r))}function dh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fh(e){return e>0?1:e<0?-1:0}function ph(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uh(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function mh(e,t){return ch(e.prev,e,e.next)<0?ch(e,t,e.next)>=0&&ch(e,e.prev,t)>=0:ch(e,t,e.prev)<0||ch(e,e.next,t)<0}function hh(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function gh(e,t){let n=new yh(e.i,e.x,e.y),r=new yh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _h(e,t,n,r){let i=new yh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vh(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yh(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bh(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Sh(e),Ch(n,e);let a=e.length;t.forEach(Sh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ch(n,t[e]);let o=gm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Sh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ch(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var wh=class e extends xi{constructor(e=new hm([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new H(r,3)),this.setAttribute(`uv`,new H(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Th:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new B,b=new B,x=new B),l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!xh.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];xh.isClockWise(t)&&(w[e]=t.reverse())}}let T=xh.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length,k=T.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new F(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new F(r/a,i/a)}let j=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(E[e],E[n],E[r]);let ee=[],M,N=j.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);re(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],M[e],r);re(i.x,i.y,-n)}}}let te=d+f;for(let e=0;e<O;e++){let t=l?D(C[e],N[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?D(C[t],N[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<k;e++){let n=T[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<k;e++){let n=T[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<k;e++){let t=T[e];ie(t[2],t[1],t[0])}for(let e=0;e<k;e++){let t=T[e];ie(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Eh(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new lm[i.type]().fromJSON(i)),new e(r,t.options)}},Th={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new F(a,o),new F(s,c),new F(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new F(o,1-c),new F(l,1-d),new F(f,1-m),new F(h,1-_)]:[new F(s,1-c),new F(u,1-d),new F(p,1-m),new F(g,1-_)]}};function Eh(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var eg=class e extends xi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new H(s,3)),this.setAttribute(`normal`,new H(c,3)),this.setAttribute(`uv`,new H(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},tg=class e extends xi{constructor(e=new hm([new F(0,.5),new F(-.5,-.5),new F(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new H(r,3)),this.setAttribute(`normal`,new H(i,3)),this.setAttribute(`uv`,new H(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;xh.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];xh.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=xh.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ng(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ng(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var rg=class e extends xi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ig=class e extends xi{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new B,u=new B,d=new B;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new H(o,3)),this.setAttribute(`normal`,new H(s,3)),this.setAttribute(`uv`,new H(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ag=class extends si{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new V(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},og=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.type=`MeshStandardMaterial`,this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function sg(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function cg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var lg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ug=class extends lg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:x,endingEnd:x}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case S:i=e,o=2*t-n;break;case C:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case S:a=e,s=2*n-t;break;case C:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},dg=class extends lg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},fg=class extends lg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=sg(t,this.TimeBufferType),this.values=sg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sg(e.times,Array),values:sg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ug(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case v:t=this.InterpolantFactoryMethodDiscrete;break;case y:t=this.InterpolantFactoryMethodLinear;break;case b:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return v;case this.InterpolantFactoryMethodLinear:return y;case this.InterpolantFactoryMethodSmooth:return b}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&cg(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===b,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};pg.prototype.TimeBufferType=Float32Array,pg.prototype.ValueBufferType=Float32Array,pg.prototype.DefaultInterpolation=y;var mg=class extends pg{};mg.prototype.ValueTypeName=`bool`,mg.prototype.ValueBufferType=Array,mg.prototype.DefaultInterpolation=v,mg.prototype.InterpolantFactoryMethodLinear=void 0,mg.prototype.InterpolantFactoryMethodSmooth=void 0;var hg=class extends pg{};hg.prototype.ValueTypeName=`color`;var gg=class extends pg{};gg.prototype.ValueTypeName=`number`;var _g=class extends lg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},vg=class extends pg{InterpolantFactoryMethodLinear(e){return new _g(this.times,this.values,this.getValueSize(),e)}};vg.prototype.ValueTypeName=`quaternion`,vg.prototype.DefaultInterpolation=y,vg.prototype.InterpolantFactoryMethodSmooth=void 0;var yg=class extends pg{};yg.prototype.ValueTypeName=`string`,yg.prototype.ValueBufferType=Array,yg.prototype.DefaultInterpolation=v,yg.prototype.InterpolantFactoryMethodLinear=void 0,yg.prototype.InterpolantFactoryMethodSmooth=void 0;var bg=class extends pg{};bg.prototype.ValueTypeName=`vector`;var xg=class extends gr{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Sg=class extends xg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cg=new gn,wg=new B,Tg=new B,Eg=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.map=null,this.mapPass=null,this.matrix=new gn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wg.setFromMatrixPosition(e.matrixWorld),t.position.copy(wg),Tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tg),t.updateMatrixWorld(),Cg.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cg),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},e_=new gn,t_=new B,n_=new B,r_=class extends Eg{constructor(){super(new to(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new F(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),t_.setFromMatrixPosition(e.matrixWorld),n.position.copy(t_),n_.copy(n.position),n_.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(n_),n.updateMatrixWorld(),r.makeTranslation(-t_.x,-t_.y,-t_.z),e_.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(e_)}},i_=class extends xg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new r_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},a_=class extends Eg{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},o_=class extends xg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gr.DEFAULT_UP),this.updateMatrix(),this.target=new gr,this.shadow=new a_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},s_=class extends xi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},c_=RegExp(`[\\[\\]\\.:\\/]`,`g`),l_=`[^\\[\\]\\.:\\/]`,u_=`((?:WC+[\\/:])*)`.replace(`WC`,l_),d_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,l_),f_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,l_),p_=RegExp(`^`+u_+`([^\\[\\]:\\/]+)?`+d_+f_+`$`),m_=[`material`,`materials`,`bones`,`map`],h_=class{constructor(e,t,n){let r=n||g_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},g_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(c_,``)}static parseTrackName(e){let t=p_.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);m_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};g_.Composite=h_,g_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},g_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},g_.prototype.GetterByBindingType=[g_.prototype._getValue_direct,g_.prototype._getValue_array,g_.prototype._getValue_arrayElement,g_.prototype._getValue_toArray],g_.prototype.SetterByBindingTypeAndVersioning=[[g_.prototype._setValue_direct,g_.prototype._setValue_direct_setNeedsUpdate,g_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[g_.prototype._setValue_array,g_.prototype._setValue_array_setNeedsUpdate,g_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[g_.prototype._setValue_arrayElement,g_.prototype._setValue_arrayElement_setNeedsUpdate,g_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[g_.prototype._setValue_fromArray,g_.prototype._setValue_fromArray_setNeedsUpdate,g_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var __=new gn,v_=class{constructor(e,t,n=0,r=1/0){this.ray=new hn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return __.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(__),this}intersectObject(e,t=!0,n=[]){return b_(e,this,n,t),n.sort(y_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)b_(e[r],this,n,t);return n.sort(y_),n}};function y_(e,t){return e.distance-t.distance}function b_(e,t,n,r){if(e.layers.test(t.layers)&&e.raycast(t,n),r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)b_(r[e],t,n,!0)}}var x_=new F,S_=class{constructor(e=new F(1/0,1/0),t=new F(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=x_.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,x_).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`162`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`162`);function G(e,t,...n){let[r,...i]=e.split(`.`),a=document.createElement(r);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t??{}))n!=null&&n!==!1&&(e.startsWith(`on`)?a.addEventListener(e.slice(2),n):e===`style`?a.setAttribute(`style`,String(n)):e in a&&!e.startsWith(`aria`)&&e!==`role`&&e!==`list`?a[e]=n:a.setAttribute(e,n===!0?``:String(n)));return a.append(...n.flat().filter(e=>e!=null&&e!==!1).map(e=>typeof e==`number`?String(e):e)),a}var C_={lui:`M15 5l-7 7 7 7`,dong:`M6 6l12 12M18 6L6 18`,loa:`M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a7.6 7.6 0 010 11`,tat:`M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5`,doi:`M12 3v18M3 12h18M12 3L9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5`,thuoc:`M3 16.5L16.5 3 21 7.5 7.5 21zM7 12.5l2 2M10 9.5l3 3M13 6.5l2 2`,lua:`M12 3c1 3.6 5.2 5.6 5.2 10.4A5.2 5.2 0 0112 19a5.2 5.2 0 01-5.2-5.4c0-2.2 1.2-3.4 2-4.8.5 1.3 1.2 1.9 2 2.2C10.600 8.500 10.800 5.600 12 3z`,cong:`M12 6v12M6 12h12`,tru:`M6 12h12`,lap:`M5 12a7 7 0 1 0 2.3-5.2M5 4.500v3.500h3.500`},w_=e=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`class`,`bt`);let n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return n.setAttribute(`d`,C_[e]),t.append(n),t},T_=0;function E_(e,t=4200){let n=document.getElementById(`toast`);n||(n=G(`div`,{id:`toast`,role:`status`}),document.body.append(n)),n.textContent=e,n.classList.add(`hien`),clearTimeout(T_),T_=window.setTimeout(()=>n.classList.remove(`hien`),t)}function e1(e,t,n=``){let r=G(`dialog`,{class:`tam ${n}`,"aria-label":e},G(`div.tam-dau`,null,G(`h2`,null,e),G(`button.tron.nhat`,{type:`button`,"aria-label":`Đóng`,onclick:()=>r.close()},w_(`dong`))),G(`div.tam-than`,null,t));return r.className=`tam ${n}`,r.addEventListener(`click`,e=>{e.target===r&&r.close()}),r.addEventListener(`close`,()=>r.remove()),document.body.append(r),r.showModal(),r}var t1=e=>`${[`Chủ Nhật`,`Thứ Hai`,`Thứ Ba`,`Thứ Tư`,`Thứ Năm`,`Thứ Sáu`,`Thứ Bảy`][e.getDay()]}, ${e.getDate()}/${e.getMonth()+1}/${e.getFullYear()}`,n1=e=>(Math.ceil(e*10-.2)/10).toLocaleString(`vi-VN`,{minimumFractionDigits:1,maximumFractionDigits:1}),r1=7,i1=Math.floor,a1=Math.PI/180;function o1(e,t,n){let r=i1((14-t)/12),i=n+4800-r;return e+i1((153*(t+12*r-3)+2)/5)+365*i+i1(i/4)-i1(i/100)+i1(i/400)-32045}function s1(e){let t=e+32044,n=i1((4*t+3)/146097),r=t-i1(n*146097/4),i=i1((4*r+3)/1461),a=r-i1(1461*i/4),o=i1((5*a+2)/153);return[a-i1((153*o+2)/5)+1,o+3-12*i1(o/10),n*100+i-4800+i1(o/10)]}function c1(e){let t=e/1236.85,n=t*t,r=n*t,i=2415020.75933+29.53058868*e+1178e-7*n-155e-9*r+33e-5*Math.sin((166.56+132.87*t-.009173*n)*a1),a=359.2242+29.10535608*e-333e-7*n-347e-8*r,o=306.0253+385.81691806*e+.0107306*n+1236e-8*r,s=21.2964+390.67050646*e-.0016528*n-239e-8*r,c=e=>Math.sin(e*a1),l=(.1734-393e-6*t)*c(a)+.0021*c(2*a)-.4068*c(o)+.0161*c(2*o)-4e-4*c(3*o)+.0104*c(2*s)-.0051*c(a+o)-.0074*c(a-o)+4e-4*c(2*s+a)-4e-4*c(2*s-a)-6e-4*c(2*s+o)+.001*c(2*s-o)+5e-4*c(2*o+a),u=t<-11?.001+839e-6*t+2261e-7*n-845e-8*r-81e-9*t*r:-278e-6+265e-6*t+262e-6*n;return i+=l-u,i1(i+.5+r1/24)}function l1(e){let t=(e-2451545.5-r1/24)/36525,n=t*t,r=357.5291+35999.0503*t-1559e-7*n-48e-8*t*n,i=(280.46645+36000.76983*t+3032e-7*n+((1.9146-.004817*t-14e-6*n)*Math.sin(a1*r)+(.019993-101e-6*t)*Math.sin(2*a1*r)+29e-5*Math.sin(3*a1*r)))*a1;return i-=Math.PI*2*i1(i/(Math.PI*2)),i1(i/Math.PI*6)}function u1(e){let t=i1((o1(31,12,e)-2415021)/29.530588853),n=c1(t);return l1(n)>=9?c1(t-1):n}function d1(e){let t=i1((e-2415021.076998695)/29.530588853+.5),n=0,r=1,i=l1(c1(t+r));do n=i,r++,i=l1(c1(t+r));while(i!==n&&r<14);return r-1}function f1(e,t,n){let r=o1(e,t,n),i=i1((r-2415021.076998695)/29.530588853),a=c1(i+1);a>r&&(a=c1(i));let o=u1(n),s=o,c;o>=a?(c=n,o=u1(n-1)):(c=n+1,s=u1(n+1));let l=r-a+1,u=i1((a-o)/29),d=!1,f=u+11;if(s-o>365){let e=d1(o);u>=e&&(f=u+10,u===e&&(d=!0))}return f>12&&(f-=12),f>=11&&u<4&&--c,{d:l,m:f,y:c,leap:d}}var p1=[`Giáp`,`Ất`,`Bính`,`Đinh`,`Mậu`,`Kỷ`,`Canh`,`Tân`,`Nhâm`,`Quý`],m1=[`Tý`,`Sửu`,`Dần`,`Mão`,`Thìn`,`Tỵ`,`Ngọ`,`Mùi`,`Thân`,`Dậu`,`Tuất`,`Hợi`],h1=e=>`${p1[(e+6)%10]} ${m1[(e+8)%12]}`;function g1(e,t,n=new Date){let r=o1(n.getDate(),n.getMonth()+1,n.getFullYear());for(let n=0;n<400;n++){let[i,a,o]=s1(r+n),s=f1(i,a,o);if(s.d===e&&s.m===t&&!s.leap)return{date:new Date(o,a-1,i),inDays:n,lunar:s}}throw Error(`Không tìm thấy ngày âm lịch`)}var _1={Kim:`vang`,Mộc:`trang`,Thủy:`xanh`,Hỏa:`do`,Thổ:`den`},K=(e,t=1,n)=>n?{id:e,n:t,mau:n}:{id:e,n:t},v1=e=>[{id:`chung`,ten:``,mo:``,mon:()=>e}],y1=[{id:`ong-tao`,ten:`Tiễn ông Công ông Táo`,dip:`23 tháng Chạp`,am:[23,12],nen:`#c8372d`,muc:`#fff3d6`,ket:`ruou`,nhac:`Hóa xong lễ trước giờ Ngọ ngày 23 là nếp của nhiều nhà.`,mo:`Mũ, áo, hia cho ba vị Táo quân và cá chép làm ngựa về trời.`,bienThe:[{id:`bac`,ten:`Miền Bắc`,mo:`Hai mũ ông, một mũ bà, đủ áo, hia và ba cá chép.`,mon:e=>[K(`muong`,2,e),K(`muba`,1,e),K(`bao`,3,e),K(`hia`,3,e),K(`cachep`,3),K(`vang`,2),K(`tien`)]},{id:`trung`,ten:`Miền Trung`,mo:`Một ngựa giấy đủ yên cương, không kèm mũ áo.`,mon:e=>[K(`ngua40`,1,e),K(`vang`,2),K(`vangthoi`),K(`tien`)]},{id:`nam`,ten:`Miền Nam`,mo:`Mũ, áo, hia và hai tờ cò bay, ngựa chạy.`,mon:e=>[K(`muong`,1,e),K(`bao`,1,e),K(`hia`,1,e),K(`cobay`),K(`vang`,2),K(`tien`)]}]},{id:`tet`,ten:`Hóa vàng Tết`,dip:`Mùng 3 tháng Giêng`,am:[3,1],nen:`#e8a51d`,muc:`#4a1408`,ket:`ruou`,nhac:`Phần của gia thần hóa trước, của gia tiên hóa sau.`,ten_nhan:!0,mo:`Tiễn ông bà sau ba ngày Tết: quần áo, tiền vàng và hai cây mía làm gậy.`,bienThe:v1([K(`aonam`),K(`aonu`),K(`hainam`),K(`hainu`),K(`vanghoa`,1,`vang`),K(`vangthoi`,2),K(`vang`,2),K(`tien`,2),K(`mia`)])},{id:`vu-lan`,ten:`Rằm tháng Bảy gia tiên`,dip:`Rằm tháng Bảy`,am:[15,7],nen:`#6a2c91`,muc:`#fff0d2`,ket:`ruou`,nhac:`Ghi tên người nhận để lễ không lẫn.`,ten_nhan:!0,mo:`Quần áo, xe và tiền vàng gửi ông bà, cha mẹ đã khuất.`,bienThe:v1([K(`aonam`),K(`aonu`),K(`hainam`),K(`hainu`),K(`xemay`),K(`vangthoi`),K(`vang`,2),K(`tien`,2)])},{id:`chung-sinh`,ten:`Cúng chúng sinh`,dip:`Tháng Bảy, thường trước rằm`,am:[14,7],nen:`#2f7a4d`,muc:`#fdf3d4`,ket:`gao`,nhac:`Lễ này bày ngoài sân, hóa sau cùng rồi rải gạo muối.`,mo:`Hai bó áo giấy nhiều màu, tiền lẻ, vàng, gạo và muối cho cô hồn.`,bienThe:v1([K(`aochungsinh`,2),K(`tien`,3),K(`vang`,5),K(`gaomuoi`)])},{id:`ta-dat`,ten:`Lễ tạ đất`,dip:`Tháng Hai, tháng Tám hoặc cuối năm`,nen:`#8d5a2b`,muc:`#fff1cf`,ket:`ruou`,nhac:`Năm ngựa ứng với năm phương.`,mo:`Năm ngựa ngũ phương, một ngựa đỏ lớn, mũ, hia, cờ và kiếm.`,bienThe:v1([K(`ngua60`,1,`do`),K(`ngua40`,1,`xanh`),K(`ngua40`,1,`do`),K(`ngua40`,1,`vang`),K(`ngua40`,1,`trang`),K(`ngua40`,1,`tim`),K(`muong`,1,`do`),K(`bao`,1,`do`),K(`hia`,1,`do`),K(`vanghoa`,1,`do`),K(`vang`,4)])},{id:`gio`,ten:`Giỗ, 49 ngày, 100 ngày`,dip:`Theo ngày giỗ của gia đình`,nen:`#2b3f73`,muc:`#f7ecd2`,ket:`ruou`,nhac:`Ghi tên người nhận lên tờ sớ trước khi hóa.`,ten_nhan:!0,mo:`Nhà, quần áo và tiền vàng gửi người vừa khuất.`,bienThe:[{id:`ong`,ten:`Gửi ông`,mo:`Áo dài khăn đóng, giày vải, nhà giấy.`,mon:()=>[K(`nha`),K(`aonam`,2,`lam`),K(`hainam`),K(`vangthoi`),K(`vang`,2),K(`tien`,2)]},{id:`ba`,ten:`Gửi bà`,mo:`Áo dài khăn vấn, hài, nhà giấy.`,mon:()=>[K(`nha`),K(`aonu`,1,`nga`),K(`aonu`,1,`hong`),K(`hainu`),K(`vangthoi`),K(`vang`,2),K(`tien`,2)]}]},{id:`den-phu`,ten:`Dâng ngựa đền phủ`,dip:`Đầu năm, ngày tiệc đền`,nen:`#d9861c`,muc:`#421206`,ket:`ruou`,nhac:`Ngựa lớn cần chỗ hóa rộng, thoáng.`,mo:`Ngựa vàng cao một mét cùng bộ mũ, áo, hia dâng ông Hoàng Mười.`,bienThe:v1([K(`ngua100`,1,`vang`),K(`muong`,1,`vang`),K(`bao`,1,`vang`),K(`hia`,1,`vang`),K(`vanghoa`,2,`vang`),K(`vangthoi`),K(`vang`,3)])}];function b1(e,t=new Date){if(!e.am)return null;let n=g1(e.am[0],e.am[1],t),r=function(e){let t=i1((e+6)%10/2)+1+[0,0,1,1,2,2][(e+8)%12%6];return t>5&&(t-=5),[`Kim`,`Thủy`,`Hỏa`,`Thổ`,`Mộc`][t-1]}(n.lunar.y);return{ngay:n.date,con:n.inDays,hanh:r,nam:h1(n.lunar.y),mau:_1[r]}}var x1=(e=new Date)=>b1(y1[0],e)?.mau??`do`,S1=(e,t,n=new Date)=>(e.bienThe.find(e=>e.id===t)??e.bienThe[0]).mon(x1(n)).map(e=>({...e}));function C1(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xi,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=w1(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=w1(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function w1(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new di(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var q=Math.PI,T1=e=>new B(...e);function E1(e){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var e0={kind:`paper`,rough:.86,metal:0},t0={kind:`foil`,rough:.34,metal:.92},n0=(e,t={})=>({kind:`print`,map:e,rough:.8,metal:0,...t});function r0(e={}){let t=e.s??1;return new gn().compose(T1(e.p??[0,0,0]),new ft().setFromEuler(new En(...e.r??[0,0,0],e.order??`XYZ`)),typeof t==`number`?new B(t,t,t):T1(t))}function i0(e,t,n){let r=e.attributes.position.count;if(e.index||e.setIndex([...Array(r).keys()]),e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute(`uv`,new di(new Float32Array(r*2),2)),!e.attributes.color){let n=new V(t),i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);e.setAttribute(`color`,new di(i,3))}e.setAttribute(`aField`,new di(new Float32Array(r).fill(n),1));for(let t of Object.keys(e.attributes))[`position`,`normal`,`uv`,`color`,`aField`].includes(t)||e.deleteAttribute(t);return e.morphAttributes={},e}var a0=class{bins=new Map;stack=[];push(e){let t=e instanceof gn?e:r0(e),n=this.stack.at(-1);return this.stack.push(n?n.clone().multiply(t):t),this}pop(){return this.stack.pop(),this}add(e,t,n=0xffffff,r,i=0){let a=i0(e.clone(),n,i);r&&a.applyMatrix4(r0(r));let o=this.stack.at(-1);o&&a.applyMatrix4(o);let s=this.bins.get(t)??[];return s.push(a),this.bins.set(t,s),this}paper(e,t,n){return this.add(e,e0,t,n)}foil(e,t=J,n){return this.add(e,t0,t,n)}bamboo(e,t){return this.add(e,e0,0xb98d4f,t,.5)}build(e,t=7){let n=[];for(let[e,t]of this.bins){let r=C1(t,!1);if(!r)throw Error(`Không gộp được hình`);n.push({geo:r,mat:e})}let r=new ht;for(let e of n)e.geo.computeBoundingBox(),r.union(e.geo.boundingBox);let i=r.getSize(new B),a=r.getCenter(new B),o=e?.h?e.h/i.y:e?.w?e.w/i.x:e?.d?e.d/i.z:1,s=new gn().makeScale(o,o,o).multiply(new gn().makeTranslation(-a.x,-r.min.y,-a.z));r.makeEmpty();for(let e of n)e.geo.applyMatrix4(s),e.geo.computeBoundingBox(),e.geo.computeBoundingSphere(),r.union(e.geo.boundingBox);return r.getSize(i),c0(n,i,t),{parts:n,box:r,size:i}}},o0=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function s0(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=ge.lerp,d=(e,t,n)=>o0(r+e,i+t,a+n);return u(u(u(d(0,0,0),d(1,0,0),s),u(d(0,1,0),d(1,1,0),s),c),u(u(d(0,0,1),d(1,0,1),s),u(d(0,1,1),d(1,1,1),s),c),l)}function c0(e,t,n){let r=(E1(n)()-.5)*.7*t.x,i=t.z*.35,a=Math.max(t.x,t.y,t.z),o=5/a,s=1/0,c=-1/0,l=e.map(({geo:e})=>{let t=e.attributes.position,l=e.attributes.aField,u=new Float32Array(t.count);for(let e=0;e<t.count;e++){let d=t.getX(e),f=t.getY(e),p=t.getZ(e),m=Math.hypot((d-r)*.75,f*1.15,(p-i)*.75)/a;u[e]=m+s0(d*o+n,f*o,p*o)*.42,l.getX(e)===0&&(s=Math.min(s,u[e]),c=Math.max(c,u[e]))}return u});e.forEach(({geo:e},t)=>{let n=e.attributes.aField;for(let e=0;e<n.count;e++)n.setX(e,(l[t][e]-s)/(c-s||1)+n.getX(e))})}function l0(e,t=16,n=[!0,!0],r=[0,1]){let i=[],a=[],o=[],s=e.length,c=0,l=[0];for(let t=1;t<s;t++)c+=T1(e[t].c).distanceTo(T1(e[t-1].c)),l.push(c);e.forEach((n,o)=>{let u=e[Math.max(0,o-1)],d=e[Math.min(s-1,o+1)],f=n.dir?T1(n.dir).normalize():T1(d.c).sub(T1(u.c)).normalize(),p=n.up?T1(n.up):new B(0,1,0);Math.abs(p.dot(f))>.98&&(p=new B(0,0,-1));let m=new B().crossVectors(p,f).normalize(),h=new B().crossVectors(f,m).normalize();for(let e=0;e<=t;e++){let s=r[0]+(r[1]-r[0])*(e/t),u=s*q*2-q/2,d=n.e??1,f=Math.cos(u),p=Math.sin(u),g=Math.sign(f)*Math.abs(f)**d*n.rx,_=Math.sign(p)*Math.abs(p)**d*n.ry,v=T1(n.c).addScaledVector(m,g).addScaledVector(h,_);i.push(v.x,v.y,v.z),a.push(s,c?l[o]/c:0)}});let u=t+1;for(let e=0;e<s-1;e++)for(let n=0;n<t;n++){let t=e*u+n;o.push(t,t+1,t+u,t+1,t+u+1,t+u)}let d=(n,r)=>{let s=e[n].c,c=i.length/3;i.push(...s),a.push(.5,+!!n);for(let e=0;e<t;e++){let t=n*u+e;r?o.push(c,t,t+1):o.push(c,t+1,t)}};n[0]&&d(0,!1),n[1]&&d(s-1,!0);let f=u0(i,a,o);if(r[1]-r[0]===1){let e=f.attributes.normal;for(let n=0;n<s;n++){let r=n*u,i=r+t,a=e.getX(r)+e.getX(i),o=e.getY(r)+e.getY(i),s=e.getZ(r)+e.getZ(i),c=Math.hypot(a,o,s)||1;e.setXYZ(r,a/c,o/c,s/c),e.setXYZ(i,a/c,o/c,s/c)}}return f}function u0(e,t,n){let r=new xi;return r.setAttribute(`position`,new H(e,3)),r.setAttribute(`uv`,new H(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function d0(e,t=12,n=12,r){let i=[],a=[],o=[];for(let o=0;o<=n;o++)for(let s=0;s<=t;s++){let c=s/t,l=o/n;i.push(...e(c,l)),a.push(...r?r(c,l):[c,l])}for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n;o.push(r,r+1,r+t+1,r+1,r+t+2,r+t+1)}return u0(i,a,o)}function f0(e,t,n=8,r=0){let i=e.map(T1);r&&(i=new Tp(i,!1,`centripetal`).getPoints(r));let a=typeof t==`number`?()=>t:t;return l0(i.map((e,t)=>({c:[e.x,e.y,e.z],rx:a(t/(i.length-1)),ry:a(t/(i.length-1))})),n)}var p0=(e,t,n)=>new ha(e,t,n),m0=(e,t,n,r=20,i=!1)=>new mm(e,t,n,r,1,i),h0=(e,t=12,n=9)=>new rg(e,t,n),g0=(e,t=24)=>new pm(e,t),_0=(e,t,n=8,r=28,i=q*2)=>new ig(e,t,n,r,i);function v0(e,t={}){let n=new S_().setFromPoints(e.getPoints(24)),r=t.depth?new wh(e,{depth:t.depth,bevelEnabled:!1,curveSegments:t.seg??10}):new tg(e,t.seg??12),i=r.attributes.position,a=r.attributes.uv;for(let e=0;e<i.count;e++)a.setXY(e,(i.getX(e)-n.min.x)/(n.max.x-n.min.x),(i.getY(e)-n.min.y)/(n.max.y-n.min.y));if(t.bend){r.computeBoundingBox();let e=y0(r,Math.max(.006,(r.boundingBox.max.x-r.boundingBox.min.x)/14)),n=e.attributes.position,i=t.bend;for(let e=0;e<n.count;e++){let t=n.getX(e)/i,r=i+n.getZ(e);n.setXYZ(e,Math.sin(t)*r,n.getY(e),Math.cos(t)*r-i)}return e.computeVertexNormals(),e}return r}function y0(e,t){let n=e.index?e.toNonIndexed():e;for(let e=0;e<4;e++){let e=n.attributes.position,r=n.attributes.uv,i=[],a=[],o=!1;for(let n=0;n<e.count;n+=3){let s=[0,1,2].map(t=>[e.getX(n+t),e.getY(n+t),e.getZ(n+t),r.getX(n+t),r.getY(n+t)]),c=s.map(e=>e[0]);if(Math.max(...c)-Math.min(...c)>t){o=!0;let e=(e,t)=>e.map((e,n)=>(e+t[n])/2),t=e(s[0],s[1]),n=e(s[1],s[2]),r=e(s[2],s[0]);for(let e of[[s[0],t,r],[t,s[1],n],[r,n,s[2]],[t,n,r]])for(let t of e)i.push(t[0],t[1],t[2]),a.push(t[3],t[4])}else for(let e of s)i.push(e[0],e[1],e[2]),a.push(e[3],e[4])}if(!o)break;(n=new xi).setAttribute(`position`,new H(i,3)),n.setAttribute(`uv`,new H(a,2))}return n}function b0(e,t,n,r,i=1,a={}){let o=E1(i),s=[],c=[],l=[],u=a.seg??3,d=a.out??[0,0,0],f=a.sway??.12;for(let i=0;i<t;i++){let a=t>1?i/(t-1):.5,p=e(a),m=(typeof n==`number`?n:n(a))*(.82+o()*.36),h=(o()-.5)*1.6,g=(o()-.5)*f*m,_=(o()-.5)*f*m,v=Math.cos(h)*r/2,y=Math.sin(h)*r/2,b=s.length/3;for(let e=0;e<=u;e++){let t=e/u,n=Math.sin(t*q/2),r=p[0]+d[0]*n*m+g*t*t*3,i=p[1]-m*t*(1-.12*Math.hypot(...d)*(1-t)),a=p[2]+d[2]*n*m+_*t*t*3;if(s.push(r-v,i,a-y,r+v,i,a+y),c.push(0,t,1,t),e){let t=b+e*2;l.push(t-2,t-1,t,t-1,t+1,t)}}}return u0(s,c,l)}var J=0xf0b93a,x0=0xdfe3e8,Y=0xc8161d,S0=2067007,C0=0xf2efe6,w0=2236447,T0=0xe23a7a,E0={canvas:(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},aniso:4},ev=Math.PI*2,X=(e,t=1)=>`rgba(${e>>16&255},${e>>8&255},${e&255},${t})`;function Z(e,t){let n=e=>Math.max(0,Math.min(255,Math.round(t<0?e*(1+t):e+(255-e)*t)));return n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)}function tv(t,n,r,i={}){let a=E0.canvas(t,n);r(a.getContext(`2d`),t,n);let o=new gp(a);return i.srgb!==!1&&(o.colorSpace=E),i.repeat&&(o.wrapS=o.wrapT=e),o.anisotropy=E0.aniso,o}var nv=new Map;function rv(e,t){let n=nv.get(e);return n||nv.set(e,n=t()),n}function iv(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.translate(t,n),a(e,r,i),e.restore()}function av(e,t,n,r,i=1,a=1){let o=E1(i);e.fillStyle=X(r),e.fillRect(0,0,t,n);for(let i=0;i<40;i++)e.fillStyle=X(Z(r,o()<.5?-.25:.25),.06*a),e.beginPath(),e.ellipse(o()*t,o()*n,t*(.05+o()*.2),n*(.02+o()*.08),o()*3,0,ev),e.fill();e.lineWidth=Math.max(.6,t/500);for(let i=0;i<260;i++){e.strokeStyle=X(o()<.5?Z(r,-.4):Z(r,.5),(.05+o()*.12)*a);let i=o()*t,s=o()*n,c=o()*6.3,l=t*(.02+o()*.07);e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(i+Math.cos(c)*l*.5+o()*4,s+Math.sin(c)*l*.5,i+Math.cos(c)*l,s+Math.sin(c)*l),e.stroke()}}function ov(e,t,n,r,i=[1781626,0xffffff,0xf2c230,0xd3202a,3120719],a=12){e.save(),e.translate(t,n);for(let t=0;t<a;t++){let n=t/a*ev;e.fillStyle=X(i[0]),e.beginPath(),e.arc(Math.cos(n)*r*.82,Math.sin(n)*r*.82,r*.24,0,ev),e.fill()}[[.84,0],[.7,1],[.58,2],[.42,3],[.24,4],[.12,2]].forEach(([t,n])=>{e.fillStyle=X(i[n]),e.beginPath(),e.arc(0,0,r*t,0,ev),e.fill()}),e.restore()}function sv(e,t,n,r,i,a,o=1){e.save(),e.translate(t,n),e.scale(r*o,r),e.lineWidth=.05,e.lineJoin=`round`,e.strokeStyle=X(a),e.fillStyle=X(i),e.beginPath(),e.moveTo(-1,.25),e.quadraticCurveTo(-1.1,-.15,-.62,-.12),e.quadraticCurveTo(-.6,-.55,-.15,-.42),e.quadraticCurveTo(.12,-.75,.42,-.36),e.quadraticCurveTo(.8,-.4,.78,-.05),e.quadraticCurveTo(1.15,.02,1.7,.22),e.quadraticCurveTo(.6,.18,.2,.3),e.quadraticCurveTo(-.5,.45,-1,.25),e.fill(),e.stroke();for(let[t,n,r]of[[-.62,.1,.16],[-.12,-.08,.22],[.42,0,.18]]){e.beginPath();for(let i=0;i<=26;i++){let a=i/26*9,o=r*(1-i/30);e.lineTo(t+Math.cos(a)*o,n+Math.sin(a)*o)}e.stroke()}e.restore()}function cv(e,t,n,r,i,a={}){let o=a.body??3120719,s=a.belly??0xf4d35e,c=a.fin??0xd3202a,l=a.line??1710634;e.save(),e.translate(t,n),e.scale(r,i),a.flip&&(e.translate(1,0),e.scale(-1,1)),e.lineJoin=e.lineCap=`round`;let u=new Tp([[.93,.93],[.8,.8],[.9,.62],[.68,.52],[.42,.68],[.2,.86],[.1,.62],[.3,.42],[.52,.34],[.5,.18],[.36,.2]].map(([e,t])=>new B(e,t,0)),!1,`centripetal`).getPoints(90),d=e=>.012+.052*Math.sin(Math.min(1,e*1.15)*Math.PI*.62)*(e>.86?1-(e-.86)*1.2:1),f=e=>{let t=u[Math.max(0,e-1)],n=u[Math.min(90,e+1)],r=Math.hypot(n.x-t.x,n.y-t.y)||1;return[-(n.y-t.y)/r,(n.x-t.x)/r]};e.fillStyle=X(c),e.strokeStyle=X(l),e.lineWidth=.005;for(let t=3;t<84;t+=3){let[n,r]=f(t),i=d(t/90),a=u[t],o=u[t+3]??a,s=o.x-a.x,c=o.y-a.y;e.beginPath(),e.moveTo(a.x+n*i*.8-s*.4,a.y+r*i*.8-c*.4),e.lineTo(a.x+n*i*1.75-s*.5,a.y+r*i*1.75-c*.5),e.lineTo(a.x+n*i*.8+s*.7,a.y+r*i*.8+c*.7),e.fill(),e.stroke()}for(let[t,n]of[[26,-1],[38,1],[60,-1],[70,1]]){let[r,i]=f(t),a=u[t],c=Math.atan2(+-i,-r)+n*.5,d=.1,p=a.x+Math.cos(c)*d,m=a.y+Math.sin(c)*d;e.strokeStyle=X(l),e.lineWidth=.042,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(p,m),e.stroke(),e.strokeStyle=X(o),e.lineWidth=.03,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(p,m),e.stroke(),e.strokeStyle=X(s),e.lineWidth=.012;for(let t=-1;t<=1;t++)e.beginPath(),e.moveTo(p,m),e.lineTo(p+Math.cos(c+t*.75)*.05,m+Math.sin(c+t*.75)*.05),e.stroke()}for(let t of[0,1,2])for(let n=0;n<=90;n++){let r=d(n/90),i=u[n],[a,c]=f(n);e.fillStyle=X(t===0?l:t===1?o:s),e.beginPath(),e.arc(i.x-(t===2?a*r*.5:0),i.y-(t===2?c*r*.5:0),t===0?r+.007:t===1?r:r*.42,0,ev),e.fill()}e.strokeStyle=X(Z(o,-.45)),e.lineWidth=.0045;for(let t=4;t<84;t+=2){let n=u[t],r=d(t/90),[i,a]=f(t),o=Math.atan2(a,i);e.beginPath(),e.arc(n.x+i*r*.15,n.y+a*r*.15,r*.62,o-1.1,o+1.1),e.stroke()}e.fillStyle=X(c);for(let t of[-.5,.1,.7])e.beginPath(),e.moveTo(.93,.93),e.quadraticCurveTo(.95+Math.cos(t)*.05,.9+Math.sin(t)*.06,.93+Math.cos(t)*.1,.93+Math.sin(t)*.1),e.lineTo(.92,.95),e.fill();let p=.33,m=.2;e.fillStyle=X(c);for(let t=0;t<7;t++){let n=-.9+t*.32;e.beginPath(),e.moveTo(.36,.17+t*.008),e.quadraticCurveTo(p+.1*Math.cos(n),m+.1*Math.sin(n),p+.17*Math.cos(n),m+.17*Math.sin(n)),e.lineTo(.35000000000000003,.23),e.fill()}e.fillStyle=X(o),e.strokeStyle=X(l),e.lineWidth=.008,e.beginPath(),e.moveTo(.4,.18000000000000002),e.quadraticCurveTo(.36,.1,.28,.14),e.quadraticCurveTo(.21000000000000002,.125,.17,.17),e.quadraticCurveTo(.16,.20500000000000002,.21000000000000002,.20500000000000002),e.lineTo(.29000000000000004,.21200000000000002),e.lineTo(.21000000000000002,.24000000000000002),e.quadraticCurveTo(.24000000000000002,.275,.31,.26),e.quadraticCurveTo(.39,.26,.4,.18000000000000002),e.fill(),e.stroke(),e.fillStyle=`#fff`;for(let t=0;t<4;t++)e.beginPath(),e.moveTo(.2+t*.022,.20400000000000001),e.lineTo(.20800000000000002+t*.022,.222),e.lineTo(.21600000000000003+t*.022,.20600000000000002),e.fill();e.fillStyle=`#fff`,e.beginPath(),e.arc(.29500000000000004,.165,.02,0,ev),e.fill(),e.fillStyle=X(l),e.beginPath(),e.arc(.29000000000000004,.166,.01,0,ev),e.fill(),e.strokeStyle=X(s),e.lineWidth=.012;for(let t of[0,1])e.beginPath(),e.moveTo(.34+t*.03,.13),e.quadraticCurveTo(.39+t*.03,.07,.46+t*.02,.07+t*.02),e.stroke();e.strokeStyle=X(c),e.lineWidth=.007;for(let t of[-1,1])e.beginPath(),e.moveTo(.19,.18000000000000002),e.bezierCurveTo(.13,.18000000000000002+t*.05,.11000000000000001,m+t*.1,.040000000000000036,m+t*.07),e.stroke();e.fillStyle=X(c),e.beginPath(),e.arc(.08,.32,.045,0,ev),e.fill(),e.fillStyle=X(s),e.beginPath(),e.arc(.08,.32,.03,0,ev),e.fill(),e.fillStyle=X(c);for(let t=0;t<4;t++){let n=-2+t*.45;e.beginPath(),e.moveTo(.08+Math.cos(n-.2)*.045,.32+Math.sin(n-.2)*.045),e.lineTo(.08+Math.cos(n)*.09,.32+Math.sin(n)*.09),e.lineTo(.08+Math.cos(n+.2)*.045,.32+Math.sin(n+.2)*.045),e.fill()}e.restore()}function lv(e,t,n,r,i,a=[1920931,0xffffff,3120719,0xf2c230,0xd3202a]){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip();let o=r/11,s=Math.ceil(i/(o*.55))+1;for(let r=0;r<s;r++)for(let i=-1;i<13;i++){let s=t+i*o+(r%2?o/2:0),c=n+o*.62+r*o*.55;[1,.8,.62,.44,.26].forEach((t,n)=>{e.fillStyle=X(a[n%a.length]),e.beginPath(),e.arc(s,c,o*.62*t,0,ev),e.fill()})}e.restore()}function uv(e,t,n,r,i,a=8,o=0xf6d146){e.save(),e.translate(t,n);for(let t=0;t<3;t++)for(let n=0;n<a;n++){let o=(n+t/2)/a*ev,s=r*(1-t*.28);e.save(),e.rotate(o),e.fillStyle=X(Z(i,t*.18-.08)),e.strokeStyle=X(Z(i,-.45),.7),e.lineWidth=r*.03,e.beginPath(),e.ellipse(s*.58,0,s*.42,s*.27,0,0,ev),e.fill(),e.stroke(),e.restore()}e.fillStyle=X(o),e.beginPath(),e.arc(0,0,r*.2,0,ev),e.fill(),e.restore()}function dv(e,t,n,r,i,a=2914876){e.save(),e.translate(t,n),e.rotate(i),e.fillStyle=X(a),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(r*.5,-r*.34,r,0),e.quadraticCurveTo(r*.5,r*.34,0,0),e.fill(),e.strokeStyle=X(Z(a,.45),.8),e.lineWidth=r*.035,e.beginPath(),e.moveTo(0,0),e.lineTo(r*.92,0),e.stroke(),e.restore()}function fv(e,t,n,r,i=3){let a=E1(i),o=new Tp(t.map(([e,t])=>new B(e,t,0))),s=o.getPoints(40);e.strokeStyle=X(4020778),e.lineWidth=n*.12,e.lineCap=`round`,e.beginPath(),s.forEach((t,n)=>n?e.lineTo(t.x,t.y):e.moveTo(t.x,t.y)),e.stroke();for(let t=3;t<40;t+=4)dv(e,s[t].x,s[t].y,n*(.6+a()*.5),a()*6.3);for(let t of[0,.45,1]){let i=o.getPoint(t);uv(e,i.x,i.y,n*(t===.45?1.15:.8),r,9)}}function pv(e,t,n,r,i){e.save(),e.translate(t,n),e.strokeStyle=X(i),e.lineWidth=r*.12,e.lineCap=`butt`,e.beginPath(),e.arc(0,0,r*.92,0,ev),e.stroke();for(let t of[-1,1])e.beginPath(),e.moveTo(-r*.52,t*r*.2),e.lineTo(r*.52,t*r*.2),e.moveTo(-r*.6,t*r*.46),e.lineTo(-r*.6,t*r*.2),e.moveTo(r*.6,t*r*.46),e.lineTo(r*.6,t*r*.2),e.moveTo(-r*.34,t*r*.46),e.lineTo(r*.34,t*r*.46),e.moveTo(0,t*r*.84),e.lineTo(0,t*r*.2),e.moveTo(-r*.3,t*r*.68),e.lineTo(-r*.3,t*r*.46),e.moveTo(r*.3,t*r*.68),e.lineTo(r*.3,t*r*.46),e.stroke();e.beginPath(),e.moveTo(-r*.82,0),e.lineTo(r*.82,0),e.stroke(),e.restore()}function mv(e,t,n,r=[0xc8161d,0xffffff,1781626,0xf2c230]){e.save(),e.lineJoin=`round`,r.forEach((r,i)=>{t(n*(.5+i)),e.strokeStyle=X(r),e.lineWidth=n*1.05,e.stroke()}),t(n*.5),e.setLineDash([n*.7,n*.7]),e.strokeStyle=`rgba(255,240,190,.75)`,e.lineWidth=n*.35,e.stroke(),e.restore()}var hv=(e,t,n,r,i,a=0)=>o=>{e.beginPath(),e.roundRect(t+o,n+o,r-2*o,i-2*o,Math.max(0,a-o))};function gv(e,t,n,r=0xe9ae2c,i=5){let a=e.createLinearGradient(0,0,t,n);[[0,.1],[.2,.45],[.38,-.05],[.6,.4],[.8,-.1],[1,.25]].forEach(([e,t])=>a.addColorStop(e,X(Z(r,t)))),e.fillStyle=a,e.fillRect(0,0,t,n);let o=E1(i);for(let r=0;r<160;r++)e.fillStyle=o()<.5?`rgba(255,255,230,.14)`:`rgba(90,40,0,.10)`,e.beginPath(),e.ellipse(o()*t,o()*n,o()*t*.06,o()*n*.02,o()*3,0,ev),e.fill()}function _v(e,t,n){e.save(),e.translate(n,n),t(e,`rgba(90,40,0,.55)`),e.restore(),e.save(),e.translate(-n,-n),t(e,`rgba(255,250,210,.85)`),e.restore(),t(e,`rgba(230,165,40,.95)`)}var vv=512;function yv(e){return rv(`horse${e.color}-${e.accent}-${!!e.big}`,()=>tv(vv*2,vv*2,t=>{let n=e.color,r=e.accent;iv(t,0,0,vv,vv,(e,t,i)=>{av(e,t,i,n,11);for(let[a,o,s,c]of[[.16,.25,30,1],[.55,.3,28,-1],[.24,.72,28,-1],[.6,.75,30,1]])sv(e,a*t,o*i,s,Z(n,.35),r,c);e.save(),e.translate(t*.76,0);let a=t*.24;e.fillStyle=X(Z(n,.15)),e.fillRect(0,0,a,i);for(let t=0;t<5;t++)uv(e,a/2,i*(.13+t*.185),24,t%2?2781129:r,8,0xffffff),dv(e,a/2+10,i*(.22+t*.185),26,.6),dv(e,a/2-10,i*(.22+t*.185),26,2.5);mv(e,hv(e,0,0,a,i,10),8),e.restore()}),iv(t,vv,0,vv,vv,(e,t,i)=>{av(e,t,i,n,12);let a=i*.33;e.fillStyle=X(2303546),e.beginPath(),e.moveTo(0,0),e.lineTo(t,0),e.lineTo(t,a);for(let n=16;n>=0;n--)e.lineTo(n/16*t,a+(n%2?10:-6));e.fill(),e.strokeStyle=X(r),e.lineWidth=9,e.beginPath();for(let n=0;n<=16;n++)e.lineTo(n/16*t,a+4+(n%2?10:-6));e.stroke();for(let n of[-1,1]){e.save(),e.translate(n<0?0:t,0),e.scale(-n,1),e.fillStyle=X(Y),e.beginPath(),e.moveTo(0,40),e.lineTo(t*.17,46),e.quadraticCurveTo(t*.2,120,t*.12,128),e.lineTo(0,128),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.moveTo(0,54),e.lineTo(t*.155,58),e.quadraticCurveTo(t*.18,112,t*.11,116),e.lineTo(0,116),e.fill(),e.strokeStyle=`rgba(60,20,20,.8)`,e.lineWidth=3,e.beginPath(),e.moveTo(0,86),e.lineTo(t*.165,88),e.stroke();for(let n=0;n<6;n++)e.beginPath(),e.moveTo(t*.026*(n+.6),56),e.lineTo(t*.026*(n+.6),115),e.stroke();e.restore();let i=t*(.5+n*.12);e.fillStyle=`#0d0e16`,e.beginPath(),e.ellipse(i,62,17,24,n*.4,0,7),e.fill(),e.strokeStyle=X(r),e.lineWidth=5,e.stroke()}for(let n of[.29,.71]){let r=n<.5?1:-1;e.save(),e.translate(n*t,i*.61),e.scale(1,1.05),e.fillStyle=X(3811962),e.beginPath(),e.moveTo(-6*r,96),e.quadraticCurveTo(-52,30,-40,-10),e.quadraticCurveTo(0,-58,40,-10),e.quadraticCurveTo(52,30,-6*r,96),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(0,4,29,33,0,0,7),e.fill(),e.strokeStyle=X(Y),e.lineWidth=6,e.stroke(),e.fillStyle=`#111`,e.beginPath(),e.arc(0,4,17,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(6,-4,6,0,7),e.fill(),e.restore()}sv(e,t*.5,i*.5,34,Z(n,.4),r),sv(e,t*.5,i*.8,30,Z(n,.4),r,-1)}),iv(t,0,vv,vv,vv,(e,t,r)=>{av(e,t,r,Z(n,.12),13);for(let i of[0,1]){e.save(),i&&(e.translate(t,0),e.scale(-1,1)),e.save(),e.translate(t*.4,0),e.rotate(q/2),cv(e,r*.12,0,r*.76,t*.31,{body:n===2067007?0xf2c230:3120719,belly:0xffe08a,fin:n===0xc8161d?0xf2c230:0xd3202a}),e.restore(),e.fillStyle=X(2781129);for(let n=0;n<9;n++)e.beginPath(),e.arc(t*.055,r*(.1+n*.1),11,0,7),e.fill();e.restore()}ov(e,t*.5,r*.25,34),ov(e,t*.5,r*.75,34),mv(e,hv(e,0,0,t,r,36),9)}),iv(t,vv,vv,vv,vv,(e,t,i)=>{av(e,t,i,Z(n,.12),14),cv(e,t*.2,i*.2,t*.6,i*.66,{body:n===2067007?0xf2c230:3120719,belly:0xffe08a,fin:n===0xc8161d?0xf2c230:0xd3202a});for(let n of[.12,.88])for(let r=0;r<6;r++)e.fillStyle=X(2781129),e.beginPath(),e.arc(n*t,i*(.25+r*.11),13,0,7),e.fill();e.fillStyle=X(1781626),e.fillRect(0,0,t,i*.13),e.fillStyle=X(r);for(let n=0;n<12;n++)e.beginPath(),e.arc((n+.5)/12*t,i*.13,t/26,0,q),e.fill();e.strokeStyle=`#fff`,e.lineWidth=4;for(let n=0;n<12;n++)e.beginPath(),e.arc((n+.5)/12*t,i*.13,t/26,0,q),e.stroke();mv(e,n=>{e.beginPath(),e.moveTo(n,-20),e.lineTo(n,i-60),e.quadraticCurveTo(n,i-n,60,i-n),e.lineTo(t-60,i-n),e.quadraticCurveTo(t-n,i-n,t-n,i-60),e.lineTo(t-n,-20)},9)})}))}function bv(e,t,n,r=[0,0,1,1]){let i=e.attributes.uv,a=.004;for(let e=0;e<i.count;e++){let o=r[0]+(r[2]-r[0])*ge.clamp(i.getX(e),0,1),s=r[1]+(r[3]-r[1])*ge.clamp(i.getY(e),0,1);i.setXY(e,t/2+a+o*(.5-2*a),(1-n)/2+a+s*(.5-2*a))}return e}function xv(e,t,n,r=.34){e.bamboo(m0(.004,.005,r,6),{p:[0,r/2,0]});let i=r*.62,a=r*.46,o=r*.5,s=e=>Math.sin(e/i*5)*r*.035,c=(e,t,n,r)=>d0((c,l)=>{let u=i*(e+(t-e)*c);return[u,o+a/2+(l-.5)*a*(1-u/i)*n,s(u)+r]},14,4);e.paper(c(0,.995,1,0),n);for(let n of[.0022,-.0022])e.paper(c(0,.8,.66,n),t);for(let r=0;r<9;r++)for(let c of[-1,1]){let l=e=>{let t=i*e;return[t,o+a/2+c*.5*a*(1-e),s(t)]},u=l(r/9),d=l((r+1)/9),f=l((r+.5)/9);e.paper(u0([...u,...d,f[0]+a*.03,f[1]+c*a*.075,f[2]],[0,0,1,0,.5,1],[0,1,2]),r%2?t:n)}for(let t of[.0045,-.0045])e.foil(g0(a*.1,18),J,{p:[i*.2,o+a*.5,s(i*.2)+t]});e.foil(m0(0,r*.02,r*.09,8),J,{p:[0,r*1.04,0]}),e.paper(b0(()=>[0,r*.99,0],8,r*.1,.004,3),Y)}function Sv(e,t=.3){let n=t;e.foil(l0([{c:[0,0,0],rx:n*.012,ry:n*.03},{c:[0,0,n*.68],rx:n*.012,ry:n*.026},{c:[0,0,n*.72],rx:n*.003,ry:n*.006}],8),x0),e.foil(p0(n*.05,n*.15,n*.025),J,{p:[0,0,0]}),e.paper(m0(n*.016,n*.018,n*.2,8),Y,{p:[0,0,-n*.11],r:[q/2,0,0]}),e.foil(h0(n*.028,10,8),J,{p:[0,0,-n*.22]}),e.paper(b0(()=>[0,0,-n*.22],9,n*.16,.004,5),Y)}function Cv(e){let t=new a0,n=n0(yv(e),{rough:.78}),r=e.color,i=E1(5),a=(e,r)=>t.add(bv(e,0,0,[0,0,.74,1]),n,0xffffff,r);a(l0([{c:[0,.515,-.335],rx:.035,ry:.045},{c:[0,.52,-.315],rx:.085,ry:.088},{c:[0,.515,-.26],rx:.112,ry:.112},{c:[0,.5,-.17],rx:.116,ry:.114},{c:[0,.49,-.05],rx:.106,ry:.108},{c:[0,.495,.07],rx:.108,ry:.112},{c:[0,.505,.155],rx:.106,ry:.115},{c:[0,.51,.215],rx:.078,ry:.09},{c:[0,.51,.235],rx:.03,ry:.035}],20));let o=[{c:[0,.5,.1],rx:.095,ry:.125,dir:[0,.75,.66]},{c:[0,.585,.155],rx:.085,ry:.118,dir:[0,.85,.52]},{c:[0,.68,.2],rx:.07,ry:.098,dir:[0,.92,.38]},{c:[0,.77,.232],rx:.058,ry:.082,dir:[0,.95,.3]},{c:[0,.845,.25],rx:.05,ry:.07,dir:[0,.97,.22]},{c:[0,.885,.256],rx:.03,ry:.045,dir:[0,1,.1]}];o.forEach(e=>e.up=[0,.3,-1]),a(l0(o,18,[!1,!0]));let s=(e,t,n,r=0)=>({c:[0,.872-e*.2+r,.215+e*.27],rx:t,ry:n,dir:[0,-.6,.8]}),c=l0([s(0,.028,.035),s(.06,.052,.062),s(.2,.063,.078),s(.36,.06,.074),s(.52,.049,.058),s(.68,.041,.047),s(.82,.041,.046),s(.94,.036,.04),s(1,.018,.02)],22);t.add(bv(c,1,0),n);for(let n of[-1,1]){let r=new hm;r.moveTo(-.022,0),r.quadraticCurveTo(-.032,.05,0,.115),r.quadraticCurveTo(.032,.05,.022,0);let i=new hm;i.moveTo(-.012,.01),i.quadraticCurveTo(-.018,.05,0,.09),i.quadraticCurveTo(.018,.05,.012,.01),a(v0(r,{bend:.03}),{p:[n*.034,.895,.245],r:[-.1,n*.35,-n*.22]}),t.paper(v0(i,{bend:.03}),e.accent,{p:[n*.0345,.895,.2475],r:[-.1,n*.35,-n*.22]})}let l=[[-.068,0,.135],[.068,0,.15],[-.07,0,-.235],[.07,0,-.25]];l.forEach(([e,,r],i)=>{let o=i>1,s=o?-.012:.01;a(l0([{c:[e,.075,r+s],rx:.034,ry:.034,dir:[0,1,0]},{c:[e,.2,r],rx:.032,ry:.032,dir:[0,1,0]},{c:[e,.33,r+(o?.012:0)],rx:.043,ry:o?.055:.046,dir:[0,1,0]},{c:[e*.85,.47,r+(o?.02:0)],rx:.045,ry:o?.075:.055,dir:[0,1,0]}],14,[!1,!1])),t.paper(l0([{c:[e,0,r+s+.004],rx:.041,ry:.043,dir:[0,1,0]},{c:[e,.05,r+s],rx:.0365,ry:.037,dir:[0,1,0]},{c:[e,.08,r+s],rx:.035,ry:.035,dir:[0,1,0]}],14),2303546),t.foil(_0(.035,.0035,6,20),J,{p:[e,.081,r+s],r:[q/2,0,0]});let c=Math.sign(e),l=d0((t,n)=>{let i=(t-.5)*1.5,a=.052+(1-n)*.008;return[e+c*Math.cos(i)*a,.36-n*(o?.2:.22),r+Math.sin(i)*a*c*-1]},6,6);t.add(bv(l,0,0,[.765,0,.995,1]),n)});let u=(e,t,n,r)=>d0((i,a)=>{let o=e+(t-e)*a,s=i*2-1,c=Math.sign(s),l=Math.abs(s),u=.612+r,d=.128,f=n+(1-Math.sin(a*q)**.35)*.05;if(l<.45){let e=l/.45*q/2;return[c*Math.sin(e)*d,.5+Math.cos(e)*(u-.5),o]}let p=(l-.45)/.55;return[c*(d+.018*p+Math.sin(a*q*3)*.004*p),.5-p*(.5-f),o]},34,12);t.add(bv(u(-.33,-.12,.3,.022),0,1),n),t.add(bv(u(-.095,.115,.31,.016),0,1),n);let d=d0((e,t)=>{let n=(e-.5)*3.7,r=.605-t*(.605-(.27+(1-(1-Math.abs(e-.5)*2)**.4)*.1))+(1-t)*(1-Math.cos(n))*-.01,i=.104+t*.05+Math.sin(t*q)*.012;return[Math.sin(n)*i*1.02,r,.118+Math.cos(n)*(i+.05-t*.03)]},30,10,(e,t)=>[e,1-t]);t.add(bv(d,1,1),n);let f=e.big?e.accent:0xf0a81c,p=(e,n,r,i,a)=>{t.paper(b0(t=>[e[0],e[1],e[2]+(t-.5)*r],n,i,.007,a,{sway:.2}),f)};for(let n of[-1,1])e.big?(t.paper(b0(e=>[n*.147,.305,-.32+e*.19],26,.12,.009,9+n),f),t.paper(b0(e=>[n*.147,.315,-.085+e*.19],26,.12,.009,19+n),f)):(p([n*.146,.32,-.3],8,.018,.085,2+n),p([n*.147,.305,-.15],8,.018,.085,5+n),p([n*.147,.32,-.07],8,.018,.085,8+n),p([n*.147,.315,.09],8,.018,.085,12+n));t.paper(b0(t=>{let n=(t-.5)*(e.big?2.6:.5);return[Math.sin(n)*.158,.275,.118+Math.cos(n)*.178]},e.big?44:10,e.big?.13:.09,.008,31),f);let m=d0((e,t)=>{let n=(e-.5)*2.5,r=-.115+t*.17,i=.045*(Math.abs(t-.46)*2)**2.2;return[Math.sin(n)*.098,.548+Math.cos(n)*.1+i*Math.cos(n),r]},14,10);t.paper(m,Y);for(let[e,n]of[[.058,-.25],[-.118,.25]]){let r=new hm;r.moveTo(-.078,0),r.quadraticCurveTo(-.085,.075,0,.098),r.quadraticCurveTo(.085,.075,.078,0),r.quadraticCurveTo(.05,.042,0,.046),r.quadraticCurveTo(-.05,.042,-.078,0),t.foil(v0(r,{depth:.012}),J,{p:[0,.6,e-.006],r:[n,0,0]}),t.foil(h0(.011,10,8),Y,{p:[0,.672,e+(n<0?-.012:.016)]})}for(let e of[-1,1])t.paper(f0([[e*.105,.56,-.03],[e*.15,.44,-.03],[e*.153,.375,-.03]],.004,6,10),w0),t.foil(_0(.02,.004,6,18),J,{p:[e*.156,.352,-.03],r:[0,q/2,0]});let h=(e,t,n,r)=>{let i=.872-e*.2,a=.215+e*.27;return[Math.cos(t)*n,i+Math.sin(t)*r*.8,a+Math.sin(t)*r*.6]},g=(e,n,r,i)=>{let a=[];for(let t=0;t<=26;t++)a.push(h(e,t/26*q*2,n,r));t.foil(f0(a,.0052,6),i)};g(.66,.0455,.052,J),g(.2,.0665,.082,J);for(let e of[-1,1]){t.paper(f0([h(.66,e>0?0:q,.047,0),h(.42,e>0?0:q,.06,0),h(.2,e>0?0:q,.069,0)],.0055,6,10),Y),t.paper(f0([h(.66,e>0?0:q,.048,0),[e*.088,.69,.27],[e*.09,.64,.13],[e*.03,.665,.055]],.005,6,22),Y);let n=h(.18,e>0?0:q,.07,0),r=[n[0],n[1],n[2]];t.paper(g0(.036,20),1781626,{p:r,r:[0,e*q/2,0]}),[[.03,0xffffff],[.025,0xf2c230],[.017,Y],[.009,3120719]].forEach(([n,i],a)=>t.paper(g0(n,20),i,{p:[r[0]+e*.001*(a+1),r[1],r[2]],r:[0,e*q/2,0]})),t.foil(b0(t=>[r[0]+e*.004,r[1]-.03,r[2]+(t-.5)*.03],10,.09,.006,44+e),x0)}t.paper(h0(.02,12,9),Y,{p:[0,.915,.3]}),t.foil(_0(.022,.004,6,18),J,{p:[0,.912,.3],r:[.6,0,0]});let _=e=>{let t=e*(o.length-1.2),n=Math.floor(t),r=t-n,i=o[n],a=o[Math.min(n+1,o.length-1)],s=e=>i.c[e]+(a.c[e]-i.c[e])*r,c=i.ry+(a.ry-i.ry)*r,l=i.dir,u=Math.hypot(l[1],l[2]);return[0,s(1)+l[2]/u*c*.97,s(2)-l[1]/u*c*.97]};for(let e of[-1,1])t.paper(b0(t=>{let n=_(.12+t*.88);return[e*.006,n[1]+.012,n[2]]},64,.095,.014,60+e,{out:[e*.55,0,-.35],sway:.25}),e<0?Z(r,.15):Z(r,-.12));t.foil(b0(e=>{let t=_(.2+e*.8);return[0,t[1]+.018,t[2]-.003]},26,.08,.006,66,{out:[.3,0,-.5],sway:.6}),x0),t.paper(b0(e=>[(e-.5)*.03,.925,.262],12,.085,.01,71,{out:[0,0,.75],sway:.35}),Z(r,.1)),t.foil(_0(.022,.006,6,16),J,{p:[0,.545,-.335],r:[.5,0,0]}),t.paper(b0(e=>[Math.sin(e*40)*.016,.545+Math.cos(e*40)*.014,-.337],46,e=>.32+.05*Math.sin(e*9),.01,81,{out:[0,0,-.32],sway:.16,seg:6}),Z(r,-.1)),t.foil(b0(e=>[Math.sin(e*40)*.013,.55,-.34],14,.3,.007,83,{out:[0,0,-.34],sway:.2,seg:6}),x0);for(let[e,,n]of l)t.bamboo(m0(.007,.008,.5,6),{p:[e*.93,.25,n]});for(let[e,n]of[[.6,0],[.42,.06],[.42,-.06]])t.bamboo(m0(.006,.006,.5,6),{p:[n,e-.02,-.05],r:[q/2,0,0]});for(let e of[-.26,-.1,.06,.17])t.bamboo(_0(.095,.0045,6,22),{p:[0,.505,e]});if(t.bamboo(f0([[0,.5,.1],[0,.7,.2],[0,.87,.24],[0,.72,.44]],.006,6,18)),t.bamboo(_0(.055,.0045,6,18),{p:[0,.75,.225],r:[1.2,0,0]}),e.load!==!1){t.push({p:[-.045,.6,-.13],r:[-.18,.5,.12]}),xv(t,r===0xc8161d?0xf2c230:Y,r===0xc8161d?2067007:0xf2c230,.4),t.pop(),t.push({p:[.158,.46,.02],r:[.35,q,0]}),Sv(t,.34),t.pop();for(let e=0;e<4;e++)t.paper(p0(.085,.011,.062),e%2?0xe7c98a:0xf0d596,{p:[(i()-.5)*.006,.662+e*.0115,-.03+(i()-.5)*.006],r:[0,(i()-.5)*.12,0]});t.foil(p0(.05,.002,.04),J,{p:[0,.7035,-.03]}),t.paper(p0(.0875,.049,.011),Y,{p:[0,.68,-.03]})}return t}var wv=(e,t)=>rv(`crown${e}${t}`,()=>tv(512,512,(n,r,i)=>{if(gv(n,r,i),n.fillStyle=X(e,.92),n.beginPath(),n.moveTo(r*.16,i),n.quadraticCurveTo(r*.06,i*.45,r*.5,i*.2),n.quadraticCurveTo(r*.94,i*.45,r*.84,i),n.fill(),t)for(let[e,t,a,o]of[[.5,.42,58,T0],[.29,.62,46,0xf2c230],[.71,.62,46,0xf2c230],[.5,.78,44,Y]]){for(let o=0;o<5;o++)dv(n,e*r,t*i,a*1.45,o*1.26+.3,3120719);uv(n,e*r,t*i,a,o,9)}else _v(n,(e,t)=>{e.strokeStyle=t,e.lineWidth=9;for(let t of[1,-1])e.save(),e.translate(r/2,0),e.scale(t,1),e.beginPath(),e.moveTo(24,i*.9),e.bezierCurveTo(150,i*.86,170,i*.62,90,i*.6),e.bezierCurveTo(40,i*.58,60,i*.42,130,i*.46),e.stroke(),e.beginPath(),e.arc(118,i*.74,22,0,5),e.stroke(),e.restore()},3),cv(n,r*.2,i*.5,r*.27,i*.36,{body:0xf2c230,belly:0xfff0b0,fin:3120719,line:5908992,flip:!0}),cv(n,r*.53,i*.5,r*.27,i*.36,{body:0xf2c230,belly:0xfff0b0,fin:3120719,line:5908992}),ov(n,r*.5,i*.42,46);for(let e=0;e<11;e++){let t=q*(1.06+e*.088);ov(n,r*.5+Math.cos(t)*r*.43,i*.62+Math.sin(t)*i*.46,15,[0xffffff,0x9fd8ff,0xffffff,Y,0xf2c230],8)}})),Tv=e=>rv(`paddle${e}`,()=>tv(192,640,(t,n,r)=>{gv(t,n,r),t.fillStyle=X(e),t.beginPath(),t.moveTo(n*.36,r),t.lineTo(n*.16,r*.2),t.arc(n/2,r*.155,n*.36,q,0),t.lineTo(n*.64,r),t.fill(),ov(t,n/2,r*.17,46),uv(t,n/2,r*.37,30,0xf2c230),uv(t,n/2,r*.53,24,C0),uv(t,n/2,r*.67,19,0xf2c230);for(let e of[.3,.45,.6])dv(t,n/2,r*e,34,.5),dv(t,n/2,r*e,34,2.64)}));function Ev(e){let t=new a0,n=e.color,r=n0(wv(n,!e.wings),{rough:.42,metal:.45}),i=n0(Tv(n),{rough:.45,metal:.4});t.paper(l0([{c:[0,0,0],rx:.4,ry:.36,dir:[0,1,0]},{c:[0,.3,-.01],rx:.42,ry:.38,dir:[0,1,0]},{c:[0,.44,-.02],rx:.41,ry:.37,dir:[0,1,0]},{c:[0,.54,-.03],rx:.365,ry:.33,dir:[0,1,0]},{c:[0,.62,-.04],rx:.28,ry:.25,dir:[0,1,0]},{c:[0,.67,-.05],rx:.16,ry:.15,dir:[0,1,0]},{c:[0,.685,-.05],rx:.01,ry:.01,dir:[0,1,0]}],36,[!1,!1]),n),e.wings&&t.paper(l0([{c:[0,.3,-.2],rx:.31,ry:.18,dir:[0,1,0]},{c:[0,.66,-.21],rx:.29,ry:.165,dir:[0,1,0]},{c:[0,.77,-.21],rx:.26,ry:.15,dir:[0,1,0]},{c:[0,.85,-.21],rx:.19,ry:.115,dir:[0,1,0]},{c:[0,.895,-.21],rx:.1,ry:.07,dir:[0,1,0]},{c:[0,.91,-.21],rx:.01,ry:.01,dir:[0,1,0]}],30,[!1,!1]),Z(n,-.12)),e.wings&&(t.foil(f0([[-.31,.32,-.21],[-.292,.66,-.21],[-.2,.845,-.21],[0,.915,-.21],[.2,.845,-.21],[.292,.66,-.21],[.31,.32,-.21]],.014,7,40),J),t.paper(g0(.075,24),0xf2c230,{p:[0,.72,-.048],r:[-.15,0,0]})),t.foil(_0(1,.022,8,44),J,{p:[0,.012,0],r:[q/2,0,0],s:[.405,.365,1]}),t.foil(_0(1,.02,8,44),J,{p:[0,.13,-.004],r:[q/2,0,0],s:[.418,.375,1]});for(let e=0;e<22;e++){let n=e/22*q*2;t.foil(h0(.022,8,6),e%2?x0:0xe03a3a,{p:[Math.sin(n)*.415,.072,Math.cos(n)*.372]})}let a=(e,t,n)=>{let r=new hm,i=n=>{let r=q*(1-n);return[Math.cos(r)*e,t*.36+Math.sin(r)**.72*t*.55]};r.moveTo(-e*.92,0),r.lineTo(-e,t*.34);for(let e=0;e<n;e++){let a=i(e/n),o=i((e+.5)/n),s=i((e+1)/n),c=1+.5*Math.sin((e+.5)/n*q);r.quadraticCurveTo(a[0]*1.06,a[1]+.02,o[0]*1.06,o[1]+t*.085*c),r.quadraticCurveTo(s[0]*1.02,s[1]+.03,s[0],s[1])}return r.lineTo(e*.92,0),r.lineTo(-e*.92,0),r};t.add(v0(a(.42,e.wings?.86:.8,e.wings?13:11),{bend:.44,seg:3}),r,0xffffff,{p:[0,.08,.412],r:[-.06,0,0]}),t.foil(v0(a(.44,e.wings?.89:.83,e.wings?13:11),{bend:.44,seg:3}),J,{p:[0,.07,.39],r:[-.06,0,0]}),t.foil(v0(a(.27,.27,7),{bend:.46,seg:3}),0xffcf55,{p:[0,.1,.44],r:[-.03,0,0]}),t.paper(g0(.06,22),Y,{p:[0,.225,.456]}),t.foil(_0(.062,.012,8,24),J,{p:[0,.225,.456]}),t.foil(h0(.034,12,9),x0,{p:[0,.225,.459]});let o=e.wings?7:9;for(let e=0;e<o;e++){let n=(e/(o-1)-.5)*2.3,r=.62+Math.cos(n)*.3,i=Math.sin(n)*.44*.9,a=.3-Math.abs(n)*.12;t.foil(f0([[i*.8,r-.16,a],[i,r,a+.05]],.006,5),x0),t.paper(h0(.036,10,8),[Y,0xf2c230,T0,3120719][e%4],{p:[i,r+.02,a+.055]})}if(e.wings){let e=new hm;e.moveTo(-.05,0),e.lineTo(-.125,.8),e.absarc(0,.82,.125,q,0,!0),e.lineTo(.05,0),e.lineTo(-.05,0);let n=new hm;n.moveTo(-.062,-.01),n.lineTo(-.142,.8),n.absarc(0,.82,.142,q,0,!0),n.lineTo(.062,-.01),n.lineTo(-.062,-.01);for(let r of[-1,1]){let a={p:[r*.2,.5,-.3],r:[-.12,0,-r*.7],order:`ZYX`};t.push(a),t.add(v0(e),i,0xffffff,{p:[0,0,.012]}),t.foil(v0(n,{depth:.008}),J),t.bamboo(m0(.008,.008,.8,5),{p:[0,.36,-.012]}),t.pop()}}else{t.paper(d0((e,t)=>{let n=q+(e-.5)*2.4,r=.4+t*.05;return[Math.sin(n)*r*1.02,.4-t*.38,Math.cos(n)*r-.02]},16,5),Z(n,.1));for(let e of[-1,1])t.paper(h0(.07,12,9),T0,{p:[e*.41,.42,.06],s:[.6,1,1]}),t.foil(_0(.075,.014,6,20),J,{p:[e*.42,.42,.06],r:[0,q/2,0]})}for(let e of[-1,1])t.foil(g0(.05,18),J,{p:[e*.425,.24,.02],r:[0,e*q/2,0]}),t.paper(b0(t=>[e*.432,.22,.02+(t-.5)*.06],12,.21,.011,7+e),Y);for(let[e,n]of[[.06,1],[.34,1],[.52,.88]])t.bamboo(_0(1,.012,6,26),{p:[0,e,-.02],r:[q/2,0,0],s:[.37*n,.335*n,1]});for(let e=0;e<6;e++){let n=e/6*q*2;t.bamboo(f0([[Math.sin(n)*.37,.02,Math.cos(n)*.33],[Math.sin(n)*.35,.42,Math.cos(n)*.31],[0,.62,-.04]],.008,5,8))}return t}var ey=e=>rv(`boot${e}`,()=>tv(512,512,(t,n,r)=>{av(t,n,r,e,21),t.fillStyle=X(0xf2c230),t.fillRect(0,0,n,r*.12);for(let e=0;e<16;e++)uv(t,(e+.5)/16*n,r*.06,14,e%2?Y:2781129);t.strokeStyle=X(1781626),t.lineWidth=7,t.beginPath();for(let e=0;e<=32;e++)t.lineTo(e/32*n,r*.13+(e%2?7:-3));t.stroke();for(let i of[.25,.75])cv(t,i*n-80,r*.2,160,170,{body:0xf2c230,belly:0xffffff,fin:e===0xc8161d?3120719:Y,flip:i>.5}),sv(t,i*n,r*.63,40,0xf2c230,1781626),pv(t,i*n,r*.78,28,0xf2c230);uv(t,n*.02,r*.3,40,0xf2c230),uv(t,n*.98,r*.3,40,0xf2c230),uv(t,n*.5,r*.3,34,0xf2c230)}));function ty(e){let t=new a0,n=n0(ey(e.color),{rough:.6,metal:.12});for(let e of[-1,1]){t.push({p:[e*.27,0,0],r:[0,e*.1,0]});let r=[{c:[0,.24,.62],rx:.02,ry:.02,dir:[0,-.75,-.65]},{c:[0,.19,.585],rx:.09,ry:.055,dir:[0,-.45,-.9]},{c:[0,.145,.46],rx:.145,ry:.09,dir:[0,-.1,-1]},{c:[0,.155,.3],rx:.15,ry:.12,dir:[0,.12,-1]},{c:[0,.175,.16],rx:.14,ry:.142,dir:[0,.3,-.95]},{c:[0,.185,.03],rx:.138,ry:.195,dir:[0,.7,-.7]},{c:[0,.3,.008],rx:.138,ry:.168,dir:[0,.95,-.3]},{c:[0,.42,.01],rx:.15,ry:.175,dir:[0,1,-.08]},{c:[0,.66,0],rx:.175,ry:.19,dir:[0,1,0]},{c:[0,.92,0],rx:.2,ry:.21,dir:[0,1,0]}];r.forEach(e=>e.up=[0,.2,1]);let i=l0(r,26,[!0,!1]),a=i.attributes.position;for(let e=0;e<a.count;e++)if(a.getY(e)>.88){let t=Math.atan2(a.getX(e),a.getZ(e));a.setY(e,.94+Math.cos(t*2)*.05+Math.abs(Math.sin(t*2))*-.05)}for(let e=0;e<a.count;e++)a.getY(e)<.078&&a.setY(e,.078);i.computeVertexNormals(),t.add(i,n),t.paper(d0((e,t)=>{let n=e*q*2,r=.94+Math.cos(n*2)*.05-Math.abs(Math.sin(n*2))*.05,i=1-t*.26-(t>.7?(t-.7)*2.2:0);return[Math.sin(n)*.193*i,r-Math.min(t,.7)*.36,Math.cos(n)*.203*i]},30,8),Z(0xe8cf9a,-.05));let o=(e,t,n,r)=>({c:[0,n,e],rx:t,ry:r,dir:[0,0,1],e:.35}),s=(e,t,n)=>l0([o(-.175,.03*n,e,t),o(-.165,.075*n,e,t),o(-.12,.112*n,e,t),o(0,.128*n,e,t),o(.16,.132*n,e,t),o(.32,.142*n,e,t),o(.44,.128*n,e,t),o(.52,.095*n,e,t),o(.565,.05*n,e,t),o(.575,.02*n,e,t)],20);t.paper(s(.052,.034,1),C0),t.paper(s(.01,.01,1.03),w0),t.foil(f0([[0,.24,.6],[0,.3,.63],[0,.33,.585],[0,.29,.56]],e=>.028*(1-e*.6),8,12),J),t.paper(h0(.034,10,8),Y,{p:[0,.3,.555]}),t.pop()}return t}function ny(e){let t=new a0;for(let n of[-1,1]){t.push({p:[n*.2,0,0],r:[0,n*.08,0]});let r=(e,t,n,r)=>({c:[0,r,-.42+e*.84],rx:t,ry:n,dir:[0,0,1]}),i=l0([r(0,.04,.05,.1),r(.02,.085,.085,.095),r(.08,.118,.093,.093),r(.2,.13,.094,.092),r(.45,.125,.074,.085),r(.62,.146,.1,.092),r(.8,.135,.08,.082),r(.94,.08,.052,.085),r(1,.015,.02,.12)],24),a=i.attributes.position;for(let e=0;e<a.count;e++)a.getY(e)<.034&&a.setY(e,.034);if(i.computeVertexNormals(),t.paper(i,e.color),t.paper(d0((e,t)=>{let n=e*q*2;return[Math.sin(n)*.1*t,.176-t*.004,-.14+Math.cos(n)*.2*t]},22,3),Z(0xe8cf9a,.2)),t.foil(_0(1,.012,6,30),J,{p:[0,.178,-.14],r:[q/2,0,0],s:[.105,.205,1]}),e.lady){t.paper(h0(.04,10,8),T0,{p:[0,.19,.17]});for(let e=0;e<5;e++){let n=e*1.257;t.paper(h0(.024,8,6),0xf2c230,{p:[Math.sin(n)*.05,.18,.17+Math.cos(n)*.05]})}t.foil(f0([[0,.12,.4],[0,.18,.46],[0,.22,.42]],e=>.02*(1-e*.7),6,8),J)}else t.foil(d0((e,t)=>[Math.sin((e-.5)*2.2)*.143,.092+Math.cos((e-.5)*2.2)*.106,.1+t*.045],16,2),J);t.paper(l0([r(0,.03,.017,.018),r(.02,.075,.018,.018),r(.08,.108,.018,.018),r(.2,.118,.018,.018),r(.45,.112,.018,.018),r(.62,.13,.018,.018),r(.8,.12,.018,.018),r(.92,.072,.018,.018),r(.98,.02,.017,.018)].map(e=>({...e,e:.35})),18),0xf4efe2),t.pop()}return t}function ry(e){return rv(`robe${e.kind}${e.color}${e.accent}`,()=>tv(1024,1024,(t,n,r)=>{let i=e.color,a=e.accent,o=(t,n,r,o)=>{if(av(t,n,r,i,o?32:31),e.kind===`bao`){lv(t,0,r*.8,n,r*.2),cv(t,n*.18,r*.26,n*.64,r*.46,{body:0xf2c230,belly:0xfff0b0,fin:i===0xc8161d?3120719:Y,flip:o});for(let[e,i,o,s]of[[.16,.22,26,1],[.84,.24,26,-1],[.14,.7,28,1],[.86,.72,28,-1]])sv(t,e*n,i*r,o,0xffffff,a,s)}else if(e.kind===`nam`){for(let e=0;e<7;e++)for(let a=0;a<4;a++)pv(t,(a+(e%2?.75:.25))*n/4,(e+.6)*r/7,24,Z(i,.28));if(!o){t.strokeStyle=X(Z(i,-.45)),t.lineWidth=4,t.beginPath(),t.moveTo(n*.5,0),t.lineTo(n*.5,r*.05),t.quadraticCurveTo(n*.72,r*.1,n*.76,r*.2),t.lineTo(n*.78,r*.42),t.stroke();for(let[e,i]of[[.5,.045],[.66,.085],[.76,.2],[.775,.31],[.78,.42]])t.fillStyle=X(J),t.beginPath(),t.arc(e*n,i*r,8,0,7),t.fill(),t.strokeStyle=`rgba(80,40,0,.7)`,t.lineWidth=2,t.stroke()}}else{fv(t,o?[[n*.7,r*.35],[n*.5,r*.55],[n*.35,r*.85]]:[[n*.3,r*.16],[n*.52,r*.36],[n*.42,r*.62],[n*.6,r*.9]],38,a,o?8:4),fv(t,o?[[n*.2,r*.5],[n*.3,r*.72],[n*.2,r*.92]]:[[n*.8,r*.55],[n*.7,r*.74],[n*.82,r*.9]],26,Z(a,.25),12);for(let[e,i]of[[.2,.72],[.72,.2],[.24,.9]])dv(t,e*n,i*r,24,1),uv(t,e*n,i*r,16,a)}e.kind!==`bao`&&(t.fillStyle=X(J),t.fillRect(0,r*.975,n,r*.025))};iv(t,0,0,512,512,(e,t,n)=>o(e,t,n,!1)),iv(t,0,512,512,512,(e,t,n)=>o(e,t,n,!0)),iv(t,512,0,512,512,(t,n,r)=>{if(av(t,n,r,i,33),e.kind===`bao`)sv(t,n*.25,r*.35,40,0xffffff,a),sv(t,n*.75,r*.35,40,0xffffff,a,-1),lv(t,0,r*.78,n,r*.13),t.fillStyle=X(a),t.fillRect(0,r*.91,n,r*.09);else if(e.kind===`nam`){for(let e=0;e<6;e++)for(let a=0;a<4;a++)pv(t,(a+(e%2?.75:.25))*n/4,(e+.6)*r/6,26,Z(i,.28));t.fillStyle=X(Z(i,-.3)),t.fillRect(0,r*.95,n,r*.05)}else uv(t,n*.25,r*.75,34,a),dv(t,n*.3,r*.66,34,-1),uv(t,n*.75,r*.75,34,a),t.fillStyle=X(J),t.fillRect(0,r*.96,n,r*.04)}),iv(t,512,512,512,512,(t,n,r)=>{av(t,n,r,e.pants??0xf2efe6,34,.7),t.fillStyle=X(Z(e.pants??0xf2efe6,-.25),.5);for(let e of[0,.5,1])t.fillRect(e*n-2,0,4,r)})}))}function iy(e,t,n){let r=e.attributes.uv,i=.003;for(let e=0;e<r.count;e++)r.setXY(e,t*.5+i+Math.min(1,Math.max(0,r.getX(e)))*(.5-2*i),n*.5+i+Math.min(1,Math.max(0,r.getY(e)))*(.5-2*i));return e}function ay(e){let t=new a0,n=n0(ry(e),{rough:e.kind===`bao`?.62:.78,metal:.05}),r=e.color,i=e.kind===`bao`,a=e.kind===`nu`,o=.86,s=i?.1:.16,c=i?.21:a?.15:.18,l=e=>i?ge.lerp(.29,.2,e**.8):a?e<.55?ge.lerp(.21,.108,(e/.55)**1.3):ge.lerp(.108,.135,Math.sin((e-.55)/.45*q*.62)):ge.lerp(.225,.165,e**.9),u=e=>(a?.05+.022*Math.exp(-(((e-.8)/.11)**2)):i?.075:.06)*(.75+.25*Math.sin(e*q)),d=e=>d0((t,n)=>{let r=t*2-1,a=l(n),c=s+n*(o-s)-(n>.93?Math.abs(r)**2*.045*((n-.93)/.07):0)+(n<.03?Math.cos(r*1.4)*-.01:0),d=n<.5?(.5-n)*(i?.07:.1):0,f=Math.sin(r*9+e)*.008*(1-n)*(i?2:1);return[r*a*e,c,e*(u(n)*Math.sqrt(Math.max(0,1-Math.abs(r)**2.4))+d*(1-Math.abs(r)*.4)+f)]},20,22);t.add(iy(d(1),0,1),n),t.add(iy(d(-1),0,0),n);for(let e of[-1,1]){let o=i?[{c:[e*.35,.35,.03],rx:.055,ry:.165,dir:[-e*.6,.8,0]},{c:[e*.315,.46,.02],rx:.055,ry:.145,dir:[-e*.6,.8,0]},{c:[e*.255,.63,.01],rx:.055,ry:.108,dir:[-e*.58,.81,0]},{c:[e*.19,.76,0],rx:.055,ry:.085,dir:[-e*.75,.6,0]},{c:[e*.12,.795,0],rx:.045,ry:.06,dir:[-e,.3,0]}]:[{c:[e*(c+.155),.4,.035],rx:.03,ry:a?.034:.055,dir:[-e*.25,.95,0]},{c:[e*(c+.125),.53,.02],rx:.034,ry:a?.036:.052,dir:[-e*.25,.95,0]},{c:[e*(c+.075),.68,.01],rx:.04,ry:a?.043:.055,dir:[-e*.35,.92,0]},{c:[e*(c+.01),.79,0],rx:.044,ry:.052,dir:[-e*.65,.7,0]},{c:[e*(c-.07),.82,0],rx:.035,ry:.04,dir:[-e,.25,0]}];o.forEach(t=>t.up=[e,.3,0]),t.add(iy(l0(o,18,[!1,!1]),1,1),n),t.paper(l0(o.slice(0,2).map(e=>({...e,rx:e.rx*.93,ry:e.ry*.93})),18,[!1,!0]),Z(r,-.55)),i&&t.paper(l0([{...o[0],rx:.045,ry:.152,c:[e*.356,.34,.03]},{...o[0],rx:.045,ry:.148,c:[e*.374,.302,.03]}],18,[!1,!1]),C0)}if(i?(t.foil(_0(.075,.016,8,26),J,{p:[0,.838,.01],r:[q/2-.35,0,0],s:[1,.85,1]}),t.paper(_0(.06,.012,8,26),C0,{p:[0,.848,.006],r:[q/2-.35,0,0],s:[1,.85,1]})):(t.paper(l0([{c:[0,.83,0],rx:.062,ry:.052,dir:[0,1,0]},{c:[0,a?.905:.89,.004],rx:.052,ry:.044,dir:[0,1,0]}],20,[!1,!1]),Z(r,a?.08:-.15)),t.foil(_0(1,.05,6,24),J,{p:[0,a?.905:.89,.004],r:[q/2,0,0],s:[.052,.044,.06]})),i){let e=(e,t,n,r)=>{let i=(n-s)/(o-s);return[e*(l(i)+r),n,t*(u(i)*Math.sqrt(Math.max(0,1-Math.abs(e)**2.4))+r+.012*(1-Math.abs(e)))]};for(let n of[-1,1])t.foil(d0((t,r)=>e(t*2-1,n,.515+r*.052,.008),26,2),J);for(let n=-3;n<=3;n++)for(let r of[-1,1]){let i=n*.25,a=e(i,r,.541,.012),o=e(i+.02,r,.541,.012),s=Math.atan2(-(o[2]-a[2])*r,o[0]-a[0])*r;t.foil(p0(.05,.062,.01),n%2?x0:0xffd35a,{p:a,r:[0,s,0]}),t.paper(h0(.013,8,6),n%2?Y:3120719,{p:[a[0],a[1],a[2]+r*.008]})}}let f=i?.075:.082;for(let e of[-1,1]){let r=l0([{c:[e*(f+.022),.035,0],rx:f+.012,ry:.05,dir:[0,1,0]},{c:[e*(f+.01),.25,0],rx:f,ry:.044,dir:[0,1,0]},{c:[e*.055,.5,0],rx:.062,ry:.036,dir:[0,1,0]}],18,[!1,!1]);t.add(iy(r,1,0),n)}{let e=i?.87:.93;t.bamboo(m0(.011,.012,e,8),{p:[0,e/2,-.004]})}t.bamboo(m0(.009,.009,(c+.03)*2,8),{p:[0,.8,0],r:[0,0,q/2]}),t.bamboo(m0(.007,.007,.3,6),{p:[0,.3,0],r:[0,0,q/2]});let p=new hm;if(p.absellipse(0,0,.24,.13,0,q*2,!1,0),t.paper(v0(p,{depth:.012,seg:30}),0x9c1d1d,{p:[0,.012,0],r:[q/2,0,0]}),t.foil(_0(1,.03,6,40),J,{p:[0,.012,0],r:[q/2,0,0],s:[.24,.13,.3]}),e.kind===`nam`){t.push({p:[0,.922,0]});for(let e=0;e<5;e++)t.paper(_0(.062+e*.003,.011,8,30),e%2?Z(r,-.2):r,{p:[0,-.022+e*.0125,.002*e],r:[q/2-.12,0,0],s:[.92,1.05,1]});t.pop()}if(a){t.push({p:[0,.94,0]});for(let n=0;n<4;n++)t.paper(_0(.066+n*.006,.013,8,30),n%2?Z(e.accent,.1):e.accent,{p:[0,-.02+n*.013,-.004*n],r:[q/2-.3,0,0]});t.pop()}return t}var oy=()=>rv(`spirit`,()=>tv(1024,256,(e,t,n)=>{[7321576,0x9bd05a,0xf5cf3e,0xf49ab8,0xf4efe4,0xef7d4d].forEach((r,i)=>iv(e,i*t/6,0,t/6,n,(e,t,n)=>{av(e,t,n,r,50+i,.8);let a=X(2759728,.85);e.strokeStyle=a,e.fillStyle=a,e.lineWidth=2.4,e.beginPath(),e.moveTo(t*.5,n*.03),e.lineTo(t*.5,n*.52),e.stroke();for(let r=0;r<5;r++)e.beginPath(),e.arc(t*.53,n*(.09+r*.09),3.2,0,7),e.fill();e.beginPath(),e.moveTo(t*.38,2),e.quadraticCurveTo(t*.5,n*.1,t*.62,2),e.stroke(),e.strokeRect(t*.3,n*.34,t*.13,n*.1),e.strokeRect(t*.57,n*.34,t*.13,n*.1),e.beginPath(),e.moveTo(0,n*.535),e.lineTo(t,n*.535),e.stroke(),e.beginPath(),e.moveTo(t*.5,n*.62),e.lineTo(t*.5,n),e.stroke(),uv(e,t*.32,n*.22,9,0xc8161d,6),uv(e,t*.68,n*.22,9,0xc8161d,6)}))}));function sy(){let e=new a0,t=n0(oy(),{rough:.9}),n=E1(77),r=new hm;[[-.012,.09],[-.03,.09],[-.065,.06],[-.055,.042],[-.033,.058],[-.034,-.004],[-.037,-.09],[-.008,-.09],[0,-.02],[.008,-.09],[.037,-.09],[.034,-.004],[.033,.058],[.055,.042],[.065,.06],[.03,.09],[.012,.09],[0,.08]].forEach(([e,t],n)=>n?r.lineTo(e,t):r.moveTo(e,t)),r.closePath();let i=0;for(let a=0;a<4;a++)for(let o=0;o<5;o++){let s=v0(r),c=s.attributes.uv,l=s.attributes.position,u=(a+o*2+ +(a>1))%6,d=.004+o*.0045;for(let e=0;e<c.count;e++){c.setX(e,(u+.02+c.getX(e)*.96)/6);let t=l.getX(e),r=l.getY(e);l.setZ(e,d+Math.abs(t)*.09*(1+n()*.2)+(r<-.05?.004:0)+Math.sin(r*60+i)*.0012)}s.computeVertexNormals(),e.add(s,t,0xffffff,{p:[-.21+a*.14+(n()-.5)*.012,.001,(o-2)*.022+(n()-.5)*.006],r:[-q/2,0,(n()-.5)*.24+(o-2)*.05],order:`XYZ`}),i++}return e}var cy=`"Phudu Variable", "Be Vietnam Pro", system-ui, sans-serif`,ly=e=>rv(`carp${e}`,()=>tv(512,512,(t,n,r)=>{t.fillStyle=X(e),t.fillRect(0,0,n,r);let i=t.createLinearGradient(0,0,n,0);i.addColorStop(0,`#fff2d0`),i.addColorStop(.14,X(Z(e,.5))),i.addColorStop(.3,X(e)),i.addColorStop(.5,X(Z(e,-.3))),i.addColorStop(.7,X(e)),i.addColorStop(.86,X(Z(e,.5))),i.addColorStop(1,`#fff2d0`),t.fillStyle=i,t.fillRect(0,0,n,r);for(let n=0;n<26;n++)for(let i=-1;i<23;i++){let a=i*24+(n%2?12:0),o=r*.7-n*24*.62;if(o<-24)continue;let s=t.createRadialGradient(a,o+24*.4,2,a,o,17.28);s.addColorStop(0,X(Z(e,.55),.85)),s.addColorStop(.7,X(e,.25)),s.addColorStop(1,X(Z(e,-.4),.2)),t.fillStyle=s,t.beginPath(),t.arc(a,o,24*.62,0,q),t.fill(),t.strokeStyle=X(0xf6d36a,.95),t.lineWidth=3,t.beginPath(),t.arc(a,o,24*.6,.1,q-.1),t.stroke()}t.fillStyle=X(Z(e,.05)),t.fillRect(0,r*.74,n,r*.26);for(let e of[.25,.75])t.strokeStyle=X(0xf6d36a),t.lineWidth=7,t.beginPath(),t.ellipse(e*n,r*.79,86,46,0,q,q*2),t.stroke(),t.fillStyle=`#fff`,t.beginPath(),t.ellipse((e+(e<.5?.075:-.075))*n,r*.87,24,27,0,0,7),t.fill(),t.strokeStyle=X(Y),t.lineWidth=6,t.stroke(),t.fillStyle=`#111`,t.beginPath(),t.arc((e+(e<.5?.075:-.075))*n,r*.87,14,0,7),t.fill(),t.fillStyle=`#fff`,t.beginPath(),t.arc((e+(e<.5?.075:-.075))*n-5,r*.865,5,0,7),t.fill()}));function uy(e){let t=new a0,n=e.color,r=n0(ly(n),{rough:.45,metal:.25}),i=e=>Math.sin(e*2.6+.6)*.075,a=.36,o=(e,t,n,r=0)=>({c:[i(e),a+r+e*e*.2,e],rx:t,ry:n});t.add(l0([o(.5,.022,.026,-.005),o(.475,.045,.05),o(.4,.082,.094),o(.28,.108,.135,.008),o(.12,.118,.158,.015),o(-.04,.108,.15,.012),o(-.2,.08,.112,.005),o(-.34,.046,.068),o(-.42,.022,.052)],26),r);let s=(e,n,r=12,i=6)=>{let a=d0(e,r,i);t.paper(a,n);for(let n=0;n<=r;n+=2){let a=[];for(let t=0;t<=i;t++)a.push(e(n/r,t/i));t.foil(f0(a,.0032,5),J)}},c=Z(n,.12);s((e,t)=>{let n=(e-.5)*1.9,r=.05+t*(.2+.1*Math.abs(e-.5)*2);return[i(-.42-t*.25)+Math.sin(e*9+t*3)*.014*t,.395+Math.sin(n)*r*1.15,-.4-Math.cos(n)*r]},c,16),s((e,t)=>{let n=.2-e*.42,r=a+n*n*.2+.158*Math.sqrt(Math.max(.05,1-((n-.08)/.46)**2));return[i(n)+Math.sin(e*8)*.01*t,r-.012+t*.13*Math.sin(Math.min(1,e*1.25+.18)*q*.82),n-t*.05]},c,14);for(let e of[-1,1])s((t,n)=>{let r=-.2-t;return[i(.24)+e*(.1+n*.12*Math.cos(r*.6)),.305-n*.09*t-n*.02,.24-n*.15*Math.cos(r)-t*.04]},c,8),s((t,n)=>[i(-.1)+e*(.055+n*.05),.24-n*.055,-.08-t*.06-n*.05],c,6),t.foil(f0([[i(.48)+e*.03,.38,.475],[i(.48)+e*.075,.36,.53],[i(.48)+e*.1,.31,.52]],e=>.006*(1-e*.6),6,10),J);s((e,t)=>[i(-.28),.3-t*.085*(1-e*.4),-.24-e*.09-t*.05],c,6),t.paper(_0(.022,.009,7,18),Y,{p:[i(.505),.40499999999999997,.503]});let l=n0(rv(`carpwave`,()=>tv(512,128,(e,t,n)=>lv(e,0,0,t,n))),{rough:.7});for(let[e,n,r]of[[.24,.17,0],[.18,.22,0]])t.add(d0((t,i)=>{let a=t*q*2,o=1-i*.42;return[Math.sin(a)*e*.62*o,r+i*n*(1+Math.sin(a*7)*.16),Math.cos(a)*e*1.35*o]},56,4,(e,t)=>[e*2%1.0001,t]),l);t.bamboo(m0(.012,.014,.34,8),{p:[i(.05),.17,.04]}),t.bamboo(f0([[i(.4),a,.4],[i(0),a,0],[i(-.36),a,-.36]],.008,6,10));for(let e of[.3,.12,-.06,-.2])t.bamboo(_0(1,.05,5,20),{p:[i(e),a+e*e*.2+.01,e],s:[.085,.115,.1]});return t}var dy=()=>rv(`note`,()=>tv(640,300,(e,t,n)=>{av(e,t,n,0xbfe0c2,41,.6),e.strokeStyle=X(2911046),e.lineWidth=3;for(let r=0;r<26;r++){e.strokeStyle=X(2911046,.28),e.lineWidth=1.4,e.beginPath();for(let i=0;i<=t;i+=8)e.lineTo(i,n/2+Math.sin(i/42+r*.24)*n*.33);e.stroke()}mv(e,hv(e,0,0,t,n,4),6,[2911046,0xe9f5df,2911046]),e.fillStyle=X(0xf3f8e6),e.beginPath(),e.ellipse(t*.27,n*.52,82,92,0,0,7),e.fill(),e.strokeStyle=X(2911046),e.lineWidth=4,e.stroke(),cv(e,t*.27-72,n*.52-70,144,140,{body:3967576,belly:0xd8efc8,fin:0xb8472c}),ov(e,t*.83,n*.54,52,[2911046,0xe9f5df,0xd9a92e,0xb8472c,2911046]),e.fillStyle=X(1922614),e.textAlign=`center`,e.font=`700 32px ${cy}`,e.fillText(`NGÂN HÀNG ĐỊA PHỦ`,t*.6,54),e.font=`800 62px ${cy}`,e.fillText(`VẠN LỘC`,t*.575,n*.6),e.font=`600 22px ${cy}`,e.fillText(`tiền âm phủ`,t*.575,n*.78)})),fy=()=>rv(`edge`,()=>tv(256,128,(e,t,n)=>{let r=E1(3);for(let i=0;i<n;i+=2){let n=205+r()*40;e.fillStyle=`rgb(${n},${n-14},${n-52})`,e.fillRect(0,i,t,2)}for(let i=0;i<18;i++)e.fillStyle=`rgba(120,90,40,.35)`,e.fillRect(0,r()*n,t,1)})),py=()=>rv(`leafgold`,()=>tv(512,360,(e,t,n)=>{av(e,t,n,0xecc77a,43);let r=t*.2,i=n*.14,a=t*.6,o=n*.72;iv(e,r,i,a,o,(e,t,n)=>{gv(e,t,n,0xf0b52e)}),e.strokeStyle=X(Y),e.lineWidth=7,e.strokeRect(14,14,t-28,n-28),e.lineWidth=3,e.strokeRect(25,25,t-50,n-50),e.strokeRect(r,i,a,o),pv(e,t/2,n/2,86,Y);for(let[r,i]of[[.11,.5],[.89,.5]])uv(e,r*t,i*n,24,Y,8)}));function my(e){let t=new a0,n=E1(e.kind===`note`?5:9),r=n0(e.kind===`note`?dy():py(),{rough:.62,metal:e.kind===`gold`?.3:0}),i=n0(fy(),{rough:.95}),a=e.n??1;for(let o=0;o<(e.side??1);o++)for(let s=0;s<a;s++){let a=s*e.h,c=(o-((e.side??1)-1)/2)*(e.w+.008)+(n()-.5)*.004,l=(n()-.5)*.005,u=(n()-.5)*.09;t.push({p:[c,a,l],r:[0,u,0]}),t.add(p0(e.w,e.h*.94,e.d),i,0xffffff,{p:[0,e.h*.47,0]});for(let i=0;i<3;i++){let a=d0((t,n)=>{let r=(t-.5)*e.w,a=(n-.5)*e.d;return[r,e.h*.945+i*.0011+(Math.abs(t-.5)*2)**5*.006*(i+1)*.5*(i===2?1:.6),a]},10,3,(e,t)=>[e,1-t]);t.add(a,r,0xffffff,{r:[0,(n()-.5)*.08*i,0],p:[(n()-.5)*.004*i,0,(n()-.5)*.004*i]})}let d=.011;t.paper(p0(d,e.h+.0035,e.d+.003),Y,{p:[e.w*.3*(e.kind===`gold`?0:-1),e.h*.485+.001,0]}),e.kind===`gold`&&t.paper(p0(e.w+.003,e.h+.003,d),Y,{p:[0,e.h*.485+.001,0]}),t.pop()}return t}function hy(e,t,n=J){e.push(t);let r=d0((e,t)=>{let n=e*q*2,r=Math.cos(n),i=Math.sin(n),a=t,o=Math.abs(r)**2.4,s=.27+.23*a**.8,c=.13+.09*a,l=a*(.24+.2*o);return[r*s,l,i*c]},30,7);e.foil(r,n),e.foil(d0((e,t)=>{let n=e*q*2,r=Math.cos(n),i=Math.sin(n),a=Math.abs(r)**2.4;return[r*.5*t,(.24+.2*a)*t**1.6+.17*(1-t**1.6),i*.22*t]},30,6),Z(n,.12)),e.foil(new rg(1,20,10,0,q*2,0,q/2),n,{p:[0,.17,0],s:[.2,.2,.13]}),e.foil(v0((()=>{let e=new hm;return e.absellipse(0,0,.27,.13,0,q*2,!1,0),e})()),n,{r:[q/2,0,0],p:[0,.001,0]}),e.pop()}function gy(){let e=new a0;e.paper(p0(.3,.012,.2),0xa3171c,{p:[0,.006,0]});for(let[t,n,r,i]of[[0,.1,.31,.01],[0,-.1,.31,.01],[.15,0,.01,.2],[-.15,0,.01,.2]])e.paper(p0(r,.032,i),0xc8161d,{p:[t,.016,n]}),e.foil(p0(r+.002,.005,i+.002),J,{p:[t,.0335,n]});return[[-.09,.013,-.052],[.005,.013,-.052],[.095,.013,-.052],[-.09,.013,.006],[.005,.013,.006],[.095,.013,.006],[-.045,.042,-.024],[.05,.042,-.024],[.002,.071,-.022],[0,.013,.063]].forEach((t,n)=>hy(e,{p:t,s:.09,r:[0,n===9?.2:n>5?.06:0,0]},n%3==1?0xffd05a:J)),e.paper(v0((()=>{let e=new hm;return e.absarc(0,0,.018,0,q*2),e})()),Y,{p:[.002,.099,-.007],r:[-.4,0,0]}),e}function _y(e){let t=new a0,n=E1(8),r=e.red?0xe2453a:0xf3c33a,i=l0([{c:[0,0,0],rx:.0085,ry:.0055,dir:[0,1,0]},{c:[0,.003,0],rx:.0112,ry:.009,dir:[0,1,0]},{c:[0,.0265,0],rx:.0112,ry:.009,dir:[0,1,0]},{c:[0,.0295,0],rx:.0085,ry:.0055,dir:[0,1,0]}],10);for(let a=0;a<2;a++)for(let o=0;o<12;o++)for(let s=0;s<7;s++)t.foil(i,[r,0xffd873,e.red?0xf07a4a:0xf0a42a][(o+ +!!a)%3],{p:[(o-5.5)*.0245,.012+s*.032,(a-.5)*.022+(n()-.5)*.001]});t.paper(p0(.29800000000000004,.228,.006),0xb3191e,{p:[0,.122,0]});for(let e of[.055,.185])t.paper(p0(.30400000000000005,.018,.049),0xb3191e,{p:[0,e,0]}),t.foil(p0(.30700000000000005,.003,.052),J,{p:[0,e+.007,0]}),t.foil(p0(.30700000000000005,.003,.052),J,{p:[0,e-.007,0]});t.paper(p0(.32400000000000007,.012,.085),9245720,{p:[0,.006,0]});for(let e=0;e<5;e++){let n=(e-2)*.062,r=.259+(e%2?0:.012);t.bamboo(m0(.0015,.0015,.05,5),{p:[n,r-.025,0]});for(let i=0;i<6;i++){let a=i/6*q*2;t.paper(g0(.011,10),e%2?0xf2c230:0xe23a7a,{p:[n+Math.cos(a)*.012,r+Math.sin(a)*.012,.004],r:[0,Math.cos(a)*.5,0]})}t.foil(h0(.007,8,6),J,{p:[n,r,.007]})}return t}var vy=()=>rv(`house`,()=>tv(1024,1024,(e,t,n)=>{let r=(e,t,n)=>{av(e,t,n,0xf3dfa8,61,.7),e.strokeStyle=X(0xc9a45a,.5),e.lineWidth=2;for(let r=0;r<n;r+=32)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke()},i=(e,t,n,r,i)=>{e.fillStyle=X(0x9c1d1d),e.fillRect(t-8,n-8,r+16,i+16);let a=e.createLinearGradient(t,n,t+r,n+i);a.addColorStop(0,`#bfe6f5`),a.addColorStop(1,`#5fa9cf`),e.fillStyle=a,e.fillRect(t,n,r,i),e.strokeStyle=X(0xf2c230),e.lineWidth=6,e.strokeRect(t,n,r,i),e.beginPath(),e.moveTo(t+r/2,n),e.lineTo(t+r/2,n+i),e.moveTo(t,n+i*.4),e.lineTo(t+r,n+i*.4),e.stroke(),e.fillStyle=X(0xe23a7a,.75),e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+r*.28,n+i*.3,t,n+i*.8),e.fill(),e.beginPath(),e.moveTo(t+r,n),e.quadraticCurveTo(t+r*.72,n+i*.3,t+r,n+i*.8),e.fill()};iv(e,0,0,512,512,(e,t,n)=>{r(e,t,n);for(let r=0;r<4;r++){let i=t*.27+r*t*.116;e.fillStyle=X(0xa3241b),e.fillRect(i,n*.16,t*.112,n*.84),e.strokeStyle=X(0xf2c230),e.lineWidth=5,e.strokeRect(i+6,n*.19,t*.112-12,n*.36),e.strokeRect(i+6,n*.6,t*.112-12,n*.34),pv(e,i+t*.056,n*.37,20,0xf2c230),uv(e,i+t*.056,n*.77,18,0xf2c230)}i(e,t*.06,n*.32,t*.13,n*.36),i(e,t*.81,n*.32,t*.13,n*.36),e.fillStyle=X(0xa3241b),e.fillRect(t*.25,n*.04,t*.5,n*.1),e.fillStyle=X(0xffe08a),e.font=`800 40px ${cy}`,e.textAlign=`center`,e.fillText(`PHÚC LỘC THỌ`,t/2,n*.117)}),iv(e,512,0,512,512,(e,t,n)=>{r(e,t,n);for(let r of[.1,.42,.74])i(e,t*r,n*.2,t*.17,n*.55)}),iv(e,0,512,512,512,(e,t,n)=>{r(e,t,n),i(e,t*.16,n*.25,t*.24,n*.42),i(e,t*.6,n*.25,t*.24,n*.42)}),iv(e,512,512,512,512,(e,t,n)=>{e.fillStyle=X(8265494),e.fillRect(0,0,t,n);for(let t=18;t>=0;t--)for(let n=-1;n<17;n++){let r=n*32+(t%2?16:0),i=t*32*.92,a=e.createLinearGradient(0,i-6.4,0,i+32);a.addColorStop(0,`#8c2417`),a.addColorStop(1,`#d9502e`),e.fillStyle=a,e.beginPath(),e.moveTo(r,i-12.8),e.lineTo(r+32,i-12.8),e.lineTo(r+32,i+11.2),e.arc(r+16,i+11.2,16,0,q),e.fill(),e.strokeStyle=`rgba(70,14,6,.75)`,e.lineWidth=2.5,e.stroke()}})})),yy=(e,t,n=[0,0,1,1])=>r=>{let i=r.attributes.uv,a=.002;for(let r=0;r<i.count;r++){let o=n[0]+(n[2]-n[0])*i.getX(r),s=n[1]+(n[3]-n[1])*i.getY(r);i.setXY(r,e*.5+a+o*(.5-2*a),(1-t)*.5+a+s*(.5-2*a))}return r};function by(){let e=new a0,t=n0(vy(),{rough:.85}),n=yy(0,0),r=yy(1,0),i=yy(0,1),a=yy(1,1),o=(n,a,o,s,c,l)=>{e.add(l(new _o(n,a)),t,0xffffff,{p:[0,s+a/2,c+o/2]}),e.add(i(new _o(n,a)),t,0xffffff,{p:[0,s+a/2,c-o/2],r:[0,q,0]});for(let i of[-1,1])e.add(r(new _o(o,a)),t,0xffffff,{p:[i*n/2,s+a/2,c],r:[0,i*q/2,0]})},s=(n,r,i,o,s,c,l)=>{let u=n/2+c,d=r/2+c,f=l/2,p=(e,t)=>d0((n,r)=>{let a=n*2-1,c=(1-r)**2.2,l=Math.abs(a)**4*.026*(1-r),p=ge.lerp(a*(t?u:d),a*(t?f:0),r),m=ge.lerp(t?d:u,t?0:f,r),h=i+s*(r*.72+r*r*.28)+l-c*0;return t?[p*e,h,o+m*e]:[m*e,h,o-p*e]},14,8,(e,t)=>[e,1-t]);for(let n of[-1,1])e.add(a(p(n,!0)),t),e.add(a(p(n,!1)),t);e.paper(f0([[-f-.012,i+s+.012,o],[-f*.5,i+s+.003,o],[f*.5,i+s+.003,o],[f+.012,i+s+.012,o]],.008,8,14),0xb5331f);for(let t of[-1,1]){e.foil(f0([[t*f,i+s+.006,o],[t*(f+.018),i+s+.022,o],[t*(f+.008),i+s+.036,o]],e=>.006*(1-e*.7),6,8),J);for(let n of[-1,1]){let r=[];for(let e=0;e<=8;e++){let a=e/8;r.push([t*ge.lerp(u,f,a),i+s*(a*.72+a*a*.28)+.026*(1-a)+.003,o+n*ge.lerp(d,0,a)])}e.paper(f0(r,.0052,6),0xb5331f),e.foil(f0([r[0],[r[0][0]+t*.012,r[0][1]+.012,r[0][2]+n*.012],[r[0][0]+t*.012,r[0][1]+.026,r[0][2]+n*.012]],e=>.005*(1-e*.7),6,6),J)}}e.foil(h0(.011,12,9),J,{p:[0,i+s+.02,o]}),e.paper(p0(n+c*1.3,.006,r+c*1.3),8265494,{p:[0,i-.002,o]})};e.paper(p0(.5,.012,.42),0xc9b48a,{p:[0,.006,0]}),e.paper(p0(.36,.014,.25),0xb98a55,{p:[0,.019,-.055]}),e.paper(p0(.14,.008,.03),0xd8c49a,{p:[0,.016,.085]}),o(.32,.155,.2,.026,-.065,n),s(.32,.2,.181,-.065,.05,.05,.25),o(.23,.125,.14,.212,-.065,i),s(.23,.14,.337,-.065,.08,.042,.13);for(let t of[-.17,-.075,.075,.17])e.paper(m0(.0065,.0065,.155,12),0xa3241b,{p:[t,.103,.06]}),e.foil(m0(.0095,.0105,.011,12),J,{p:[t,.031,.06]}),e.foil(m0(.0095,.007,.009,12),J,{p:[t,.176,.06]});for(let t of[-.12,.12])e.paper(h0(.012,12,9),Y,{p:[t,.15,.068],s:[1,1.15,1]}),e.foil(m0(.006,.006,.004,10),J,{p:[t,.165,.068]}),e.paper(b0(()=>[t,.137,.068],7,.018,.0016,4),0xf2c230);let c=(t,n,r,i=0xf6ecd0)=>{for(let r of[0,.024])e.paper(f0([[t[0],t[1]+r,t[2]],[n[0],n[1]+r,n[2]]],.0024,6),i);for(let a=0;a<=r;a++){let o=a/r;e.paper(m0(.0021,.0021,.024,6),i,{p:[t[0]+(n[0]-t[0])*o,t[1]+.012,t[2]+(n[2]-t[2])*o]})}};c([-.145,.222,.028],[.145,.222,.028],20);for(let e of[-1,1])c([e*.145,.222,.028],[e*.145,.222,-.06],6);e.paper(p0(.3,.005,.1),0xd8c49a,{p:[0,.219,-.018]});for(let t of[-1,1])c([t*.24,.014,.2],[t*.065,.014,.2],11,3111494),c([t*.24,.014,.2],[t*.24,.014,-.19],20,3111494),e.paper(p0(.018,.075,.018),0xa3241b,{p:[t*.056,.049,.2]}),e.foil(h0(.01,10,8),J,{p:[t*.056,.093,.2]});e.paper(p0(.15,.012,.024),0xb5331f,{p:[0,.1,.2]}),e.paper(p0(.09,.02,.006),1920931,{p:[0,.084,.202]});let l=(t,n,r,i)=>{e.paper(m0(.015*r,.011*r,.022*r,12),0xb5622d,{p:[t,.012+.011*r,n]}),e.paper(m0(.002*r,.003*r,.05*r,6),7031338,{p:[t,.012+.04*r,n]});let a=E1(i);for(let i=0;i<9;i++)e.paper(h0(.012*r*(.7+a()*.5),8,6),i%4==3?0xf2a030:[S0,3971656,2914876][i%3],{p:[t+(a()-.5)*.034*r,.012+(.055+a()*.034)*r,n+(a()-.5)*.034*r]})};l(-.2,.15,1.25,1),l(.2,.15,1.25,2),l(-.2,.04,.95,3),l(.2,.04,.95,4);for(let t of[-.155,.155])for(let n of[-.155,.025])e.bamboo(m0(.0035,.0035,.17,6),{p:[t,.11,n]});for(let t of[-.108,.108])for(let n of[-.128,-.002])e.bamboo(m0(.003,.003,.13,6),{p:[t,.275,n]});for(let t of[-.155,.025])e.bamboo(m0(.003,.003,.32,6),{p:[0,.185,t],r:[0,0,q/2]});return e}function xy(e){let t=new a0,n=e.color,r=0x9aa0a6,i=2500652,a=e=>{t.paper(_0(.128,.026,12,40),i,{p:[0,.154,e],r:[0,q/2,0]}),t.foil(_0(.103,.0075,8,40),x0,{p:[0,.154,e],r:[0,q/2,0],s:[1,1,2]}),t.foil(m0(.022,.022,.05,16),x0,{p:[0,.154,e],r:[0,0,q/2]});for(let n=0;n<18;n++){let r=n/18*q*2;t.foil(m0(.0016,.0016,.085,4),x0,{p:[(n%2?1:-1)*.006,.154+Math.sin(r)*.061,e+Math.cos(r)*.061],r:[q/2-r,0,0]})}};a(.345),a(-.305);for(let e of[-1,1])t.foil(f0([[e*.034,.154,.345],[e*.034,.32,.285],[e*.026,.4,.255]],.009,8,10),r),t.foil(f0([[e*.05,.15,-.305],[e*.048,.18,-.16],[e*.035,.2,-.05]],.009,8,8),r),t.foil(f0([[e*.052,.17,-.3],[e*.05,.3,-.25]],.0095,8),Y);let o=(e,n,r,i,a,o)=>t.paper(d0((t,o)=>{let s=r+(i-r)*o,c=(t-.5)*2;return[c*a,.154+Math.sin(s)*(n-c*c*.018),e+Math.cos(s)*(n-c*c*.018)]},8,16),o);o(.345,.17,.25,2.5,.034,n),o(-.305,.178,1,3,.04,i);for(let e of[-1,1])t.paper(d0((t,n)=>{let r=.17+n*.27,i=.245+Math.sin(n*q)*.02-n*.015-t*.075;return[e*(.03+t*(.095+.02*Math.sin(n*q))*(.55+.45*Math.sin(n*q*.9))),r,i]},10,14),n);for(let e of[-1,1])t.paper(d0((t,n)=>{let r=.2+n*.2,i=.2425-t*.05;return[e*(.055+t*.05),r,i+.006]},4,6),C0);t.paper(l0([{c:[0,.44,.31],rx:.03,ry:.028,dir:[0,0,-1]},{c:[0,.445,.295],rx:.07,ry:.05,dir:[0,0,-1]},{c:[0,.455,.25],rx:.088,ry:.06,dir:[0,0,-1]},{c:[0,.47,.205],rx:.07,ry:.045,dir:[0,0,-1]},{c:[0,.475,.185],rx:.03,ry:.02,dir:[0,0,-1]}],20),n),t.foil(g0(.036,24),0xf4f7fb,{p:[0,.443,.3135],s:[1.3,1,1]}),t.foil(_0(.037,.005,8,28),x0,{p:[0,.443,.312],s:[1.3,1,1]}),t.paper(g0(.026,20),0xf7f3e6,{p:[0,.512,.222],r:[-1.1,0,0]});for(let e of[-1,1])t.paper(h0(.015,10,8),0xf0901e,{p:[e*.066,.432,.292]}),t.foil(f0([[e*.03,.485,.215],[e*.1,.505,.2],[e*.15,.5,.165]],.008,8,10),r),t.paper(f0([[e*.118,.505,.189],[e*.168,.498,.155]],.013,10),i),t.foil(f0([[e*.1,.51,.2],[e*.125,.575,.205]],.0035,6),r),t.foil(h0(.028,14,10),x0,{p:[e*.13,.592,.203],s:[1.15,.85,.3]}),t.foil(f0([[e*.12,.503,.205],[e*.165,.497,.19]],.003,6),x0);let s=(e,t,n,r)=>({c:[0,t,e],rx:n,ry:r,dir:[0,0,-1],e:.8});t.paper(l0([s(.23,.33,.028,.055),s(.16,.265,.036,.05),s(.06,.24,.04,.05),s(-.02,.27,.05,.07),s(-.12,.3,.062,.075),s(-.25,.325,.066,.06),s(-.36,.345,.05,.045),s(-.42,.355,.02,.022)],18),n),t.paper(l0([s(0,.352,.03,.012),s(-.03,.366,.055,.024),s(-.14,.373,.068,.027),s(-.26,.392,.07,.029),s(-.36,.405,.055,.022),s(-.385,.406,.02,.01)],18),i),t.paper(p0(.07,.035,.02),Y,{p:[0,.35,-.422]}),t.foil(f0([[-.055,.4,-.3],[-.05,.43,-.4],[.05,.43,-.4],[.055,.4,-.3]],.0065,8,16),x0);for(let e of[-1,1])for(let n=0;n<2;n++)t.foil(f0([[e*(.052+n*.006),.285+n*.022,-.04],[e*.071,.315+n*.02,-.18],[e*.066,.345+n*.012,-.31]],.0032,5,12),n?J:x0);t.foil(p0(.085,.075,.13),r,{p:[0,.165,-0]});for(let e=0;e<5;e++)t.foil(m0(.036,.036,.0035,18),x0,{p:[0,.18,.075+e*.009],r:[q/2,0,0]});t.foil(m0(.034,.034,.1,18),x0,{p:[0,.16,-.01],r:[0,0,q/2]}),t.foil(f0([[.03,.15,.1],[.06,.1,.05],[.066,.105,-.1],[.068,.14,-.2]],.0085,8,14),x0),t.foil(l0([{c:[.069,.13,-.17],rx:.016,ry:.016},{c:[.071,.15,-.24],rx:.024,ry:.024},{c:[.074,.185,-.4],rx:.022,ry:.022},{c:[.0745,.188,-.41],rx:.012,ry:.012}],14),x0),t.foil(m0(.006,.006,.2,8),r,{p:[0,.125,.02],r:[0,0,q/2]});for(let e of[-1,1])t.paper(m0(.012,.012,.05,10),i,{p:[e*.09,.125,.02],r:[0,0,q/2]});for(let e of[-1,1])t.foil(f0([[e*.03,.13,-.09],[e*.075,.004,-.13]],.007,8),r);t.foil(f0([[-.075,.006,-.13],[.075,.006,-.13]],.007,8),r),t.paper(p0(.1,.07,.004),C0,{p:[0,.27,-.448],r:[.25,0,0]}),t.paper(p0(.076,.01,.005),w0,{p:[0,.282,-.4485],r:[.25,0,0]}),t.paper(p0(.06,.013,.005),w0,{p:[0,.258,-.4455],r:[.25,0,0]});for(let e of[-1,1])t.paper(h0(.022,10,8),Y,{p:[e*.022,.522,.262],s:[1.2,.8,.5]});return t.foil(h0(.01,8,6),J,{p:[0,.522,.27]}),t.paper(b0(e=>[(e-.5)*.03,.515,.27],6,.06,.008,6),Y),t.bamboo(f0([[0,.42,.22],[0,.25,.14],[0,.23,0],[0,.33,-.3]],.008,6,14)),t}var Sy=e=>rv(`print-${e}`,()=>tv(512,720,(t,n,r)=>{av(t,n,r,0xf6e7bf,e===`co`?71:72),mv(t,hv(t,0,0,n,r,6),9,[Y,0xf6e7bf,1928005]);let i=X(2300438);if(t.lineJoin=t.lineCap=`round`,e===`co`){sv(t,n*.3,r*.2,62,0xffffff,1928090),sv(t,n*.72,r*.34,54,0xffffff,1928090,-1),t.fillStyle=X(Y),t.beginPath(),t.arc(n*.76,r*.17,44,0,7),t.fill(),t.save(),t.translate(n*.5,r*.5),t.strokeStyle=i,t.lineWidth=5;let e=e=>{for(let n=0;n<9;n++){let r=-2.5+n*.17,i=215-n*9;t.fillStyle=n<3?`#26211f`:`#fff`,t.beginPath(),t.moveTo(e*8,-8),t.quadraticCurveTo(e*(Math.cos(r)*-i*.55+16),Math.sin(r)*i*.62-8,e*Math.cos(r)*-i,Math.sin(r)*i*.9),t.quadraticCurveTo(e*(Math.cos(r)*-i*.6),Math.sin(r)*i*.4+6,e*8,12),t.fill(),t.stroke()}};e(1),e(-1),t.fillStyle=`#fff`,t.beginPath(),t.ellipse(0,10,34,74,.15,0,7),t.fill(),t.stroke(),t.lineWidth=22,t.strokeStyle=i,t.beginPath(),t.moveTo(-6,-40),t.bezierCurveTo(-40,-90,40,-120,4,-176),t.stroke(),t.lineWidth=13,t.strokeStyle=`#fff`,t.beginPath(),t.moveTo(-6,-40),t.bezierCurveTo(-40,-90,40,-120,4,-176),t.stroke(),t.fillStyle=`#fff`,t.strokeStyle=i,t.lineWidth=5,t.beginPath(),t.ellipse(0,-184,19,15,-.3,0,7),t.fill(),t.stroke(),t.fillStyle=X(Y),t.beginPath(),t.ellipse(4,-194,12,7,-.3,0,7),t.fill(),t.fillStyle=X(0xf2a030),t.beginPath(),t.moveTo(-14,-190),t.lineTo(-62,-176),t.lineTo(-14,-178),t.fill(),t.stroke(),t.fillStyle=i,t.beginPath(),t.arc(-4,-186,3.5,0,7),t.fill();for(let e of[-1,1])t.lineWidth=7,t.strokeStyle=X(0xd07a1e),t.beginPath(),t.moveTo(e*9,78),t.lineTo(e*15+10,165),t.stroke();t.fillStyle=`#26211f`,t.beginPath(),t.moveTo(-26,66),t.lineTo(0,122),t.lineTo(28,62),t.fill(),t.restore()}else{lv(t,24,r*.8,n-48,r*.13),sv(t,n*.26,r*.22,50,0xffffff,1928090),sv(t,n*.76,r*.27,50,0xffffff,1928090,-1),t.save(),t.translate(n*.5,r*.55),t.scale(1.28,1.28),t.strokeStyle=i,t.lineWidth=4.5;let e=X(0xc4452c),a=(n,r)=>{for(let[a,o]of[[i,7],[e,0]])t.strokeStyle=a,t.lineWidth=r+o,t.beginPath(),n.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.stroke()};a([[-62,12],[-104,34],[-140,22]],15),a([[70,14],[112,42],[98,76]],15),t.fillStyle=X(2761504),t.beginPath(),t.moveTo(88,-26),t.bezierCurveTo(140,-52,152,-8,168,22),t.bezierCurveTo(140,18,118,8,86,-2),t.fill(),t.fillStyle=e,t.strokeStyle=i,t.lineWidth=4.5,t.beginPath(),t.moveTo(-70,10),t.bezierCurveTo(-84,-20,-96,-62,-106,-84),t.bezierCurveTo(-120,-80,-138,-62,-152,-54),t.bezierCurveTo(-160,-62,-156,-76,-146,-84),t.bezierCurveTo(-132,-104,-116,-120,-96,-122),t.lineTo(-90,-138),t.lineTo(-82,-118),t.bezierCurveTo(-58,-98,-52,-62,-30,-42),t.bezierCurveTo(10,-34,60,-48,88,-26),t.bezierCurveTo(108,-4,98,24,70,28),t.bezierCurveTo(30,34,-20,42,-50,34),t.closePath(),t.fill(),t.stroke(),a([[-50,24],[-76,60],[-116,66]],15),a([[82,14],[70,58],[108,88]],15),t.fillStyle=X(2761504);for(let[e,n]of[[-146,22],[98,82],[-122,66],[112,92]])t.beginPath(),t.ellipse(e,n,12,8,.3,0,7),t.fill();t.beginPath(),t.moveTo(-88,-124);for(let e=0;e<7;e++)t.lineTo(-64+e*6,-124+e*15),t.lineTo(-74+e*7.5,-112+e*13);t.lineTo(-40,-50),t.lineTo(-88,-112),t.fill(),t.fillStyle=X(0xf2c230),t.beginPath(),t.moveTo(-20,-42),t.lineTo(44,-42),t.lineTo(54,22),t.lineTo(-26,26),t.fill(),t.lineWidth=4,t.strokeStyle=i,t.stroke(),pv(t,14,-8,21,Y),t.fillStyle=X(1928005),t.beginPath(),t.ellipse(12,-46,32,11,0,0,7),t.fill(),t.stroke(),t.fillStyle=`#fff`,t.beginPath(),t.arc(-118,-96,6,0,7),t.fill(),t.fillStyle=i,t.beginPath(),t.arc(-119,-96,3,0,7),t.fill(),t.strokeStyle=X(0xf2c230),t.lineWidth=4,t.beginPath(),t.moveTo(-142,-72),t.lineTo(-96,-92),t.moveTo(-140,-64),t.quadraticCurveTo(-90,-30,-22,-40),t.stroke(),t.restore()}t.fillStyle=X(Y),t.fillRect(n*.27,r*.03,n*.46,54),t.fillStyle=X(0xffe9a8),t.textAlign=`center`,t.font=`800 38px ${cy}`,t.fillText(e===`co`?`CÒ BAY`:`NGỰA CHẠY`,n/2,r*.03+41)}));function Cy(){let e=new a0,t=.2,n=.281;return[`co`,`ngua`].forEach((r,i)=>{let a=i?1:-1;e.push({p:[a*.112,0,0],r:[-.16,-a*.14,0],order:`YXZ`}),e.add(d0((e,r)=>[(e-.5)*t,r*n,Math.sin(e*q)*.008+Math.sin(r*6)*.0015],10,10),n0(Sy(r),{rough:.9})),e.paper(d0((e,r)=>[(.5-e)*t,r*n,Math.sin(e*q)*.008-.0045],8,6),0xe9d6a4),e.paper(u0([-.02,0,-.006,.02,0,-.006,0,n*.7,-.004,0,0,-.075],[0,0,1,0,.5,1,.5,0],[0,2,3,1,3,2]),0xcdb47c),e.pop()}),e}function wy(e){let t=new a0,n=.24,r=tv(512,768,(t,n,r)=>{av(t,n,r,0xf4c84a,81),mv(t,hv(t,0,0,n,r,4),9,[Y,0xf4c84a,Y]),cv(t,n*.2,36,n*.6,150,{body:0xc8161d,belly:0xf9e08a,fin:9244688}),t.fillStyle=X(8130319),t.textAlign=`center`,t.font=`700 44px ${cy}`,t.fillText(`KÍNH GỬI`,n/2,262);let i=e.trim().split(/\s+/),a=[],o=74;for(;o>30;o-=4){t.font=`800 ${o}px ${cy}`,a.length=0;let e=``;for(let r of i){let i=e?`${e} ${r}`:r;t.measureText(i).width>n*.8&&e?(a.push(e),e=r):e=i}if(a.push(e),a.length*o*1.15<300&&a.every(e=>t.measureText(e).width<=n*.84))break}t.fillStyle=X(3803658),a.forEach((e,r)=>t.fillText(e,n/2,440+(r-(a.length-1)/2)*o*1.15+o*.3)),lv(t,40,r-128,n-80,88,[Y,0xf4c84a])});return t.add(d0((e,t)=>[(e-.5)*.16,t*n,Math.abs(t*3%2-1)*.012-t*.04],6,18),n0(r,{rough:.9})),t.paper(u0([-.02,0,-.004,.02,0,-.004,0,n*.62,-.034,0,0,-.09],[0,0,1,0,.5,1,.5,0],[0,2,3,1,3,2]),0xc79a2c),t}function Ty(){let e=new a0,t=1.5,n=E1(12);e.push({r:[0,q/2,0]});for(let r of[-1,1]){let i=.017,a=r*.03,o=[];for(let e=0;e<=13;e++){let n=-.75+t*.8*(e/13),r=.016-e*3e-4;for(let[t,s]of[[-.006,1],[0,1.16],[.006,1]])o.push({c:[a+Math.sin(e*.5)*.004,i,n+t],rx:r*s,ry:r*s,dir:[0,0,1]})}e.paper(l0(o,12),r<0?7158366:6173520);for(let n=1;n<13;n++)e.paper(_0(.0165,.0018,5,16),0xd9cba0,{p:[a+Math.sin(n*.5)*.004,i,-.75+t*.8*(n/13)+.008]});for(let r=0;r<11;r++){let o=(n()-.5)*1.1,s=.26+n()*.16,c=t*.26+n()*.05,l=.05+n()*.09;e.paper(d0((e,t)=>{let n=.013*Math.sin(Math.min(1,t*1.2+.15)*q*.86);return[a+Math.sin(o)*s*t+(e-.5)*n*2,i+Math.sin(t*q*.9)*l+.002,c+Math.cos(o)*s*t]},2,10),[6068796,7778378,4882994][r%3])}}return e.pop(),e}function Ey(){let e=new a0,t=E1(21),n=(t,n,r,i,a)=>{e.paper(d0((e,a)=>{let o=e*q*2,s=.45+.55*a**.6;return[t+Math.sin(o)*r*s,.006+a*i,n+Math.cos(o)*r*s]},30,8),0xf4f3ee),e.paper(_0(r,.0022,6,34),2774432,{p:[t,.006+i,n],r:[q/2,0,0]}),e.paper(_0(r*.82,.0014,5,30),2774432,{p:[t,.006+i*.5,n],r:[q/2,0,0]}),e.paper(m0(r*.44,r*.48,.008,24),0xf4f3ee,{p:[t,.004,n]}),e.paper(new rg(1,24,8,0,q*2,0,q/2),a,{p:[t,.004+i*.82,n],s:[r*.93,i*.55,r*.93]})};n(-.075,0,.055,.036,0xf6efdc),n(.055,.02,.045,.026,0xffffff);for(let n=0;n<60;n++){let n=t()*6.3,r=Math.sqrt(t())*.045;e.paper(h0(.0024,5,4),0xfffaf0,{p:[-.075+Math.sin(n)*r,.034+.02*Math.sqrt(1-(r/.05)**2),Math.cos(n)*r],s:[1,1,2],r:[0,t()*3,0]})}return e}var e2={do:{ten:`đỏ`,hex:0xc8161d},vang:{ten:`vàng`,hex:0xf5b81c},xanh:{ten:`xanh lam`,hex:1920931},luc:{ten:`xanh lá`,hex:2067007},trang:{ten:`trắng`,hex:0xf4efe2},tim:{ten:`tím`,hex:6958225},den:{ten:`đen`,hex:2762544},cam:{ten:`cam`,hex:0xe5542c},lam:{ten:`lam sẫm`,hex:2834319},nga:{ten:`vàng ngà`,hex:0xf3dfa0},hong:{ten:`hồng sẫm`,hex:0x9c1d5a}},t2=e=>e===e2.vang.hex||e===e2.cam.hex?0xc8161d:0xf2c230,n2=[`do`,`xanh`,`trang`,`vang`,`tim`,`luc`,`den`],r2={ngua40:{ten:`Ngựa giấy 40 cm`,nhom:`Ngựa`,ghiChu:`Đủ yên cương, cờ, kiếm, lễ tiền trên lưng`,size:[.136,.4,.405],mau:n2,make:(e,t)=>Cv({color:e,accent:t}).build({h:.4}),giay:13,tt:6},ngua60:{ten:`Ngựa giấy 60 cm`,nhom:`Ngựa`,ghiChu:`Ngựa quan đương xứ trong lễ tạ đất`,size:[.203,.6,.607],mau:n2,make:(e,t)=>Cv({color:e,accent:t,big:!0}).build({h:.6}),giay:17,tt:7},ngua100:{ten:`Ngựa giấy 1 m`,nhom:`Ngựa`,ghiChu:`Ngựa dâng đền phủ, khung tre bồi giấy`,size:[.338,1,1.012],mau:n2,make:(e,t)=>Cv({color:e,accent:t,big:!0}).build({h:1}),giay:24,tt:8},muong:{ten:`Mũ ông`,nhom:`Mũ, hia, áo`,ghiChu:`Có hai cánh chuồn`,size:[.456,.34,.239],mau:n2,make:e=>Ev({color:e,wings:!0}).build({h:.34}),giay:10,tt:3},muba:{ten:`Mũ bà`,nhom:`Mũ, hia, áo`,ghiChu:`Không có cánh chuồn`,size:[.206,.22,.211],mau:n2,make:e=>Ev({color:e,wings:!1}).build({h:.22}),giay:9,tt:3},hia:{ten:`Đôi hia`,nhom:`Mũ, hia, áo`,ghiChu:`Mũi cong, cổ cao 20 cm`,size:[.19,.2,.173],mau:n2,make:e=>ty({color:e}).build({h:.2}),giay:8,tt:4},bao:{ten:`Áo bào`,nhom:`Mũ, hia, áo`,ghiChu:`Áo quan thêu rồng, sóng nước`,size:[.506,.45,.137],mau:n2,make:(e,t)=>ay({kind:`bao`,color:e,accent:t}).build({h:.45}),gap:!0,giay:10,tt:4},aonam:{ten:`Áo dài nam`,nhom:`Mũ, hia, áo`,ghiChu:`Kèm khăn đóng, quần trắng`,size:[.368,.46,.127],mau:[`lam`,`den`,`do`,`tim`],make:(e,t)=>ay({kind:`nam`,color:e,accent:t}).build({h:.46}),gap:!0,giay:10,tt:4},aonu:{ten:`Áo dài nữ`,nhom:`Mũ, hia, áo`,ghiChu:`Kèm khăn vấn, quần trắng`,size:[.312,.46,.124],mau:[`nga`,`hong`,`tim`,`xanh`],make:e=>ay({kind:`nu`,color:e,accent:e===e2.nga.hex?0xc8161d:0xf2c230}).build({h:.46}),gap:!0,giay:10,tt:4},hainam:{ten:`Giày vải nam`,nhom:`Mũ, hia, áo`,ghiChu:`Một đôi, dài 18 cm`,size:[.152,.042,.18],mau:[`den`,`lam`],make:e=>ny({color:e,lady:!1}).build({d:.18}),giay:6,tt:4},hainu:{ten:`Hài nữ`,nhom:`Mũ, hia, áo`,ghiChu:`Một đôi, mũi cong, dài 16 cm`,size:[.127,.041,.16],mau:[`hong`,`do`,`tim`],make:e=>ny({color:e,lady:!0}).build({d:.16}),giay:6,tt:4},aochungsinh:{ten:`Áo chúng sinh`,nhom:`Mũ, hia, áo`,ghiChu:`Bó 20 bộ, mỗi bộ cao 18 cm`,size:[.52,.026,.258],make:()=>sy().build({w:.52}),gap:!0,giay:8,tt:4},cachep:{ten:`Cá chép giấy`,nhom:`Đồ dùng`,ghiChu:`Dài 32 cm, trên đế sóng nước`,size:[.118,.192,.32],mau:[`cam`,`vang`,`do`],make:e=>uy({color:e}).build({d:.32}),giay:9,tt:5},tien:{ten:`Tiền âm phủ`,nhom:`Tiền vàng`,ghiChu:`Sáu xấp`,size:[.338,.059,.095],make:()=>my({kind:`note`,w:.16,d:.075,h:.016,n:3,side:2}).build(),giay:7,tt:1},vang:{ten:`Lễ tiền vàng`,nhom:`Tiền vàng`,ghiChu:`Ba thếp vàng lá buộc dây đỏ`,size:[.208,.077,.151],make:()=>my({kind:`gold`,w:.2,d:.14,h:.022,n:3}).build(),giay:7,tt:1},vangthoi:{ten:`Khay vàng thỏi`,nhom:`Tiền vàng`,ghiChu:`Mười thỏi xếp tháp`,size:[.312,.116,.212],make:()=>gy().build(),giay:8,tt:2},vanghoa:{ten:`Cây vàng hoa`,nhom:`Tiền vàng`,ghiChu:`Phên vàng cài hoa giấy, cao 29 cm`,size:[.324,.292,.085],mau:[`vang`,`do`],make:e=>_y({red:e===e2.do.hex}).build(),giay:9,tt:2},nha:{ten:`Nhà giấy`,nhom:`Đồ dùng`,ghiChu:`Hai tầng, có sân và cổng`,size:[.5,.454,.442],make:()=>by().build(),giay:20,tt:9},xemay:{ten:`Xe máy giấy`,nhom:`Đồ dùng`,ghiChu:`Dài 80 cm`,size:[.283,.498,.8],mau:[`do`,`xanh`,`den`],make:e=>xy({color:e}).build({d:.8}),giay:18,tt:8},cobay:{ten:`Cò bay, ngựa chạy`,nhom:`Đồ dùng`,ghiChu:`Hai tờ tranh in, nét riêng của miền Nam`,size:[.436,.291,.087],make:()=>Cy().build(),gap:!0,giay:6,tt:5},soten:{ten:`Tờ ghi tên người nhận`,nhom:`Khác`,ghiChu:`Tên chỉ lưu trên máy của bạn`,size:[.16,.24,.102],make:(e,t,n)=>wy(n).build(),gap:!0,giay:5,tt:0},mia:{ten:`Hai cây mía`,nhom:`Khác`,ghiChu:`Làm gậy và đòn gánh, hơ lửa chứ không đốt`,size:[1.595,.155,.229],make:()=>Ty().build(),dot:!1,giay:0,tt:99},gaomuoi:{ten:`Gạo và muối`,nhom:`Khác`,ghiChu:`Không đốt, rải ra khi hóa xong`,size:[.234,.056,.124],make:()=>Ey().build(),dot:!1,giay:0,tt:99}},i2=e=>r2[e],a2=e=>i2(e).mau?.[0],o2=(e,t,n=``)=>{let r=t??a2(e),i=r?e2[r].hex:0xffffff;return i2(e).make(i,t2(i),n)},s2=e=>Math.round(e*100),c2=e=>{let[t,n,r]=i2(e).size;return`${s2(t)} × ${s2(n)} × ${s2(r)} cm`},l2=[[`Vì sao hóa vàng mã`,`Người Việt tin rằng người đã khuất vẫn có nhu cầu như người sống. Đốt đồ giấy là cách gửi quần áo, tiền bạc, ngựa xe sang cõi bên kia, và cũng là lúc con cháu nhớ về ông bà.`],[`Ba miền tiễn ông Táo mỗi khác`,`Miền Bắc sắm ba mũ, áo, hia và cá chép. Miền Trung thường cúng một ngựa giấy đủ yên cương. Miền Nam chuộng mũ áo cùng tờ in hình cò bay, ngựa chạy.`],[`Màu mũ áo theo năm`,`Hàng mã thường đổi màu theo hành của năm: Kim vàng, Mộc trắng, Thủy xanh, Hỏa đỏ, Thổ đen. Ứng dụng tính hành theo năm âm lịch của ngày lễ sắp tới.`],[`Thứ tự hóa`,`Lễ của gia thần hóa trước, của gia tiên sau, của chúng sinh sau cùng. Trong một lễ thì tiền vàng trước, đồ dùng sau. Hóa xong vẩy chút rượu; cúng chúng sinh thì rải gạo muối.`],[`Kích thước`,`Các món lấy theo cỡ hàng mã đang bán: ngựa ngũ phương 40 cm, ngựa đền phủ 1 m, xe máy giấy 80 cm. Vì cùng một thước đo nên khi bày ra chúng khớp nhau, và ứng dụng chọn chỗ hóa đủ rộng cho món lớn nhất.`],[`Đốt ít thôi, hoặc đốt ở đây`,`Năm 2018 Giáo hội Phật giáo Việt Nam đề nghị bỏ đốt vàng mã ở cơ sở thờ tự. Hóa trên màn hình không thay được lòng thành, nhưng không tốn giấy, không khói và không lo cháy.`]],u2=[[`Hoatieu: vàng mã cúng ông Táo`,`https://hoatieu.vn/vang-ma-cung-ong-tao-206001`],[`Redsvn: phong tục cúng ông Công ông Táo`,`https://redsvn.net/doi-net-ve-phong-tuc-cung-ong-cong-ong-tao-cua-nguoi-viet3/`],[`Hoatieu: người miền Nam cúng gì thay cá chép`,`https://hoatieu.vn/nguoi-mien-nam-cung-gi-thay-ca-chep-212946`],[`Hoatieu: lễ cúng tạ đất`,`https://hoatieu.vn/tai-lieu/cung-ta-dat-205259`],[`Hoatieu: chuẩn bị đồ lễ rằm tháng Bảy`,`https://hoatieu.vn/tai-lieu/chuan-bi-do-le-cung-ram-thang-7-203292`],[`VOH: lễ hóa vàng`,`https://voh.com.vn/thuong-thuc/le-hoa-vang-513164.html`],[`VnExpress: đốt ngựa giấy cầu may`,`https://vnexpress.net/dot-ngua-giay-cau-may-4048775.html`],[`VnExpress: phố hàng mã Hà Nội`,`https://vnexpress.net/ha-noi-nhon-nhip-hang-am-phu-2682012.html`]],d2=(e,t)=>`./img/bo-${e}-${t}.webp`,f2=e=>e===0?`Hôm nay`:e===1?`Ngày mai`:`Còn ${e} ngày`;function p2(e){let t=new Date,n=y1.map(e=>({b:e,s:b1(e,t)})).filter(e=>e.s).sort((e,t)=>e.s.con-t.s.con)[0],r=[n.b,...y1.filter(e=>e!==n.b)];return G(`main.nha`,null,G(`header.dau`,null,G(`h1`,null,`Hóa Vàng`),G(`button.chu`,{type:`button`,onclick:m2},`Tục lệ`)),G(`p.dan`,null,`Chọn một bộ, bày ra đúng cỡ thật trước mặt bạn, rồi hóa.`),G(`div.ds`,null,r.map(r=>{let i=b1(r,t),a=r.bienThe[0],o=S1(r,a.id,t).reduce((e,t)=>e+t.n,0),s=r===n.b;return G(`a.the`,{href:`#/${r.id}`,style:`--nen:${r.nen};--muc:${r.muc}`,onclick:t=>{t.preventDefault(),e(r.id)}},G(`div.the-chu`,null,G(`p.the-dip`,null,s?`${f2(i.con)} · ${t1(i.ngay)}`:i?`${r.dip} · ${t1(i.ngay).replace(/^.*?, /,``)}`:r.dip),G(`h2`,null,r.ten),G(`p.the-mo`,null,r.mo),s&&r.id===`ong-tao`?G(`p.the-mau`,null,G(`i`,{style:`background:#${e2[i.mau].hex.toString(16).padStart(6,`0`)}`}),`Năm ${i.nam}, hành ${i.hanh}: mũ áo màu ${e2[i.mau].ten}`):null),G(`img`,{src:d2(r.id,a.id),alt:`Bộ ${r.ten} bày trên chiếu`,width:720,height:460,loading:s?`eager`:`lazy`,decoding:`async`}),G(`p.the-so`,null,r.bienThe.length>1?`${o} món · ${r.bienThe.length} kiểu: ${r.bienThe.map(e=>e.ten.replace(`Miền `,``)).join(`, `)}`:`${o} món`))}),G(`a.the.tu-chon`,{href:`#/tu-chon`,onclick:t=>{t.preventDefault(),e(`tu-chon`)}},G(`div.the-chu`,null,G(`h2`,null,`Tự chọn từng món`),G(`p.the-mo`,null,`Ngựa, mũ áo, nhà, xe, tiền vàng: ghép bộ theo nếp nhà bạn.`)),G(`div.hang-mon`,{"aria-hidden":`true`},[`ngua40`,`bao`,`nha`,`cachep`,`xemay`,`vanghoa`].map(e=>G(`img`,{src:`./img/mon-${e}.webp`,alt:``,width:96,height:96,loading:`lazy`}))))),G(`footer.chan`,null,G(`p`,null,`Bộ lễ ở đây là gợi ý từ sách báo và chợ hàng mã. Nhà nào có nếp riêng, cứ theo nếp nhà.`)))}function m2(){e1(`Tục lệ và nguồn`,[...l2.map(([e,t])=>G(`section.muc`,null,G(`h3`,null,e),G(`p`,null,t))),G(`section.muc`,null,G(`h3`,null,`Nguồn tham khảo`),G(`ul.nguon`,null,u2.map(([e,t])=>G(`li`,null,G(`a`,{href:t,target:`_blank`,rel:`noopener`},e))))),G(`section.muc`,null,G(`h3`,null,`Phần mềm dùng trong trang`),G(`p`,null,`Bám sàn: 8th Wall Engine © 2026 Niantic Spatial, Inc., cung cấp nguyên trạng, không kèm bảo hành (`,G(`a`,{href:`https://github.com/8thwall/engine/blob/main/LICENSE`,target:`_blank`,rel:`noopener`},`giấy phép`),`). Dựng hình: three.js (MIT). Chữ: Phudu và Be Vietnam Pro (OFL).`))])}var h2={thung:{ten:`Thùng hóa vàng`,mo:`Ø50, cao 60 cm`,ngan:`thùng Ø50 cm`,r:.23,R:.25,h:.6},bon:{ten:`Bồn gạch`,mo:`Ø1,4 m, cao 14 cm`,ngan:`bồn gạch Ø1,4 m`,r:.6,R:.7,h:.14}},g2=.045,_2=.07,v2=.32,y2=1.62;function b2(e,t){let n=i2(e);if(n.dot===!1||n.gap)return!0;let[r,i]=[...n.size].sort((e,t)=>e-t);return Math.hypot(r,i)<=h2[t].r*2}var x2=e=>e.every(e=>b2(e.id,`thung`))?`thung`:`bon`;function S2(e){let t=[];return e.forEach((e,n)=>{for(let r=0;r<e.n;r++){let[i,a,o]=r2[e.id].size;t.push({key:`${e.id}-${e.mau??``}-${n}-${r}`,id:e.id,mau:e.mau,x:0,z:0,w:i,h:a,d:o})}}),t}function C2(e){let t=e.filter(e=>e.id===`muba`),n=e.filter(e=>e.id===`muong`);if(!t.length||!n.length)return e;let r=Math.ceil(n.length/2);return[...n.slice(0,r),...t,...n.slice(r)]}function w2(e,t=x2(e)){let n=S2(e),r=n.filter(e=>e.w>1),i=n.filter(e=>!r.includes(e)&&(e.h>.55||e.d>.75)),a=n.filter(e=>!i.includes(e)&&!r.includes(e)),o=e=>e.h>.36?3:e.h>.15?2:+(e.h>.08),s=e=>e.id===`muong`||e.id===`muba`?`mu`:e.id===`aonam`||e.id===`aonu`?`aodai`:e.id===`hainam`||e.id===`hainu`?`hai`:e.id,c=e=>`${o(e)}${s(e)}`,l=i.reduce((e,t)=>e+t.w+g2,0),u=a.reduce((e,t)=>e+(t.w+g2)*(t.d+g2),0),d=Math.max(.2,...a.map(e=>e.w)),f=Math.min(Math.max(d,Math.sqrt(u)*1.75,.6),Math.max(d,y2-l)),p=new Map;for(let e of a){let t=c(e);p.set(t,[...p.get(t)??[],e])}let m=e=>Math.max(...e.map(e=>e.h)),h=[...p.entries()].sort(([e,t],[n,r])=>o(r[0])-o(t[0])||m(r)-m(t)||e.localeCompare(n)).map(([,e])=>C2(e)),g=[],_=[],v=0,y=()=>{_.length&&g.push(_),_=[],v=0};for(let e of h){let t=e.reduce((e,t)=>e+t.w+g2,0);_.length&&(v+t>f+g2+1e-6&&(t<=f+g2||v>f*.6)||o(_[0])-o(e[0])>1)&&y();let n=Math.ceil(t/(f+g2)-1e-6),r=Math.ceil(e.length/Math.max(1,n));e.forEach((e,t)=>{_.length&&(v+e.w>f+1e-6||n>1&&t>0&&t%r===0)&&y(),_.push(e),v+=e.w+g2})}y();let b=e=>{let t=[];for(let n of e){let e=t.at(-1);e&&s(e[0])===s(n)?e.push(n):t.push([n])}t.sort((e,t)=>t[0].h-e[0].h);let n=[];return t.forEach((e,t)=>t%2?n.push(e):n.unshift(e)),n.flat()},x=0,S=0;for(let e of g){let t=b(e),n=Math.max(...t.map(e=>e.d)),r=t.reduce((e,t)=>e+t.w,0),i=t.length>1?Math.min(.15,Math.max(g2,(Math.min(f,y2)-r)/(t.length-1)*.8)):0,a=r+i*(t.length-1),o=-a/2;for(let e of t)e.x=o+e.w/2,e.z=x+n/2,o+=e.w+i;x+=n+g2,S=Math.max(S,a)}let C=Math.max(0,x-g2),w=i.length?Math.max(...i.map(e=>e.d)):0,T=Math.max(C,w),E=-S/2,D=S/2;if(C<T)for(let e of a)e.z+=(T-C)/2;i.sort((e,t)=>t.h-e.h).forEach((e,t)=>{let n=a.length?g2*1.4:0;t%2==0?(e.x=E-n-e.w/2,E-=e.w+n):(e.x=D+n+e.w/2,D+=e.w+n),e.z=T/2});let O=(E+D)/2;for(let e of[...a,...i])e.x-=O;S=D-E;for(let e of r)T>0&&(T+=g2),e.x=0,e.z=T+e.d/2,T+=e.d,S=Math.max(S,e.w);for(let e of n)e.z-=T/2;let k={w:Math.max(.6,S+_2*2),d:Math.max(.45,T+_2*2)},A=h2[t],j=-k.d/2-v2-A.R,ee=j-A.R-.1,M=k.d/2;return{items:n,mat:k,vessel:{x:0,z:j},need:{w:Math.max(k.w,A.R*2+.3),d:M-ee},center:{x:0,z:(M+ee)/2}}}var T2=e=>e.reduce((e,t)=>e+t.n,0),E2=(e,t)=>`./img/mon-${e}${t&&t!==a2(e)?`-${t}`:``}.webp`,e4=[`Ngựa`,`Mũ, hia, áo`,`Tiền vàng`,`Đồ dùng`,`Khác`],t4=null;function n4(){if(t4)return t4;let t=new Uint8Array(65536),n=(e,t,n)=>{let r=e*374761393+t*668265263+n*0x7fffffff|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/0xffffffff},r=e=>e*e*(3-2*e);for(let e=0;e<4;e++)for(let i=0;i<128;i++)for(let a=0;a<128;a++){let o=0,s=.52;for(let t=0,c=e===3?8:4;t<4;t++,c*=2,s*=.5){let l=a/128*c,u=i/128*c,d=Math.floor(l),f=Math.floor(u),p=r(l-d),m=r(u-f),h=e*17+t*5+3,g=(e,t)=>n(e%c,t%c,h);o+=s*((g(d,f)*(1-p)+g(d+1,f)*p)*(1-m)+(g(d,f+1)*(1-p)+g(d+1,f+1)*p)*m)}t[(i*128+a)*4+e]=Math.max(0,Math.min(255,o*255))}return t4=new Cf(t,128,128,m),t4.wrapS=t4.wrapT=e,t4.magFilter=o,t4.minFilter=c,t4.generateMipmaps=!0,t4.needsUpdate=!0,t4}var r4=Math.PI,i4=()=>rv(`steel`,()=>tv(1024,512,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#2b2523`),r.addColorStop(.16,`#54332a`),r.addColorStop(.4,`#7d3a2c`),r.addColorStop(.8,`#8a3d2e`),r.addColorStop(1,`#4c2a22`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=E1(91);for(let r=0;r<900;r++){let r=i()*t,a=i()*n;e.fillStyle=i()<.6?`rgba(25,16,13,${.05+i()*.12})`:`rgba(196,120,80,${.04+i()*.1})`,e.beginPath(),e.ellipse(r,a,3+i()*26,1+i()*9,i()*3,0,7),e.fill()}for(let r=0;r<46;r++){let r=i()*t,a=e.createLinearGradient(0,0,0,n*(.2+i()*.35));a.addColorStop(0,`rgba(12,9,8,.75)`),a.addColorStop(1,`rgba(12,9,8,0)`),e.fillStyle=a,e.fillRect(r,0,10+i()*40,n*.6)}for(let r=0;r<4;r++){let i=(r+.5)/4*t,a=n*.4;pv(e,i+3,a+4,50,2757133),pv(e,i,a,50,0xd09a3a)}e.globalCompositeOperation=`destination-out`,e.fillStyle=`#000`;for(let[r,i,a]of[[.8,20,0],[.89,20,.5]])for(let o=0;o<i;o++)e.beginPath(),e.ellipse((o+.25+a)/i*t,n*r,11,11,0,0,7),e.fill();e.globalCompositeOperation=`source-over`})),a4=()=>rv(`glow`,()=>tv(64,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#0a0100`),r.addColorStop(.35,`#3a0d00`),r.addColorStop(.65,`#b8420a`),r.addColorStop(1,`#ffb040`),e.fillStyle=r,e.fillRect(0,0,t,n)}));function o4(e,t,n){let r=new pm(e,40,0,r4*2),i=[];r.dispose();let a=new eg(.001,e,40,9);a.rotateX(-r4/2),i.push(a);let o={uN:{value:n4()},uHeat:{value:0},uAsh:{value:0},uT:{value:0},uR:{value:e},uH:{value:n},uLit:{value:1}},s=new fa(a,new Ca({uniforms:o,vertexShader:`uniform sampler2D uN;uniform float uAsh,uR,uH;varying vec3 vP;varying float vh;
void main(){vP=position;float q=length(position.xz)/uR;vec4 n=texture2D(uN,position.xz*1.1/uR*.5);float h=(1.-q*q)*uH*uAsh+(n.r-.5)*uH*.7*smoothstep(1.,.8,q)*(.25+uAsh);vh=n.r;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,max(0.,h),0.),1.);}`,fragmentShader:`uniform sampler2D uN;uniform float uHeat,uT,uAsh,uLit,uR;varying vec3 vP;varying float vh;
void main(){vec2 p=vP.xz*2.2;vec4 a=texture2D(uN,p),b=texture2D(uN,p*2.7+.3);float g=a.r*.6+b.g*.5;vec3 c=mix(vec3(.045,.04,.038),vec3(.44,.42,.40),smoothstep(.42,.72,g)*(.25+.75*uAsh));c*=(.35+.5*uLit);
vec4 d=texture2D(uN,vP.xz*7.3+vec2(uT*.004,0.));float q=length(vP.xz)/uR;float core=smoothstep(1.,.12,q+(a.b-.5)*.9);float cr=smoothstep(.10,.0,abs(d.g-.47))*smoothstep(.38,.62,a.r);float lump=smoothstep(.55,.72,b.b*.55+d.r*.45);float k=(cr*.8+lump*1.1)*core*(.72+.28*sin(uT*3.1+a.a*20.));
vec3 e=mix(vec3(.75,.07,.0),vec3(1.,.55,.12),clamp(k*uHeat,0.,1.))*k*uHeat*1.5;float edge=smoothstep(1.,.82,length(vP.xz)/uR);gl_FragColor=vec4(c+e*edge,1.);}`}));return s.position.y=t,{mesh:s,u:o}}function s4(e){h2[e];let t=new lf,n=[],r=e=>{let t=new og(e);return n.push(t),t},i=(e,r,i=!0)=>{let a=new fa(e,r);return a.castShadow=i,a.receiveShadow=!0,t.add(a),n.push(e),a};if(e===`thung`){let e=new fm([[.236,.03],[.244,.035],[.244,.19],[.251,.2],[.244,.21],[.244,.39],[.251,.4],[.244,.41],[.244,.585]].map(([e,t])=>new F(e,t)),56),a=e.attributes.uv,o=e.attributes.position;for(let e=0;e<a.count;e++)a.setY(e,(o.getY(e)-.03)/.555);i(e,r({map:i4(),alphaTest:.5,side:2,metalness:.35,roughness:.62}));let s=new mm(.236,.232,.5,40,1,!0),c=r({color:1709074,side:1,roughness:1,emissive:0xffffff,emissiveMap:a4(),emissiveIntensity:0});i(s,c,!1).position.y=.335;let l=r({color:4862249,metalness:.45,roughness:.5}),u=i(new ig(.245,.0105,10,60),l);u.rotation.x=r4/2,u.position.y=.588;let d=i(new ig(.24,.007,8,60),l);d.rotation.x=r4/2,d.position.y=.033;for(let e=0;e<4;e++){let t=e/4*r4*2+r4/4;i(new mm(.013,.01,.045,10),l).position.set(Math.sin(t)*.21,.022,Math.cos(t)*.21)}for(let e of[-1,1]){let t=i(new ig(.045,.007,8,20,r4),l);t.position.set(e*.247,.48,0),t.rotation.set(0,r4/2,e*0),t.rotation.order=`YXZ`,t.rotation.set(.25*-e,r4/2,r4)}let f=r({color:1707272,emissive:0xff5a10,emissiveIntensity:0,roughness:1}),p=i(new pm(.232,32),f,!1);p.rotation.x=-r4/2,p.position.y=.05;let m=o4(.231,.3,.12);return t.add(m.mesh),n.push(m.mesh.geometry,m.mesh.material),{group:t,floor:.33,set(e,t,n){m.u.uHeat.value=e,m.u.uAsh.value=t,m.u.uT.value=n;let r=.85+.15*Math.sin(n*11)*Math.sin(n*7.3);c.emissiveIntensity=e*.95*r,f.emissiveIntensity=e*1.15*r},dispose(){n.forEach(e=>e.dispose())}}}let a=E1(14),o=[],s=new V;for(let e=0;e<2;e++)for(let t=0;t<28;t++){let n=(t+e*.5)/28*r4*2+(a()-.5)*.008,r=new ha(.137,.062,.094,1,1,1);r.rotateY(n+(a()-.5)*.03),r.translate(Math.sin(n)*(.652+(a()-.5)*.008),.034+e*.066,Math.cos(n)*.652),s.setHex([0xa8492f,0xb55a38,0x9a3f2b,0xc06a45][a()*4|0]).multiplyScalar(.85+a()*.3);let i=r.attributes.position.count,c=new Float32Array(i*3);for(let e=0;e<i;e++){let t=.92+a()*.12;c[e*3]=s.r*t,c[e*3+1]=s.g*t,c[e*3+2]=s.b*t}r.setAttribute(`color`,new di(c,3)),o.push(r)}i(C1(o),r({vertexColors:!0,roughness:.95})),o.forEach(e=>e.dispose());let c=i(new pm(.7,48),r({color:5982784,roughness:1}),!1);c.rotation.x=-r4/2,c.position.y=.003;let l=o4(.61,.012,.09);return t.add(l.mesh),n.push(l.mesh.geometry,l.mesh.material),{group:t,floor:.02,set(e,t,n){l.u.uHeat.value=e*.9,l.u.uAsh.value=t,l.u.uT.value=n},dispose(){n.forEach(e=>e.dispose())}}}function c4(e,t){let n=Math.round(620*e),r=Math.round(620*t),i=tv(n,r,e=>{e.fillStyle=`#d9b978`,e.fillRect(0,0,n,r);let t=E1(17);for(let i=0;i<r;i+=3)e.fillStyle=t()<.5?`rgba(120,84,36,${.08+t()*.14})`:`rgba(255,236,186,${.08+t()*.2})`,e.fillRect(0,i,n,2);for(let t=0;t<n;t+=26)e.fillStyle=`rgba(96,62,24,.16)`,e.fillRect(t,0,2,r);let i=X(0xb3261e),a=X(3111501);e.globalAlpha=.85,e.fillStyle=i,e.fillRect(0,0,n,13),e.fillRect(0,r-13,n,13),e.fillRect(0,0,13,r),e.fillRect(n-13,0,13,r),e.strokeStyle=i,e.lineWidth=4,e.strokeRect(34,34,n-68,r-68),e.strokeStyle=a,e.lineWidth=3,e.strokeRect(43,43,n-68-18,r-68-18);let o=(t,n,r,o)=>{let s=Math.hypot(r-t,o-n),c=Math.round(s/27);for(let s=1;s<c;s++){let l=t+(r-t)*s/c,u=n+(o-n)*s/c;e.fillStyle=s%2?i:a,e.beginPath(),e.moveTo(l,u-7),e.lineTo(l+7,u),e.lineTo(l,u+7),e.lineTo(l-7,u),e.fill()}};o(13,23,n-13,23),o(13,r-23,n-13,r-23),o(23,13,23,r-13),o(n-23,13,n-23,r-13),e.globalAlpha=.4,pv(e,n/2,r/2,Math.min(n,r)*.17,0xb3261e),e.globalAlpha=1}),a=new fa(new ha(e,.006,t),new og({map:i,roughness:.95}));return a.position.y=-.0024,a.receiveShadow=!0,a.userData.tex=i,a}function l4(t=4.2){let n=rv(`yard`,()=>{let t=tv(512,512,(e,t)=>{let n=E1(31),r=t/4;e.fillStyle=`#6b564a`,e.fillRect(0,0,t,t);for(let t=0;t<4;t++)for(let i=0;i<4;i++){e.fillStyle=X(Z([0xa27a66,0xab8370,9924701,0xb28c79][n()*4|0],(n()-.5)*.14)),e.fillRect(i*r+2.5,t*r+2.5,r-5,r-5);for(let a=0;a<26;a++)e.fillStyle=n()<.5?`rgba(50,24,14,${n()*.13})`:`rgba(240,180,140,${n()*.1})`,e.beginPath(),e.ellipse(i*r+6+n()*(r-12),t*r+6+n()*(r-12),2+n()*14,2+n()*9,n()*3,0,7),e.fill()}});return t.wrapS=t.wrapT=e,t.anisotropy=8,t}),r=new eg(.001,t,56,10);r.rotateX(-r4/2);let i=r.attributes.position,a=r.attributes.uv,o=new Float32Array(i.count*4);for(let e=0;e<i.count;e++){let n=i.getX(e),r=i.getZ(e),s=Math.hypot(n,r)/t;a.setXY(e,n/1.2,r/1.2);let c=1-ge.smoothstep(s,.5,1);o.set([1,1,1,c],e*4)}r.setAttribute(`color`,new di(o,4));let s=new fa(r,new og({map:n,vertexColors:!0,transparent:!0,roughness:.95,depthWrite:!1}));return s.position.y=-.006,s.receiveShadow=!0,s.renderOrder=-2,s}var u4=(e=.4)=>({uBurn:{value:0},uTime:{value:0},uSize:{value:e},uGlow:{value:0}}),d4=e=>-.12+e*2,f4=e=>{let t=Math.min(1,Math.max(0,(e-.28)/.64));return 1-.8*t*t*(3-2*t)},p4=`
float bh(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float bn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function m4(e,t){let n=e.kind===`foil`?1:e.metal??0,r=new og({vertexColors:!0,side:2,map:e.map??null,roughness:e.rough??.85,metalness:Math.min(.55,n*.5)}),i={uFoil:{value:n}};return r.onBeforeCompile=e=>{Object.assign(e.uniforms,t,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aField;uniform float uBurn,uTime,uSize;varying float vField;varying vec3 vPos;${p4}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vField=aField;vPos=position/uSize;
{float F=-.12+uBurn*2.;float ch=smoothstep(.2,-.12,aField-F)*step(.0005,uBurn);
vec3 q=position/uSize*9.;vec3 j=vec3(bn(q),bn(q+7.3),bn(q+15.1))-.5;
transformed+=(j*vec3(1.2,.7,1.2)-objectNormal*.35)*ch*uSize*.075;
transformed.y-=ch*ch*uSize*(.03+.16*smoothstep(0.,1.,uBurn)*position.y/uSize);
transformed.xz*=1.-.10*ch;transformed.y*=1.-.80*smoothstep(.28,.92,uBurn);transformed.xz*=1.+.10*smoothstep(.4,.9,uBurn);}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uBurn,uTime,uGlow,uFoil;varying float vField;varying vec3 vPos;float bE,bChar,bAsh;${p4}`).replace(`#include <map_fragment>`,`#include <map_fragment>
bE=9.;bChar=0.;bAsh=0.;
if(uBurn>.0005){float F=-.12+uBurn*2.;float hi=bn(vPos*26.)*.6+bn(vPos*70.)*.4;
bE=vField+(hi-.5)*.13-F;
if(bE<0.){float hole=smoothstep(0.,-.30,bE);if(hi<hole*1.02+.05)discard;bAsh=1.;}
bChar=1.-smoothstep(.0,.17,bE);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.22),smoothstep(.34,.10,bE));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.014,.012),bChar);
if(bAsh>.5)diffuseColor.rgb=mix(vec3(.014,.012,.011),vec3(.17,.16,.155),smoothstep(-.05,-.28,bE)*hi);}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor*=1.-bChar;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
// lửa ở sát món đồ: chặn trên để màu giấy không cháy thành trắng
reflectedLight.directDiffuse=min(reflectedLight.directDiffuse,diffuseColor.rgb*vec3(1.02,.92,.80));reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.35));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ // ánh trang kim: phản chiếu bầu trời giả, không cần bản đồ môi trường
vec3 vd=normalize(vViewPosition);vec3 rd=reflect(-vd,normal);
float sky=smoothstep(-.35,.75,rd.y);float box=smoothstep(.62,.9,rd.y+rd.x*.25)*.9+smoothstep(.8,.97,rd.x*.8+rd.y*.35)*.6;
vec3 envc=mix(vec3(.10,.07,.05),vec3(1.,.93,.80),sky)*.62+box;
totalEmissiveRadiance+=diffuseColor.rgb*envc*uFoil*.72*(1.-bChar)*(1.-bAsh);
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.42,.12)*uGlow*.22*(1.-bAsh);
if(uBurn>.0005){float fl=.75+.25*sin(uTime*9.+vPos.x*31.+vPos.y*23.);
float edge=smoothstep(.055,.0,abs(bE+.004));
totalEmissiveRadiance+=mix(vec3(1.,.10,.01),vec3(1.,.42,.06),smoothstep(.03,.0,abs(bE)))*edge*1.7*fl;
if(bAsh>.5){float cr=bn(vPos*34.+vec3(0.,uTime*.35,0.));totalEmissiveRadiance+=vec3(1.,.18,.02)*smoothstep(.70,.9,cr)*1.4*smoothstep(-.3,-.02,bE)*fl;}}}`)},r.customProgramCacheKey=()=>`giay-chay-1`,r}var h4=B,g4=new h4,_4=new h4,v4=e=>e*e*(3-2*e),y4=class{group=new lf;u;id;place;L;state=`bay`;b=0;t=0;from=new h4;to=new h4;q0=new ft;q1=new ft;s1=1;arc=.5;fly=1;acc=0;acc2=0;pts;fld;mats=[];constructor(e,t){this.place=e,this.id=e.id,this.L=Math.max(e.w,e.h,e.d),this.u=u4(this.L);for(let e of t.parts){let t=m4(e.mat,this.u);this.mats.push(t);let n=new fa(e.geo,t);n.castShadow=n.receiveShadow=!0,n.userData.offering=this,this.group.add(n)}this.group.position.set(e.x,.004,e.z);let n=[],r=t.parts.reduce((e,t)=>e+t.geo.attributes.position.count,0),i=Math.max(1,Math.floor(r/320)),a=0;for(let e of t.parts){let t=e.geo.attributes.position,r=e.geo.attributes.aField;for(let e=0;e<t.count;e++)a++%i===0&&r.getX(e)<1.02&&n.push([r.getX(e),t.getX(e),t.getY(e),t.getZ(e)])}n.sort((e,t)=>e[0]-t[0]),this.pts=new Float32Array(n.length*3),this.fld=new Float32Array(n.length),n.forEach((e,t)=>{this.fld[t]=e[0],this.pts.set([e[1],e[2],e[3]],t*3)})}toss(e,t,n,r){let i=h2[e],{w:a,h:o,d:s}=this.place,c=i.r*2,l=i2(this.id);this.state=`bay-vao`,this.t=0,this.from.copy(this.group.position),this.q0.copy(this.group.quaternion);let u=r*2.4%(Math.PI*2)-Math.PI,d=new En(0,0,0,`YXZ`),f=o,p=0;this.s1=1,Math.hypot(a,s)>c&&(a>=s&&Math.hypot(o,s)<=c?(d.z=Math.PI/2,f=a,p=o/2):s>a&&Math.hypot(o,a)<=c?(d.x=-Math.PI/2,f=s,p=o/2):l.gap&&(this.s1=Math.min(1,c/Math.hypot(a,s)*.98),f=o*this.s1)),d.y=e===`bon`&&this.L>.55?.35:u,d.z+=e===`thung`?.06*Math.sin(r*3):0,this.q1.setFromEuler(d);let m=this.L>.36,h=e===`bon`?m?.06:i.r*.55:m?0:.055,g=r*2.399;this.to.set(t.x+Math.cos(g)*h,n+(p?f/2:0),t.z+Math.sin(g)*h),p&&this.to.sub(_4.set(0,o/2,0).applyQuaternion(this.q1)),this.arc=Math.max(i.h+.12,.2)+(this.L>.7?0:.12),this.fly=.75+this.L*.55}step(e,t,n){if(this.u.uTime.value=t,this.state===`bay-vao`){this.t+=e/this.fly;let t=Math.min(1,this.t),r=v4(t),i=this.group;i.position.lerpVectors(this.from,this.to,r);let a=Math.max(this.from.y,this.to.y)+this.arc;if(i.position.y=(1-r)*this.from.y+r*this.to.y+Math.sin(Math.PI*t)*(a-(this.from.y+this.to.y)/2),i.quaternion.slerpQuaternions(this.q0,this.q1,v4(Math.min(1,t*1.15))),i.scale.setScalar(1+(this.s1-1)*r),this.u.uGlow.value=Math.max(0,t-.6)*1.6,t>=1){this.state=`chay`,this.t=0;for(let e of i.children)e.castShadow=!1;for(let e=0;e<9;e++)n.spark(this.to.x+(Math.random()-.5)*.2,this.to.y+.1,this.to.z+(Math.random()-.5)*.2,.9)}return 0}if(this.state!==`chay`)return 0;this.t+=e;let r=i2(this.id).giay,i=this.b=Math.min(1,this.t/r);this.u.uBurn.value=i;let a=d4(i),o=f4(i),s=ge.smoothstep(i,0,.1)*(1-ge.smoothstep(i,.5,.86)),c=this.group;this.u.uGlow.value=.65*s+.1,c.position.y=this.to.y-this.L*.05*v4(Math.min(1,i*1.3)),c.updateMatrix();let l=(.17+.27*this.L**.75)*(1-.35*ge.smoothstep(i,.45,.85)),u=(e,t)=>{let n=this.fld,r=this.find(e),i=this.find(t);i<=r&&(r=Math.max(0,r-8),i=Math.min(n.length,r+14));let a=(r+(Math.random()*(i-r)|0))*3;return g4.set(this.pts[a],this.pts[a+1]*o,this.pts[a+2]).applyMatrix4(c.matrix)};for(this.acc+=e*s*(24+34*this.L);this.acc>1;){this.acc--;let e=u(a-.26,a+.05);n.flame(e.x,e.y-l*.2,e.z,l,.86)}if(this.acc2+=e*s,Math.random()<e*s*9){let e=u(a-.2,a);n.spark(e.x,e.y,e.z,1)}if(Math.random()<e*s*(3+this.L*5)){let e=u(a-.35,a-.1);n.flake(e.x,e.y,e.z,.016+this.L*.02)}if(Math.random()<e*(.9+1.4*s)*(i<.95)){let e=u(a-.2,a+.1);n.smoke(e.x,e.y+l*1.3,e.z,.22+this.L*.3,.15+.1*(1-s))}return i>=1&&(this.state=`xong`,c.visible=!1),s*Math.min(1,.45+this.L*.7)}find(e){let t=0,n=this.fld.length;for(;t<n;){let r=t+n>>1;this.fld[r]<e?t=r+1:n=r}return t}get ash(){return Math.min(.35,.05+this.L*this.L*.35)}dispose(){this.mats.forEach(e=>e.dispose())}},b4=`
attribute vec3 iPos;attribute vec4 iDat;varying vec2 vUv2;varying float vAge,vSeed,vK;
void axes(out vec3 r,out vec3 u){r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);}`,x4=e=>`${b4}
void main(){vUv2=uv;vAge=iDat.y;vSeed=iDat.z;vK=iDat.w;float sc=length(modelMatrix[0].xyz);float s=iDat.x*sc;vec3 c=(modelMatrix*vec4(iPos,1.)).xyz;vec3 r,u;axes(r,u);
${e}
gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}`,S4=class{mesh;u;live=[];pos;dat;geo;max;constructor(e,t,n,r,i=!0){this.max=e;let a=this.geo=new s_,o=new _o(1,1);a.index=o.index,a.setAttribute(`position`,o.attributes.position),a.setAttribute(`uv`,o.attributes.uv),this.pos=new wf(new Float32Array(e*3),3),this.dat=new wf(new Float32Array(e*4),4),this.pos.setUsage(te),this.dat.setUsage(te),a.setAttribute(`iPos`,this.pos),a.setAttribute(`iDat`,this.dat),a.instanceCount=0,this.u={uN:{value:n4()},uT:{value:0},uLit:{value:1}};let s=new Ca({uniforms:this.u,vertexShader:n,fragmentShader:`uniform sampler2D uN;uniform float uT,uLit;varying vec2 vUv2;varying float vAge,vSeed,vK;
${r}`,transparent:!0,depthWrite:!1,side:2});i&&(s.blending=5,s.blendSrc=201,s.blendDst=205,s.blendSrcAlpha=201,s.blendDstAlpha=205),this.mesh=new fa(a,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t,this.mesh.visible=!1}add(e){this.live.length>=this.max&&this.live.shift(),this.live.push(e)}step(e,t,n){this.u.uT.value=t;let r=0,i=this.live,a=this.pos.array,o=this.dat.array;for(let s of i)s.age+=e,s.age>=s.life||(n(s,e,t),i[r]=s,a[r*3]=s.x,a[r*3+1]=s.y,a[r*3+2]=s.z,o[r*4]=s.size,o[r*4+1]=s.age/s.life,o[r*4+2]=s.seed,o[r*4+3]=s.k,r++);i.length=r,this.geo.instanceCount=r,this.mesh.visible=r>0,r&&(this.pos.needsUpdate=!0,this.dat.needsUpdate=!0)}dispose(){this.geo.dispose(),this.mesh.material.dispose()}},C4=Math.random,w4=class{group=new lf;fl=new S4(96,12,x4(`vec3 up=normalize(mix(vec3(0.,1.,0.),u,.35));float g=.75+.45*vAge;c+=r*position.x*s*.92*g+up*(position.y+.36)*s*1.55*g;`),`
void main(){vec2 p=vUv2;float s=vSeed*7.13;
float n=texture2D(uN,vec2(p.x*.42+s,p.y*.34-uT*.62-s)).r-.5;float m=texture2D(uN,vec2(p.x*.95-s,p.y*.72-uT*1.15+s)).g-.5;
float x=(p.x-.5)*2.+(n*1.5+m*.7)*p.y*1.05;float y=p.y+m*.22;
float w=.60*pow(max(0.,1.-y),.72)*smoothstep(-.03,.16,p.y)+.015;
float b=1.-smoothstep(w*.18,w,abs(x));b*=smoothstep(-.02,.34,p.y+m*.25)*smoothstep(1.,.8,p.y);
float die=smoothstep(.45,1.,vAge);b=smoothstep(die*.75,die*.75+.55,b*(.82+m*.9));b*=smoothstep(0.,.14,vAge);
float hot=b*(1.12-p.y*.72)*(1.-die*.55);
vec3 c=mix(vec3(.62,.05,.0),vec3(1.,.36,.03),smoothstep(.05,.42,hot));c=mix(c,vec3(1.,.62,.13),smoothstep(.40,.76,hot));c=mix(c,vec3(1.,.90,.56),smoothstep(.80,1.12,hot));
float a=b*vK;gl_FragColor=vec4(c*a,a*mix(.42,.74,smoothstep(.2,.9,hot)));if(a<.004)discard;}`);sm=new S4(20,11,x4(`float a=vSeed*6.28+vAge*.7;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy;c+=(r*q.x+u*q.y)*s*(.55+1.15*vAge);`),`
void main(){vec2 q=vUv2-.5;float r=length(q)*2.;float n=texture2D(uN,vUv2*.42+vec2(vSeed*3.1,vSeed*5.7-uT*.035)).b;float n2=texture2D(uN,vUv2*.9-vec2(vSeed,uT*.06)).r;
float a=smoothstep(1.,.15,r+(.5-n)*1.1)*(.35+.9*n2)*vK*smoothstep(0.,.18,vAge)*smoothstep(1.,.35,vAge);
vec3 c=mix(vec3(.22,.20,.19),vec3(.60,.58,.56),clamp(vAge*1.5+n2*.3-.1,0.,1.))*uLit;gl_FragColor=vec4(c*a,a);if(a<.003)discard;}`);sp=new S4(70,13,x4(`c+=(r*position.x+u*position.y)*s;`),`
void main(){float r=length(vUv2-.5)*2.;float a=smoothstep(1.,.0,r);a=a*a*(1.-vAge*vAge)*(.7+.3*sin(uT*31.+vSeed*50.));vec3 c=mix(vec3(1.,.85,.45),vec3(1.,.28,.04),vAge);gl_FragColor=vec4(c*a*1.5,a*.25);if(a<.01)discard;}`);fk=new S4(46,12,x4(`float a=vSeed*40.+uT*(2.+vSeed*3.);float b=vSeed*70.+uT*(3.1-vSeed*2.);vec3 e1=normalize(r*cos(a)+u*sin(a)*.6+cross(r,u)*sin(b)*.6);vec3 e2=normalize(cross(e1,vec3(sin(b),.4,cos(a))));c+=(e1*position.x+e2*position.y)*s;`).replace(`attribute vec3 iPos`,`uniform float uT;attribute vec3 iPos`),`
void main(){vec2 q=vUv2-.5;float n=texture2D(uN,vUv2*.55+vSeed*9.7).a;float e=.46-length(q*vec2(1.,1.35))-(n-.5)*.62;if(e<0.)discard;
float ember=smoothstep(.09,.0,e)*smoothstep(.55,.05,vAge)*(.6+.4*sin(uT*17.+vSeed*60.));vec3 c=mix(vec3(.05,.045,.04),vec3(.30,.29,.28),vAge*n)*uLit+vec3(1.,.30,.04)*ember*1.3;float a=smoothstep(1.,.8,vAge);gl_FragColor=vec4(c*a,a);}`);wx=0;wz=0;constructor(){this.group.add(this.sm.mesh,this.fl.mesh,this.sp.mesh,this.fk.mesh)}set lit(e){this.sm.u.uLit.value=e,this.fk.u.uLit.value=e}get count(){return this.fl.live.length+this.sm.live.length+this.sp.live.length+this.fk.live.length}flame(e,t,n,r,i=1){let a=r*(.72+C4()*.55);this.fl.add({x:e,y:t,z:n,vx:(C4()-.5)*.12,vy:.28+r*(.9+C4()*.7),vz:(C4()-.5)*.12,age:0,life:.5+C4()*.45,size:a,seed:C4(),k:i})}smoke(e,t,n,r,i=.2){this.sm.add({x:e,y:t,z:n,vx:(C4()-.5)*.1,vy:.42+C4()*.22,vz:(C4()-.5)*.1,age:0,life:2.6+C4()*1.6,size:r*(.8+C4()*.5),seed:C4(),k:i})}spark(e,t,n,r=1){this.sp.add({x:e,y:t,z:n,vx:(C4()-.5)*.7*r,vy:(.7+C4()*1.2)*r,vz:(C4()-.5)*.7*r,age:0,life:.7+C4()*1.1,size:.007+C4()*.008,seed:C4(),k:1})}flake(e,t,n,r=.02){this.fk.add({x:e,y:t,z:n,vx:(C4()-.5)*.3,vy:.55+C4()*.7,vz:(C4()-.5)*.3,age:0,life:2.4+C4()*2.2,size:r*(.5+C4()),seed:C4(),k:1})}step(e,t){this.wx=Math.sin(t*.31)*.07+Math.sin(t*.83+1)*.04,this.wz=Math.cos(t*.27+2)*.05;let{wx:n,wz:r}=this;this.fl.step(e,t,(e,t)=>{e.x+=(e.vx+n*.8)*t,e.y+=e.vy*t,e.z+=(e.vz+r*.8)*t,e.vx*=1-t*2,e.vz*=1-t*2}),this.sm.step(e,t,(e,t)=>{e.x+=(e.vx+n*1.6)*t,e.y+=e.vy*t,e.z+=(e.vz+r*1.6)*t,e.vy*=1-t*.18}),this.sp.step(e,t,(e,t,r)=>{e.vx+=(Math.sin(r*7+e.seed*40)*1.8+n)*t,e.vz+=Math.cos(r*6+e.seed*70)*1.8*t,e.vy-=.55*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t}),this.fk.step(e,t,(e,t,i)=>{e.vx+=(Math.sin(i*2.2+e.seed*50)*.9+n*2)*t,e.vz+=(Math.cos(i*2.6+e.seed*80)*.9+r*2)*t,e.vy+=(-.13-e.vy)*t*.75,e.vx*=1-t*.8,e.vz*=1-t*.8,e.x+=e.vx*t,e.y=Math.max(.004,e.y+e.vy*t),e.z+=e.vz*t})}clear(){for(let e of[this.fl,this.sm,this.sp,this.fk])e.live.length=0}dispose(){for(let e of[this.fl,this.sm,this.sp,this.fk])e.dispose()}},T4=new Map;function E4(e,t,n){let r=e===`soten`?`soten-${n}`:`${e}-${t??``}`,i=T4.get(r);if(!i){if(e===`soten`)for(let[e,t]of T4)e.startsWith(`soten-`)&&(t.parts.forEach(e=>e.geo.dispose()),T4.delete(e));i=o2(e,t,n),T4.set(r,i)}return i}var e3=class{scene=new Sf;root=new lf;body=new lf;fire=new w4;offerings=[];layout=null;vesselId=`thung`;heat=0;ash=0;time=0;onProgress=()=>{};onAllDone=()=>{};vessel=null;mat=null;yard=null;catcher;hemi=new Sg(0xfff6e8,8021332,1.25);sun=new o_(0xfff0dc,2.3);glow=new i_(0xff8a3a,0,5,1.7);slot=0;auto=!1;queue=[];done=!1;marks=null;grains=null;shadowsDirty=!0;constructor(){let e=this.sun;e.position.set(-1.5,3.2,2.1),e.castShadow=!0,e.shadow.mapSize.set(1024,1024);let t=e.shadow.camera;t.left=t.bottom=-2.1,t.right=t.top=2.1,t.near=.5,t.far=8,e.shadow.bias=-6e-4,e.shadow.normalBias=.012,e.shadow.radius=3,e.shadow.autoUpdate=!1,this.body.add(this.hemi,e,e.target,this.glow,this.fire.group),this.root.add(this.body),this.scene.add(this.root),this.catcher=new fa(new _o(6,6).rotateX(-Math.PI/2),new ag({opacity:.34,transparent:!0,depthWrite:!1})),this.catcher.receiveShadow=!0,this.catcher.position.y=-.005,this.catcher.renderOrder=-1,this.body.add(this.catcher)}setYard(e){e&&!this.yard&&(this.yard=l4(),this.body.add(this.yard)),this.yard&&(this.yard.visible=e,this.layout&&(this.yard.position.z=this.layout.center.z)),this.catcher.visible=!e}setDusk(e){this.hemi.intensity=1.25-.8*e,this.sun.intensity=2.3-1.75*e,this.hemi.color.setHex(0xfff6e8).lerp(new V(0x9aa6d8),e),this.sun.color.setHex(0xfff0dc).lerp(new V(0xffa872),e),this.fire.lit=1-.55*e}set(e,t,n=``){this.reset(),this.vesselId=t;let r=this.layout=w2(e,t);this.mat&&(this.body.remove(this.mat),this.mat.geometry.dispose(),this.mat.userData.tex.dispose(),this.mat.material.dispose()),this.mat=c4(r.mat.w,r.mat.d),this.body.add(this.mat),this.vessel&&(this.body.remove(this.vessel.group),this.vessel.dispose()),this.vessel=s4(t),this.vessel.group.position.set(r.vessel.x,0,r.vessel.z),this.body.add(this.vessel.group),this.glow.position.set(r.vessel.x,h2[t].h+.42,r.vessel.z+.02),this.body.position.set(-r.center.x,0,-r.center.z),this.sun.target.position.set(r.center.x,.2,r.center.z),this.sun.position.set(r.center.x-1.5,3.4,r.center.z+2.1),this.yard&&(this.yard.position.z=r.center.z),this.catcher.position.z=r.center.z;for(let e of r.items){let t=new y4(e,E4(e.id,e.mau,n));this.offerings.push(t),this.body.add(t.group)}this.shadowsDirty=!0,this.emit()}reset(){for(let e of this.offerings)this.body.remove(e.group),e.dispose();this.offerings=[],this.queue=[],this.auto=!1,this.done=!1,this.slot=0,this.heat=0,this.ash=0,this.fire.clear(),this.select(null),this.grains&&=(this.body.remove(this.grains.m),this.grains.m.dispose(),null)}get burnable(){return this.offerings.filter(e=>i2(e.id).dot!==!1)}get progress(){let e=this.burnable;return{tong:e.length,daHoa:e.filter(e=>e.state===`xong`).length,dangChay:e.filter(e=>e.state===`chay`||e.state===`bay-vao`).length}}emit(){this.onProgress(this.progress)}burn(e){e.state===`bay`&&i2(e.id).dot!==!1&&this.vessel&&this.layout&&(this.marks?.userData.of===e&&this.select(null),e.toss(this.vesselId,this.layout.vessel,this.vessel.floor+this.ash*.06,this.slot++),this.done=!1,this.emit())}burnAll(){this.queue=this.burnable.filter(e=>e.state===`bay`).sort((e,t)=>i2(e.id).tt-i2(t.id).tt||e.L-t.L),this.auto=!0}pause(){this.auto=!1,this.queue=[]}get running(){return this.auto}pick(e){let t=e.intersectObjects(this.offerings.filter(e=>e.state===`bay`).map(e=>e.group),!0)[0];return t?t.object.userData.offering:null}select(e){if(this.marks&&=(this.body.remove(this.marks),this.marks.traverse(e=>{e instanceof hp&&(e.geometry.dispose(),e.material.dispose())}),null),!e)return;let{x:t,z:n,w:r,h:i,d:a}=e.place,o=this.marks=new lf,s=[],c=.014,l=.016,u=r/2+c,d=a/2+c,f=.006;o.userData.of=e;let p=(...e)=>s.push(...e);p(-r/2,f,d+l,r/2,f,d+l);for(let e of[-1,1])p(e*r/2,f,d,e*r/2,f,d+2*l);p(u+l,f,-a/2,u+l,f,a/2);for(let e of[-1,1])p(u,f,e*a/2,u+2*l,f,e*a/2);p(u+l,0,-d,u+l,i,-d);for(let e of[0,i])p(u,e,-d,u+2*l,e,-d);let m=new hp(new xi().setAttribute(`position`,new H(s,3)),new op({color:0xffe6a0,depthTest:!1,transparent:!0}));m.renderOrder=20,o.add(m),o.position.set(t,.004,n),o.userData.nhan=[new B(0,f,d+l*2.6),new B(u+l*2.6,f,0),new B(u+l*2.6,i/2,-d)],this.body.add(o)}labelPoints(){let e=this.marks;return e?{at:e.userData.nhan.map(t=>e.localToWorld(t.clone())),of:e.userData.of}:null}finish(e){let t=this.layout;if(!t)return;let n=h2[this.vesselId],r=(this.vessel?.floor??0)+.08;if(e===`ruou`){this.heat=Math.max(this.heat,.9);for(let e=0;e<26;e++){let i=Math.random()*6.3,a=Math.sqrt(Math.random())*n.r*.8;this.fire.spark(t.vessel.x+Math.cos(i)*a,r,t.vessel.z+Math.sin(i)*a,1.1),e<9&&this.fire.flame(t.vessel.x+Math.cos(i)*a,r,t.vessel.z+Math.sin(i)*a,.26,.9),e%5==0&&this.fire.smoke(t.vessel.x+Math.cos(i)*a,r+.2,t.vessel.z+Math.sin(i)*a,.4,.3)}return}let i=new ap(new rg(.0032,6,4),new og({color:0xfffaf0,roughness:.6}),420),a=new Float32Array(2520);for(let e=0;e<420;e++){let r=Math.random()*6.3,i=.35+Math.random()*1;a.set([t.vessel.x,.95,t.vessel.z+n.R+.25,Math.cos(r)*i,.5+Math.random()*1.1,Math.sin(r)*i],e*6)}i.frustumCulled=!1,this.grains={m:i,p:a,t:0},this.body.add(i)}stepGrains(e){let t=this.grains;if(!t||t.t>2.5)return;t.t+=e;let n=new gn,r=t.p;for(let i=0;i<r.length/6;i++){let a=i*6;(r[a+1]>.003||r[a+4]>0)&&(r[a+4]-=9.8*e,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e,r[a+1]<=.003&&(r[a+1]=.003,r[a+4]<-1.2?(r[a+4]*=-.18,r[a+3]*=.4,r[a+5]*=.4):r[a+4]=0)),n.makeScale(1,.8,1.7),n.setPosition(r[a],r[a+1],r[a+2]),t.m.setMatrixAt(i,n)}t.m.instanceMatrix.needsUpdate=!0}tick(e){e=Math.min(e,.05),this.time+=e;let t=this.time,n=0,r=!1,i=0;for(let a of this.offerings){if(a.state===`xong`)continue;let o=a.state;n+=a.step(e,t,this.fire),a.state===`bay-vao`&&(r=!0),a.state!==o&&(i++,r=!0,a.state===`xong`&&(this.ash=Math.min(1,this.ash+a.ash)))}if(i&&this.emit(),this.auto){let e=this.offerings.filter(e=>e.state===`chay`||e.state===`bay-vao`);if(e.length<(this.vesselId===`bon`?3:2)&&e.every(e=>e.state===`chay`&&e.b>(e.L>.5?.5:.36))){let t=this.queue.shift();t?t.state===`bay`&&this.burn(t):e.length||(this.auto=!1)}}let a=Math.min(1.4,n);this.heat+=(a>this.heat?2.6:.22)*e*(a-this.heat),a===0&&this.heat<.01&&(this.heat=0);let o=this.ash>0?Math.max(this.heat,.42):this.heat,s=.8+.12*Math.sin(t*13.1)+.08*Math.sin(t*29.3+1.3)+.06*Math.sin(t*7.7);if(this.vessel?.set(o,this.ash,t),this.glow.intensity=this.heat*3.4*s,this.ash>0&&this.heat>.02&&n<.15&&Math.random()<e*2.2&&this.layout){let e=this.layout.vessel,t=h2[this.vesselId].r*.7;this.fire.flame(e.x+(Math.random()-.5)*t,(this.vessel?.floor??0)+.05,e.z+(Math.random()-.5)*t,.13,.75)}this.fire.step(e,t),this.stepGrains(e),(r||this.shadowsDirty)&&(this.sun.shadow.needsUpdate=!0,this.shadowsDirty=!1);let c=this.progress;!this.done&&c.tong>0&&c.daHoa===c.tong&&(this.done=!0,this.auto=!1,this.onAllDone())}};function t3(e,t,n,r={top:.1,bottom:.3,side:.05},i=.2,a=.62,o=0){let s=[],c=t.center,l=h2[n],u=(e,t,n)=>s.push(new B(e-c.x,t,n-c.z));for(let e of[-1,1]){for(let n of[-1,1])u(e*t.mat.w/2,0,n*t.mat.d/2);for(let n of[-1,1])for(let r of[0,l.h+o])u(t.vessel.x+e*l.R*.8,r,t.vessel.z+n*l.R*.8)}for(let e of t.items)for(let t of[-1,1])u(e.x+t*e.w/2,e.h,e.z);let d=new B(0,.15,0),f=Math.tan(e.fov*Math.PI/360),p=e.aspect,m=1-r.side*2,h=1-r.top*2,g=-1+r.bottom*2,_=new B(-Math.sin(i)*Math.cos(a),-Math.sin(a),-Math.cos(i)*Math.cos(a)),v=new B(Math.cos(i),0,-Math.sin(i)),y=new B().crossVectors(v,_),b=new B,x=3;for(let e=0;e<14;e++){let e=1/0,t=-1/0,n=1/0,r=-1/0;for(let i of s){b.copy(i).sub(d).addScaledVector(_,x);let a=b.dot(_),o=b.dot(v)/(a*f*p),s=b.dot(y)/(a*f);e=Math.min(e,o),t=Math.max(t,o),n=Math.min(n,s),r=Math.max(r,s)}let i=Math.max((t-e)/(2*m),(r-n)/(h-g));d.addScaledVector(v,(e+t)/2*x*f*p*.9).addScaledVector(y,((n+r)/2-(g+h)/2)*x*f*.9),x=Math.min(9,Math.max(1.1,x*(.25+.75*i)))}return{target:d,az:i,el:a,dist:x}}function n3(e,t){e.position.set(Math.sin(t.az)*Math.cos(t.el),Math.sin(t.el),Math.cos(t.az)*Math.cos(t.el)).multiplyScalar(t.dist).add(t.target),e.lookAt(t.target),e.updateMatrixWorld()}function r3(e,t){let n=new Map,r=0,i=0,a=!1,o=new AbortController,s={signal:o.signal},c=()=>{let[e,t]=[...n.values()];return{d:Math.hypot(t.x-e.x,t.y-e.y),r:Math.atan2(t.y-e.y,t.x-e.x),x:(e.x+t.x)/2,y:(e.y+t.y)/2}};e.addEventListener(`pointerdown`,t=>{try{e.setPointerCapture(t.pointerId)}catch{}n.set(t.pointerId,{x:t.clientX,y:t.clientY}),n.size===1?(r=0,i=performance.now(),a=!1):a=!0},s),e.addEventListener(`pointermove`,e=>{let i=n.get(e.pointerId);if(!i)return;let a=e.clientX-i.x,o=e.clientY-i.y;if(n.size===1)i.x=e.clientX,i.y=e.clientY,(r+=Math.hypot(a,o))>6&&t.drag?.(a,o);else if(n.size===2){let n=c();i.x=e.clientX,i.y=e.clientY;let r=c(),a=r.r-n.r;a>Math.PI&&(a-=2*Math.PI),a<-Math.PI&&(a+=2*Math.PI),t.pinch?.(r.d/Math.max(1,n.d),a,r.x-n.x,r.y-n.y)}},s);let l=e=>{n.delete(e.pointerId)&&e.type===`pointerup`&&n.size===0&&!a&&r<=6&&performance.now()-i<600&&t.tap?.(e.clientX,e.clientY)};return e.addEventListener(`pointerup`,l,s),e.addEventListener(`pointercancel`,l,s),e.addEventListener(`wheel`,e=>{e.preventDefault(),t.wheel?.(e.deltaY)},{...s,passive:!1}),()=>o.abort()}function i3(e){e.outputColorSpace=E,e.toneMapping=7,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=2}var a3=class{cam=new to(40,1,.05,40);r;stage;canvas;pose;goal;raf=0;last=0;ray=new v_;stopG;slow=0;n=0;dpr=Math.min(devicePixelRatio||1,2);busy=0;touched=!1;safe={top:.1,bottom:.36,side:.04};onFrame=()=>{};onTap=()=>{};onDrag=()=>{};onPinch=()=>{};lock=!1;constructor(e,t){this.canvas=e,this.stage=t,this.r=new bf({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`}),i3(this.r),this.r.setClearColor(0,0),this.pose={target:new B,az:.2,el:.6,dist:4},this.goal={...this.pose,target:new B};let n=ge.clamp;this.stopG=r3(e,{tap:(e,t)=>this.onTap(e,t),drag:(e,t)=>{this.lock?this.onDrag(e):(this.touched=!0,this.goal.az-=e*.0065,this.goal.el=n(this.goal.el+t*.005,.12,1.45),this.wake())},pinch:(e,t,r,i)=>{if(this.lock){this.onPinch(e);return}this.touched=!0;let a=this.goal;a.dist=n(a.dist/e,.7,9),a.az-=t*.8;let o=a.dist*.0011,s=new B(Math.cos(a.az),0,-Math.sin(a.az)),c=new B(-Math.sin(a.az),0,-Math.cos(a.az));a.target.addScaledVector(s,-r*o).addScaledVector(c,i*o),a.target.x=n(a.target.x,-1.6,1.6),a.target.z=n(a.target.z,-2,2),this.wake()},wheel:e=>{this.lock||(this.touched=!0,this.goal.dist=n(this.goal.dist*Math.exp(e*.001),.7,9),this.wake())}}),this.resize()}resize(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight;this.r.setPixelRatio(this.dpr),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.touched||this.frame(),this.wake()}frame(e=!1){let t=this.stage.layout;t&&(this.touched=!1,this.goal=t3(this.cam,t,this.stage.vesselId,this.safe,.2,.6,.1),e&&(this.pose={...this.goal,target:this.goal.target.clone()}),this.wake())}hit(e,t){let n=this.canvas.getBoundingClientRect();return this.ray.setFromCamera(new F((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.cam),this.stage.pick(this.ray)}wake(e=900){this.busy=Math.max(this.busy,performance.now()+e)}start(){if(this.raf)return;this.last=performance.now();let e=t=>{this.raf=requestAnimationFrame(e),this.step(t)};this.raf=requestAnimationFrame(e),this.wake(1500)}stop(){cancelAnimationFrame(this.raf),this.raf=0}step(e){let t=Math.min(.05,(e-this.last)/1e3),n=e-this.last;if(this.last=e,!(this.lock||this.stage.heat>0||this.stage.running||this.stage.progress.dangChay>0||this.stage.fire.count>0)&&performance.now()>this.busy)return;this.onFrame(t),this.stage.tick(t);let r=this.pose,i=this.goal,a=1-Math.exp(-t*9);if(r.az+=(i.az-r.az)*a,r.el+=(i.el-r.el)*a,r.dist+=(i.dist-r.dist)*a,r.target.lerp(i.target,a),this.lock||n3(this.cam,r),this.r.render(this.stage.scene,this.cam),n<200&&(this.slow+=n,++this.n===45)){let e=this.slow/45;this.slow=this.n=0,e>27&&this.dpr>1.05&&(this.dpr=Math.max(1,this.dpr-.35),this.resize())}}dispose(){this.stop(),this.stopG(),this.r.dispose()}},o3=1.4,s3=`https://cdn.jsdelivr.net/npm/@8thwall/engine-binary@1.0.0/dist/xr.js`,c3=null;function l3(){return window.XR8?Promise.resolve(window.XR8):c3??=new Promise((e,t)=>{let n=setTimeout(()=>t(Error(`quá lâu`)),45e3),r=document.createElement(`script`);addEventListener(`xrloaded`,()=>{clearTimeout(n),e(window.XR8)},{once:!0}),r.src=s3,r.async=!0,r.crossOrigin=`anonymous`,r.setAttribute(`data-preload-chunks`,`slam`),r.onerror=()=>{clearTimeout(n),r.remove(),t(Error(`không tải được`))},document.head.append(r)}).catch(e=>{throw c3=null,e})}async function u3(e){let t=await l3();t.loadChunk&&await t.loadChunk(`slam`);let n=new to(60,1,.01,60),r=()=>{let t=Math.min(devicePixelRatio||1,2);e.canvas.width=Math.round(innerWidth*t),e.canvas.height=Math.round(innerHeight*t)},i=null,a=0,o=null,s=!1;r(),addEventListener(`resize`,r),t.clearCameraPipelineModules?.();let c=()=>{if(!s){s=!0,removeEventListener(`resize`,r);try{t.stop(),t.clearCameraPipelineModules?.()}catch{}i?.dispose(),i=null}};return t.addCameraPipelineModules([t.GlTextureRenderer.pipelineModule(),t.XrController.pipelineModule(),{name:`hoa-vang`,onStart:({canvas:r,canvasWidth:o,canvasHeight:s,GLctx:c})=>{i=new bf({canvas:r,context:c,alpha:!1,antialias:!0}),i3(i),i.autoClear=!1,i.setPixelRatio(1),i.setSize(o,s,!1),n.aspect=o/s,n.updateProjectionMatrix(),n.position.set(0,o3,0),t.XrController.updateCameraProjectionMatrix({origin:n.position,facing:n.quaternion}),a=performance.now(),e.onStart()},onCanvasSizeChange:({canvasWidth:e,canvasHeight:t})=>{i?.setSize(e,t,!1)},onUpdate:({processCpuResult:t})=>{let r=t.reality;if(!r)return;r.intrinsics&&(n.projectionMatrix.fromArray(r.intrinsics),n.projectionMatrixInverse.copy(n.projectionMatrix).invert()),r.rotation&&n.quaternion.set(r.rotation.x,r.rotation.y,r.rotation.z,r.rotation.w),r.position&&n.position.set(r.position.x,r.position.y,r.position.z),n.updateMatrixWorld();let i=r.trackingStatus===`NORMAL`||e.tyLe===`responsive`&&(!r.trackingStatus||r.trackingReason===`INITIALIZING`)?`tot`:r.trackingReason===`INITIALIZING`||!r.trackingStatus?`do`:`yeu`;i!==o&&(o=i,e.onTrack(i));let s=performance.now();e.onFrame(Math.min(.05,(s-a)/1e3),n),a=s},onRender:()=>{i&&(i.resetState(),i.clearDepth(),i.render(e.scene,n))},onException:t=>{let n=typeof t==`string`?{message:t}:t??{};if(console.warn(`8th Wall`,t),`type`in n&&n.type===`permission`&&n.status!==`denied`)return;let r=`type`in n&&n.type===`permission`;c(),e.onFail(r?`Cần cho phép camera và cảm biến chuyển động. Nếu lỡ từ chối, đóng thẻ này rồi mở lại trang.`:`Bộ bám sàn bị lỗi trên máy này.`,r)},onCameraStatusChange:({status:t})=>{t===`failed`&&(c(),e.onFail(`Không mở được camera. Hãy cho phép camera cho trang này rồi thử lại.`,!0))}}]),t.XrController.configure({scale:e.tyLe}),t.run({canvas:e.canvas,webgl2:!0,allowedDevices:t.XrConfig.device().ANY}),{cam:n,stop:c}}var d3=Math.PI/180,f3=new B(0,0,1),p3=new En,m3=new ft,h3=new ft(-Math.SQRT1_2,0,0,Math.SQRT1_2),g3=new ft;async function _3(e){if(!navigator.mediaDevices?.getUserMedia)throw Error(`camera`);let t=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:`environment`}},audio:!1});e.srcObject=t,await e.play().catch(()=>{});let n=null,r=null,i=e=>{e.alpha!=null&&(n={a:e.alpha,b:e.beta??0,g:e.gamma??0},r??=e.alpha)};return addEventListener(`deviceorientation`,i),{step(e){e.position.set(0,1.4,0),e.fov!==62&&(e.fov=62,e.updateProjectionMatrix()),n?(p3.set(n.b*d3,(n.a-r)*d3,-n.g*d3,`YXZ`),g3.setFromEuler(p3).multiply(h3).multiply(m3.setFromAxisAngle(f3,-(screen.orientation?.angle??0)*d3)),e.quaternion.slerp(g3,.35)):e.quaternion.setFromEuler(p3.set(-.5,0,0,`YXZ`)),e.updateMatrixWorld()},co:()=>n!==null,stop(){removeEventListener(`deviceorientation`,i),t.getTracks().forEach(e=>e.stop()),e.srcObject=null}}}var v3=()=>[window.DeviceOrientationEvent,window.DeviceMotionEvent].filter(e=>typeof e?.requestPermission==`function`),y3=!1,b3=()=>!y3&&v3().length>0;async function x3(){let e=await Promise.all(v3().map(e=>{try{return e.requestPermission().catch(e=>(console.warn(`Xin quyền cảm biến`,e),`denied`))}catch(e){return console.warn(`Xin quyền cảm biến`,e),Promise.resolve(`denied`)}})),t=e.every(e=>e===`granted`);return t&&e.length&&(y3=!0),t?`duoc`:`tu-choi`}var S3=(e=1800)=>new Promise(t=>{let n=e=>{(e.alpha!=null||e.beta!=null)&&i(!0)},r=setTimeout(()=>i(!1),e),i=e=>{clearTimeout(r),removeEventListener(`deviceorientation`,n),t(e)};addEventListener(`deviceorientation`,n)});function C3(e,t=!1){let n=G(`span`,null,`chưa cho phép`),r=G(`li`,null,G(`b`,null,`Con quay`),n),i=G(`p.ghi`,{role:`status`}),a=G(`button.chinh`,{type:`button`,onclick:()=>void l(e.san)},`Cho phép và bày lễ`),o=G(`button.chu.sua`,{type:`button`,onclick:()=>void l(e.xoay)},`Đứng yên, chỉ dùng con quay`),s=()=>{r.dataset.tt=`hong`,n.textContent=`bị từ chối`,i.textContent=`iPhone sẽ không hỏi lại trong lần mở này. Đóng hẳn trình duyệt, mở lại trang, bấm "Bày ra phòng bạn" rồi chọn Cho phép.`,a.textContent=`Thử lại`},c=!1;async function l(t){if(c){e.cham(),u.close(),t();return}let l=x3();e.cham(),a.disabled=o.disabled=!0,n.textContent=`đang hỏi…`,i.textContent=``;let d=await l;if(!u.isConnected)return;if(d===`tu-choi`){a.disabled=o.disabled=!1,s();return}n.textContent=`đang chờ tín hiệu…`;let f=await S3();u.isConnected&&(r.dataset.tt=f?`duoc`:`hong`,n.textContent=f?`đang chạy`:`chưa có tín hiệu`,f?(u.close(),t()):(a.disabled=o.disabled=!1,c=!0,a.textContent=`Vẫn bày thử`,i.textContent=`Đã cho phép nhưng máy chưa gửi tín hiệu con quay. Bạn vẫn bày thử được, nhưng bộ lễ có thể không đứng yên.`))}let u=e1(`Cho phép cảm biến`,[G(`p`,null,`Để bộ lễ đứng yên trên sàn khi bạn đi lại, ứng dụng cần đọc con quay và camera của điện thoại. Ứng dụng không lưu hay gửi hình từ camera.`),G(`ul.quyen`,null,r,G(`li`,null,G(`b`,null,`Camera`),G(`span`,null,`hỏi ngay sau con quay`))),i,G(`div.nut-hang`,null,a),o]);return t&&s(),u}var w3=class{ctx=null;roar=null;out=null;noise=null;wait=0;on=!0;unlock(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++)i=i*.97+(Math.random()*2-1)*.24,r[e]=i;this.out=t.createGain(),this.out.gain.value=this.on?.9:0,this.out.connect(t.destination);let a=t.createBufferSource();a.buffer=n,a.loop=!0;let o=t.createBiquadFilter();o.type=`lowpass`,o.frequency.value=420,this.roar=t.createGain(),this.roar.gain.value=0,a.connect(o).connect(this.roar).connect(this.out),a.start(),t.resume()}toggle(){return this.on=!this.on,this.ctx&&this.out&&this.out.gain.setTargetAtTime(this.on?.9:0,this.ctx.currentTime,.05),this.on}tick(e,t){let n=this.ctx;if(!n||!this.roar||!this.noise||!this.out||n.state!==`running`||(this.roar.gain.setTargetAtTime(Math.min(.5,t*.42),n.currentTime,.25),this.wait-=e*(.4+t*13),this.wait>0||t<.04))return;this.wait=Math.random()*1.6;let r=n.createBufferSource(),i=n.createGain(),a=n.createBiquadFilter(),o=n.currentTime,s=.012+Math.random()*.05;r.buffer=this.noise,r.playbackRate.value=2.5+Math.random()*3,a.type=`bandpass`,a.frequency.value=900+Math.random()*3600,a.Q.value=1.6,i.gain.setValueAtTime(.22+Math.random()*.75,o),i.gain.exponentialRampToValueAtTime(.001,o+s),r.connect(a).connect(i).connect(this.out),r.start(o,Math.random()*1.8,s+.02)}quiet(){this.ctx&&this.roar&&this.roar.gain.setTargetAtTime(0,this.ctx.currentTime,.1)}},T3=document.getElementById(`app`),E3=new w3,e6=`hoa-vang.nguoi-nhan`,t6={get:()=>{try{return localStorage.getItem(e6)??``}catch{return``}},set:e=>{try{e?localStorage.setItem(e6,e):localStorage.removeItem(e6)}catch{}}},n6=G(`canvas`,{id:`cv`,"aria-label":`Bộ lễ bày trên chiếu`}),r6=G(`canvas`,{id:`arcv`}),i6=G(`video`,{id:`nen`,muted:!0,playsInline:!0,autoplay:!0});i6.setAttribute(`playsinline`,``);var a6=`chon`,Q=null,$=null,o6=null,s6=null,c6=null,l6=`do`,u6=1,d6=!1,f6=!1,p6={bo:null,kieu:``,mon:[],ten:t6.get(),cho:`thung`},m6=[0,1,2].map(()=>G(`span.do-nhan`)),h6=G(`div.do`,{"aria-hidden":`true`},m6),g6=G(`p.hud-ten`),_6=G(`button.tron`,{type:`button`,"aria-label":`Quay lại`,onclick:function(){a6===`bay`?history.state?history.back():(history.replaceState({},``,location.pathname+location.search),ob()):(c8(),fb(),ub())}},w_(`lui`)),v6=G(`button.tron`,{type:`button`,"aria-label":`Tắt tiếng lửa`,onclick:()=>{let e=E3.toggle();v6.replaceChildren(w_(e?`loa`:`tat`)),v6.setAttribute(`aria-label`,e?`Tắt tiếng lửa`:`Bật tiếng lửa`)}},w_(`loa`)),y6=G(`button.tron`,{type:`button`,"aria-label":`Dời chỗ và chỉnh cỡ`,onclick:()=>l8()},w_(`doi`)),b6=function(e){let t=G(`h2`),n=G(`p.mo`),r=G(`div.doan`,{role:`group`,"aria-label":`Kiểu bộ lễ`}),i=G(`p.so`),a=G(`section.bang`,{"aria-label":`Bộ lễ`},G(`div.bang-chu`,null,t,n),r,i,G(`div.nut-hang`,null,G(`button.chinh`,{type:`button`,onclick:()=>e.ar()},`Bày ra phòng bạn`),G(`button.phu`,{type:`button`,onclick:()=>e.hoa()},`Hóa tại đây`)),G(`button.chu.sua`,{type:`button`,onclick:()=>s()},`Thêm bớt món, đổi màu, chỗ hóa`)),o;function s(){let t=G(`div.mon-ds`),n=G(`div`),r=G(`div.doan`,{role:`group`,"aria-label":`Chỗ hóa`}),i=G(`p.ghi`),a=G(`p.ghi`),s=t=>{T2(t)>24?E_(`Mỗi lần bày tối đa 24 món để máy chạy mượt.`):(e.mon(t),l())},c=(e,t)=>{let n=i2(e.id),r=e=>s(e<=0?o.mon.filter((e,n)=>n!==t):o.mon.map((n,r)=>r===t?{...n,n:e}:n));return G(`div.mon`,null,G(`img`,{src:E2(e.id,e.mau),alt:``,width:56,height:56}),G(`div.mon-chu`,null,G(`b`,null,n.ten),G(`span`,null,c2(e.id)),n.mau&&n.mau.length>1?G(`label.mau`,null,G(`i`,{style:`background:#${e2[e.mau??n.mau[0]].hex.toString(16).padStart(6,`0`)}`}),G(`select`,{"aria-label":`Màu ${n.ten}`,onchange:e=>s(o.mon.map((n,r)=>r===t?{...n,mau:e.target.value}:n))},n.mau.map(t=>G(`option`,{value:t,selected:t===(e.mau??n.mau[0])},e2[t].ten)))):null),G(`div.buoc`,null,G(`button.tron.nhat`,{type:`button`,"aria-label":`Bớt ${n.ten}`,onclick:()=>r(e.n-1)},w_(`tru`)),G(`output`,null,e.n),G(`button.tron.nhat`,{type:`button`,"aria-label":`Thêm ${n.ten}`,onclick:()=>r(e.n+1)},w_(`cong`))))},l=()=>{t.replaceChildren(...o.mon.filter(e=>e.id!==`soten`).map(e=>c(e,o.mon.indexOf(e)))),t.childElementCount||t.append(G(`p.ghi`,null,`Chưa có món nào. Chọn trong kho bên dưới.`));let n=w2(o.mon,o.cho);a.textContent=`${T2(o.mon)} món, cần chỗ trống khoảng ${n1(n.need.w)} × ${n1(n.need.d)} m.`;let s=o.mon.filter(e=>!b2(e.id,`thung`)).map(e=>i2(e.id).ten.toLowerCase());r.replaceChildren(...[`thung`,`bon`].map(t=>G(`button`,{type:`button`,"aria-pressed":String(o.cho===t),disabled:t===`thung`&&s.length>0,onclick:()=>{e.cho(t),l()}},G(`b`,null,h2[t].ten),G(`span`,null,h2[t].mo)))),i.textContent=s.length?`Phải dùng bồn gạch vì ${[...new Set(s)].join(`, `)} không lọt miệng thùng.`:`Mọi món đều lọt miệng thùng.`};n.append(...e4.map(e=>G(`section.kho`,null,G(`h4`,null,e),G(`div.kho-luoi`,null,Object.keys(r2).filter(t=>i2(t).nhom===e&&t!==`soten`).map(e=>G(`button`,{type:`button`,title:i2(e).ghiChu,onclick:()=>{let t=o.mon.findIndex(t=>t.id===e&&(t.mau??a2(e))===a2(e));s(t>=0?o.mon.map((e,n)=>n===t?{...e,n:e.n+1}:e):[...o.mon,{id:e,mau:a2(e),n:1}]),E_(`Đã thêm ${i2(e).ten.toLowerCase()}`,1400)}},G(`img`,{src:E2(e),alt:``,width:72,height:72,loading:`lazy`}),G(`span`,null,i2(e).ten)))))));let u=G(`input`,{type:`text`,maxLength:40,value:o.ten,placeholder:`Ví dụ: Cụ Nguyễn Văn An`,autocomplete:`off`,onchange:t=>{e.ten(t.target.value.trim()),l()}});l(),e1(`Sửa bộ lễ`,[a,t,G(`section.muc`,null,G(`h3`,null,`Chỗ hóa`),r,i),G(`section.muc`,null,G(`h3`,null,`Người nhận`),G(`label.ten`,null,u),G(`p.ghi`,null,`Có tên thì bày thêm một tờ ghi tên. Tên chỉ lưu trên máy này.`)),G(`section.muc`,null,G(`h3`,null,`Kho vàng mã`),n)],`cao`)}return{el:a,update(s){o=s;let c=s.bo?.bienThe.find(e=>e.id===s.kieu),l=w2(s.mon,s.cho);t.textContent=s.bo?.ten??`Bộ tự chọn`,n.textContent=c?.mo||s.bo?.mo||`Mở phần bên dưới để thêm món vào chiếu.`,r.hidden=!s.bo||s.bo.bienThe.length<2,r.replaceChildren(...(s.bo?.bienThe??[]).map(t=>G(`button`,{type:`button`,"aria-pressed":String(t.id===s.kieu),onclick:()=>e.kieu(t.id)},t.ten))),i.textContent=`${T2(s.mon)} món · chỗ trống ${n1(l.need.w)} × ${n1(l.need.d)} m · ${h2[s.cho].ngan}`;for(let e of a.querySelectorAll(`.nut-hang button`))e.disabled=s.mon.length===0}}}({kieu:e=>{p6.kieu=e,p6.bo&&lb(S1(p6.bo,e))},mon:e=>lb(e),ten:e=>{p6.ten=e,t6.set(e),lb(p6.mon.filter(e=>e.id!==`soten`))},cho:e=>{p6.cho=e,ub()},ar:r8,hoa:()=>{E3.unlock(),d8()}}),x6=G(`p.tin`,{role:`status`}),S6=G(`div.nut-hang`),C6=G(`div.thanh`,null,x6,S6),w6=G(`i`),T6=G(`div.tien-trinh`,{"aria-hidden":`true`},w6),E6=G(`div.huong`,{hidden:!0},G(`div.dt`,{"aria-hidden":`true`},G(`i`)),G(`p`,null,`Chĩa điện thoại xuống sàn, rồi đưa ra xa và lại gần vài lần để máy đo đúng cỡ.`),G(`button.chu.sang`,{type:`button`,onclick:()=>{o6?.stop(),o6=null,E6.hidden=!0,i8(`responsive`),E_(`Đã bỏ bước đo: cỡ chỉ gần đúng. Nếu thấy lệch, chỉnh bằng thanh tỷ lệ.`,6e3)}},`Bỏ qua bước đo`),G(`button.chu.sang`,{type:`button`,onclick:()=>{o6?.stop(),o6=null,o8(`Chế độ con quay.`)}},`Đứng yên, chỉ dùng con quay`)),eb=G(`p.credit`,{hidden:!0},`Bám sàn: 8th Wall Engine © 2026 Niantic Spatial, Inc. `,G(`a`,{href:`https://github.com/8thwall/engine/blob/main/LICENSE`,target:`_blank`,rel:`noopener`},`Giấy phép`)),tb=G(`div.san`,{hidden:!0},i6,n6,r6,h6,G(`div.hud`,null,_6,g6,G(`span.gian`),y6,v6),E6,b6.el,C6,eb),nb=p2(ab);T3.append(nb,tb);function rb(){if($)return!0;if(f6)return!1;try{return Q=new e3,$=new a3(n6,Q),Q.setYard(!0),Q.onProgress=()=>{a6===`hoa`&&f8()},Q.onAllDone=()=>{a6===`hoa`&&p8()},$.onTap=(e,t)=>pb($.hit(e,t)),$.onFrame=_b,$.onDrag=e=>{a6===`dat`&&(Cb+=e*.008)},$.onPinch=e=>{a6===`dat`&&n8(u6*e)},n6.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),E_(`Máy vừa giải phóng bộ nhớ hình. Tải lại trang để xem tiếp.`,9e3)}),!0}catch(e){return console.warn(e),f6=!0,$=Q=null,tb.classList.add(`khong-gl`),!1}}function ib(e){a6=e,tb.dataset.man=e,nb.hidden=e!==`chon`,tb.hidden=e===`chon`,document.documentElement.classList.toggle(`khoa`,e!==`chon`),b6.el.hidden=e!==`bay`,C6.hidden=e===`bay`||e===`chon`,y6.hidden=e!==`hoa`||!o6&&!s6,v6.hidden=e!==`hoa`,g6.hidden=e===`bay`,e!==`dat`&&(E6.hidden=!0)}function ab(e){location.hash!==`#/${e}`&&history.pushState({},``,`#/${e}`),ob()}function ob(){let e=decodeURIComponent(location.hash.replace(/^#\/?/,``));if(!e){c8(),$?.stop(),E3.quiet(),nb.replaceWith(nb=p2(ab)),ib(`chon`),scrollTo(0,sb);return}let t=y1.find(t=>t.id===e)??null;!t&&e!==`tu-chon`?(history.replaceState({},``,location.pathname+location.search),ob()):(a6===`chon`&&(sb=scrollY),p6.bo=t,p6.kieu=t?.bienThe[0].id??``,p6.mon=[],rb(),fb(),lb(t?S1(t,p6.kieu):[{id:`vang`,n:1},{id:`tien`,n:1}]))}var sb=0;addEventListener(`popstate`,ob);var cb=e=>{let t=e.filter(e=>e.id!==`soten`);return p6.ten&&(!p6.bo||p6.bo.ten_nhan)?[...t,{id:`soten`,n:1}]:t};function lb(e){p6.mon=cb(e),p6.cho=x2(p6.mon),ub()}function ub(){b6.update(p6),g6.textContent=p6.bo?.ten??`Bộ tự chọn`,g6.hidden=a6===`bay`,!Q||!$?n6.style.backgroundImage=p6.bo?`url(${d2(p6.bo.id,p6.kieu)})`:``:(Q.set(p6.mon,p6.cho,p6.ten),Q.setDusk(0),db(),$.frame(),$.wake(1500))}function db(){if(!$)return;let e=a6===`bay`?b6.el:C6,t=innerHeight||1,n=innerWidth>860;$.safe={top:n?.1:.09,bottom:n?.08:Math.min(.55,(e.offsetHeight+12)/t),side:a6===`hoa`&&!n?-.05:.035}}function fb(){ib(`bay`),Q?.setYard(!0),$?.start(),$&&($.lock=!1,requestAnimationFrame(()=>{db(),$?.resize(),$?.frame(!0)}))}function pb(e){if(Q){if(a6===`bay`){let t=Q.labelPoints()?.of;Q.select(e&&e!==t?e:null),g6.hidden=!(e&&e!==t),e&&(g6.textContent=`${i2(e.id).ten}: ${c2(e.id)}`),$?.wake()}else if(a6===`hoa`&&e){if(i2(e.id).dot===!1){E_(e.id===`mia`?`Mía làm gậy và đòn gánh cho ông bà, chỉ hơ qua lửa chứ không đốt.`:`Gạo muối để rải khi hóa xong, không đốt.`);return}Q.burn(e)}}}var mb=new B;function hb(e){let t=a6===`bay`?Q?.labelPoints():null;if(h6.hidden=!t,!t)return;let[n,r,i]=i2(t.of.id).size,a=[n,i,r];t.at.forEach((t,n)=>{mb.copy(t).project(e),m6[n].textContent=`${s2(a[n])} cm`,m6[n].style.transform=`translate(${(mb.x+1)/2*innerWidth}px,${(1-mb.y)/2*innerHeight}px) translate(-50%,-50%)`})}var gb=0;function _b(e){if(Q&&$){if(s6)s6.step($.cam),a6===`dat`&&Eb($.cam);else{let t=a6===`hoa`?.78:0;Math.abs(t-gb)>.002&&(gb+=(t-gb)*(1-Math.exp(-e*1.8)),Q.setDusk(gb),tb.style.setProperty(`--toi`,gb.toFixed(3)),$.wake(400))}hb($.cam),E3.tick(e,Q.heat)}}var vb=new v_,yb=new uo(new B(0,1,0),0),bb=new B,xb=new B,Sb=new B,Cb=0,wb=0,Tb=!0;function Eb(e){if(!Q?.layout||(vb.setFromCamera(new F(0,-.28),e),e.getWorldDirection(xb),xb.y=0,xb.lengthSq()<1e-4))return;xb.normalize();let t=1.1;vb.ray.direction.y<-.05&&vb.ray.intersectPlane(yb,bb)&&(t=Math.hypot(bb.x-e.position.x,bb.z-e.position.z)),t=Math.min(3.2,Math.max(.75,t)),bb.copy(e.position).addScaledVector(xb,t+Q.layout.need.d*u6/2),bb.y=0;let n=Math.atan2(-xb.x,-xb.z);Tb&&=(Sb.copy(bb),wb=n,!1),Sb.lerp(bb,.16);let r=n-wb;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;wb+=r*.16,Q.root.position.copy(Sb),Q.root.rotation.y=wb+Cb,Q.root.scale.setScalar(u6),Q.shadowsDirty=!0}var e8=G(`input`,{type:`range`,min:`40`,max:`120`,step:`5`,value:`100`,"aria-label":`Tỷ lệ`,oninput:()=>{n8(e8.value/100)}}),t8=G(`output`,null,`100%`);function n8(e){u6=Math.min(1.2,Math.max(.4,e)),Math.abs(u6-1)<.03&&(u6=1),e8.value=String(Math.round(u6*100)),t8.textContent=u6===1?`đúng cỡ thật`:`${Math.round(u6*100)}%`,Q?.root.scale.setScalar(u6),Q&&(Q.shadowsDirty=!0),a6===`dat`&&u8()}function r8(e=!1){d6||!rb()?f6&&E_(`Trình duyệt này chưa bật được đồ họa 3D (WebGL).`):e===!0||b3()?C3({san:()=>void i8(),xoay:()=>{ib(`dat`),o8(`Chế độ con quay.`)},cham:()=>E3.unlock()},e===!0):i8()}async function i8(e=`absolute`){if(d6||!rb()||!Q||!$){f6&&E_(`Trình duyệt này chưa bật được đồ họa 3D (WebGL).`);return}d6=!0;let t=x3();E3.unlock(),Q.select(null),g6.textContent=p6.bo?.ten??`Bộ tự chọn`,ib(`dat`),x6.textContent=`Đang tải bộ bám sàn, khoảng 6 MB ở lần đầu…`,S6.replaceChildren(),Cb=0,Tb=!0;let n=await t;if(a6!==`dat`)d6=!1;else if(n===`tu-choi`)d6=!1,c8(),fb(),ub(),r8(!0);else{try{$.stop(),Q.setYard(!1),Q.setDusk(0),gb=0,tb.style.setProperty(`--toi`,`0`),l6=`do`,Q.root.visible=!1;let t=Q;tb.classList.add(`ar`),n6.hidden=!0,r6.hidden=!1,o6=await u3({canvas:r6,scene:t.scene,tyLe:e,onStart:()=>{eb.hidden=!1,t.shadowsDirty=!0},onTrack:e=>{l6=e,E6.hidden=a6!==`dat`||e!==`do`,a6===`dat`?u8():e===`yeu`&&E_(`Máy đang mất dấu sàn. Chĩa vào chỗ sáng, nhiều chi tiết.`)},onFrame:(e,n)=>{a6===`dat`&&(t.root.visible=l6!==`do`,l6!==`do`&&Eb(n)),t.tick(e),E3.tick(e,t.heat)},onFail:(e,t)=>{o6=null,a8(e,t)}}),a6===`dat`?(s8(o6.cam),u8()):c8()}catch(e){console.warn(e),o6=null,a6===`dat`&&await a8(`Không tải được bộ bám sàn.`,!1)}d6=!1}}async function a8(e,t){eb.hidden=!0,E6.hidden=!0,r6.hidden=!0,n6.hidden=!1,Q&&$&&a6!==`chon`&&a6!==`bay`&&(t?(E_(e,7e3),c8(),fb(),ub()):await o8(e))}async function o8(e){if(Q&&$){eb.hidden=!0,E6.hidden=!0,r6.hidden=!0,n6.hidden=!1,Q.select(null),Q.setDusk(0),gb=0,tb.style.setProperty(`--toi`,`0`);try{s6=await _3(i6),Q.root.visible=!0,Q.setYard(!1),i6.hidden=!1,$.lock=!0,$.resize(),$.start(),l6=`tot`,Tb=!0,ib(`dat`),u8(),E_(`${e} Bạn đứng yên và xoay điện thoại để ngắm, đừng bước đi.`,6e3);let t=s6;setTimeout(()=>{s6===t&&!t.co()&&E_(`Chưa nhận được tín hiệu con quay, nên hình chưa xoay theo máy. Đóng hẳn trình duyệt, mở lại trang rồi chọn Cho phép.`,9e3)},2500)}catch{E_(`${e} Camera chưa mở được, nên bộ lễ hiện ở chế độ xem 3D.`,7e3),c8(),fb(),ub()}}}function s8(e){c6?.(),c6=r3(r6,{tap:(t,n)=>{a6===`hoa`&&Q&&(vb.setFromCamera(new F(t/innerWidth*2-1,1-n/innerHeight*2),e),pb(Q.pick(vb)))},drag:e=>{a6===`dat`&&(Cb+=e*.008)},pinch:e=>{a6===`dat`&&n8(u6*e)}})}function c8(){c6?.(),c6=null,o6?.stop(),o6=null,s6?.stop(),s6=null,i6.hidden=!0,r6.hidden=!0,n6.hidden=!1,eb.hidden=!0,E6.hidden=!0,tb.classList.remove(`ar`),u6=1,e8.value=`100`,t8.textContent=`đúng cỡ thật`,$&&($.lock=!1,$.cam.fov=40),Q&&(Q.root.visible=!0,Q.root.position.set(0,0,0),Q.root.rotation.set(0,0,0),Q.root.scale.setScalar(1),Q.shadowsDirty=!0)}function l8(){Q&&(Q.pause(),Tb=!0,Cb=0,ib(`dat`),u8())}function u8(){let e=Q?.layout;if(!e||a6!==`dat`||!(o6||s6))return;let t=l6!==`do`;x6.textContent=t?l6===`yeu`?`Máy chưa chắc mặt sàn. Lia chậm qua chỗ sáng, nhiều chi tiết.`:`Chĩa vào chỗ trống khoảng ${n1(e.need.w*u6)} × ${n1(e.need.d*u6)} m. Kéo ngang để xoay.`:`Đang đo sàn…`,S6.contains(e8)||S6.replaceChildren(G(`label.ty-le`,null,G(`span`,null,`Tỷ lệ`),e8,t8),G(`button.chinh`,{type:`button`,onclick:()=>{d8(),Q&&(Q.shadowsDirty=!0)}},`Đặt ở đây`)),S6.querySelector(`.chinh`).disabled=!t}function d8(){if(!Q||!$){E_(`Trình duyệt này chưa bật được đồ họa 3D (WebGL).`);return}Q.select(null),g6.textContent=p6.bo?.ten??`Bộ tự chọn`,ib(`hoa`),!o6&&!s6&&(Q.setYard(!0),$.start());let e=Q.progress;e.tong>0&&e.daHoa===e.tong?p8():f8(),requestAnimationFrame(()=>{db(),!o6&&!s6&&$?.frame()})}function f8(){if(!Q||a6!==`hoa`)return;let e=Q.progress;if(e.tong>0&&e.daHoa===e.tong)return;let t=Q.running,n=e.daHoa+e.dangChay===0;x6.textContent=n?`Chạm vào một món để hóa riêng. ${p6.bo?.nhac??``}`:e.daHoa?`Đã hóa ${e.daHoa} trên ${e.tong} món`:`Đang hóa món đầu tiên`,w6.style.transform=`scaleX(${e.tong?e.daHoa/e.tong:0})`,S6.replaceChildren(T6,G(`button.chinh`,{type:`button`,onclick:()=>{E3.unlock(),Q.running?Q.pause():Q.burnAll(),f8(),$?.wake()}},w_(`lua`),t?`Tạm dừng`:n?`Hóa lần lượt`:`Hóa tiếp`)),T6.hidden=n}function p8(){if(!Q||a6!==`hoa`)return;let e=p6.bo?.ket??`ruou`;x6.textContent=e===`gao`?`Lễ đã hóa xong. Rải gạo muối ra sân để kết lễ.`:`Lễ đã hóa xong. Vẩy chút rượu lên tro để kết lễ.`;let t=[G(`button.phu`,{type:`button`,onclick:()=>{ub(),o6||s6?l8():d8()}},`Bày lại`),G(`button.phu`,{type:`button`,onclick:()=>{c8(),history.pushState({},``,location.pathname+location.search),ob()}},`Chọn bộ khác`)];S6.replaceChildren(G(`button.chinh`,{type:`button`,onclick:()=>{Q.finish(e),$?.wake(6e3),x6.textContent=p6.ten&&(!p6.bo||p6.bo.ten_nhan)?`Lễ gửi ${p6.ten} đã trọn.`:`Lễ đã trọn.`,S6.replaceChildren(...t)}},e===`gao`?`Rải gạo muối`:`Vẩy rượu`))}addEventListener(`resize`,()=>{db(),$?.resize()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(E3.quiet(),$?.stop()):a6!==`chon`&&!o6&&$?.start()}),r6.hidden=i6.hidden=!0,Promise.race([document.fonts?.load(`800 40px "Phudu Variable"`,`NGỰA CHẠY Phúc Lộc`)??0,new Promise(e=>setTimeout(e,2500))]).then(()=>{document.documentElement.classList.add(`san-sang`),ob()}),new URLSearchParams(location.search).has(`kiem-tra`)&&Object.assign(window,{hv:{get stage(){return Q},get view(){return $},choice:p6}});