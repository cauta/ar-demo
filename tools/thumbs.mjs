// Dựng ảnh thu nhỏ của từng bộ, từng món và biểu tượng ứng dụng. Chạy: npm run thumbs
import { makeRenderer, makeCanvas, snapshot } from './node-gl.mjs';
import * as THREE from 'three';
import { writeFileSync, mkdirSync } from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';

const { env } = await import('../app/src/models/paint.ts'); env.canvas = makeCanvas;
const { Stage, modelOf } = await import('../app/src/scene/stage.ts');
const { SETS, monCua } = await import('../app/src/data/sets.ts');
const { ITEMS, mauMacDinh } = await import('../app/src/data/items.ts');
const { chooseVessel } = await import('../app/src/scene/layout.ts');
const { framePose, applyPose } = await import('../app/src/scene/frame.ts');
const { paperMaterial, burnUniforms } = await import('../app/src/fx/material.ts');
const OUT = new URL('../app/public/img/', import.meta.url); mkdirSync(OUT, { recursive: true });
const what = process.argv[2] ?? 'all', SS = 2;
const setup = (w, h) => { const { r, gl } = makeRenderer(w * SS, h * SS); r.toneMapping = THREE.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setClearColor(0, 0); return { shot: () => snapshot(gl, w * SS, h * SS, SS), r }; };
/** WebGL trả màu đã nhân alpha; chia lại trước khi lưu. */
const straight = (c) => { const g = c.getContext('2d'); return g && c; };
const save = (n, c, q = 82) => writeFileSync(new URL(n, OUT), straight(c).toBuffer('image/webp', q));

if (what === 'all' || what === 'bo') {
  const W = 720, H = 460, { r, shot } = setup(W, H), st = new Stage(); st.setYard(false);
  for (const b of SETS) for (const v of b.bienThe) {
    st.set(monCua(b, v.id), chooseVessel(monCua(b, v.id)), 'Người nhận'); st.tick(0.001);
    const cam = new THREE.PerspectiveCamera(26, W / H, 0.05, 40); applyPose(cam, framePose(cam, st.layout, st.vesselId, { top: 0.03, bottom: 0.03, side: 0.03 }, 0.42, 0.5, 0.02)); r.clear(); r.render(st.scene, cam); save(`bo-${b.id}-${v.id}.webp`, shot());
  }
}
if (what === 'all' || what === 'mon') {
  const S = 160, { r, shot } = setup(S, S);
  for (const id of Object.keys(ITEMS)) for (const mau of ITEMS[id].mau ?? [undefined]) {
    const m = modelOf(id, mau, 'Người nhận'), s = new THREE.Scene(), u = burnUniforms(); s.add(new THREE.HemisphereLight(0xfff6e8, 0x8a7462, 1.5)); const d = new THREE.DirectionalLight(0xfff0dc, 2.4); d.position.set(-1, 2, 1.6); s.add(d);
    for (const p of m.parts) s.add(new THREE.Mesh(p.geo, paperMaterial(p.mat, u)));
    const c = new THREE.Vector3(0, m.size.y / 2, 0), R = m.size.length() / 2, cam = new THREE.PerspectiveCamera(24, 1, 0.01, 30), a = id === 'mia' ? 0.5 : 0.55, e = 0.36; cam.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(R / Math.sin(0.209) * 0.93).add(c); cam.lookAt(c); r.clear(); r.render(s, cam); save(`mon-${id}${mau && mau !== mauMacDinh(id) ? `-${mau}` : ''}.webp`, shot(), 80);
  }
}
if (what === 'all' || what === 'icon') {
  const S = 512, { r, shot } = setup(S, S), m = modelOf('ngua40', 'do', ''), s = new THREE.Scene(), u = burnUniforms(); s.add(new THREE.HemisphereLight(0xfff6e8, 0x8a7462, 1.6)); const d = new THREE.DirectionalLight(0xfff0dc, 2.6); d.position.set(-1, 2, 1.6); s.add(d);
  for (const p of m.parts) s.add(new THREE.Mesh(p.geo, paperMaterial(p.mat, u))); const c = new THREE.Vector3(0.0, 0.205, 0), cam = new THREE.PerspectiveCamera(20, 1, 0.01, 30); cam.position.set(1.1, 0.55, 1.05); cam.lookAt(c); r.clear(); r.render(s, cam);
  const im = shot(); for (const [n, z] of [['icon-512.png', 512], ['icon-192.png', 192], ['icon-180.png', 180]]) { const o = createCanvas(z, z), g = o.getContext('2d'); g.fillStyle = '#e8a51d'; g.fillRect(0, 0, z, z); g.strokeStyle = '#8d1510'; g.lineWidth = z * 0.012; g.strokeRect(z * 0.05, z * 0.05, z * 0.9, z * 0.9); g.drawImage(im, z * 0.02, z * 0.02, z * 0.96, z * 0.96); writeFileSync(new URL(`../app/public/${n}`, import.meta.url), o.toBuffer('image/png')); }
}
process.exit(0);
