/** Bước cho phép con quay và camera, hiện trước khi bày lễ ra phòng. */
import { h, sheet } from './dom.ts';
import { askMotion, coTinHieu } from '../ar/quyen.ts';

export function buocQuyen(on: { san(): void; xoay(): void; cham(): void }, daTuChoi = false) {
  const tt = h('span', null, 'chưa cho phép'), dong = h('li', null, h('b', null, 'Con quay'), tt), ghi = h('p.ghi', { role: 'status' });
  const san = h('button.chinh', { type: 'button', onclick: () => void xin(on.san) }, 'Cho phép và bày lễ'), xoay = h('button.chu.sua', { type: 'button', onclick: () => void xin(on.xoay) }, 'Đứng yên, chỉ dùng con quay');
  const tuChoi = () => { dong.dataset.tt = 'hong'; tt.textContent = 'bị từ chối'; ghi.textContent = 'iPhone sẽ không hỏi lại trong lần mở này. Đóng hẳn trình duyệt, mở lại trang, bấm "Bày ra phòng bạn" rồi chọn Cho phép.'; san.textContent = 'Thử lại'; };
  let boQua = false;
  async function xin(di: () => void) {
    if (boQua) { on.cham(); d.close(); di(); return; }
    const p = askMotion(); on.cham(); san.disabled = xoay.disabled = true; tt.textContent = 'đang hỏi…'; ghi.textContent = '';
    const q = await p; if (!d.isConnected) return; if (q === 'tu-choi') { san.disabled = xoay.disabled = false; tuChoi(); return; }
    tt.textContent = 'đang chờ tín hiệu…'; const co = await coTinHieu(); if (!d.isConnected) return; dong.dataset.tt = co ? 'duoc' : 'hong'; tt.textContent = co ? 'đang chạy' : 'chưa có tín hiệu';
    if (co) { d.close(); di(); return; }
    san.disabled = xoay.disabled = false; boQua = true; san.textContent = 'Vẫn bày thử'; ghi.textContent = 'Đã cho phép nhưng máy chưa gửi tín hiệu con quay. Bạn vẫn bày thử được, nhưng bộ lễ có thể không đứng yên.';
  }
  const d = sheet('Cho phép cảm biến', [h('p', null, 'Để bộ lễ đứng yên trên sàn khi bạn đi lại, ứng dụng cần đọc con quay và camera của điện thoại. Ứng dụng không lưu hay gửi hình từ camera.'), h('ul.quyen', null, dong, h('li', null, h('b', null, 'Camera'), h('span', null, 'hỏi ngay sau con quay'))), ghi, h('div.nut-hang', null, san), xoay]);
  if (daTuChoi) tuChoi(); return d;
}
