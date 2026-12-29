# Nhật ký Kendo: phần cảnh (sân đấu và phòng)

Claude soạn. Đọc xong tệp này là làm được, không cần tài liệu nào ngoài kho. Mọi đường dẫn tính từ gốc kho `kendo-diary`, nhánh `canh/san-va-phong`.

**Neito đã duyệt hình** hai sân đầu và bốn phòng ("đẹp rồi", 29/12). Ảnh duyệt nằm ở `canh/anh-duyet/`. Đó là chuẩn cho bảy sân còn lại: ngang chất đó mới nộp. Neito chưa xem bản chạy trong trình duyệt, và từng bác một bản cũ vì "như Minecraft".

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

## 3. Việc A: đưa sáu cảnh vào bản chơi

Làm trước. Mỗi mục một commit.

| Mục | Làm gì | Đạt khi |
|---|---|---|
| A1 | Thay `buildDojo` trong trận bằng `napCanh`, mặc định `san1` | Trận chạy đủ ba phút trên `san1`, hai vạch xuất phát nằm dưới chân hai người, máy quay không xuyên cột |
| A2 | Màn chọn sân 31 đổi được `san1`, `san2`, nhớ sân đã chọn | Đổi qua lại 10 lần, `renderer.info.memory` không tăng dần |
| A3 | Sảnh dùng `sanh`, giữ nguyên chữ và phím của màn 03, 04 | Các lối vào ở mục 4 đi tới đúng phòng |
| A4 | Phòng tập, phòng học, phòng thay đồ dùng ba cảnh còn lại | Góc máy đầu của mỗi phòng lấy từ `info.may[0]` |
| A5 | Màn chờ khi nạp; cảnh tải hỏng thì về dojo cũ | Chặn mạng tệp `.glb` thì game vẫn chơi được, không màn đen |
| A6 | Mức hình thấp: bóng 1024, tỉ lệ điểm ảnh 1 | Có nút trong Cài đặt, đổi không cần tải lại trang |

`web/build.mjs` không cần chép `canh/`: trang `/choi/` đọc thẳng `../canh/`. Nếu đổi cách phục vụ thì đổi đường dẫn, đừng chép tệp thành hai bản.

## 4. Chỗ đứng trong phòng (mét, x và z trong game)

- **Sảnh**, phòng 14,4 x 14,4. Bàn Nhật ký (-5,9; -2,2). Cọc rơm, lối vào phòng tập (-6; -5,9). Bảng thẻ tên giữa tường trong, quanh x = -4. Giá shinai x từ 3 tới 5,4 sát tường trong. Kệ giáp sát tường +x, z từ -3,6 tới 0. Hai cửa rèm: tường +z ở hai gian áp chót, tường +x ở gian cuối phía +z. Tường trong là phía -z.
- **Phòng tập**, 10,8 x 9. Ba cọc rơm tại x = -2,9; 0; 2,9, z = -2,55, cọc trái không mặc giáp. Người tập đứng ở vạch trắng z = -1,05, nhìn về -z.
- **Phòng học**, 7,2 x 7,2. Bàn thầy (0; -2,35). Chín bàn trò tại x = -1,9; 0; 1,9 và z = -0,55; 0,85; 2,25.
- **Phòng thay đồ**, 7,2 x 5,4. Kệ giáp x từ 0,35 tới 3,4 sát tường -z. Người đứng thử đồ (1,5; -0,75). Giá năm shinai sát tường +x. Gương (3,05; 1,55).

Chặn đi: hình chữ nhật lùi 0,5 m so với tường, thêm hộp quanh từng món trên. Trong trận giữ nguyên giới hạn của lõi.

## 5. Việc B: bảy sân còn lại

Tên và mô tả là đề xuất của Claude, Neito chưa chọn từng sân. Làm **một sân mỗi lượt**, gửi ảnh cho Neito xem rồi mới sang sân sau.

Số đo chung, theo luật FIK bản 7/2021: sân vuông 10 m tính cả vạch, vạch trắng 8 cm, dấu giữa 35 cm, vạch đứng 50 cm cách tâm 1,4 m, chừa ngoài ít nhất 1,5 m. Gọi `k.vach(0)` là đúng hết, đừng tự kẻ. Không để vật gì trong 13 x 13 m, cao 2,7 m quanh sân, vì máy quay bay ở đó.

| Tệp | Sân | Nền | Giờ, trời | Phải có | Số đo riêng |
|---|---|---|---|---|---|
| `san3` | Võ đường làng mùa đông | sàn gỗ cũ | trước bình minh, tuyết ngoài cửa | cửa trượt hé thấy tuyết, đèn giấy, lò than hibachi, xà thấp | lòng nhà 13,5 x 13,5, trần 3,6 |
| `san4` | Nhà thể chất trường học | sàn gỗ sáng, thêm vạch màu của môn khác | trưa, sáng đều | sân khấu có màn, cửa kính cao, thang gỗ áp tường, cờ trường tự vẽ | 24 x 18, trần 8, vạch màu nhạt hơn vạch trắng |
| `san5` | Đại hội | sàn gỗ ghép | đêm, đèn rọi giữa | khán đài bốn phía, khán giả là khối tối mờ, bàn trọng tài, bảng điểm | 40 x 34, trần 14, khán đài từ 9 m trở ra |
| `san6` | Bãi cỏ thành cổ | cỏ ngắn, vạch bằng dây trắng | trưa xuân | anh đào nở, tường đá ghép nghiêng, hào nước, màn vải maku | tường cao 6 tới 9, cách tâm 18 trở ra |
| `san7` | Rừng trúc | sàn gỗ kê thấp | sương sớm | trúc dày, hàng rào tre, lối đá, đèn đá | trúc đường kính 8 tới 12 cm, cao 12 tới 16 |
| `san8` | Sân đình làng Việt | gạch đỏ Bát Tràng | hoàng hôn | mái đình cong ngói mũi hài, cây đa, chum nước, cổng làng | gạch 30 x 30 cm, mái đầu đao cong lên |
| `san9` | Sân tuyết đêm đuốc | tuyết nện phẳng | đêm, tuyết rơi | bốn giỏ lửa kagaribi, tùng phủ tuyết, hàng rào gỗ | giỏ lửa cao 1,6, đặt ở góc (±7,6; ±7,6) |

`san6`, `san8`, `san9` không phải sàn gỗ nên trái với nguyên tắc của luật. Chỉ mở cho đấu tự do, **không cho vào đấu hạng**.

`san6` cần chất liệu cỏ, `san8` cần gạch và ngói, `san9` cần tuyết, `san5` cần bê tông: thêm hàm vào `canh/nguon/vl.py` theo mẫu `reu`, `da`. Cỡ ô đã ghi sẵn trong `SIZE` của `dung.py`.

Phần đã có sẵn, dùng lại, đừng viết mới: sàn ván, cửa giấy, chấn song, đấu củng, trần ô, chiếu, bảng thẻ tên, bàn thờ, trống, ghế, đèn giấy, tranh chữ, giá shinai, giáp bày (`bophan.py`); tuyết tùng, cây phong, dương xỉ, đá, đèn đá, cổng torii, đền, nền đất (`ngoaitroi.py`); phòng chữ nhật có cột và cửa (`phong()` trong `phongoc.py`).

### Cách dựng một sân
Cần Python 3.13, `bpy` 5.3, `scipy`, `pillow`. Máy của Neito chưa có thì **hỏi Neito trước khi cài**.

```
cd canh/nguon
python3 vl.py && python3 la.py            # sinh chất liệu, một lần, hơn một phút
cp san_mau.py san3.py                     # sửa nội dung
NHE=1 KN=0.2 python3 xuat.py san3         # bản thử, nhiễu một chút
NHE=1 python3 xuat.py san3                # bản nộp
node goi.mjs xuat/san3.glb ../san3.glb    # thêm chữ "cay" ở cuối nếu cảnh có nhiều cây
cp xuat/san3.hdr xuat/san3.json ..
```
`goi.mjs` cần ba gói `@gltf-transform/core`, `extensions`, `functions`. Cài ở thư mục ngoài kho, không thêm vào `web/package.json`. PowerShell: đặt `$env:NHE="1"` trước lệnh.

Trong Blender z hướng lên: điểm (x, y, z) của game là (x, -z, y) của Blender. Mặt sân luôn ở z = 0, đất quanh sàn gỗ thấp hơn. `sang()` chỉ được có một đèn `SUN`; đèn khác thì tuỳ ý vì sẽ được nướng.

### Bẫy đã dính
1. Hai mặt cách nhau dưới 1,5 mm sẽ nhấp nháy. `goi.mjs` để vị trí 16 bit, đừng hạ.
2. Lưới có mặt quay ngược thì nướng ra đen. Mặt đơn dùng `k.quad`, nó tự quay vào giữa cảnh.
3. Vật liệu trùng số bị gộp thì mất tên, mà `nap-canh.js` nhận ra giấy, đèn, vạch, chữ bằng tên. Đừng gộp vật liệu.
4. Lá cây không nướng được, `xuat.py` cho lá ánh sáng trời đều. Lá mới phải có tên bắt đầu bằng `la_`.
5. Nắng quá gắt ngoài trời thì hạ `nhan_sang` trong `TT`, đừng chỉnh từng vật liệu.
6. Hoa văn lặp thấy ngay ở sàn. Sàn gỗ phải dùng `k.san`, nó cắt vân riêng cho từng tấm.

## 6. Giới hạn cho trình duyệt

Mỗi cảnh: `.glb` tối đa 12 MB, trong đó ảnh tối đa 6 MB; `.hdr` tối đa 0,6 MB; tối đa 1,1 triệu tam giác và 60 lưới. Đây là mức Claude đặt, chưa đo trên máy thật. Sau A1, đo khung hình trên máy của Neito: `san2` nặng nhất, dưới 60 khung hình thì báo số, đừng tự cắt cảnh.

## 7. Kiểm từng việc

```
cd web && npm ci
node canh/kiem-canh.mjs san3      # phải ra "DAT tất cả"
node canh/xem.mjs san3            # ảnh ở web/anh/canh
```
Rồi tự soi ảnh, trả lời từng câu trong báo cáo, câu nào chưa đạt thì sửa trước khi nộp:

1. Cột xám 1,7 m cạnh cửa, ghế, đèn có đúng cỡ người không?
2. Có món nào lơ lửng, xuyên nhau, hay hở khe thấy trời không?
3. Vân gỗ, gạch, lá có lặp thành ô nhìn thấy không?
4. Vạch sân, dấu giữa có rõ từ góc máy trận không?
5. Đặt cạnh ảnh trong `canh/anh-duyet/`, có kém chất hơn không? Kém ở đâu?
6. Nhìn thoáng một giây có gọi đúng tên sân không?

## 8. Không được

- Đẩy lên `main`, sửa `ban-cu/`, `vat-pham/`, lõi trận, `web/canh/kiem-canh.mjs`.
- Tải cảnh, ảnh quét, chất liệu có sẵn. Neito cấm đồ quét và đồ mua. Phông chữ duy nhất là Yuji Syuku, giấy phép OFL kèm trong `canh/nguon/font/`.
- Hạ chất các cảnh đã duyệt để đạt giới hạn.
- Vẽ chữ Nhật bừa. Không chắc nghĩa thì để trống.

## 9. Báo cáo

Nhánh và mã commit, các dòng `DAT`/`HONG` dán nguyên, ảnh ba góc mỗi sân, trả lời sáu câu ở mục 7, số khung hình và tên card đồ hoạ đã đo, chỗ chưa chắc.
