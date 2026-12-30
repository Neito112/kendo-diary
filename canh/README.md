# Nhật ký Kendo: phần cảnh (sân đấu và phòng)

Claude soạn. Đọc xong tệp này là làm được, không cần tài liệu nào ngoài kho. Mọi đường dẫn tính từ gốc kho `kendo-diary`, nhánh `canh/san-va-phong`.

**Neito đã duyệt hình** hai sân đầu và bốn phòng ("đẹp rồi", 29/12). Ảnh duyệt nằm ở `canh/anh-duyet/`. Đừng hạ chất đó.

**Chia việc từ 30/12.** Muse làm A2, A3, A4 ở mục 3. Claude làm A1, A5, A6 (đưa cảnh vào trận, màn chờ khi nạp, mức hình và kiểu hình); bảy sân `san3` tới `san9` đã dựng xong, tệp nằm trong `canh/`. Muse không dựng sân, không sửa tệp trong `canh/`.

## 1. Đang có gì

| Tên tệp | Cảnh | Dùng cho màn |
|---|---|---|
| `san1` | Võ đường gỗ cổ, nắng chiều | trận |
| `san2` | Rừng tuyết tùng, sàn gỗ trước đền, sáng sớm | trận |
| `sanh` | Sảnh | 03, 04 |
| `tap` | Phòng tập, ba cọc rơm | 14, 15 |
| `hoc` | Phòng học, cũng là nơi thi | 18 tới 21 |
| `thaydo` | Phòng thay đồ | 22, 23 |

Mỗi cảnh ba tệp trong `canh/`: `.glb` là hình, `.hdr` là môi trường cho phản chiếu, `.json` là mặt trời, sương, máy quay.

- `web/canh/nap-canh.js`: hàm nạp cảnh, dùng luôn.
- `web/canh/kiem-canh.mjs`: chấm số đo và độ nặng.
- `web/canh/xem.mjs`: chụp cảnh bằng Chrome.
- `canh/nguon/`: mã dựng cảnh bằng Blender. Chất liệu do mã sinh ra, không có ảnh quét.

Đã thử: cả sáu cảnh mở được trong Chrome với three.js 0.188 và qua hết bài chấm. **Chưa thử:** card đồ hoạ thật (mới chạy bằng bộ vẽ phần mềm nên chưa có số khung hình), điện thoại, và ghép với nhân vật.

## 2. Cách nạp

```js
import { napCanh } from "../canh/nap-canh.js";
const canh = await napCanh(scene, renderer, "../canh", "san1"); // đường dẫn tính từ trang /choi/
// canh.sun: đèn mặt trời, null nếu phòng không có nắng. canh.info: nội dung tệp json.
canh.go(); // dọn sạch trước khi sang cảnh khác
```

- Đơn vị mét, y lên, gốc ở tâm sân, mặt sàn y = 0. Đỏ đứng z = +1,4 nhìn về -z, trắng z = -1,4. Chính điện (shomen) ở +x. Khớp với lõi trận, không cần đổi số nào.
- Ánh sáng gián tiếp và đèn đã nướng sẵn vào đỉnh lưới (thuộc tính `color_1`). Mặt trời và bóng người chạy thời gian thực.
- **Bỏ hết đèn cũ trong `dojo.js` khi dùng cảnh mới**, kể cả HemisphereLight và đèn viền. Để lại thì nhân vật sáng gấp đôi. Nhân vật tự nhận sáng từ `scene.environment`.
- `napCanh` đổi tone mapping sang AgX và đổi độ phơi sáng. Đừng đặt lại ACES sau đó.
- Bật `renderer.shadowMap.enabled = true` trước khi gọi.

## 3. Việc của Muse

Mỗi mục một commit. A2 cần A1 có trước trong nhánh; chưa có thì làm A3, A4 trước.

| Mục | Làm gì | Đạt khi |
|---|---|---|
| A2 | Màn chọn sân 31 đổi được `san1`, `san2`, nhớ sân đã chọn. Đọc danh sách từ một mảng để thêm `san3` tới `san9` chỉ tốn một dòng mỗi sân; sân chưa có tệp `.glb` thì ẩn. `san6`, `san8`, `san9` có nhãn "chỉ đấu tự do", không bốc vào đấu hạng | Đổi qua lại 10 lần, `renderer.info.memory` không tăng dần |
| A3 | Sảnh dùng `sanh`, giữ nguyên chữ và phím của màn 03, 04 | Các lối vào ở mục 4 đi tới đúng phòng |
| A4 | Phòng tập, phòng học, phòng thay đồ dùng ba cảnh còn lại | Góc máy đầu của mỗi phòng lấy từ `info.may[0]` |
| A6 | Claude làm: mức hình tự hợp với máy và kiểu Anime, `quality.js` và `anime.js` | Muse chỉ hiện hai ô chọn |

`web/build.mjs` không cần chép `canh/`: trang `/choi/` đọc thẳng `../canh/`. Nếu đổi cách phục vụ thì đổi đường dẫn, đừng chép tệp thành hai bản.

## 4. Chỗ đứng trong phòng (mét, x và z trong game)

- **Sảnh**, phòng 14,4 x 14,4. Bàn Nhật ký (-5,9; -2,2). Cọc rơm, lối vào phòng tập (-6; -5,9). Bảng thẻ tên giữa tường trong, quanh x = -4. Giá shinai x từ 3 tới 5,4 sát tường trong. Kệ giáp sát tường +x, z từ -3,6 tới 0. Hai cửa rèm: tường +z ở hai gian áp chót, tường +x ở gian cuối phía +z. Tường trong là phía -z.
- **Phòng tập**, 10,8 x 9. Ba cọc rơm tại x = -2,9; 0; 2,9, z = -2,55, cọc trái không mặc giáp. Người tập đứng ở vạch trắng z = -1,05, nhìn về -z.
- **Phòng học**, 7,2 x 7,2. Bàn thầy (0; -2,35). Chín bàn trò tại x = -1,9; 0; 1,9 và z = -0,55; 0,85; 2,25.
- **Phòng thay đồ**, 7,2 x 5,4. Kệ giáp x từ 0,35 tới 3,4 sát tường -z. Người đứng thử đồ (1,5; -0,75). Giá năm shinai sát tường +x. Gương (3,05; 1,55).

Chặn đi: hình chữ nhật lùi 0,5 m so với tường, thêm hộp quanh từng món trên. Trong trận giữ nguyên giới hạn của lõi.

## 5. Bảy sân còn lại

Claude dựng, từng sân một, đẩy vào `canh/` trên nhánh `canh/san-va-phong`. Muse kéo nhánh về là có thêm sân, không phải làm gì với chúng ngoài một dòng trong danh sách ở A2.

## 6. Đo khung hình

Sau khi cảnh vào được trận, đo trên máy của Neito: `san2` nặng nhất, dưới 60 khung hình thì báo số và tên card đồ hoạ, đừng tự cắt cảnh. Giới hạn của Claude cho mỗi cảnh: `.glb` tối đa 12 MB, 1,1 triệu tam giác, 60 lưới.

## 7. Kiểm từng việc

```
cd web && npm ci
node canh/xem.mjs sanh            # ảnh ở web/anh/canh
```
Rồi tự chơi qua từng phòng, trả lời từng câu trong báo cáo, câu nào chưa đạt thì sửa trước khi nộp:

1. Nhân vật có đúng cỡ so với cửa, ghế, đèn không?
2. Máy quay có xuyên tường, cột hay đồ đạc không?
3. Nhân vật có đi xuyên món nào ở mục 4 không?
4. Phòng có sáng gấp đôi hay tối đi so với ảnh trong `canh/anh-duyet/` không?
5. Vào ra mỗi phòng 10 lần, bộ nhớ có tăng dần không?

## 8. Không được

- Đẩy lên `main`, sửa `ban-cu/`, `vat-pham/`, `canh/`, `web/canh/`, lõi trận.
- Tải cảnh, ảnh quét, chất liệu có sẵn. Neito cấm đồ quét và đồ mua.
- Hạ chất các cảnh đã duyệt để đạt giới hạn.
- Vẽ chữ Nhật bừa. Không chắc nghĩa thì để trống.

## 9. Báo cáo

Nhánh và mã commit, các dòng `DAT`/`HONG` dán nguyên, ảnh mỗi phòng đã nối, trả lời năm câu ở mục 7, số khung hình và tên card đồ hoạ đã đo, chỗ chưa chắc.

## 10. Chín sân và cách dựng thêm

Cả chín sân đã dựng. Neito đã chấm hai sân đầu và bốn phòng ("đẹp rồi", 29/12); bảy sân sau đã gửi ảnh, chưa có lời chấm. Tên và mô tả là đề xuất của Claude.

| Tệp | Sân | Nền | Giờ, trời | Đấu hạng |
|---|---|---|---|---|
| `san1` | Võ đường gỗ cổ | sàn gỗ | chiều nắng | có |
| `san2` | Rừng tuyết tùng | sàn gỗ trước đền | sáng sớm, sương | có |
| `san3` | Võ đường làng mùa đông | sàn gỗ cũ | trước bình minh, tuyết rơi | có |
| `san4` | Nhà thể chất trường học | sàn gỗ sáng, vạch các môn | trưa | có |
| `san5` | Đại hội | sàn gỗ ghép | đêm, đèn rọi | có |
| `san6` | Bãi cỏ thành cổ | cỏ | trưa xuân, cánh hoa bay | không |
| `san7` | Rừng trúc | sàn gỗ kê thấp | sương sớm | có |
| `san8` | Sân đình làng Việt | gạch đỏ | hoàng hôn | không |
| `san9` | Sân tuyết đêm đuốc | tuyết nện, vạch đỏ cho dễ thấy | đêm trăng, tuyết rơi | không |

Nguyên tắc của luật FIK là sàn gỗ, nên `san6`, `san8`, `san9` chỉ cho đấu tự do.

Số đo chung, theo luật FIK bản 7/2021: sân vuông 10 m tính cả vạch, vạch 8 cm, dấu giữa 35 cm, vạch đứng 50 cm cách tâm 1,4 m, chừa ngoài ít nhất 1,5 m. Gọi `k.vach(0)` là đúng hết. Không để vật gì trong 13 x 13 m, cao 2,7 m quanh sân, vì máy quay bay ở đó.

### Dựng hoặc sửa một sân

Cần Python 3.13, `bpy` 5.3, `scipy`, `pillow`. Máy của Neito chưa có thì **hỏi Neito trước khi cài**.

```
cd canh/nguon
python3 vl.py && python3 la.py            # sinh chất liệu, một lần
python3 chup.py san3 0123 lo              # bốn ảnh thử trong r/; bỏ "lo" để ra ảnh nét, thêm n để bỏ người
NHE=1 KN=0.3 python3 xuat.py san3         # bản thử cho trình duyệt; bỏ KN để ra bản nộp
node goi.mjs xuat/san3.glb ../san3.glb    # thêm chữ "cay" ở cuối nếu cảnh có vật lặp nhiều
cp xuat/san3.hdr xuat/san3.json ..
cd ../../web && node canh/kiem-canh.mjs san3
```

Mỗi sân là một tệp `san<số>.py` có `build()`, `sang()`, `MAY` (góc máy) và `TT` (thông số cho tệp json). Trong Blender z hướng lên: điểm (x, y, z) của game là (x, -z, y). `sang()` chỉ được có một đèn `SUN`; đèn khác tuỳ ý vì sẽ được nướng.

Khóa trong `TT` mà `nap-canh.js` hiểu: `phoi_web` độ phơi, `suong` sương, `ban_kinh_bong` nửa cạnh vùng có bóng (chỗ ngoài vùng này sáng rực, nên phải phủ hết cảnh kín), `hat_roi` tuyết hoặc cánh hoa rơi, `giay` và `mau_giay` độ sáng, màu cửa giấy, `bong_san` độ nhám sàn, `mau_vach` màu vạch, `sang_troi` độ sáng vòm trời, `mau_phu` nhân màu cho một vật liệu.

### Bẫy đã dính

1. Hai mặt cách nhau dưới 1,5 mm sẽ nhấp nháy.
2. Lưới có mặt quay ngược thì nướng ra đen. Mặt đơn dùng `k.quad`, nó tự quay vào giữa cảnh.
3. `nap-canh.js` nhận ra giấy, đèn, vạch, chữ, lửa, trời bằng tên vật liệu. Đừng gộp hay đổi tên vật liệu.
4. Lá cây không nướng được, `xuat.py` cho lá ánh sáng đều theo `la_sang`. Tên phải bắt đầu bằng `la_`.
5. Khe ván sàn không phải lưới thật mà do shader vẽ từ alpha của màu đỉnh, vì khe thật rỗ hạt khi nhìn xa. Sàn phải dùng `k.san`.
