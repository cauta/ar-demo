# Nghiên cứu: vàng mã, bộ lễ và kích thước

Ghi lại những gì ứng dụng dựa vào, để sau này sửa hay thêm bộ còn biết vì sao. Các trang được đọc ngày 22/12/2026.

Tục lệ khác nhau theo vùng và theo nhà. Phần lớn nguồn dưới đây là báo và trang bán hàng mã, không phải công trình khảo cứu, nên ứng dụng gọi đây là **bộ gợi ý** và cho thêm bớt từng món.

## Các bộ lễ

| Bộ | Căn cứ | Nguồn |
|---|---|---|
| Ông Công ông Táo, miền Bắc | Ba mũ (hai mũ ông có cánh chuồn, một mũ bà không có), ba áo, ba đôi hia, cá chép | [1], [2], [3] |
| Ông Công ông Táo, miền Trung | Một ngựa giấy đủ yên cương, thường không kèm mũ áo | [1], [2], [4] |
| Ông Công ông Táo, miền Nam | Mũ áo hia và tờ in "cò bay, ngựa chạy", không dựng khung tre | [1], [4], [5] |
| Hóa vàng Tết | Quần áo, tiền vàng, hai cây mía làm gậy và đòn gánh; hóa xong vẩy rượu | [6] |
| Rằm tháng Bảy gia tiên | Quần áo, tiền vàng, đồ dùng; ghi tên người nhận | [7], [8] |
| Cúng chúng sinh | Từ 15 lễ tiền vàng, 20 đến 50 bộ áo nhỏ nhiều màu, gạo muối rải khi xong | [7] |
| Lễ tạ đất | Năm ngựa năm màu, mỗi ngựa có mũ, hia, cờ, kiếm và lễ tiền trên lưng; thêm ngựa đỏ lớn, cây vàng hoa | [9], [10], [11] |
| Giỗ, 49 ngày, 100 ngày | Áo dài, giày hoặc hài, nhà giấy, tiền vàng | [7], [8], [12] |
| Dâng ngựa đền phủ | Ngựa cỡ lớn, bộ mũ áo hia, vàng hoa | [13], [14] |

Bộ chúng sinh trong ứng dụng dùng ít lễ tiền vàng hơn con số 15 để chiếu vừa một căn phòng; người dùng tăng thêm được.

**Màu theo năm.** Hàng mã ông Táo thường theo hành của năm: Kim vàng, Mộc trắng, Thủy xanh, Hỏa đỏ, Thổ đen [2], [3]. `app/src/data/amlich.ts` tính ngày âm và nạp âm của năm. Lễ ông Táo sắp tới là 30/1/2027, tức 23 tháng Chạp năm Bính Ngọ, Thiên Hà Thủy, nên mũ áo màu xanh; ngày này khớp với lịch của một cửa hàng mã [15].

**Thứ tự hóa.** Gia thần trước, gia tiên sau, chúng sinh sau cùng; tiền vàng trước, đồ dùng sau [6], [8].

**Quan điểm khác.** Năm 2018, Giáo hội Phật giáo Việt Nam ra công văn 31 đề nghị bỏ đốt vàng mã ở cơ sở thờ tự [16]. Ứng dụng nhắc điều này trong mục "Tục lệ".

## Kích thước thật

Mọi món dựng bằng mét. Bài kiểm tra `tests/layout.test.ts` đo lại từng mô hình và so với bảng này.

| Món | Rộng × cao × sâu (cm) | Căn cứ |
|---|---|---|
| Ngựa ngũ phương | 14 × 40 × 41 | ngựa 40 cm bán theo bộ năm màu [15] |
| Ngựa quan đương xứ | 20 × 60 × 61 | ngựa đỏ lớn hơn năm ngựa kia [10]; con số 60 cm là chọn của dự án |
| Ngựa đền phủ | 34 × 100 × 101 | cỡ 1 m, 1,2 m, 1,5 m đang bán [15]; báo ghi 50 cm tới khoảng 2 m [13], [14] |
| Mũ ông, mũ bà | 46 × 34 × 24 và 21 × 22 × 21 | ước theo ảnh hàng mã; cánh chuồn vươn ra ngoài |
| Hia | 19 × 20 × 17 | ước theo ảnh |
| Áo bào, áo dài | 51 × 45 × 14 và 31 đến 37 × 46 × 13 | áo giấy khoảng 30 × 45 cm, quần 30 × 30 cm [17] |
| Áo chúng sinh | 52 × 3 × 26 | bó 20 bộ, mỗi bộ cao 18 cm, ước theo ảnh |
| Cá chép giấy | 12 × 19 × 32 | ước theo ảnh |
| Xe máy giấy | 28 × 50 × 80 | xe máy hàng mã dài 80 cm [12] |
| Nhà giấy | 50 × 45 × 44 | ước theo ảnh |
| Tiền, vàng, thỏi, vàng hoa | xem `app/src/data/items.ts` | bó vàng hoa 1000 [15]; phần còn lại ước theo ảnh |
| Thùng hóa vàng | Ø50, cao 60 | lò tôn bán sẵn Ø43 đến Ø60, cao 59 đến 80 |
| Bồn gạch | Ø140, lòng 120, cao 14 | chọn của dự án để ngựa 1 m, nhà và xe lọt lòng |

Ứng dụng tự chọn thùng hay bồn theo món lớn nhất. Đồ mềm như quần áo tính là gấp lại được.

## Mẫu vẽ

Mọi hình đều dựng bằng mã và tự vẽ hoa văn. Tờ tiền âm phủ là mẫu bịa, không mô phỏng tiền đang lưu hành. Xe máy là dáng chung, không theo hãng nào.

## Nguồn

1. https://hoatieu.vn/vang-ma-cung-ong-tao-206001
2. https://redsvn.net/doi-net-ve-phong-tuc-cung-ong-cong-ong-tao-cua-nguoi-viet3/
3. Báo Đại Đoàn Kết, bài 10178756 (mũ cánh chuồn, màu theo ngũ hành)
4. Báo VTC News, bài ar593013 (ba miền cúng ông Táo)
5. https://hoatieu.vn/nguoi-mien-nam-cung-gi-thay-ca-chep-212946
6. https://voh.com.vn/thuong-thuc/le-hoa-vang-513164.html
7. https://hoatieu.vn/tai-lieu/chuan-bi-do-le-cung-ram-thang-7-203292
8. https://hoatieu.vn/tai-lieu/cach-dot-vang-ma-ngay-ram-thang-7-209471
9. https://fptshop.com.vn/tin-tuc/for-gamers/ngua-ngu-phuong-la-gi-200236
10. https://hoatieu.vn/tai-lieu/cung-ta-dat-205259
11. https://muaban.net/blog/cach-bay-ngua-cung-ta-dat-280847/
12. https://vnexpress.net/ha-noi-nhon-nhip-hang-am-phu-2682012.html
13. https://vnexpress.net/dot-ngua-giay-cau-may-4048775.html
14. Reatimes, bài về ngựa giấy (khung nứa, giấy bồi, cỡ tới khoảng 2 m)
15. https://vangmasaigon.com (cỡ ngựa, lịch cúng, vàng hoa)
16. Báo Tuổi Trẻ, 2018, về công văn 31 của Giáo hội Phật giáo Việt Nam
17. https://tamlinhso.vn/blogs/chia-se/cach-xep-quan-ao-giay-cung/
