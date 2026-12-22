import '@fontsource-variable/phudu';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import './ui/style.css';
import * as THREE from 'three';
import { h, icon, mm, toast } from './ui/dom.ts';
import { home, anhBo } from './ui/home.ts';
import { panel, type Choice } from './ui/bo.ts';
import { cm, item, sizeText } from './data/items.ts';
import { SETS, monCua, type Mon } from './data/sets.ts';
import { chooseVessel } from './scene/layout.ts';
import { Stage } from './scene/stage.ts';
import { View3D } from './ar/view3d.ts';
import { startSlam, type Slam, type Track } from './ar/slam.ts';
import { startGyro, type Gyro } from './ar/gyro.ts';
import { askMotion, canHoi } from './ar/quyen.ts';
import { buocQuyen } from './ui/quyen.ts';
import { gestures } from './ar/gestures.ts';
import { FireSound } from './fx/audio.ts';
import type { Offering } from './fx/burn.ts';

type Man = 'chon' | 'bay' | 'dat' | 'hoa';
const app = document.getElementById('app')!, sound = new FireSound(), KEY = 'hoa-vang.nguoi-nhan';
const store = { get: () => { try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; } }, set: (s: string) => { try { s ? localStorage.setItem(KEY, s) : localStorage.removeItem(KEY); } catch { /* chế độ riêng tư */ } } };
const cv = h('canvas', { id: 'cv', 'aria-label': 'Bộ lễ bày trên chiếu' }), arcv = h('canvas', { id: 'arcv' }), video = h('video', { id: 'nen', muted: true, playsInline: true, autoplay: true }); video.setAttribute('playsinline', '');
let man: Man = 'chon', stage: Stage | null = null, view: View3D | null = null, slam: Slam | null = null, gyro: Gyro | null = null, offAr: (() => void) | null = null, track: Track = 'do', scale = 1, busy = false, noGL = false;
const choice: Choice = { bo: null, kieu: '', mon: [], ten: store.get(), cho: 'thung' };

/* ---------- Khung màn hình ---------- */
const nhan = [0, 1, 2].map(() => h('span.do-nhan')), nhanBox = h('div.do', { 'aria-hidden': 'true' }, nhan);
const tenBar = h('p.hud-ten'), bBack = h('button.tron', { type: 'button', 'aria-label': 'Quay lại', onclick: back }, icon('lui')), bLoa = h('button.tron', { type: 'button', 'aria-label': 'Tắt tiếng lửa', onclick: () => { const on = sound.toggle(); bLoa.replaceChildren(icon(on ? 'loa' : 'tat')); bLoa.setAttribute('aria-label', on ? 'Tắt tiếng lửa' : 'Bật tiếng lửa'); } }, icon('loa')), bDoi = h('button.tron', { type: 'button', 'aria-label': 'Dời chỗ và chỉnh cỡ', onclick: () => goDat() }, icon('doi'));
const bang = panel({ kieu: (k) => { choice.kieu = k; if (choice.bo) setMon(monCua(choice.bo, k)); }, mon: (m) => setMon(m), ten: (s) => { choice.ten = s; store.set(s); setMon(choice.mon.filter((x) => x.id !== 'soten')); }, cho: (v) => { choice.cho = v; relay(); }, ar: xinAr, hoa: () => { sound.unlock(); goHoa(); } });
const tin = h('p.tin', { role: 'status' }), nut = h('div.nut-hang'), thanh = h('div.thanh', null, tin, nut);
const vach = h('i'), tienTrinh = h('div.tien-trinh', { 'aria-hidden': 'true' }, vach);
const huong = h('div.huong', { hidden: true }, h('div.dt', { 'aria-hidden': 'true' }, h('i')), h('p', null, 'Chĩa điện thoại xuống sàn, rồi đưa ra xa và lại gần vài lần để máy đo đúng cỡ.'), h('button.chu.sang', { type: 'button', onclick: () => { slam?.stop(); slam = null; huong.hidden = true; void goAr('responsive'); toast('Đã bỏ bước đo: cỡ chỉ gần đúng. Nếu thấy lệch, chỉnh bằng thanh tỷ lệ.', 6000); } }, 'Bỏ qua bước đo'), h('button.chu.sang', { type: 'button', onclick: () => { slam?.stop(); slam = null; void goXoay('Chế độ con quay.'); } }, 'Đứng yên, chỉ dùng con quay'));
const credit = h('p.credit', { hidden: true }, 'Bám sàn: 8th Wall Engine © 2026 Niantic Spatial, Inc. ', h('a', { href: 'https://github.com/8thwall/engine/blob/main/LICENSE', target: '_blank', rel: 'noopener' }, 'Giấy phép'));
const sanKhau = h('div.san', { hidden: true }, video, cv, arcv, nhanBox, h('div.hud', null, bBack, tenBar, h('span.gian'), bDoi, bLoa), huong, bang.el, thanh, credit);
let nha = home(open); app.append(nha, sanKhau);

function ensure(): boolean {
  if (view) return true; if (noGL) return false;
  try { stage = new Stage(); view = new View3D(cv, stage); stage.setYard(true); stage.onProgress = () => { if (man === 'hoa') drawHoa(); }; stage.onAllDone = () => { if (man === 'hoa') drawXong(); }; view.onTap = (x, y) => tap(view!.hit(x, y)); view.onFrame = frame3d; view.onDrag = (dx) => { if (man === 'dat') turn += dx * 0.008; }; view.onPinch = (k) => { if (man === 'dat') setScale(scale * k); }; cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); toast('Máy vừa giải phóng bộ nhớ hình. Tải lại trang để xem tiếp.', 9000); }); return true; }
  catch (e) { console.warn(e); noGL = true; stage = null; view = null; sanKhau.classList.add('khong-gl'); return false; }
}
function setMan(m: Man) { man = m; sanKhau.dataset.man = m; nha.hidden = m !== 'chon'; sanKhau.hidden = m === 'chon'; document.documentElement.classList.toggle('khoa', m !== 'chon'); bang.el.hidden = m !== 'bay'; thanh.hidden = m === 'bay' || m === 'chon'; bDoi.hidden = !(m === 'hoa' && (slam || gyro)); bLoa.hidden = m !== 'hoa'; tenBar.hidden = m === 'bay'; if (m !== 'dat') huong.hidden = true; }
function open(id: string) { if (location.hash !== `#/${id}`) history.pushState({}, '', `#/${id}`); route(); }
function route() {
  const id = decodeURIComponent(location.hash.replace(/^#\/?/, '')); if (!id) { leaveAr(); view?.stop(); sound.quiet(); nha.replaceWith((nha = home(open))); setMan('chon'); scrollTo(0, y0); return; }
  const b = SETS.find((x) => x.id === id) ?? null; if (!b && id !== 'tu-chon') { history.replaceState({}, '', location.pathname + location.search); route(); return; }
  if (man === 'chon') y0 = scrollY; choice.bo = b; choice.kieu = b?.bienThe[0].id ?? ''; choice.mon = []; ensure(); goBay(); setMon(b ? monCua(b, choice.kieu) : [{ id: 'vang', n: 1 }, { id: 'tien', n: 1 }]);
}
let y0 = 0; addEventListener('popstate', route);
function back() { if (man === 'bay') { if (history.state) history.back(); else { history.replaceState({}, '', location.pathname + location.search); route(); } } else { leaveAr(); goBay(); relay(); } }

/* ---------- Bày lễ ---------- */
const withName = (m: Mon[]): Mon[] => { const x = m.filter((q) => q.id !== 'soten'); return choice.ten && (!choice.bo || choice.bo.ten_nhan) ? [...x, { id: 'soten', n: 1 }] : x; };
function setMon(m: Mon[]) { choice.mon = withName(m); choice.cho = chooseVessel(choice.mon); relay(); }
function relay() {
  bang.update(choice); tenBar.textContent = choice.bo?.ten ?? 'Bộ tự chọn'; tenBar.hidden = man === 'bay'; if (!stage || !view) { cv.style.backgroundImage = choice.bo ? `url(${anhBo(choice.bo.id, choice.kieu)})` : ''; return; }
  stage.set(choice.mon, choice.cho, choice.ten); stage.setDusk(0); fitSafe(); view.frame(); view.wake(1500);
}
/** Chừa phần bảng dưới che khi căn khung hình. */
function fitSafe() { if (!view) return; const e = man === 'bay' ? bang.el : thanh, H = innerHeight || 1, wide = innerWidth > 860; view.safe = { top: wide ? 0.1 : 0.09, bottom: wide ? 0.08 : Math.min(0.55, (e.offsetHeight + 12) / H), side: man === 'hoa' && !wide ? -0.05 : 0.035 }; }
function goBay() { setMan('bay'); stage?.setYard(true); view?.start(); if (view) { view.lock = false; requestAnimationFrame(() => { fitSafe(); view?.resize(); view?.frame(true); }); } }
function tap(o: Offering | null) {
  if (!stage) return; if (man === 'bay') { const cur = stage.labelPoints()?.of; stage.select(o && o !== cur ? o : null); tenBar.hidden = !(o && o !== cur); if (o) tenBar.textContent = `${item(o.id).ten}: ${sizeText(o.id)}`; view?.wake(); }
  else if (man === 'hoa' && o) { if (item(o.id).dot === false) { toast(o.id === 'mia' ? 'Mía làm gậy và đòn gánh cho ông bà, chỉ hơ qua lửa chứ không đốt.' : 'Gạo muối để rải khi hóa xong, không đốt.'); return; } stage.burn(o); }
}
const v = new THREE.Vector3();
function labels(cam: THREE.Camera) { const L = man === 'bay' ? stage?.labelPoints() : null; nhanBox.hidden = !L; if (!L) return; const [w, H, d] = item(L.of.id).size, t = [w, d, H]; L.at.forEach((p, i) => { v.copy(p).project(cam); nhan[i].textContent = `${cm(t[i])} cm`; nhan[i].style.transform = `translate(${((v.x + 1) / 2) * innerWidth}px,${((1 - v.y) / 2) * innerHeight}px) translate(-50%,-50%)`; }); }
let dusk = 0;
function frame3d(dt: number) { if (!stage || !view) return; if (gyro) { gyro.step(view.cam); if (man === 'dat') aim(view.cam); } else { const g = man === 'hoa' ? 0.78 : 0; if (Math.abs(g - dusk) > 0.002) { dusk += (g - dusk) * (1 - Math.exp(-dt * 1.8)); stage.setDusk(dusk); sanKhau.style.setProperty('--toi', dusk.toFixed(3)); view.wake(400); } } labels(view.cam); sound.tick(dt, stage.heat); }

/* ---------- Đặt vào phòng ---------- */
const ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), dir = new THREE.Vector3(), pos = new THREE.Vector3(); let turn = 0, yaw = 0, fresh = true;
/** Bộ lễ đi theo điểm giữa màn hình trên sàn, mép chiếu quay về phía người xem. */
function aim(cam: THREE.PerspectiveCamera) {
  if (!stage?.layout) return; ray.setFromCamera(new THREE.Vector2(0, -0.28), cam); cam.getWorldDirection(dir); dir.y = 0; if (dir.lengthSq() < 1e-4) return; dir.normalize(); let far = 1.1; if (ray.ray.direction.y < -0.05 && ray.ray.intersectPlane(floor, hit)) far = Math.hypot(hit.x - cam.position.x, hit.z - cam.position.z); far = Math.min(3.2, Math.max(0.75, far));
  hit.copy(cam.position).addScaledVector(dir, far + (stage.layout.need.d * scale) / 2); hit.y = 0; const y = Math.atan2(-dir.x, -dir.z); if (fresh) { pos.copy(hit); yaw = y; fresh = false; } pos.lerp(hit, 0.16); let q = y - yaw; while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; yaw += q * 0.16; stage.root.position.copy(pos); stage.root.rotation.y = yaw + turn; stage.root.scale.setScalar(scale); stage.shadowsDirty = true; // nguồn sáng đi theo bộ lễ
}
const thanhCo = h('input', { type: 'range', min: '40', max: '120', step: '5', value: '100', 'aria-label': 'Tỷ lệ', oninput: () => { setScale(+thanhCo.value / 100); } }), tyLeSo = h('output', null, '100%');
function setScale(s: number) { scale = Math.min(1.2, Math.max(0.4, s)); if (Math.abs(scale - 1) < 0.03) scale = 1; thanhCo.value = String(Math.round(scale * 100)); tyLeSo.textContent = scale === 1 ? 'đúng cỡ thật' : `${Math.round(scale * 100)}%`; stage?.root.scale.setScalar(scale); if (stage) stage.shadowsDirty = true; if (man === 'dat') drawDat(); }
/** iPhone bắt xin quyền con quay: hiện một bước riêng cho rõ. Máy khác thì vào thẳng. */
function xinAr(daTuChoi: unknown = false) {
  if (busy || !ensure()) { if (noGL) toast('Trình duyệt này chưa bật được đồ họa 3D (WebGL).'); return; }
  if (daTuChoi === true || canHoi()) buocQuyen({ san: () => void goAr(), xoay: () => { setMan('dat'); void goXoay('Chế độ con quay.'); }, cham: () => sound.unlock() }, daTuChoi === true); else void goAr();
}
async function goAr(tyLe: 'absolute' | 'responsive' = 'absolute') {
  if (busy || !ensure() || !stage || !view) { if (noGL) toast('Trình duyệt này chưa bật được đồ họa 3D (WebGL).'); return; } busy = true; const perm = askMotion(); sound.unlock(); stage.select(null); tenBar.textContent = choice.bo?.ten ?? 'Bộ tự chọn'; setMan('dat'); tin.textContent = 'Đang tải bộ bám sàn, khoảng 6 MB ở lần đầu…'; nut.replaceChildren(); turn = 0; fresh = true;
  const q = await perm; if ((man as Man) !== 'dat') { busy = false; return; }
  if (q === 'tu-choi') { busy = false; leaveAr(); goBay(); relay(); xinAr(true); return; }
  try {
    view.stop(); stage.setYard(false); stage.setDusk(0); dusk = 0; sanKhau.style.setProperty('--toi', '0'); track = 'do'; stage.root.visible = false; const s = stage; sanKhau.classList.add('ar'); cv.hidden = true; arcv.hidden = false;
    slam = await startSlam({ canvas: arcv, scene: s.scene, tyLe, onStart: () => { credit.hidden = false; s.shadowsDirty = true; }, onTrack: (t) => { track = t; huong.hidden = !(man === 'dat' && t === 'do'); if (man === 'dat') drawDat(); else if (t === 'yeu') toast('Máy đang mất dấu sàn. Chĩa vào chỗ sáng, nhiều chi tiết.'); }, onFrame: (dt, cam) => { if (man === 'dat') { s.root.visible = track !== 'do'; if (track !== 'do') aim(cam); } s.tick(dt); sound.tick(dt, s.heat); }, onFail: (m, denied) => { slam = null; fall(m, denied); } }); if (man !== 'dat') { leaveAr(); } else { bindAr(slam.cam); drawDat(); }
  } catch (e) { console.warn(e); slam = null; if (man === 'dat') await fall('Không tải được bộ bám sàn.', false); }
  busy = false;
}
/** Không bám sàn được thì dùng camera kèm con quay. */
async function fall(msg: string, denied: boolean) {
  credit.hidden = true; huong.hidden = true; arcv.hidden = true; cv.hidden = false; if (!stage || !view || man === 'chon' || man === 'bay') return; if (denied) { toast(msg, 7000); leaveAr(); goBay(); relay(); return; }
  await goXoay(msg);
}
async function goXoay(msg: string) {
  if (!stage || !view) return; credit.hidden = true; huong.hidden = true; arcv.hidden = true; cv.hidden = false; stage.select(null); stage.setDusk(0); dusk = 0; sanKhau.style.setProperty('--toi', '0');
  try {
    gyro = await startGyro(video); stage.root.visible = true; stage.setYard(false); video.hidden = false; view.lock = true; view.resize(); view.start(); track = 'tot'; fresh = true; setMan('dat'); drawDat(); toast(`${msg} Bạn đứng yên và xoay điện thoại để ngắm, đừng bước đi.`, 6000);
    const g = gyro; setTimeout(() => { if (gyro === g && !g.co()) toast('Chưa nhận được tín hiệu con quay, nên hình chưa xoay theo máy. Đóng hẳn trình duyệt, mở lại trang rồi chọn Cho phép.', 9000); }, 2500);
  } catch { toast(`${msg} Camera chưa mở được, nên bộ lễ hiện ở chế độ xem 3D.`, 7000); leaveAr(); goBay(); relay(); }
}
function bindAr(cam: THREE.PerspectiveCamera) { offAr?.(); offAr = gestures(arcv, { tap: (x, y) => { if (man !== 'hoa' || !stage) return; ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), cam); tap(stage.pick(ray)); }, drag: (dx) => { if (man === 'dat') { turn += dx * 0.008; } }, pinch: (s) => { if (man === 'dat') setScale(scale * s); } }); }
function leaveAr() { offAr?.(); offAr = null; slam?.stop(); slam = null; gyro?.stop(); gyro = null; video.hidden = true; arcv.hidden = true; cv.hidden = false; credit.hidden = true; huong.hidden = true; sanKhau.classList.remove('ar'); scale = 1; thanhCo.value = '100'; tyLeSo.textContent = 'đúng cỡ thật'; if (view) { view.lock = false; view.cam.fov = 40; } if (stage) { stage.root.visible = true; stage.root.position.set(0, 0, 0); stage.root.rotation.set(0, 0, 0); stage.root.scale.setScalar(1); stage.shadowsDirty = true; } }
function goDat() { if (!stage) return; stage.pause(); fresh = true; turn = 0; setMan('dat'); drawDat(); }
function drawDat() {
  const l = stage?.layout; if (!l || man !== 'dat' || !(slam || gyro)) return; const cho = track !== 'do'; tin.textContent = !cho ? 'Đang đo sàn…' : track === 'yeu' ? 'Máy chưa chắc mặt sàn. Lia chậm qua chỗ sáng, nhiều chi tiết.' : `Chĩa vào chỗ trống khoảng ${mm(l.need.w * scale)} × ${mm(l.need.d * scale)} m. Kéo ngang để xoay.`;
  if (!nut.contains(thanhCo)) nut.replaceChildren(h('label.ty-le', null, h('span', null, 'Tỷ lệ'), thanhCo, tyLeSo), h('button.chinh', { type: 'button', onclick: () => { goHoa(); if (stage) stage.shadowsDirty = true; } }, 'Đặt ở đây')); (nut.querySelector('.chinh') as HTMLButtonElement).disabled = !cho;
}

/* ---------- Hóa ---------- */
function goHoa() {
  if (!stage || !view) { toast('Trình duyệt này chưa bật được đồ họa 3D (WebGL).'); return; } stage.select(null); tenBar.textContent = choice.bo?.ten ?? 'Bộ tự chọn'; setMan('hoa'); if (!slam && !gyro) { stage.setYard(true); view.start(); }
  const p = stage.progress; if (p.tong > 0 && p.daHoa === p.tong) drawXong(); else drawHoa(); requestAnimationFrame(() => { fitSafe(); if (!slam && !gyro) view?.frame(); });
}
function drawHoa() {
  if (!stage || man !== 'hoa') return; const p = stage.progress; if (p.tong > 0 && p.daHoa === p.tong) return; const run = stage.running, start = p.daHoa + p.dangChay === 0; tin.textContent = start ? `Chạm vào một món để hóa riêng. ${choice.bo?.nhac ?? ''}` : p.daHoa ? `Đã hóa ${p.daHoa} trên ${p.tong} món` : 'Đang hóa món đầu tiên'; vach.style.transform = `scaleX(${p.tong ? p.daHoa / p.tong : 0})`;
  nut.replaceChildren(tienTrinh, h('button.chinh', { type: 'button', onclick: () => { sound.unlock(); if (stage!.running) stage!.pause(); else stage!.burnAll(); drawHoa(); view?.wake(); } }, icon('lua'), run ? 'Tạm dừng' : start ? 'Hóa lần lượt' : 'Hóa tiếp')); tienTrinh.hidden = start;
}
function drawXong() {
  if (!stage || man !== 'hoa') return; const ket = choice.bo?.ket ?? 'ruou'; tin.textContent = ket === 'gao' ? 'Lễ đã hóa xong. Rải gạo muối ra sân để kết lễ.' : 'Lễ đã hóa xong. Vẩy chút rượu lên tro để kết lễ.';
  const again = [h('button.phu', { type: 'button', onclick: () => { relay(); if (slam || gyro) goDat(); else goHoa(); } }, 'Bày lại'), h('button.phu', { type: 'button', onclick: () => { leaveAr(); history.pushState({}, '', location.pathname + location.search); route(); } }, 'Chọn bộ khác')];
  nut.replaceChildren(h('button.chinh', { type: 'button', onclick: () => { stage!.finish(ket); view?.wake(6000); tin.textContent = choice.ten && (!choice.bo || choice.bo.ten_nhan) ? `Lễ gửi ${choice.ten} đã trọn.` : 'Lễ đã trọn.'; nut.replaceChildren(...again); } }, ket === 'gao' ? 'Rải gạo muối' : 'Vẩy rượu'));
}

addEventListener('resize', () => { fitSafe(); view?.resize(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { sound.quiet(); view?.stop(); } else if (man !== 'chon' && !slam) view?.start(); });
arcv.hidden = video.hidden = true;
// Phudu phải sẵn sàng trước khi vẽ chữ lên giấy
void Promise.race([document.fonts?.load('800 40px "Phudu Variable"', 'NGỰA CHẠY Phúc Lộc') ?? 0, new Promise((r) => setTimeout(r, 2500))]).then(() => { document.documentElement.classList.add('san-sang'); route(); });
if (import.meta.env.DEV || new URLSearchParams(location.search).has('kiem-tra')) Object.assign(window, { hv: { get stage() { return stage; }, get view() { return view; }, choice } });
