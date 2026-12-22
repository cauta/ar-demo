/**
 * Chất liệu giấy biết cháy. Dựa trên MeshStandardMaterial, thêm bốn trạng thái theo trường cháy aField:
 * giấy nguyên -> ngả nâu -> viền than hồng -> tàn đen mỏng còn lấm tấm lửa -> mất hẳn.
 */
import * as THREE from 'three';
import type { MatSpec } from '../models/geo.ts';

export interface BurnUniforms {
  /** 0 = nguyên vẹn, 1 = cháy hết */
  uBurn: { value: number };
  uTime: { value: number };
  /** Cỡ món (mét), để nếp co và độ mịn của tro đúng tỷ lệ */
  uSize: { value: number };
  /** Hơi nóng hắt lên mặt giấy trước khi bén lửa */
  uGlow: { value: number };
}
export const burnUniforms = (size = 0.4): BurnUniforms => ({ uBurn: { value: 0 }, uTime: { value: 0 }, uSize: { value: size }, uGlow: { value: 0 } });
/** Trường cháy của khung tre lùi lại 0.5, nên ngưỡng phải quét tới 1.5 cộng phần tàn. */
export const FRONT = (burn: number) => -0.12 + burn * 2.0;
/** Khung cháy yếu dần nên cả món sụp xuống; ngọn lửa phải sụp theo. */
export const SLUMP = (burn: number) => { const t = Math.min(1, Math.max(0, (burn - 0.28) / 0.64)); return 1 - 0.8 * t * t * (3 - 2 * t); };

const NOISE = /* glsl */ `
float bh(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float bn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;

export function paperMaterial(spec: MatSpec, u: BurnUniforms): THREE.MeshStandardMaterial {
  const foil = spec.kind === 'foil' ? 1 : (spec.metal ?? 0);
  const m = new THREE.MeshStandardMaterial({
    vertexColors: true, side: THREE.DoubleSide, map: spec.map ?? null,
    roughness: spec.rough ?? 0.85, metalness: Math.min(0.55, foil * 0.5),
  });
  const own = { uFoil: { value: foil } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, own);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aField;uniform float uBurn,uTime,uSize;varying float vField;varying vec3 vPos;${NOISE}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vField=aField;vPos=position/uSize;
{float F=-.12+uBurn*2.;float ch=smoothstep(.2,-.12,aField-F)*step(.0005,uBurn);
vec3 q=position/uSize*9.;vec3 j=vec3(bn(q),bn(q+7.3),bn(q+15.1))-.5;
transformed+=(j*vec3(1.2,.7,1.2)-objectNormal*.35)*ch*uSize*.075;
transformed.y-=ch*ch*uSize*(.03+.16*smoothstep(0.,1.,uBurn)*position.y/uSize);
transformed.xz*=1.-.10*ch;transformed.y*=1.-.80*smoothstep(.28,.92,uBurn);transformed.xz*=1.+.10*smoothstep(.4,.9,uBurn);}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uBurn,uTime,uGlow,uFoil;varying float vField;varying vec3 vPos;float bE,bChar,bAsh;${NOISE}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
bE=9.;bChar=0.;bAsh=0.;
if(uBurn>.0005){float F=-.12+uBurn*2.;float hi=bn(vPos*26.)*.6+bn(vPos*70.)*.4;
bE=vField+(hi-.5)*.13-F;
if(bE<0.){float hole=smoothstep(0.,-.30,bE);if(hi<hole*1.02+.05)discard;bAsh=1.;}
bChar=1.-smoothstep(.0,.17,bE);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.22),smoothstep(.34,.10,bE));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.014,.012),bChar);
if(bAsh>.5)diffuseColor.rgb=mix(vec3(.014,.012,.011),vec3(.17,.16,.155),smoothstep(-.05,-.28,bE)*hi);}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
metalnessFactor*=1.-bChar;`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
// lửa ở sát món đồ: chặn trên để màu giấy không cháy thành trắng
reflectedLight.directDiffuse=min(reflectedLight.directDiffuse,diffuseColor.rgb*vec3(1.02,.92,.80));reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.35));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ // ánh trang kim: phản chiếu bầu trời giả, không cần bản đồ môi trường
vec3 vd=normalize(vViewPosition);vec3 rd=reflect(-vd,normal);
float sky=smoothstep(-.35,.75,rd.y);float box=smoothstep(.62,.9,rd.y+rd.x*.25)*.9+smoothstep(.8,.97,rd.x*.8+rd.y*.35)*.6;
vec3 envc=mix(vec3(.10,.07,.05),vec3(1.,.93,.80),sky)*.62+box;
totalEmissiveRadiance+=diffuseColor.rgb*envc*uFoil*.72*(1.-bChar)*(1.-bAsh);
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.42,.12)*uGlow*.22*(1.-bAsh);
if(uBurn>.0005){float fl=.75+.25*sin(uTime*9.+vPos.x*31.+vPos.y*23.);
float edge=smoothstep(.055,.0,abs(bE+.004));
totalEmissiveRadiance+=mix(vec3(1.,.10,.01),vec3(1.,.42,.06),smoothstep(.03,.0,abs(bE)))*edge*1.7*fl;
if(bAsh>.5){float cr=bn(vPos*34.+vec3(0.,uTime*.35,0.));totalEmissiveRadiance+=vec3(1.,.18,.02)*smoothstep(.70,.9,cr)*1.4*smoothstep(-.3,-.02,bE)*fl;}}}`);
  };
  m.customProgramCacheKey = () => 'giay-chay-1';
  return m;
}
