# Bước 4–5 rig: ảnh trình duyệt thật và năm cảnh đợt đầu (31/12/2026)

Chụp bằng Chrome headless trên hexa qua `pc` (home mất kết nối, quyền màn hình hexa chưa cho phép nên không dùng màn hình; headless CDP `kich-ban/rig/chup-xem.mjs`, serve loopback, SwiftShader). VM Chromium bị chặn "Hatch WebGL domain policy". Ảnh ở `kich-ban/rig/anh-xem/`, ghép `contact-buoc4.jpg` và `contact-buoc4-5.jpg`.

## Bước 4: sáu cảnh cũ cạnh mẫu duyệt

- `dem-gian` 1/6,3/10,2: chudan–suburi, giơ kiếm quá đầu lúc "Một trăm!", Chị Hạnh đứng sau lưng — cùng tư thế mẫu `mau-duyet/sanh-3-kich-ban.jpg`. Khác: nền xám lưới thay võ đường gỗ, shinai ống vàng đơn giản thay shinai thật, chữ thoại chỉ ở thanh trên.
- `ngui-kote` 2/6,4/10,8: đưa kote lên mũi, hít nhắm mắt, chìa sang Chị Hạnh nghiêng ra — khớp mẫu. Lỗi thấy trên ảnh đầu: kote rời đen đặc, da lộ lấm tấm tay áo phải nam và ngực nữ, tóc xuyên tenugui loang đen. Đã sửa gốc: đồ rời dùng chất liệu món mặc/chất liệu theo tên vật liệu (`mac-do.mjs`, `xem.html`), cắt tam giác biên ≥2 đỉnh dưới áo (`dien.mjs`), ẩn tóc khi quấn tenugui (`xem.html`). Chụp lại: tenugui trắng sạch, đốm da hết.
- `trum-muoi` 5/8/11: mặt lé nhìn muỗi, tự vả, Chị Hạnh kẹp muỗi — khớp mẫu. Chưa có muỗi/thanh máu trùm trong `xem.html` (đồ rời chưa dựng, ghi nợ).
- `khong-co-gi-1/2/3` 2,5: quay lưng cầm men, tay phủi vai/ngực, cúi chào sâu — khớp mẫu `goi-khong-co-gi.jpg`. Men rời còn tối màu, nan bạc đã có chất liệu riêng sau sửa.
- Không lỗi console ở 12 ảnh; lần chụp `--screenshot --virtual-time-budget` đầu cho 9/12 ảnh trắng 6514 byte vì chụp trước khi GLB nạp xong, nên chuyển CDP chờ `window.datGiay`.

## Bước 5: năm cảnh, tự trả lời năm câu mục 7b.4

Mỗi cảnh: (1) đứng hình trước chỗ buồn cười, (2) mắt đi trước đầu, (3) không ai làm quá/nhảy múa/cười với máy quay, (4) tắt chữ vẫn hiểu, (5) người đứng cạnh giữ mặt nghiêm (cảnh một người: không áp dụng, ghi rõ).

- `can-bang-kiem` (kết A, DAT): shinai dựng đứng trên ngón tay, nghiêng đâu lò cò chạy theo đó, ra khỏi khung, "Cộp", quay lại không kiếm. (1) Có nín 2,2 s và đứng hình trước khi kiếm mất. (2) Mắt `ex` đổi trước đầu ở các mốc nghiêng. (3) Chạy theo là tình huống, không múa. (4) Hiểu không cần chữ. (5) Một người.
- `go-chuong` (kết A, DAT): liếc quanh, hít sâu, kiai vỡ giọng "MEN—í!", đứng hình liếc, ho hai cái chỉ cổ. (1) Đứng hình sau vỡ giọng. (2) Liếc trước khi quay đầu cả hai phía. (3) Nghiêm túc hết mức, không cười với máy. (4) Hiểu. (5) Một người.
- `nhac-chan` (kết A, DAT): suri-ashi chudan, khựng, nín dài mặt nén, lướt tiếp chậm mắt ngấn. (1) Nín 3,3 s là chỗ buồn cười. (2) Mắt nhìn xuống chân trước đầu cúi. (3) Không làm quá. (4) Hiểu, ghế dài chưa dựng nên nguyên nhân va chưa thấy trên ảnh — nợ đồ rời ghế. (5) Một người.
- `vo-sam-seme` (kết A, DAT): chudan ép tới, lùi tôn trọng, đổi góc ép nữa, hạ kiếm cúi chào "Em thua." (1) Nín trước khi chào. (2) Mắt đổi góc trước đầu. (3) Nghiêm túc tuyệt đối. (4) Hiểu dù cột chưa dựng trong `xem.html` — nợ đồ cột. (5) Một người.
- `thua-1` (kết A, DAT): vào sảnh mặt mếu, diễn lại đòn thua tay không thật chậm, dừng chỗ sai gật gù, diễn lại thắng, tự giơ cờ rất nhỏ. (1) Dừng ở chỗ sai. (2) Mắt nhìn đòn trước đầu. (3) Cờ giơ rất nhỏ, không ăn mừng quá. (4) Hiểu. (5) Một người.

Chưa chắc: nhịp hài năm cảnh chưa ai xem clip trọn, mới ảnh tĩnh hai mốc mỗi cảnh + máy chấm; đồ rời ghế/cột/muỗi/thanh trùm chưa dựng; shinai trong `xem.html` là ống vàng tạm.

## Sửa hai FAIL vai 2 (31/12/2026, sau verdict bước 3–7)

- Đồ rời đen đặc: gốc không phải màu mà normal. Hình học GLB nén normal Int8 chuẩn hoá; `mac-do.mjs` `roi()` gọi `computeVertexNormals()` ghi số thực vào thuộc tính Int8 nên bị cắt thành 0 hết (đo node: 100% normal độ dài 0 ở kote/men), mặt nào cũng không nhận sáng. Sửa: thay thuộc tính normal bằng Float32 trước khi tính lại, chất liệu theo từng mảnh của món. `xem.html` bỏ lớp ghi đè một màu phẳng cho cả món, chất liệu theo tên vật liệu gốc (nan_bac/son_do/da_cham/futon/lot/...) kèm `vertexColors` lấy AO xám COLOR_0 sẵn trong GLB. Ảnh chụp lại Chrome headless hexa: `ngui-kote-6_4.png` kote rời xanh chàm có nếp/sáng, `khong-co-gi-1-2_5.png` men rời thấy lót nâu, dây, son đỏ của do; ghép cạnh mẫu `contact-sua-buoc4-5.jpg`.
- `can-bang-kiem` shinai nằm ngang: gốc cảnh dùng `kiem: "r"` (kiếm theo khung bàn tay nắm chuôi) nên thân kiếm ngang. Thêm tham số `kiem_dung: [nghiêng độ +x, nghiêng độ +y]` trong `may-dung.mjs`: đầu chuôi tỳ đầu ngón trỏ phải, thân dựng đứng, nghiêng theo mốc cảnh; cảnh đổi ngón trỏ chỉ lên, các ngón còn lại co, nghiêng kiếm đổi dấu từng mốc chạy theo, 8,4 s kiếm mất. Ảnh `can-bang-kiem-1_6.png`/`7_2.png`: shinai dựng đứng trên ngón, mũi trong khung.
- Kiểm: `cham-dien --tat-ca` DAT 11/11, `kiem-dung` đạt, `do-tay` đạt, `kiem-dien` đạt, `kiem-thu` đạt 54 kịch bản. Chưa chạy: clip trọn nhịp hài, ctest (không build sẵn).
