# Hóa Vàng: bày lễ và hóa vàng mã bằng AR

Chọn một bộ vàng mã theo dịp, bày ra đúng cỡ thật trước mặt qua camera điện thoại, rồi hóa từng món. Chạy trong trình duyệt, không cần cài ứng dụng, không cần máy chủ: toàn bộ là tệp tĩnh trên Cloudflare Workers.

Bản demo thùng lửa cũ vẫn ở `index.html` ngoài cùng và GitHub Pages vẫn phục vụ nó. Ứng dụng mới nằm trong `app/`.

## Đưa lên Cloudflare

1. Vào [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages), chọn **Create application**, rồi **GitHub**.
2. Chọn repo `cauta/ar-demo`, giữ nguyên mọi ô, bấm **Save and Deploy**.

`wrangler.jsonc` đã khai lệnh dựng, nên để trống ô "Build command". Từ đó mỗi lần đẩy lên `main` là Cloudflare tự dựng và phát hành. Muốn làm từ máy mình: `npx wrangler login` rồi `npm run deploy`.

## Chạy trên máy

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # lịch âm, kích thước, cách xếp, một lượt dùng thử
npm run check     # test + dựng + thử deploy (không phát hành)
```

Camera chỉ mở qua HTTPS hoặc `localhost`. Để thử trên iPhone hãy dùng địa chỉ `workers.dev`.

`npm run gl` cài thêm WebGL cho Node (chỉ để kiểm thử). Có nó và `xvfb` thì `xvfb-run npm test` dựng cảnh 3D thật, và `npm run thumbs` vẽ lại ảnh trong `app/public/img` sau khi sửa mô hình.

## Cấu trúc

| Chỗ | Việc |
|---|---|
| `app/src/data/` | 23 món (`items.ts`), 7 bộ lễ (`sets.ts`), lịch âm và nạp âm (`amlich.ts`) |
| `app/src/models/` | Mô hình và hoa văn, dựng hoàn toàn bằng mã |
| `app/src/scene/` | Xếp lễ theo mét (`layout.ts`), cảnh và ánh sáng (`stage.ts`), căn khung nhìn (`frame.ts`) |
| `app/src/fx/` | Giấy cháy (`material.ts`, `burn.ts`), lửa khói tàn tro (`fire.ts`), tiếng lửa (`audio.ts`) |
| `app/src/ar/` | Bám sàn 8th Wall (`slam.ts`), dự phòng con quay (`gyro.ts`), xem 3D (`view3d.ts`) |
| `app/src/ui/` | Màn chọn bộ, bảng sửa món, kiểu dáng |
| `docs/nghien-cuu.md` | Tục lệ, kích thước và nguồn |

Thêm một bộ: thêm phần tử vào `SETS`. Thêm một món: thêm vào `ITEMS` kèm kích thước mét; bài kiểm tra sẽ báo nếu mô hình lệch kích thước.

## Bám sàn

Dùng [8th Wall Engine](https://github.com/8thwall/engine) bản 1.0.0, tải từ jsDelivr khi bấm "Bày ra phòng bạn" (khoảng 6 MB). Tỷ lệ để `absolute`, nên người dùng cần đưa điện thoại ra xa rồi lại gần sàn vài lần để máy đo mét thật. Nếu bỏ qua bước này, cỡ chỉ gần đúng và có thanh tỷ lệ để chỉnh.

8th Wall Engine © 2026 Niantic Spatial, Inc., cung cấp nguyên trạng, không bảo hành, theo [giấy phép riêng](https://github.com/8thwall/engine/blob/main/LICENSE). Giấy phép yêu cầu ghi nguồn (ứng dụng đã ghi) và không cho dùng trong sản phẩm bán ra mà giá trị chủ yếu đến từ bộ máy này. Hãy đọc kỹ trước khi kinh doanh.

Ngoài ra: three.js (MIT), Phudu và Be Vietnam Pro (OFL).
