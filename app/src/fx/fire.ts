/** Lửa, khói, tàn lửa, tàn giấy. Mỗi loại là một lượt vẽ gộp (instancing). */
import * as THREE from 'three';
import { noiseTex } from './noise.ts';

interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; life: number; size: number; seed: number; k: number }
const HEAD = /* glsl */ `
attribute vec3 iPos;attribute vec4 iDat;varying vec2 vUv2;varying float vAge,vSeed,vK;
void axes(out vec3 r,out vec3 u){r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);}`;
const V = (body: string) => `${HEAD}
void main(){vUv2=uv;vAge=iDat.y;vSeed=iDat.z;vK=iDat.w;float sc=length(modelMatrix[0].xyz);float s=iDat.x*sc;vec3 c=(modelMatrix*vec4(iPos,1.)).xyz;vec3 r,u;axes(r,u);
${body}
gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}`;

class Sprites {
  readonly mesh: THREE.Mesh;
  readonly u: Record<string, { value: unknown }>;
  live: P[] = [];
  private pos: THREE.InstancedBufferAttribute; private dat: THREE.InstancedBufferAttribute; private geo: THREE.InstancedBufferGeometry;
  readonly max: number;
  constructor(max: number, order: number, vert: string, frag: string, premul = true) {
    this.max = max;
    const g = this.geo = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    this.pos = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); this.dat = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.pos.setUsage(THREE.DynamicDrawUsage); this.dat.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iPos', this.pos); g.setAttribute('iDat', this.dat); g.instanceCount = 0;
    this.u = { uN: { value: noiseTex() }, uT: { value: 0 }, uLit: { value: 1 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u as Record<string, THREE.IUniform>, vertexShader: vert, fragmentShader: `uniform sampler2D uN;uniform float uT,uLit;varying vec2 vUv2;varying float vAge,vSeed,vK;\n${frag}`, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    if (premul) { m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneMinusSrcAlphaFactor; }
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = order; this.mesh.visible = false;
  }
  add(p: P) { if (this.live.length >= this.max) this.live.shift(); this.live.push(p); }
  step(dt: number, t: number, f: (p: P, dt: number, t: number) => void) {
    this.u.uT.value = t; let n = 0; const L = this.live, a = this.pos.array as Float32Array, d = this.dat.array as Float32Array;
    for (const p of L) { p.age += dt; if (p.age >= p.life) continue; f(p, dt, t); L[n] = p; a[n * 3] = p.x; a[n * 3 + 1] = p.y; a[n * 3 + 2] = p.z; d[n * 4] = p.size; d[n * 4 + 1] = p.age / p.life; d[n * 4 + 2] = p.seed; d[n * 4 + 3] = p.k; n++; }
    L.length = n; this.geo.instanceCount = n; this.mesh.visible = n > 0; if (n) { this.pos.needsUpdate = true; this.dat.needsUpdate = true; }
  }
  dispose() { this.geo.dispose(); (this.mesh.material as THREE.Material).dispose(); }
}

const FLAME = /* glsl */ `
void main(){vec2 p=vUv2;float s=vSeed*7.13;
float n=texture2D(uN,vec2(p.x*.42+s,p.y*.34-uT*.62-s)).r-.5;float m=texture2D(uN,vec2(p.x*.95-s,p.y*.72-uT*1.15+s)).g-.5;
float x=(p.x-.5)*2.+(n*1.5+m*.7)*p.y*1.05;float y=p.y+m*.22;
float w=.60*pow(max(0.,1.-y),.72)*smoothstep(-.03,.16,p.y)+.015;
float b=1.-smoothstep(w*.18,w,abs(x));b*=smoothstep(-.02,.34,p.y+m*.25)*smoothstep(1.,.8,p.y);
float die=smoothstep(.45,1.,vAge);b=smoothstep(die*.75,die*.75+.55,b*(.82+m*.9));b*=smoothstep(0.,.14,vAge);
float hot=b*(1.12-p.y*.72)*(1.-die*.55);
vec3 c=mix(vec3(.62,.05,.0),vec3(1.,.36,.03),smoothstep(.05,.42,hot));c=mix(c,vec3(1.,.62,.13),smoothstep(.40,.76,hot));c=mix(c,vec3(1.,.90,.56),smoothstep(.80,1.12,hot));
float a=b*vK;gl_FragColor=vec4(c*a,a*mix(.42,.74,smoothstep(.2,.9,hot)));if(a<.004)discard;}`;
const SMOKE = /* glsl */ `
void main(){vec2 q=vUv2-.5;float r=length(q)*2.;float n=texture2D(uN,vUv2*.42+vec2(vSeed*3.1,vSeed*5.7-uT*.035)).b;float n2=texture2D(uN,vUv2*.9-vec2(vSeed,uT*.06)).r;
float a=smoothstep(1.,.15,r+(.5-n)*1.1)*(.35+.9*n2)*vK*smoothstep(0.,.18,vAge)*smoothstep(1.,.35,vAge);
vec3 c=mix(vec3(.22,.20,.19),vec3(.60,.58,.56),clamp(vAge*1.5+n2*.3-.1,0.,1.))*uLit;gl_FragColor=vec4(c*a,a);if(a<.003)discard;}`;
const SPARK = /* glsl */ `
void main(){float r=length(vUv2-.5)*2.;float a=smoothstep(1.,.0,r);a=a*a*(1.-vAge*vAge)*(.7+.3*sin(uT*31.+vSeed*50.));vec3 c=mix(vec3(1.,.85,.45),vec3(1.,.28,.04),vAge);gl_FragColor=vec4(c*a*1.5,a*.25);if(a<.01)discard;}`;
const FLAKE = /* glsl */ `
void main(){vec2 q=vUv2-.5;float n=texture2D(uN,vUv2*.55+vSeed*9.7).a;float e=.46-length(q*vec2(1.,1.35))-(n-.5)*.62;if(e<0.)discard;
float ember=smoothstep(.09,.0,e)*smoothstep(.55,.05,vAge)*(.6+.4*sin(uT*17.+vSeed*60.));vec3 c=mix(vec3(.05,.045,.04),vec3(.30,.29,.28),vAge*n)*uLit+vec3(1.,.30,.04)*ember*1.3;float a=smoothstep(1.,.8,vAge);gl_FragColor=vec4(c*a,a);}`;

const R = Math.random;
export class Fire {
  readonly group = new THREE.Group();
  private fl = new Sprites(96, 12, V('vec3 up=normalize(mix(vec3(0.,1.,0.),u,.35));float g=.75+.45*vAge;c+=r*position.x*s*.92*g+up*(position.y+.36)*s*1.55*g;'), FLAME);
  private sm = new Sprites(20, 11, V('float a=vSeed*6.28+vAge*.7;vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy;c+=(r*q.x+u*q.y)*s*(.55+1.15*vAge);'), SMOKE);
  private sp = new Sprites(70, 13, V('c+=(r*position.x+u*position.y)*s;'), SPARK);
  private fk = new Sprites(46, 12, V('float a=vSeed*40.+uT*(2.+vSeed*3.);float b=vSeed*70.+uT*(3.1-vSeed*2.);vec3 e1=normalize(r*cos(a)+u*sin(a)*.6+cross(r,u)*sin(b)*.6);vec3 e2=normalize(cross(e1,vec3(sin(b),.4,cos(a))));c+=(e1*position.x+e2*position.y)*s;').replace('attribute vec3 iPos', 'uniform float uT;attribute vec3 iPos'), FLAKE);
  /** gió nhẹ đổi chiều chậm */
  private wx = 0; private wz = 0;
  constructor() { this.group.add(this.sm.mesh, this.fl.mesh, this.sp.mesh, this.fk.mesh); }
  set lit(v: number) { this.sm.u.uLit.value = v; this.fk.u.uLit.value = v; }
  get count() { return this.fl.live.length + this.sm.live.length + this.sp.live.length + this.fk.live.length; }
  flame(x: number, y: number, z: number, size: number, k = 1) { const s = size * (0.72 + R() * 0.55); this.fl.add({ x, y, z, vx: (R() - 0.5) * 0.12, vy: 0.28 + size * (0.9 + R() * 0.7), vz: (R() - 0.5) * 0.12, age: 0, life: 0.5 + R() * 0.45, size: s, seed: R(), k }); }
  smoke(x: number, y: number, z: number, size: number, k = 0.2) { this.sm.add({ x, y, z, vx: (R() - 0.5) * 0.1, vy: 0.42 + R() * 0.22, vz: (R() - 0.5) * 0.1, age: 0, life: 2.6 + R() * 1.6, size: size * (0.8 + R() * 0.5), seed: R(), k }); }
  spark(x: number, y: number, z: number, pow = 1) { this.sp.add({ x, y, z, vx: (R() - 0.5) * 0.7 * pow, vy: (0.7 + R() * 1.2) * pow, vz: (R() - 0.5) * 0.7 * pow, age: 0, life: 0.7 + R() * 1.1, size: 0.007 + R() * 0.008, seed: R(), k: 1 }); }
  flake(x: number, y: number, z: number, size = 0.02) { this.fk.add({ x, y, z, vx: (R() - 0.5) * 0.3, vy: 0.55 + R() * 0.7, vz: (R() - 0.5) * 0.3, age: 0, life: 2.4 + R() * 2.2, size: size * (0.5 + R()), seed: R(), k: 1 }); }
  step(dt: number, t: number) {
    this.wx = Math.sin(t * 0.31) * 0.07 + Math.sin(t * 0.83 + 1) * 0.04; this.wz = Math.cos(t * 0.27 + 2) * 0.05; const { wx, wz } = this;
    this.fl.step(dt, t, (p, d) => { p.x += (p.vx + wx * 0.8) * d; p.y += p.vy * d; p.z += (p.vz + wz * 0.8) * d; p.vx *= 1 - d * 2; p.vz *= 1 - d * 2; });
    this.sm.step(dt, t, (p, d) => { p.x += (p.vx + wx * 1.6) * d; p.y += p.vy * d; p.z += (p.vz + wz * 1.6) * d; p.vy *= 1 - d * 0.18; });
    this.sp.step(dt, t, (p, d, q) => { p.vx += (Math.sin(q * 7 + p.seed * 40) * 1.8 + wx) * d; p.vz += Math.cos(q * 6 + p.seed * 70) * 1.8 * d; p.vy -= 0.55 * d; p.x += p.vx * d; p.y += p.vy * d; p.z += p.vz * d; });
    this.fk.step(dt, t, (p, d, q) => { p.vx += (Math.sin(q * 2.2 + p.seed * 50) * 0.9 + wx * 2) * d; p.vz += (Math.cos(q * 2.6 + p.seed * 80) * 0.9 + wz * 2) * d; p.vy += (-0.13 - p.vy) * d * 0.75; p.vx *= 1 - d * 0.8; p.vz *= 1 - d * 0.8; p.x += p.vx * d; p.y = Math.max(0.004, p.y + p.vy * d); p.z += p.vz * d; });
  }
  clear() { for (const s of [this.fl, this.sm, this.sp, this.fk]) s.live.length = 0; }
  dispose() { for (const s of [this.fl, this.sm, this.sp, this.fk]) s.dispose(); }
}
