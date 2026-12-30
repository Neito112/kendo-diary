# Mức hình và kiểu hình

Neito yêu cầu ngày 30/12/2026: "tạo setting chất lượng tối ưu máy", "để ai cũng chơi đc", "đồ họa cho 1 kiểu là style anime, chất render ra nhìn như đang xem anime ấy".

Hai ô chọn nằm ở màn hình chính và ở bảng tạm dừng.

## Mức hình (`web/src/quality.js`)

| Mức | Điểm ảnh tối đa | Bóng người | Sân |
|---|---|---|---|
| Cao | 8,3 triệu, tới 2 lần điểm của trang | 2048 | sân thật |
| Vừa | 2,1 triệu | 1024 | sân thật |
| Thấp | 0,95 triệu, vẽ ở 80% cỡ trang | 1024, hai khung vẽ lại một lần | sân thật |
| Rất nhẹ | 0,55 triệu, vẽ ở 65% cỡ trang | 512, hai khung vẽ lại một lần | sàn đơn giản |

**Tự động** là mặc định. Mỗi hơn một giây nó xem một khung hình mất bao lâu:

- dưới 48 hình mỗi giây thì hạ một mức, trong trận cũng hạ, nhưng không bao giờ thay sân giữa trận;
- trên 57 hình mỗi giây suốt gần năm giây thì thử nâng một mức, chỉ khi không đang đấu;
- mức nào đã thử mà chậm thì nhớ một tuần, không thử lại;
- trình duyệt tự giới hạn đúng 30 hình (tiết kiệm pin) thì trả lại mức cũ, vì hạ nữa cũng không nhanh hơn;
- máy không có card đồ họa bắt đầu ngay ở Rất nhẹ.

`npm test` chạy phần này với những chiếc máy giả (`web/quality-test.mjs`). Chưa đo trên card đồ họa thật.

Ở mọi mức, bóng của sân chỉ vẽ một lần lúc mở sân. Mỗi khung hình chỉ vẽ lại bóng của hai người (`SunShadow`), hình ra vẫn như cũ.

## Kiểu hình (`web/src/anime.js`)

- **Tả thực**: mặc định, vẽ thẳng ra màn hình.
- **Anime**: cùng sân, cùng người, cùng luật, chỉ đổi cách tô.

Bản đầu lọc cả hình thành nét cọ. Neito xem và nói: "phẳng thì ok, nhưng nó nhìn đang k giống anime lắm, nó đang giống tranh màu loang". Bản này bỏ hẳn các lượt lọc và tô lại từ chất liệu:

- mỗi vật một màu phẳng, lấy màu trung bình của ảnh chất liệu nên không còn vân ảnh chụp;
- bóng nắng chỉ một sắc, mép gọn, ngả xanh tím;
- người viền mực đậm; cột, khe ván, chỗ hai chất liệu gặp nhau có nét mảnh một điểm ảnh;
- vỏ cây, đá, đất có thêm một mảng tối mép rõ; lá, cỏ không kẻ nét;
- không phủ màu, không nhòe; chỉ đèn và giấy hắt sáng một chút;
- đòn trúng đẹp có nét tốc độ ở rìa màn hình, không che shinai.

Lượt kẻ nét đọc kênh alpha: người là 0, sàn và vạch là 1, vật khác là số riêng, đuôi .5 là không kẻ. Loại của vật suy từ tên vật liệu (`LEAF`, `GRAPHIC`, `SEAMS`, `PATCH`, `FLOOR`, `QUIET` trong `anime.js`), nên sân mới đặt tên theo lối cũ là tự đúng.

Màu nắng, màu bóng, màu trời ở `PALETTE`; sân nào cần riêng thì ghi `anime: {...}` trong `COURTS`.

Phong cách này tự làm, không theo phim hay hãng nào. Người hay đồ mới muốn có viền mực đậm thì dùng `celMaterial`.

Mọi thứ vẽ ra màn hình phải đi qua `look.render(dt, (pane) => ...)`.

Bài kiểm: `CLIP=soi` chụp một sân ở cả hai kiểu, `CLIP=hinh` chụp từng mức và từng kiểu ở cùng một khoảnh khắc. Mở trang với `?kieu=anime` hoặc `?hinh=thap` (kèm `kiem=1`) để ép.
