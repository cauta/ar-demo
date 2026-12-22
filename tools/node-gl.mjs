// Dựng hình bằng WebGL ngoài trình duyệt (headless-gl), để kiểm tra mô hình và tạo ảnh thu nhỏ.
// Chạy trong màn hình ảo: xvfb-run -a -s "-ac -screen 0 1280x1024x24" node tools/<tệp>.mjs
import createGL from 'gl/src/javascript/node-index.js';
import { createCanvas, GlobalFonts, Image } from '@napi-rs/canvas';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';

const F = join(dirname(fileURLToPath(import.meta.url)), '../node_modules/@fontsource-variable/phudu/files');
for (const f of readdirSync(F).filter((f) => /(vietnamese|latin)-wght/.test(f))) GlobalFonts.register(readFileSync(join(F, f)), 'Phudu Variable');

export const makeCanvas = (w, h) => createCanvas(w, h);
globalThis.Image ??= Image;
// three cần nhận ra canvas để đổi hệ màu
export const CanvasClass = Object.getPrototypeOf(createCanvas(1, 1)).constructor;
if (typeof document === 'undefined') {
  globalThis.HTMLCanvasElement = CanvasClass;
  globalThis.document = { createElementNS: () => createCanvas(1, 1), createElement: () => createCanvas(1, 1) };
}

/** Bối cảnh WebGL biết nhận canvas của @napi-rs; trả null nếu máy không có màn hình (ảo). */
export function makeGL(w, h) {
  const gl = createGL(w, h, { preserveDrawingBuffer: true, antialias: true, stencil: true });
  if (!gl) return null;
  const tex = gl.texImage2D.bind(gl);
  gl.texImage2D = (...a) => { // nhận canvas của @napi-rs
    if (a.length === 6 && a[5]?.getContext) { const c = a[5], d = c.getContext('2d').getImageData(0, 0, c.width, c.height); return tex(a[0], a[1], a[2], c.width, c.height, 0, a[3], a[4], new Uint8Array(d.data.buffer)); }
    return tex(...a);
  };
  return gl;
}
export function makeRenderer(w, h) {
  const gl = makeGL(w, h);
  if (!gl) throw new Error('Không tạo được WebGL; hãy chạy trong xvfb-run');
  const canvas = { width: w, height: h, style: {}, addEventListener() {}, removeEventListener() {}, getContext: () => gl, clientWidth: w, clientHeight: h };
  const r = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, preserveDrawingBuffer: true, alpha: true });
  r.setSize(w, h, false);
  return { r, gl };
}
export function snapshot(gl, w, h, ss = 1) {
  const px = new Uint8Array(w * h * 4);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const c = createCanvas(w, h), g = c.getContext('2d'), im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
  g.putImageData(im, 0, 0);
  if (ss === 1) return c;
  const o = createCanvas(Math.round(w / ss), Math.round(h / ss)), q = o.getContext('2d');
  q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, o.width, o.height);
  return o;
}
