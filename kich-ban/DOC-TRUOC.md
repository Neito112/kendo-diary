# Phần kịch bản sảnh và gói ăn mừng: việc cho Muse

Viết 29/12/2026, sửa 30/12/2026, cho người chỉ thấy repo `Neito112/kendo-diary` và đoạn chữ này. Tệp nằm ở nhánh `kich-ban/sanh-va-an-mung`, thư mục `kich-ban/`.

## 1. Neito muốn gì

Nguyên văn, 29/12/2026:

> ở sảnh thì nhân vật có nhiều hành động và biểu cảm ngẫu nhiên nhé. kịch bản đa dạng vào, càng khó đoán và hài thì càng tốt

> tạo ra các gói ăn mừng chiến thắng nhé

Ngày 30/12 Neito xem hai clip (ba cảnh `ngui-kote`, `dem-gian`, `trum-muoi` và gói `khong-co-gi`) và trả lời:

> Đúng kiểu này

Vậy GIỌNG HÀI của hai clip đó là chuẩn cho mọi phần còn lại. Bản nhỏ của clip ở `kich-ban/mau-duyet/`. Lời đó chỉ chấm giọng hài: từng kịch bản và từng gói chưa làm thì Neito chưa chấm, hình người và phòng trong clip là bản tạm. Những điều dưới đây vẫn là đề xuất của bên lập kế hoạch, chưa phải lời Neito: số lượng 54 và 9, tên và tính các vai, mở gói bằng cách chơi chứ không bán.

Giọng hài: game trông thật như dòng soul, nên cái hài nằm ở nhịp, nét mặt và tình huống. Ai cũng diễn nghiêm túc hết mức. Không múa, không mặt hoạt hình, không trêu người thật, tôn giáo hay vùng miền, không chép điệu nhảy hay dáng ăn mừng của phim, game, người nổi tiếng.

## 2. Tệp trong `kich-ban/`

| Tệp | Là gì |
|---|---|
| `kich-ban.json` | Toàn bộ dữ liệu: `vai`, `kich_ban` (54), `goi_an_mung` (9) |
| `bo-chon.mjs` | Lớp `BoChon`: chọn kịch bản nào, kết nào, lúc nào. Không phụ thuộc gì |
| `dien.mjs` | Hàm `taiNguoi`: diễn một kịch bản đã có động tác bằng three.js |
| `dong-tac/nam-dien.glb`, `nu-dien.glb` | Xương, động tác, đầu cổ tay chân có 34 nét mặt, hai mắt rời. Không có áo quần |
| `dong-tac/<mã>.<nam hoặc nu>.json` | Mặt, mắt, kiếm, đồ rời theo từng khung, 24 khung một giây |
| `kiem-thu.mjs`, `vet-mau.txt` | Kiểm dữ liệu và bộ chọn, so 1890 lượt với bản C++ |
| `kiem-dien.mjs` | Kiểm máy diễn bằng số. Cần `npm ci` trong `web/` |
| `ma-c++/` | Cùng bộ chọn viết bằng C++17 cho Unreal sau này. ĐỪNG chép vào `Source/KendoCore`: `web/build.mjs` biên dịch mọi tệp ở đó sang WebAssembly không có thư viện chuẩn, mà mã này dùng `std::string` và `std::vector` |
| `may-dung.mjs` | Máy dựng động tác bằng mã: dòng thời gian, giải xương, đi bộ, ngồi. Đây là chỗ Muse làm động tác mới |
| `canh/<mã>.mjs`, `canh/MAU.md` | Sáu động tác đã duyệt viết bằng mã, và cách viết cảnh mới |
| `cham-dien.mjs` | Máy chấm: cổ tay, khuỷu, tay xuyên thân, trượt chân, hở sàn, nhịp nín, độ dài |
| `kiem-dung.mjs` | Kiểm máy dựng ra đúng sáu động tác đã duyệt |
| `mac-do.mjs`, `xem.html` | Mặc đồ cho người diễn; trang xem từng cảnh. Trang này CHƯA ai mở trong trình duyệt |
| `mau-duyet/` | Clip và ảnh ghép của bản Neito đã duyệt |
| `rig/` | Phân tích bộ xương, hai bản vá tay gãy, máy đo tay. Đọc `rig/PHAN-TICH.md` trước khi làm động tác |
| `nguon/` | Mã Blender cũ, chỉ để tra cứu. Không cần nữa |

Đã có động tác (cả bản nướng trong `dong-tac/` lẫn bản mã trong `canh/`): ba kịch bản (`ngui-kote` kết B, `dem-gian` kết A, `trum-muoi` kết A) và ba động tác của gói `khong-co-gi`. Còn lại mới có chữ.

## 3. Dạng dữ liệu một kịch bản

`ma`, `ten`, `nhom` (`mot`, `nhieu`, `phanung`, `hiem`), `vai` (mảng mã vai, `ban` là nhân vật người chơi), `cho` (chỗ diễn), `hiem` (`thuong`, `vua`, `hiem`, `cuc`), `nghi_phut`, `giay`, `nhip` (các nhịp theo thứ tự), `ket` (đúng ba kết), `mat_nguoi`, `dao_cu`, `tieng`, `cat_ngang`, và `dieu_kien`:

| Khóa | Nghĩa | Lấy từ `nc` khi gọi `hoi(nc, now)` |
|---|---|---|
| `dung` | người chơi đứng yên từ ngần ấy giây | `dungYen` |
| `xong` | vừa `thua` hoặc vừa `thang` | `tranVua`, về `null` sau khi đã rời sảnh một lần |
| `thua`, `thang` | số trận liên tiếp | `thuaLien`, `thangLien` |
| `gio` | `[từ, tới)`, qua nửa đêm được | `gio`, giờ trên máy người chơi, 0 tới 23 |
| `vang` | số ngày không mở game | `vangNgay`, chỉ tính cho lần vào sảnh đầu |
| `moi`, `len` | vừa mặc đồ mới, vừa lên cấp | `doMoi`, `lenCap`, tắt sau một cảnh có dùng |
| `dem` | đã vào sảnh ngần ấy lần | `lanVao` |
| `can`, `tha` | cờ phải có, cờ bật sau khi diễn trọn: chuyện dài kỳ | bộ chọn tự giữ |

`vaiRanh` là `Set` các mã vai đang có mặt và rảnh. Chỉ có hai người thì đưa `new Set(["ban", "hanh"])`.

## 4. Luật của bộ chọn

- Vào sảnh yên 3 tới 8 giây mới có cảnh đầu. Giữa hai cảnh nghỉ 8 tới 25 giây, thỉnh thoảng lâu hơn nữa. Im lặng là một phần của trò đùa, đừng rút ngắn.
- Không lặp trong 7 cảnh gần nhất. Mỗi cảnh nghỉ `nghi_phut` nhân 0,8 tới 1,3. Ba kết xoay hết rồi mới quay lại, không kết nào ra hai lần liền.
- `kieu: "hut"` (khoảng 9%, chỉ với cảnh đã xem): diễn các nhịp rồi thôi, không có kết. `kieu: "noi"` (14%): xong là nối ngay cảnh khác.
- `nhip` nhân vào tốc độ diễn, `nin` là số giây đứng hình thêm ngay trước kết, `lai` là lần trước bị cắt ngang: cho nhân vật liếc người chơi một cái rồi mới làm lại.
- Chuyện vừa xảy ra (thua, thắng, lên cấp) nặng gấp 7. Hết cảnh thường thì im, không vét cảnh hiếm.
- CHỈ đưa vào `BoChon` những kịch bản đã có động tác, và kết đã có: lọc `kich_ban`, và khi `p.ket` chưa có động tác thì diễn kết đã có. Bản lưu theo mã nên thêm dần không hỏng.
- Gọi `luu(now)` khi rời sảnh, `doc(chu, now)` khi vào, cất cùng dữ liệu kiếm sĩ.

```js
const co = ["ngui-kote", "dem-gian", "trum-muoi"];
const chon = new BoChon(D.kich_ban.filter((k) => co.includes(k.ma)), Date.now());
chon.doc(localStorage.getItem("kd-sanh"), performance.now() / 1000);
// mỗi khung ở sảnh
const p = chon.hoi(nc, now);
if (p) batDauDien(p);
if (dangDien && dienXong) { chon.xong(now); traVeDangDung(); }
if (dangDien && nguoiChoiBamPhim) { chon.cat(now); traVeDangDung(); }
```

## 5. Diễn và cắt ngang

1. `const nam = await taiNguoi({ THREE, GLTFLoader, goc: "../kich-ban/dong-tac/", nguoi: "nam" })`, tương tự `nu`. `scene.add(nam.goc)`. Mét, trục y hướng lên, mặt nhìn về +z. Cảnh viết bằng mã thì thay bằng `const v = dungCanh({ THREE, d: nam, vai: canh.nguoi.nam({ THREE }), dai: canh.dai })`. Cảnh hai người dùng chung một gốc tọa độ: đặt `nam.goc` và `nu.goc` trùng nhau ở chỗ diễn.
2. `const v = await nam.mo("ngui-kote")`, mỗi khung gọi `v.toi(giay)` cho từng người, cùng một `giay`. Trả về `shinai` (đuôi chuôi, mũi, hướng ngược lưỡi, mỗi thứ ba số) và `doRoi` (món, vị trí ba số và quaternion bốn số áp lên lưới của món ở dáng nghỉ), đều trong hệ của `g.scene`, tức con đầu tiên của `nam.goc`.
3. Áo quần lấy từ `vat-pham/mo-hinh/nam-do.glb` (nhánh nhân vật). Tên xương giống nhau: `macDo` trong `mac-do.mjs` gắn từng món vào xương cùng tên. `J.do` ghi các món cảnh đó mặc. PHẢI mặc ít nhất `keikogi` và `hakama`: tệp diễn đã bỏ phần da dưới áo, để trần sẽ thấy lỗ.
4. Tóc nữ thấp ở trán, luôn cho Chị Hạnh quấn `tenugui`.
5. Con muỗi và thanh máu trùm chưa có tệp. Muỗi: bay quanh mặt tới giây 5,6, đậu lên sống mũi tới 7,45, bay lại, bị kẹp ở 10,42. Thanh trùm tên "Muỗi, Kẻ Không Ai Thấy", hiện ở 0,9, vẫn đầy sau cú vả, cạn từ 10,42, rồi chữ lớn "Muỗi đã hạ", dưới là "nhưng không phải bạn hạ".
6. Chữ thoại của `dem-gian`: Bạn 0,8 "Một." 1,9 "Hai." 5,2 "Chín mươi chín." 6,3 "Một trăm!"; Chị Hạnh 10,3 "Một."; Bạn 13,45 "…Một."
7. Người chơi bấm bất cứ phím di chuyển nào thì trả quyền điều khiển trong đúng khung kế tiếp. Trộn từ tư thế đang diễn về dáng đi trong 0,2 giây, không đợi động tác xong. Đồ rời về chỗ cũ, chữ và thanh trùm tắt trong 0,2 giây.
8. Máy quay ở sảnh nhìn từ sau lưng nên không thấy mặt. Khi diễn, máy từ từ vòng ra trước trong 1,2 giây, ngang ngực, tiêu cự chừng 50 mm; bị cắt ngang thì về sau lưng trong 0,3 giây. Cảnh của người khác thì máy đứng yên, để người chơi tự bắt gặp.

## 6. Chỗ nối ăn mừng

`web/src/celebrate.js` đã có `celebration.play`, cách gọi ghi ở `docs/tua-lai.md`. Game gọi sau phần tua lại, chờ `step(dt)` trả về `true`.

- Chỉ diễn khi `mine` là đúng, hoặc ở chế độ xem hai máy đấu. Thua thì không bắt người chơi xem đối thủ ăn mừng.
- Ẩn cả hai `figs`, đặt người diễn ở mép sân, không men trên đầu, `tenugui` trên đầu. Trong sân không có nút ăn mừng: luật cho hủy ippon vì cử chỉ phô trương ([luật thi đấu FIK](https://kendo.rs/files/202107-Regulations-of-Kendo-Shiai-and-Shinpan.pdf), điều 27 và điều 24 phần chi tiết).
- Bốc một trong ba động tác của gói đang chọn, không lặp động tác vừa rồi. Gói chưa có động tác thì không hiện trong danh sách chọn.
- `skip()` và lúc xong phải hiện lại `figs`, gỡ người diễn, trả máy quay.
- Gói đang chọn cất cùng bộ đồ, chọn ở phòng thay đồ cạnh giá kiếm.

Máy quay của gói `khong-co-gi`, mét, gốc ở chân người diễn, người nhìn về +z: động tác 1 đứng ở (0,62 ; 1,42 ; 2,6) nhìn (0,04 ; 1,27 ; 0), 48 mm; động tác 2 đứng ở (0,45 ; 1,5 ; 2,2) nhìn (0,03 ; 1,4 ; 0), 58 mm; động tác 3 đứng ở (-0,9 ; 1,38 ; 3,1) nhìn (0 ; 1,12 ; 0), 42 mm.

## 7. Thứ tự làm và cách kiểm

1. `node kich-ban/kiem-thu.mjs` in ra "đạt: 54 kịch bản, 1890 lượt khớp bản C++". Sau `npm ci` trong `web/`, `node kich-ban/kiem-dien.mjs` in ra "đạt".
2. Gói `khong-co-gi` vào `celebration.play`. Kiểm: thắng một trận, tua lại xong thì diễn, rồi tới màn xem lại từng đòn; F bỏ qua ở bất cứ lúc nào; đấu tiếp trận sau không còn người thừa trong cảnh.
3. Chế độ thử `?canh=<mã>&ket=<0,1,2>` ở trang sảnh: diễn đúng cảnh đó, bỏ qua bộ chọn. Kiểm: ba cảnh đã có diễn được, mã lạ thì báo một dòng rồi chạy bình thường.
4. Bộ chọn chạy thật ở sảnh. Kiểm: để yên 10 phút với bộ đếm in ra bảng lệnh, không cảnh nào lặp trong 7 cảnh gần nhất; bấm W giữa cảnh thì đi được ngay; tải lại trang thì trí nhớ còn. Với mới ba kịch bản, luật 7 cảnh sẽ làm sảnh im sau ba cảnh: đó là đúng, đừng nới luật, thêm động tác thì tự hết.
5. Các kịch bản còn lại, theo cách ở mục 7b. "Đợt 1" chỉ cần một người đứng và đồ đã có. "Đợt 2" cần thêm vai, tư thế ngồi hoặc đồ chưa có.

### 7b. Làm một động tác mới

1. Đọc nhịp và kết trong mục 8, xem lại clip mẫu gần nhất trong `mau-duyet/`, mở tệp `canh/` của nó.
2. Viết `canh/<mã>.mjs` theo `canh/MAU.md`. Cho lên màn hình bằng `dungCanh`, cùng dạng trả về với `d.mo()`.
3. `node kich-ban/cham-dien.mjs <mã> --so` phải in `DAT`. Chỉ dùng `boQua` khi cố ý, có lý do. Hai cảnh mẫu đang có `boQua` cho lỗi thật (Chị Hạnh trượt vào, tay phải rời chuôi lúc hạ kiếm): đừng chép lỗi đó, có đi lại thì dùng `diBo`.
4. Mở `xem.html?ma=<mã>`, quay clip, đặt cạnh clip mẫu và tự trả lời đủ năm câu: có lúc đứng hình ngay trước chỗ buồn cười không; mắt có đi trước đầu không; có ai làm quá, nhảy múa hay cười đùa với máy quay không; tắt chữ đi có còn hiểu không; người đứng cạnh có giữ mặt nghiêm không. Sai một câu thì sửa trước khi gửi.
5. Gửi từng đợt năm cảnh: clip, dòng `DAT`, và điều gì chưa chắc. Bên lập kế hoạch chấm, Neito xem sau cùng.

Thứ tự nên làm: `can-bang-kiem`, `go-chuong`, `nhac-chan`, `vo-sam-seme`, `thua-1`, rồi phần còn lại của đợt 1, rồi các gói ăn mừng, rồi đợt 2.

Còn thiếu, phải tự làm khi tới lượt:

- **Vai:** chỉ có một nam và một nữ. Thầy, Bảo, Chú Tư, Khoa, Vy tạm dùng hai người này với cỡ khác (`goc.scale` 0,94 tới 1,04), màu đồ khác, tenugui khác. Mặt riêng thì chờ Neito.
- **Đồ rời:** chai nước, chuông, muỗi và các món ghi ở dòng "Đồ" của từng kịch bản. Dựng bằng hình khối đơn giản đúng cỡ thật, hoặc đồ CC0 có ghi nguồn.
- **Ngồi:** có sẵn dáng `SEIZA`, xương đúng nhưng hakama hỏng khi gập, xem `rig/PHAN-TICH.md` mục 5. Các cảnh ngồi để sau cùng.

Chưa chốt, đừng tự quyết: giọng nói và tiếng hô; bán hay mở khóa gói; mặt và tên của các vai mới.

## 8. Kho kịch bản

Mỗi mục có phần Kiểm riêng. `duoc()` là hàm của `BoChon`, gọi ở lúc chưa diễn cảnh nào.

### Một mình

#### `ngui-kote` Ngửi kote (đã có động tác, kết B)

Hay gặp · 9 giây · nghỉ 25 phút · đứng giữa sảnh · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 12 giây

1. Tháo một chiếc kote, nhìn vào trong như nhìn xuống giếng.
2. Đưa lên mũi, hít một hơi ngắn. Đứng hình.
3. Liếc trái, liếc phải, không ai thấy.
4. Đưa lên hít lại, lần này dài hơn, mắt nhắm.
- Kết A: Gật gù như thử rượu vang, đeo lại.
- Kết B: Chìa sang cho người đứng cạnh. Người đó nghiêng ra xa dần, mặt không đổi.
- Kết C: Cất kote vào túi, buộc nút, buộc thêm nút nữa.
- Diễn: sốc, ghê, rồi mãn nguyện; lưng ngửa ra. Đồ: kote rời. Tiếng: hít mũi, im bặt.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 12 }`, sai với `dungYen: 11`. `cham-dien.mjs ngui-kote` in `DAT`. Xem đủ ba kết bằng `?canh=ngui-kote&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và giấu kote ra sau lưng, đứng nghiêm. Diễn trọn xong thì cờ `mui` bật.

#### `dem-gian` Đếm suburi (đã có động tác, kết A)

Hay gặp · 14 giây · nghỉ 30 phút · góc tập · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 15 giây

1. Đứng chudan, chém: "Một." Chém: "Hai."
2. Liếc trái, liếc phải.
3. Chém: "Chín mươi chín." Chém: "Một trăm!"
4. Hạ kiếm, thở phào như vừa xong thật.
- Kết A: Chị Hạnh đã đứng sau lưng từ lúc nào: "Một."
- Kết B: Từ ngoài sân vọng vào: "Ai vừa đếm đó?"
- Kết C: Tự thấy có lỗi, làm thêm đúng một cái cho tròn.
- Diễn: gian, tự hào, đông cứng. Đồ: shinai. Tiếng: gió kiếm, tiếng đếm nhỏ dần.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 15 }`, sai với `dungYen: 14`. `cham-dien.mjs dem-gian` in `DAT`. Xem đủ ba kết bằng `?canh=dem-gian&ket=0`, `1`, `2`. Bấm W ở giây thứ 6: người đi được ngay trong khung kế tiếp, và đang giơ thì chém luôn xuống, về chudan.

#### `trum-muoi` Trùm muỗi (đã có động tác, kết A)

Thỉnh thoảng · 14 giây · nghỉ 45 phút · đứng giữa sảnh · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 20 giây

1. Vào chudan cực kỳ nghiêm. Thanh máu trùm hiện ra: MUỖI.
2. Mắt dõi theo con muỗi bay qua bay lại.
3. Nó đậu lên sống mũi. Mắt lé vào.
4. Tự vả một cái. Thanh máu trùm còn nguyên.
- Kết A: Chị Hạnh đi ngang, kẹp gọn con muỗi bằng hai ngón tay, đi tiếp.
- Kết B: Muỗi đậu lên tsuba. Đành ngồi nhìn nhau.
- Kết C: Hiện chữ: MUỖI THẮNG. Nhân vật cúi chào muỗi.
- Diễn: tập trung, mắt lé, tủi thân. Đồ: shinai, con muỗi, thanh máu trùm. Tiếng: vo ve, nhạc trùm đứt quãng, chát.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 20 }`, sai với `dungYen: 19`. `cham-dien.mjs trum-muoi` in `DAT`. Xem đủ ba kết bằng `?canh=trum-muoi&ket=0`, `1`, `2`. Bấm W ở giây thứ 6: người đi được ngay trong khung kế tiếp, và muỗi bay mất, thanh trùm tắt theo.

#### `khan-tuot` Tenugui tuột (đợt 2)

Hay gặp · 11 giây · nghỉ 20 phút · ghế dài · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 10 giây

1. Quấn tenugui rất điêu luyện, động tác nào ra động tác đó.
2. Buông tay. Khăn tuột xuống che kín mắt.
3. Đứng yên, coi như cố ý.
- Kết A: Quấn lại. Tuột đúng y như cũ, cùng một nhịp.
- Kết B: Mò mẫm bước đi, chào nhầm cái cột.
- Kết C: Lật khăn lên một bên như tóc mái, đi tiếp.
- Diễn: tự tin rồi trống rỗng. Đồ: tenugui. Tiếng: vải sột soạt.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 10 }`, sai với `dungYen: 9`. `cham-dien.mjs khan-tuot` in `DAT`. Xem đủ ba kết bằng `?canh=khan-tuot&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và khăn rơi hẳn, chụp lấy, đứng nghiêm.

#### `hakama-dam` Giẫm hakama (đợt 1)

Hay gặp · 6 giây · nghỉ 20 phút · lối đi · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Quay người thật oai để đi.
2. Giẫm trúng gấu hakama của chính mình, khựng lại giữa chừng.
- Kết A: Biến cú vấp thành fumikomi, hô "Men!" nhỏ xíu.
- Kết B: Từ từ nhấc chân ra, nhìn xuống sàn như lỗi của sàn.
- Kết C: Đi lùi ra khỏi khung hình.
- Diễn: oai, hoảng nửa giây, oai lại. Đồ: không. Tiếng: vải căng, chân dậm.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs hakama-dam` in `DAT`. Xem đủ ba kết bằng `?canh=hakama-dam&ket=0`, `1`, `2`. Bấm W ở giây thứ 2: người đi được ngay trong khung kế tiếp, và bấm phím là bước vấp thành bước đi luôn.

#### `soi-guong` Nói chuyện với gương (đợt 2)

Hay gặp · 12 giây · nghỉ 25 phút · trước gương · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 10 giây

1. Đứng trước gương chỉnh chudan từng chút.
2. Làm mặt dữ. Dữ hơn. Dữ hơn nữa.
3. Bất giác nháy mắt với mình.
- Kết A: Thầy hiện ra trong gương, đứng phía sau, cũng đang nhìn.
- Kết B: Cúi chào gương. Gương chào chậm hơn một nhịp. Đứng lặng.
- Kết C: Thử mặt dữ lần cuối, hắt hơi.
- Diễn: dữ, làm duyên, muốn độn thổ. Đồ: gương. Tiếng: không có gì, càng im càng tốt.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 10 }`, sai với `dungYen: 9`. `cham-dien.mjs soi-guong` in `DAT`. Xem đủ ba kết bằng `?canh=soi-guong&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và giả vờ lau gương.

#### `te-chan` Tê chân (đợt 2)

Hay gặp · 13 giây · nghỉ 30 phút · hàng ngồi · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 25 giây

1. Ngồi seiza đẹp như tượng.
2. Đứng dậy. Nửa thân trên đứng, nửa dưới chưa tới.
3. Bước một bước bằng bàn chân không phải của mình.
- Kết A: Đi như robot tới cột, ôm cột, nét mặt vẫn thanh thản.
- Kết B: Ngồi xuống lại. "Ngồi thêm chút cho tĩnh tâm."
- Kết C: Bảo chạy tới chọc đúng bắp chân. Hét không ra tiếng.
- Diễn: thanh thản ở trên, đau khổ ở mắt. Đồ: không. Tiếng: dây đàn căng dần.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 25 }`, sai với `dungYen: 24`. `cham-dien.mjs te-chan` in `DAT`. Xem đủ ba kết bằng `?canh=te-chan&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và đi được ngay, nhưng ba bước đầu cà nhắc.

#### `ngu-mokuso` Mokuso hơi sâu (đợt 2)

Hay gặp · 14 giây · nghỉ 30 phút · hàng ngồi · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 30 giây

1. Nhắm mắt mokuso, hơi thở đều.
2. Đầu gật một cái, dựng lên. Gật cái nữa.
3. Ngả dần sang phải tới góc không thể tin được mà chưa đổ.
- Kết A: Tự giật mình, hô "Men!", mở mắt, nhìn quanh.
- Kết B: Tựa hẳn lên vai người bên cạnh. Người đó cũng đang ngủ.
- Kết C: Bật dậy ngồi thẳng, gật gù: "Ngộ ra rồi."
- Diễn: bình yên quá mức. Đồ: không. Tiếng: ngáy nhẹ một tiếng.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 30 }`, sai với `dungYen: 29`. `cham-dien.mjs ngu-mokuso` in `DAT`. Xem đủ ba kết bằng `?canh=ngu-mokuso&ket=0`, `1`, `2`. Bấm W ở giây thứ 6: người đi được ngay trong khung kế tiếp, và mở mắt trong một khung hình, coi như chưa ngủ.

#### `can-bang-kiem` Kiếm trên ngón tay (đợt 1)

Thỉnh thoảng · 11 giây · nghỉ 25 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 15 giây

1. Dựng shinai trên một ngón tay, giữ thăng bằng.
2. Kiếm nghiêng, chạy theo. Nghiêng nữa, chạy nữa.
3. Ra khỏi khung hình.
- Kết A: Tiếng "cộp". Quay lại, không còn kiếm, đi bộ thong thả.
- Kết B: Chạy ngược lại từ phía bên kia, kiếm vẫn đứng.
- Kết C: Thầy đưa trả cây kiếm. Hai người không nói gì.
- Diễn: tập trung kiểu xiếc. Đồ: shinai. Tiếng: chân trần chạy lạch bạch.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 15 }`, sai với `dungYen: 14`. `cham-dien.mjs can-bang-kiem` in `DAT`. Xem đủ ba kết bằng `?canh=can-bang-kiem&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và chụp kiếm lại, vào chudan.

#### `go-chuong` Hô thử (đợt 1)

Hay gặp · 8 giây · nghỉ 25 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Nhìn quanh, hít một hơi thật sâu.
2. Kiai hết cỡ. Ra tiếng vỡ giọng cao vút.
- Kết A: Ho hai cái, chỉ vào cổ, như bị cảm.
- Kết B: Cả hàng NPC quay đầu cùng lúc, rồi cùng quay lại.
- Kết C: Con thạch sùng trên tường đáp lại một tiếng, hay hơn.
- Diễn: hùng hổ rồi sững. Đồ: không. Tiếng: tiếng hô vỡ giọng, vọng xa.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs go-chuong` in `DAT`. Xem đủ ba kết bằng `?canh=go-chuong&ket=0`, `1`, `2`. Bấm W ở giây thứ 3: người đi được ngay trong khung kế tiếp, và nuốt tiếng hô vào trong.

#### `phui-san` Hạt bụi (đợt 2)

Hay gặp · 10 giây · nghỉ 20 phút · mép sân · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Thấy một hạt bụi trên sàn gỗ vừa lau.
2. Cúi nhặt, không dính tay. Nhặt lần hai.
3. Thổi. Hạt bụi bay một vòng, đáp đúng chỗ cũ.
- Kết A: Lấy chân che hạt bụi, đứng nghiêm.
- Kết B: Lấy giẻ lau nguyên cả sân vì một hạt.
- Kết C: Cúi chào hạt bụi, nhường.
- Diễn: kỹ tính, bực, chịu thua. Đồ: giẻ lau. Tiếng: một tiếng thổi.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs phui-san` in `DAT`. Xem đủ ba kết bằng `?canh=phui-san&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và hạt bụi còn đó cho lần sau.

#### `dem-tien-shinai` Kiểm tra tre (đợt 1)

Hay gặp · 11 giây · nghỉ 25 phút · giá kiếm · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Ngắm dọc thân shinai một mắt như thợ súng.
2. Vuốt tìm dằm. Gật đầu. Không có dằm.
3. Khựng. Từ từ giơ ngón tay lên nhìn.
- Kết A: Rút dằm ra: bé tới mức phải ngửi mới thấy. Mặt như trúng tên.
- Kết B: Xin băng cá nhân, quấn hết nửa bàn tay.
- Kết C: Đưa kiếm cho Bảo: "Kiểm tra hộ anh." Hai giây sau: "Á."
- Diễn: chuyên gia rồi mếu. Đồ: shinai. Tiếng: tre cọ tay.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs dem-tien-shinai` in `DAT`. Xem đủ ba kết bằng `?canh=dem-tien-shinai&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và giấu ngón tay, cầm kiếm lại.

#### `day-men` Dây men (đợt 1)

Hay gặp · 13 giây · nghỉ 25 phút · ghế dài · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 12 giây

1. Buộc dây men sau đầu, tay làm nhanh như máy.
2. Buông ra. Hai dây dài lệch nhau cả gang.
3. Tháo, buộc lại. Lệch y như cũ, đổi bên.
- Kết A: Lấy tay bẻ cho một bên ngắn lại bằng niềm tin.
- Kết B: Người phía sau thò tay buộc hộ trong một giây rồi đi.
- Kết C: Đội luôn, nghiêng đầu để hai dây trông bằng nhau.
- Diễn: qua khe men chỉ thấy mắt đảo; người đọc bằng vai và cổ. Đồ: men. Tiếng: dây rít.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 12 }`, sai với `dungYen: 11`. `cham-dien.mjs day-men` in `DAT`. Xem đủ ba kết bằng `?canh=day-men&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và đứng nghiêm, dây vẫn lệch.

#### `tap-ngau` Tập cho ngầu (đợt 1)

Thỉnh thoảng · 10 giây · nghỉ 30 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 18 giây

1. Quay lưng về phía máy quay, kiếm vác vai, ngoái đầu lại.
2. Đợi gió. Không có gió.
3. Tự lấy tay phẩy cho hakama bay.
- Kết A: Có gió thật, tenugui bay dính vào mặt.
- Kết B: Giữ dáng lâu quá, chuột rút cổ.
- Kết C: Chị Hạnh bật quạt máy giúp, số 3.
- Diễn: lạnh lùng gượng gạo. Đồ: shinai, quạt. Tiếng: một nốt shakuhachi, tắt giữa chừng.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 18 }`, sai với `dungYen: 17`. `cham-dien.mjs tap-ngau` in `DAT`. Xem đủ ba kết bằng `?canh=tap-ngau&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và bỏ dáng, gãi đầu.

#### `nhac-chan` Ngón chân (đợt 1)

Hay gặp · 9 giây · nghỉ 20 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Tập suri-ashi, lướt rất êm.
2. Ngón út gặp chân ghế dài.
3. Đứng im. Mười giây không thở.
- Kết A: Tiếp tục lướt, êm hơn, chậm hơn, mắt ngấn nước.
- Kết B: Cúi chào cái ghế.
- Kết C: Fumikomi bằng chân kia cho quên.
- Diễn: mím môi, cánh mũi phập phồng. Đồ: ghế dài. Tiếng: cộp, rồi im tuyệt đối.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs nhac-chan` in `DAT`. Xem đủ ba kết bằng `?canh=nhac-chan&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và đi được ngay, tập tễnh.

#### `nuoc-chai` Chai nước (đợt 2)

Hay gặp · 8 giây · nghỉ 20 phút · ghế dài · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Đang đeo men, khát quá, cầm chai nước lên uống.
2. Miệng chai gõ cạch vào nan men.
- Kết A: Thử nghiêng đầu ba góc khác nhau. Cạch, cạch, cạch.
- Kết B: Lấy ống hút ra, thao tác của người đã từng trải.
- Kết C: Đổ thẳng qua men. Gật đầu hài lòng.
- Diễn: đọc bằng cổ và vai. Đồ: men, chai nước. Tiếng: cạch.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs nuoc-chai` in `DAT`. Xem đủ ba kết bằng `?canh=nuoc-chai&ket=0`, `1`, `2`. Bấm W ở giây thứ 3: người đi được ngay trong khung kế tiếp, và đặt chai xuống.

#### `kiem-noi` Micro shinai (đợt 1)

Thỉnh thoảng · 10 giây · nghỉ 35 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 25 giây

1. Cầm ngược shinai, gõ gõ vào đầu chuôi như thử micro.
2. Mấp máy hát, tay đưa ra phía khán giả tưởng tượng.
3. Lên nốt cao, quỳ một gối.
- Kết A: Có tiếng vỗ tay thật. Một người. Thầy.
- Kết B: Mở mắt ra, đang quỳ trước cô lao công.
- Kết C: Cúi chào bốn phía, có mời cả cọc rơm lên chào.
- Diễn: say sưa. Đồ: shinai. Tiếng: chỉ có tiếng thở và gõ chuôi, không có lời hát.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 25 }`, sai với `dungYen: 24`. `cham-dien.mjs kiem-noi` in `DAT`. Xem đủ ba kết bằng `?canh=kiem-noi&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và kiếm quay một vòng về lại hông.

#### `lat-zekken` Zekken ngược (đợt 1)

Thỉnh thoảng · 9 giây · nghỉ 30 phút · trước bảng tên · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Thấy ai cũng nhìn bụng mình.
2. Ưỡn ngực, tưởng được ngưỡng mộ.
3. Nhìn xuống: zekken đeo ngược.
- Kết A: Trồng cây chuối cho mọi người đọc.
- Kết B: Giả vờ là chữ nghệ thuật.
- Kết C: Xoay lại. Giờ thì lộn trái.
- Diễn: hãnh diện rồi đơ. Đồ: zekken. Tiếng: không.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs lat-zekken` in `DAT`. Xem đủ ba kết bằng `?canh=lat-zekken&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và lấy hai tay che bụng.

#### `khoi-dong` Khởi động quá đà (đợt 1)

Hay gặp · 10 giây · nghỉ 20 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: lúc nào cũng được

1. Xoay cổ, xoay vai, xoay hông, càng lúc càng nhanh.
2. Nghe "rắc" một tiếng to.
3. Dừng. Kiểm tra từng bộ phận.
- Kết A: Hóa ra là cây shinai trên giá.
- Kết B: Thấy khỏe hơn hẳn, xoay tiếp bên kia để "rắc" cho đều.
- Kết C: Đi thẳng tới ghế, ngồi xuống, tập xong.
- Diễn: nhiệt tình, nghi ngờ. Đồ: không. Tiếng: rắc.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs khoi-dong` in `DAT`. Xem đủ ba kết bằng `?canh=khoi-dong&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và đứng nghiêm, cổ còn hơi vẹo.

#### `vo-sam-seme` Seme cây cột (đợt 1)

Hay gặp · 11 giây · nghỉ 25 phút · cây cột · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 20 giây

1. Vào chudan trước cây cột, từ từ ép tới.
2. Cột không lùi. Lùi lại nửa bước, tôn trọng.
3. Đổi góc. Cột vẫn giữ trung tâm.
- Kết A: Cúi chào: "Em thua."
- Kết B: Đánh nhẹ một cái, tự giơ cờ cho cột.
- Kết C: Nói nhỏ với người đi qua: "Nó đọc được mình."
- Diễn: nghiêm túc tuyệt đối. Đồ: shinai. Tiếng: sàn gỗ kêu nhẹ.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 20 }`, sai với `dungYen: 19`. `cham-dien.mjs vo-sam-seme` in `DAT`. Xem đủ ba kết bằng `?canh=vo-sam-seme&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và tra kiếm, chào cột.

### Từ hai người

#### `nguoi-doi-dien-cui` Cúi chào không dứt (đợt 2)

Hay gặp · 12 giây · nghỉ 25 phút · cửa sảnh · vai: nhân vật của bạn, Bảo · khi nào: lúc nào cũng được

1. Hai người cúi chào nhau. Đứng lên cùng lúc, thấy người kia còn cúi, vội cúi lại.
2. Lệch nhịp. Cúi nữa. Thấp hơn.
- Kết A: Hai cái đầu cụng nhau. Cùng cúi xin lỗi. Cụng nữa.
- Kết B: Cả hai xuống tới zarei, nằm chào.
- Kết C: Chị Hạnh đi qua giữa, hai người đứng nghiêm.
- Diễn: lễ phép tăng dần thành hoảng. Đồ: không. Tiếng: cốp.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs nguoi-doi-dien-cui` in `DAT`. Xem đủ ba kết bằng `?canh=nguoi-doi-dien-cui&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và bạn đứng thẳng, Bảo vẫn còn cúi.

#### `mui-lan` Cái kẹp mũi (đợt 2)

Hay gặp · 10 giây · nghỉ 20 phút · ghế dài · vai: Chị Hạnh, Bảo · khi nào: đã xem "Ngửi kote"

1. Từ sau vụ kote, Chị Hạnh ngồi đọc sách, mũi kẹp một cái kẹp phơi đồ, mặt bình thản.
2. Bảo đi tới, há miệng định hỏi.
- Kết A: Chị lấy sẵn cái kẹp thứ hai, kẹp cho Bảo.
- Kết B: Cả hàng ngồi phía sau đều đã kẹp.
- Kết C: Chị nhìn sang bạn. Nhìn rất lâu.
- Diễn: bình thản. Đồ: kẹp phơi đồ. Tiếng: tách.
- Kiểm: `duoc()` trả về đúng với `{}` khi cờ `mui` đã bật, sai khi chưa có cờ. `cham-dien.mjs mui-lan` in `DAT`. Xem đủ ba kết bằng `?canh=mui-lan&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và mọi người gỡ kẹp cùng lúc, coi như không có gì.

#### `gia-cua-khoa` Bảng giá sống (đợt 2)

Hay gặp · 13 giây · nghỉ 25 phút · giá đồ · vai: Khoa, Bảo · khi nào: lúc nào cũng được

1. Bảo khoe đôi kote mới. Khoa chỉ liếc: "Bốn mũi, da máy, đi được một mùa."
2. Bảo khoe men. "Đẹp. Của ai cho mượn vậy?"
- Kết A: Thầy đi qua. Khoa nhìn bộ đồ cũ của thầy, quỳ xuống.
- Kết B: Bảo hỏi: "Còn em?" Khoa nghĩ lâu quá, Bảo bỏ đi.
- Kết C: Bảo hỏi giá bộ của Khoa. Khoa nhìn trước nhìn sau: "Đừng nói vợ anh."
- Diễn: chuyên gia, xẹp dần. Đồ: kote, men. Tiếng: không.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs gia-cua-khoa` in `DAT`. Xem đủ ba kết bằng `?canh=gia-cua-khoa&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và khoa liếc đồ bạn, gật nhẹ, không nói giá.

#### `tra-chu-tu` Ly trà của chú Tư (đợt 2)

Hay gặp · 12 giây · nghỉ 25 phút · bàn thấp · vai: Chú Tư, nhân vật của bạn · khi nào: lúc nào cũng được

1. Chú Tư rót trà cho bạn, rót tới tràn mới dừng.
2. Bạn uống một ngụm. Mắt mở to dần.
- Kết A: "Trà này chú pha từ thứ Hai."
- Kết B: Bạn hô "Men!" không kiểm soát, chú gật: "Tỉnh chưa?"
- Kết C: Chú rót ly hai. Bạn nhìn vào máy quay, cầu cứu.
- Diễn: lịch sự cố gắng. Đồ: bình trà, ly. Tiếng: rót nước rất dài.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs tra-chu-tu` in `DAT`. Xem đủ ba kết bằng `?canh=tra-chu-tu&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và bạn đặt ly xuống, chú rót đầy lại. Diễn trọn xong thì cờ `tra` bật.

#### `dep-1` Dép ai (đợt 2)

Hay gặp · 11 giây · nghỉ 15 phút · thềm cửa · vai: Chú Tư, Bảo, Vy · khi nào: lúc nào cũng được

1. Hàng dép xếp thẳng tắp ngoài thềm. Chú Tư đếm. Đếm lại.
2. Cầm lên một chiếc màu xanh, một chiếc màu nâu.
- Kết A: Nhìn từng bàn chân người đi qua.
- Kết B: Mang luôn, đi rất ngẩng cao đầu.
- Kết C: Hỏi Bảo. Bảo rút chân vào trong hakama.
- Diễn: điều tra viên. Đồ: dép tổ ong. Tiếng: dép kéo lẹp kẹp.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs dep-1` in `DAT`. Xem đủ ba kết bằng `?canh=dep-1&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và chú nhìn chân bạn. Diễn trọn xong thì cờ `dep` bật.

#### `dep-2` Dép ai, phần hai (đợt 2)

Thỉnh thoảng · 12 giây · nghỉ 15 phút · thềm cửa · vai: Chú Tư, Khoa · khi nào: đã xem "Dép ai"

1. Chú Tư dán một tờ giấy lên cột: "Ai cầm nhầm dép xanh, chú không giận."
2. Đứng cạnh tờ giấy, khoanh tay, rất giận.
- Kết A: Khoa chấm: "Dép tổ ong đời đầu, bản đó giờ hiếm."
- Kết B: Vy đọc xong, nhìn xuống chân mình, đi lùi ra.
- Kết C: Gió thổi tờ giấy dính vào mặt chú.
- Diễn: giận có giáo dục. Đồ: tờ giấy. Tiếng: không.
- Kiểm: `duoc()` trả về đúng với `{}` khi cờ `dep` đã bật, sai khi chưa có cờ. `cham-dien.mjs dep-2` in `DAT`. Xem đủ ba kết bằng `?canh=dep-2&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và chú chỉ vào tờ giấy. Diễn trọn xong thì cờ `dep2` bật.

#### `dep-3` Dép ai, hồi kết (đợt 2)

Hiếm · 13 giây · nghỉ 30 phút · thềm cửa · vai: Chú Tư, Thầy · khi nào: đã xem "Dép ai, phần hai"

1. Thầy bước ra thềm. Chân trái dép nâu, chân phải dép xanh.
2. Chú Tư nhìn thấy. Thời gian ngừng.
- Kết A: Chú cúi chào thật sâu, mang chân đất đi về.
- Kết B: Thầy: "Dép võ đường rộng rãi." Chú: "Dạ, rộng rãi."
- Kết C: Chú gỡ tờ giấy xuống, nhai.
- Diễn: nhận ra sự thật. Đồ: dép, tờ giấy. Tiếng: một tiếng mõ.
- Kiểm: `duoc()` trả về đúng với `{}` khi cờ `dep2` đã bật, sai khi chưa có cờ. `cham-dien.mjs dep-3` in `DAT`. Xem đủ ba kết bằng `?canh=dep-3&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và hai người cùng nhìn bạn, im lặng.

#### `quat-may` Chiến tranh quạt máy (đợt 2)

Hay gặp · 13 giây · nghỉ 25 phút · cạnh quạt · vai: Bảo, Khoa, Vy · khi nào: lúc nào cũng được

1. Trời nóng, một cây quạt, ba người. Quạt quay tới ai người đó giang tay áo.
2. Bảo lén giữ đầu quạt lại.
- Kết A: Hai người kia đi theo hướng quạt như hoa hướng dương.
- Kết B: Thầy tới, đứng yên trước quạt. Không ai nói gì nữa.
- Kết C: Vy rút phích. "Tĩnh tâm tự nhiên mát."
- Diễn: sung sướng theo nhịp quay. Đồ: quạt máy. Tiếng: quạt cọt kẹt.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs quat-may` in `DAT`. Xem đủ ba kết bằng `?canh=quat-may&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và quạt quay về phía bạn, ba cái đầu quay theo.

#### `dien-thoai-mokuso` Chuông lúc mokuso (đợt 2)

Hay gặp · 13 giây · nghỉ 30 phút · hàng ngồi · vai: Bảo, Thầy, Chị Hạnh · khi nào: lúc nào cũng được

1. Cả hàng nhắm mắt mokuso. Im phăng phắc.
2. Điện thoại rung bần bật trong túi ai đó. Không ai mở mắt.
3. Rung lần hai. Từng người lén hé một mắt.
- Kết A: Là của thầy. Mọi người nhắm mắt lại, rất chặt.
- Kết B: Bảo nghe máy, thì thầm: "Má, con đang mokuso."
- Kết C: Tài xế gọi: "Anh ơi, em tới cổng rồi." Ba người cùng định đứng dậy.
- Diễn: nhắm một mắt. Đồ: điện thoại. Tiếng: rung trên sàn gỗ.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs dien-thoai-mokuso` in `DAT`. Xem đủ ba kết bằng `?canh=dien-thoai-mokuso&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và mọi người nhắm lại ngay.

#### `ho-diem` Trọng tài tay ngang (đợt 2)

Hay gặp · 11 giây · nghỉ 25 phút · mép sân · vai: Bảo, nhân vật của bạn, Khoa · khi nào: lúc nào cũng được

1. Hai người đi ngược chiều, né cùng bên, rồi cùng bên kia, ba lần.
2. Khoa đứng ngoài giơ tay như phất cờ.
- Kết A: "Hansoku, ra khỏi lối đi."
- Kết B: Hai người vào sonkyo, chào, rồi mới đi qua nhau.
- Kết C: Khoa phất cờ cho người thứ ba vừa lách qua giữa.
- Diễn: lịch sự bế tắc. Đồ: hai cái quạt giấy làm cờ. Tiếng: chân lướt.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs ho-diem` in `DAT`. Xem đủ ba kết bằng `?canh=ho-diem&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và bạn bước thẳng, Bảo dạt ra.

#### `vy-lau-san` Đua lau sàn (đợt 2)

Thỉnh thoảng · 12 giây · nghỉ 30 phút · dọc sảnh · vai: Vy, Bảo · khi nào: lúc nào cũng được

1. Vy và Bảo chống giẻ ở vạch, nhìn nhau.
2. Lao đi, mông cao hơn đầu.
3. Vy dẫn trước, ngoái lại cười.
- Kết A: Rồi hết sàn. Tiếng "rầm" ngoài khung hình.
- Kết B: Thầy đứng cuối đường chạy. Cả hai thắng gấp, dừng ngay ngón chân thầy.
- Kết C: Chú Tư lau rất chậm ở làn ba, về nhất vì đi từ đầu.
- Diễn: quyết thắng. Đồ: giẻ lau. Tiếng: chân trần dồn dập.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs vy-lau-san` in `DAT`. Xem đủ ba kết bằng `?canh=vy-lau-san&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và hai người dạt sang hai bên bạn.

#### `chi-hanh-doc` Đọc đòn quá giỏi (đợt 2)

Thỉnh thoảng · 11 giây · nghỉ 25 phút · giữa sảnh · vai: Chị Hạnh, Bảo · khi nào: lúc nào cũng được

1. Bảo rón rén tới sau lưng định hù.
2. Chị Hạnh không quay lại: "Chân phải."
3. Bảo đổi chân. "Trái."
- Kết A: Bảo đứng một chân, bí.
- Kết B: Bảo bỏ cuộc quay đi. "Dây hakama tuột rồi."
- Kết C: Bảo hù được thật. Chị không nhúc nhích. Ba giây sau mới: "A."
- Diễn: bình thản và cụt hứng. Đồ: không. Tiếng: sàn kẽo kẹt.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs chi-hanh-doc` in `DAT`. Xem đủ ba kết bằng `?canh=chi-hanh-doc&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và chị nói số bước bạn vừa đi.

#### `chup-anh` Chụp ảnh đội (đợt 2)

Thỉnh thoảng · 13 giây · nghỉ 40 phút · giữa sảnh · vai: Khoa, Bảo, Vy, Chú Tư · khi nào: lúc nào cũng được

1. Khoa đặt điện thoại hẹn giờ, chạy về hàng.
2. Mọi người gồng mặt nghiêm. Đếm ba, hai.
3. Điện thoại đổ xuống.
- Kết A: Ảnh ra: trần nhà, rất nét.
- Kết B: Lần hai Khoa chạy, trượt, có mặt trong ảnh dưới dạng một vệt mờ.
- Kết C: Chụp được, chỉ thầy đứng phía sau là cười.
- Diễn: gồng, tan rã. Đồ: điện thoại. Tiếng: tiếng tách.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs chup-anh` in `DAT`. Xem đủ ba kết bằng `?canh=chup-anh&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và mọi người vẫy bạn vào hàng.

#### `muon-bang` Mượn chút (đợt 2)

Hay gặp · 11 giây · nghỉ 20 phút · ghế dài · vai: Bảo, nhân vật của bạn · khi nào: lúc nào cũng được

1. Bảo mượn tenugui. Rồi mượn dây. Rồi mượn kote.
2. Bạn đưa hết món này tới món kia, mỗi lúc một chậm.
- Kết A: Bảo mặc đủ bộ của bạn, chào: "Anh tập không? Đồ đâu?"
- Kết B: Bảo trả lại: một chiếc kote. Chiếc kia "đang phơi".
- Kết C: Bảo mượn luôn chỗ ngồi.
- Diễn: rộng lượng cạn dần. Đồ: tenugui, dây, kote. Tiếng: không.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs muon-bang` in `DAT`. Xem đủ ba kết bằng `?canh=muon-bang&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và bảo ôm đồ đứng nghiêm.

#### `sua-dong-tac` Chuỗi sửa lỗi (đợt 2)

Hay gặp · 14 giây · nghỉ 30 phút · góc tập · vai: Vy, Khoa, Chú Tư, Thầy · khi nào: lúc nào cũng được

1. Vy sửa tay cho người mới. Khoa sửa tay cho Vy. Chú Tư sửa tay cho Khoa.
2. Một hàng dài người sửa tay cho nhau.
- Kết A: Thầy đứng cuối hàng, nhìn. Tất cả bỏ tay xuống.
- Kết B: Người mới quay lại, sửa tay cho thầy. Đúng thật.
- Kết C: Sửa xong cả hàng cầm ngược hết.
- Diễn: ai cũng là sư phụ. Đồ: shinai. Tiếng: không.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs sua-dong-tac` in `DAT`. Xem đủ ba kết bằng `?canh=sua-dong-tac&ket=0`, `1`, `2`. Bấm W ở giây thứ 6: người đi được ngay trong khung kế tiếp, và cả hàng quay sang nhìn tay bạn.

### Phản ứng theo người chơi

#### `bo-quen` Bạn đi đâu rồi (đợt 1)

Hay gặp · 13 giây · nghỉ 10 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: bạn đứng yên từ 60 giây

1. Đứng chờ. Nhìn vào máy quay. Nhìn đi.
2. Gõ gõ vào màn hình từ phía trong, áp mặt nhìn ra.
3. Lấy tay che mắt nhìn xa xa.
- Kết A: Ngồi xuống, mở bánh mì ra ăn. Bạn quay lại, giấu vào men.
- Kết B: Thì thầm với NPC: "Chắc đi lấy nước." Cả hai gật.
- Kết C: Tự bấm thử phím tưởng tượng, tự đi được, giật mình.
- Diễn: chán, tò mò, chột dạ. Đồ: bánh mì. Tiếng: gõ kính.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 60 }`, sai với `dungYen: 59`. `cham-dien.mjs bo-quen` in `DAT`. Xem đủ ba kết bằng `?canh=bo-quen&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và bánh mì biến mất, nuốt vội.

#### `bo-quen-lau` Bạn đi thật rồi (đợt 2)

Thỉnh thoảng · 14 giây · nghỉ 20 phút · giữa sảnh · vai: nhân vật của bạn, Chị Hạnh, Bảo · khi nào: bạn đứng yên từ 180 giây

1. Đèn sảnh hạ bớt. Mọi người thôi giữ dáng, ngồi xuống thở.
2. Chị Hạnh cởi dép ra xoa chân. Bảo hát.
- Kết A: Bạn động chuột: đèn bật, tất cả ở đúng vị trí, hơi thở hổn hển.
- Kết B: Có người vào quét, quét luôn quanh chân nhân vật.
- Kết C: Họ bắt đầu đóng vai bạn: "Để tao đánh men, à hụt."
- Diễn: tan ca. Đồ: chổi, dép. Tiếng: tiếng thở dài tập thể.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 180 }`, sai với `dungYen: 179`. `cham-dien.mjs bo-quen-lau` in `DAT`. Xem đủ ba kết bằng `?canh=bo-quen-lau&ket=0`, `1`, `2`. Bấm W ở giây thứ 6: người đi được ngay trong khung kế tiếp, và về vị trí trong nửa giây.

#### `thua-1` Thua về (đợt 1)

Hay gặp · 10 giây · nghỉ 10 phút · cửa sảnh · vai: nhân vật của bạn · khi nào: vừa thua

1. Vào sảnh, đứng yên một lúc.
2. Diễn lại đòn vừa thua bằng tay không, chậm rãi.
3. Dừng ở chỗ sai. Gật gù.
- Kết A: Diễn lại, lần này thắng, tự giơ cờ cho mình rất nhỏ.
- Kết B: Chỉ vào chân mình, mắng nó.
- Kết C: Chú Tư đưa ly trà. Không nói gì. Đỡ hẳn.
- Diễn: tiếc, rồi tỉnh ra. Đồ: không. Tiếng: không.
- Kiểm: `duoc()` trả về đúng với `{ tranVua: "thua" }`, sai với `tranVua: null`. `cham-dien.mjs thua-1` in `DAT`. Xem đủ ba kết bằng `?canh=thua-1&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và hít một hơi, về tư thế.

#### `thua-3` Thua ba trận (đợt 2)

Hay gặp · 13 giây · nghỉ 20 phút · cửa sảnh · vai: nhân vật của bạn, Chú Tư, Chị Hạnh · khi nào: thua 3 trận liền

1. Bước vào, cả sảnh đang ồn bỗng im. Ai cũng rất tử tế.
2. Bảo kéo ghế. Vy quạt.
- Kết A: Chị Hạnh: "Chị từng thua một năm." Dừng. "Năm lớp Một."
- Kết B: Chú Tư rót trà. Mùi trà làm bạn quên hẳn trận đấu.
- Kết C: Cọc rơm được đẩy tới trước mặt: đối thủ vừa sức.
- Diễn: ngượng vì được thương. Đồ: ghế, ly trà. Tiếng: sảnh im bớt.
- Kiểm: `duoc()` trả về đúng với `{ thuaLien: 3 }`, sai với `thuaLien: 2`. `cham-dien.mjs thua-3` in `DAT`. Xem đủ ba kết bằng `?canh=thua-3&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và mọi người giải tán như tình cờ.

#### `thua-5` Đánh thử cọc rơm (đợt 2)

Thỉnh thoảng · 13 giây · nghỉ 40 phút · góc tập · vai: nhân vật của bạn · khi nào: thua 5 trận liền

1. Đứng trước cọc rơm, xin một trận lấy lại tinh thần.
2. Chào. Sonkyo. Cọc rơm không sonkyo.
3. Đánh một men thật đẹp.
- Kết A: Cánh tay cọc rơm bật lại trúng mặt. Aiuchi.
- Kết B: Bảng tên võ đường: thẻ cọc rơm được treo cao hơn một hàng.
- Kết C: Thắng! Chạy một vòng. Chào lại cọc rơm, lễ phép.
- Diễn: mong manh. Đồ: cọc rơm. Tiếng: rơm xào xạc.
- Kiểm: `duoc()` trả về đúng với `{ thuaLien: 5 }`, sai với `thuaLien: 4`. `cham-dien.mjs thua-5` in `DAT`. Xem đủ ba kết bằng `?canh=thua-5&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và chào cọc rơm rồi thôi.

#### `thang-1` Thắng về (đợt 1)

Hay gặp · 9 giây · nghỉ 10 phút · cửa sảnh · vai: nhân vật của bạn · khi nào: vừa thắng

1. Bước vào, mặt lạnh như chưa có gì.
2. Đi ngang qua NPC chậm hơn bình thường.
3. Không ai hỏi. Đi lại lần nữa, chậm hơn.
- Kết A: Ho một tiếng. Vẫn không ai hỏi.
- Kết B: Bảo hỏi: "Anh mới tới hả?"
- Kết C: Chị Hạnh, không ngẩng lên: "Men thứ hai đẹp." Cười cả buổi.
- Diễn: giấu đầu hở đuôi. Đồ: không. Tiếng: bước chân cố ý hơi to.
- Kiểm: `duoc()` trả về đúng với `{ tranVua: "thang" }`, sai với `tranVua: null`. `cham-dien.mjs thang-1` in `DAT`. Xem đủ ba kết bằng `?canh=thang-1&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và thôi không khoe nữa.

#### `thang-5` Chuỗi thắng (đợt 2)

Thỉnh thoảng · 12 giây · nghỉ 30 phút · cửa sảnh · vai: nhân vật của bạn, Bảo, Vy, Khoa · khi nào: thắng 5 trận liền

1. Bạn đi tới đâu mọi người dạt ra tới đó, sàn như tự mở.
2. Bảo xin chữ ký lên đầu mình.
- Kết A: Hào quang tới cái cửa thì cụng đầu vào xà.
- Kết B: Khoa định giá lại đồ bạn: "Tăng rồi."
- Kết C: Thầy gọi tên bạn. "Lau sàn."
- Diễn: thần thái rồi về với đất. Đồ: bút lông. Tiếng: bước chân vang.
- Kiểm: `duoc()` trả về đúng với `{ thangLien: 5 }`, sai với `thangLien: 4`. `cham-dien.mjs thang-5` in `DAT`. Xem đủ ba kết bằng `?canh=thang-5&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và mọi người bình thường lại. Diễn trọn xong thì cờ `chuoi` bật.

#### `dut-chuoi` Đứt chuỗi thắng (đợt 2)

Thỉnh thoảng · 10 giây · nghỉ 20 phút · cửa sảnh · vai: nhân vật của bạn, Bảo · khi nào: vừa thua, đã xem "Chuỗi thắng"

1. Bảo đang giơ tấm giấy "8 TRẬN THẮNG" chờ ở cửa.
2. Thấy mặt bạn. Lật tấm giấy lại.
- Kết A: Mặt sau: "KHÔNG SAO ĐÂU", viết sẵn từ trước.
- Kết B: Mặt sau: danh sách đi chợ.
- Kết C: Bảo ăn luôn tấm giấy.
- Diễn: nhanh trí. Đồ: tấm giấy. Tiếng: giấy sột.
- Kiểm: `duoc()` trả về đúng với `{ tranVua: "thua" }` khi cờ `chuoi` đã bật, sai với `tranVua: null`, sai khi chưa có cờ. `cham-dien.mjs dut-chuoi` in `DAT`. Xem đủ ba kết bằng `?canh=dut-chuoi&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và bảo giấu tấm giấy sau lưng.

#### `khuya` Nửa đêm (đợt 2)

Hay gặp · 13 giây · nghỉ 30 phút · giữa sảnh · vai: nhân vật của bạn · khi nào: từ 23 giờ tới 4 giờ

1. Sảnh chỉ còn một ngọn đèn. Nhân vật ngáp, mắt nhắm mắt mở.
2. Đứng ngủ, kiếm chống cằm.
- Kết A: Chỉ đồng hồ. Chỉ bạn. Chỉ đồng hồ.
- Kết B: Mộng du tập suburi, rất đúng kỹ thuật, hơn lúc thức.
- Kết C: Chăn từ đâu rơi xuống vai. Chú Tư rón rén đi ra.
- Diễn: díp mắt. Đồ: shinai, chăn, đồng hồ. Tiếng: dế kêu, thạch sùng.
- Kiểm: `duoc()` trả về đúng với `{ gio: 23 }`, sai với `gio: 4`. `cham-dien.mjs khuya` in `DAT`. Xem đủ ba kết bằng `?canh=khuya&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và mở mắt, tỉnh được đúng bốn giây.

#### `sang-som` Sáng tinh mơ (đợt 2)

Hay gặp · 11 giây · nghỉ 30 phút · thềm cửa · vai: nhân vật của bạn, Chú Tư · khi nào: từ 4 giờ tới 7 giờ

1. Năm giờ sáng, chú Tư đã tập dưỡng sinh ngoài thềm bằng shinai.
2. Vẫy bạn vào tập cùng. Động tác chậm vô tận.
- Kết A: Bạn thấy oải hơn cả đấu ba trận.
- Kết B: Chú dừng giữa động tác. Chú ngủ rồi.
- Kết C: Chú: "Tuổi trẻ dậy sớm vậy là có chuyện buồn hả con?"
- Diễn: ngái ngủ và rạng rỡ. Đồ: shinai, bình trà. Tiếng: gà gáy xa.
- Kiểm: `duoc()` trả về đúng với `{ gio: 4 }`, sai với `gio: 7`. `cham-dien.mjs sang-som` in `DAT`. Xem đủ ba kết bằng `?canh=sang-som&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và chú vẫn tập một mình.

#### `lau-khong-gap` Lâu quá không gặp (đợt 2)

Hay gặp · 13 giây · nghỉ 60 phút · cửa sảnh · vai: nhân vật của bạn, Bảo, Chị Hạnh · khi nào: vắng 3 ngày

1. Bạn vào sảnh. Mạng nhện trên giá đồ của bạn.
2. Mọi người dừng lại, nheo mắt nhìn.
- Kết A: Bảo: "Anh là người mới hả? Để em chỉ."
- Kết B: Chị Hạnh đưa lại cây kiếm, đã bôi dầu sẵn. "Biết em sẽ quay lại."
- Kết C: Con nhện dọn đồ dời nhà, quay lại chào.
- Diễn: ngại, ấm lòng. Đồ: mạng nhện, shinai. Tiếng: cửa kéo kẽo kẹt.
- Kiểm: `duoc()` trả về đúng với `{ vangNgay: 3 }`, sai với `vangNgay: 2`. `cham-dien.mjs lau-khong-gap` in `DAT`. Xem đủ ba kết bằng `?canh=lau-khong-gap&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và mọi người vẫy tay.

#### `do-moi` Đồ mới (đợt 2)

Hay gặp · 11 giây · nghỉ 15 phút · phòng thay đồ ra sảnh · vai: nhân vật của bạn, Khoa · khi nào: vừa mặc đồ mới

1. Mặc đồ mới bước ra, đi cứng đơ vì sợ nhăn.
2. Đứng ở chỗ nhiều ánh sáng nhất.
- Kết A: Quên gỡ tem giá sau lưng. Khoa gỡ hộ, đọc giá, ngồi xuống.
- Kết B: Màu chàm dính hết ra tay. Lỡ quệt lên mặt.
- Kết C: Áo mới kêu sột soạt, mokuso ai cũng nghe.
- Diễn: trưng bày. Đồ: tem giá. Tiếng: vải mới sột soạt.
- Kiểm: `duoc()` trả về đúng với `{ doMoi: true }`, sai với `doMoi: false`. `cham-dien.mjs do-moi` in `DAT`. Xem đủ ba kết bằng `?canh=do-moi&ket=0`, `1`, `2`. Bấm W ở giây thứ 4: người đi được ngay trong khung kế tiếp, và đi lại bình thường, tem vẫn còn.

#### `len-cap` Thẻ tên lên hàng (đợt 2)

Hay gặp · 13 giây · nghỉ 60 phút · trước bảng tên · vai: nhân vật của bạn, Thầy, Vy · khi nào: vừa lên cấp

1. Thầy treo thẻ tên của bạn lên hàng trên.
2. Bạn nhìn thẻ. Lùi ra nhìn. Lại gần nhìn.
- Kết A: Thẻ rơi. Bạn chụp được bằng tốc độ chưa từng có trong trận.
- Kết B: Vy: "Chúc mừng! Giờ anh dạy em nhé." Mặt bạn tái đi.
- Kết C: Thẻ hơi nghiêng. Cả đêm không ai ngủ được cho tới khi có người chỉnh lại.
- Diễn: rưng rưng, hoảng nhẹ. Đồ: thẻ gỗ. Tiếng: gỗ gõ gỗ.
- Kiểm: `duoc()` trả về đúng với `{ lenCap: true }`, sai với `lenCap: false`. `cham-dien.mjs len-cap` in `DAT`. Xem đủ ba kết bằng `?canh=len-cap&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và chỉnh thẻ lại ngay ngắn.

### Hiếm

#### `an-mung-som` Ăn mừng sớm (đợt 2)

Hiếm · 14 giây · nghỉ 90 phút · sân ở sảnh · vai: Bảo, Chị Hạnh, nhân vật của bạn · khi nào: lúc nào cũng được

1. Bảo đánh trúng một men đẹp. Trọng tài giơ cờ.
2. Bảo nhảy lên, giơ hai tay, chạy vòng.
3. Trọng tài hội ý. Vẫy chéo hai cờ phía dưới: torikeshi.
- Kết A: Bảo đứng im giữa cú nhảy thứ hai, đáp xuống rất khẽ.
- Kết B: Bảo ăn mừng tiếp nhưng chậm dần, chuyển thành bài khởi động.
- Kết C: Chị Hạnh: "Đẹp lắm. Tiếc thật." Chụp một tấm.
- Diễn: đỉnh cao và vực thẳm. Đồ: cờ trọng tài. Tiếng: trống, rồi tắt.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs an-mung-som` in `DAT`. Xem đủ ba kết bằng `?canh=an-mung-som&ket=0`, `1`, `2`. Bấm W ở giây thứ 6: người đi được ngay trong khung kế tiếp, và trận tập tan, ai về chỗ nấy.

#### `thay-cuoi` Thầy cười (đợt 2)

Rất hiếm · 12 giây · nghỉ 240 phút · giữa sảnh · vai: Thầy, nhân vật của bạn, Bảo, Khoa · khi nào: đã vào sảnh 15 lần

1. Thầy đọc tờ giấy trên cột. Khóe miệng thầy nhích lên nửa phân.
2. Cả sảnh chết lặng.
- Kết A: Có người đánh rơi khay ly.
- Kết B: Bảo khóc.
- Kết C: Khóe miệng về chỗ cũ. "Các em nhìn gì?" Sau này không ai tin bạn đã thấy.
- Diễn: nửa phân. Đồ: tờ giấy. Tiếng: im tới nghe được ruồi.
- Kiểm: `duoc()` trả về đúng với `{ lanVao: 15 }`, sai với `lanVao: 14`. `cham-dien.mjs thay-cuoi` in `DAT`. Xem đủ ba kết bằng `?canh=thay-cuoi&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và thầy đã nghiêm lại, bạn không chắc mình thấy gì.

#### `coc-rom-song` Cọc rơm (đợt 2)

Rất hiếm · 12 giây · nghỉ 240 phút · góc tập · vai: nhân vật của bạn · khi nào: từ 22 giờ tới 4 giờ

1. Nhân vật chào cọc rơm rồi quay đi.
2. Phía sau, cọc rơm cúi chào lại. Nhân vật không thấy. Chỉ bạn thấy.
- Kết A: Quay phắt lại. Cọc rơm đứng yên. Nghiêng đầu nhìn nó rất lâu.
- Kết B: Lần này có gió. Có gió không?
- Kết C: Hôm sau thẻ tên cọc rơm có thật trên bảng.
- Diễn: vô tư. Đồ: cọc rơm. Tiếng: rơm sột một tiếng.
- Kiểm: `duoc()` trả về đúng với `{ gio: 22 }`, sai với `gio: 4`. `cham-dien.mjs coc-rom-song` in `DAT`. Xem đủ ba kết bằng `?canh=coc-rom-song&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và cọc rơm đứng yên như chưa từng.

#### `doi-vai` Đổi vai (đợt 1)

Hiếm · 13 giây · nghỉ 180 phút · giữa sảnh · vai: nhân vật của bạn, Chị Hạnh · khi nào: bạn đứng yên từ 45 giây, đã vào sảnh 8 lần

1. Nhân vật nhìn ra ngoài, giơ tay điều khiển như đang cầm chuột kéo bạn.
2. Kéo lên trên. Chờ. Kéo mạnh hơn.
- Kết A: Lắc đầu: "Trễ quá."
- Kết B: Quay sang chị Hạnh: "Con này không nghe lời."
- Kết C: Tự vào seme, hết stamina, thở dốc.
- Diễn: nghiêm nghị của huấn luyện viên. Đồ: không. Tiếng: tiếng nhấp chuột.
- Kiểm: `duoc()` trả về đúng với `{ dungYen: 45, lanVao: 8 }`, sai với `dungYen: 44`. `cham-dien.mjs doi-vai` in `DAT`. Xem đủ ba kết bằng `?canh=doi-vai&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và giật mình, đổi lại vai ngay.

#### `mua-dot` Mưa dột (đợt 2)

Hiếm · 14 giây · nghỉ 180 phút · giữa sảnh · vai: Chú Tư, Bảo, Vy, Thầy · khi nào: lúc nào cũng được

1. Một giọt nước rơi trúng đầu Bảo. Bảo dịch sang. Giọt nữa trúng tiếp.
2. Chú Tư đặt ly trà hứng. Vy đặt men ngửa hứng.
- Kết A: Tiếng nhỏ giọt thành nhịp, cả hội vô thức suburi theo.
- Kết B: Thầy bước đúng giữa các giọt, khô nguyên.
- Kết C: Chú Tư uống ly vừa hứng: "Nhạt hơn trà chú."
- Diễn: chịu trận. Đồ: ly, men, xô. Tiếng: mưa mái tôn, tách tách.
- Kiểm: `duoc()` trả về đúng với `{}`. `cham-dien.mjs mua-dot` in `DAT`. Xem đủ ba kết bằng `?canh=mua-dot&ket=0`, `1`, `2`. Bấm W ở giây thứ 6: người đi được ngay trong khung kế tiếp, và mọi người hứng nước tiếp quanh bạn.

#### `hop-mat-doi-thu` Đối thủ ghé chơi (đợt 2)

Hiếm · 13 giây · nghỉ 120 phút · cửa sảnh · vai: nhân vật của bạn, Bảo · khi nào: vừa thua, đã vào sảnh 5 lần

1. Đối thủ vừa thắng bạn bước vào sảnh. Hai bên nhìn nhau, nhạc trùm nổi lên.
2. Đi về phía nhau. Rất chậm.
- Kết A: "Lúc nãy tôi để quên khăn."
- Kết B: Cùng rút ra... danh thiếp quán phở gần đó.
- Kết C: Hỏi: "Đòn cuối của anh, chỉ lại được không?" Hai người tập tới khuya, bạn thấy bóng họ sau shoji.
- Diễn: căng rồi hiền. Đồ: tenugui. Tiếng: trống trầm, tắt phụt.
- Kiểm: `duoc()` trả về đúng với `{ tranVua: "thua", lanVao: 5 }`, sai với `lanVao: 4`. `cham-dien.mjs hop-mat-doi-thu` in `DAT`. Xem đủ ba kết bằng `?canh=hop-mat-doi-thu&ket=0`, `1`, `2`. Bấm W ở giây thứ 5: người đi được ngay trong khung kế tiếp, và đối thủ cúi chào bạn.

## 9. Chín gói ăn mừng


### `khong-co-gi` Không Có Gì Đâu (đã có động tác)

Khiêm tốn, cố lắm mới giấu được. Mở khi: có sẵn.

1. Quay lưng lại đấm khẽ ba cái vào không khí, quay lại mặt lạnh tanh (5.6 giây)
2. Phủi bụi vai, nhìn thẳng, khóe miệng lọt ra nụ cười rồi giật lại (5.2 giây)
3. Cúi chào hơi lâu, vai rung bần bật, đứng lên mặt nghiêm (5.6 giây)
- Máy quay: Ngang ngực, máy đứng yên, cắt chậm hơn cần thiết nửa giây. Tiếng: Im lặng, tiếng vải, một tiếng mõ nhỏ ở cuối.
- Kiểm: gói có trong danh sách của người chơi mới. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `chu-nha` Chủ Nhà Hiếu Khách

Thắng xong lo tiếp đãi. Mở khi: thắng 10 trận.

1. Rót trà mời đối thủ, ly của mình đầy hơn (6 giây)
2. Kéo ghế, phủi ghế, mời người thua ngồi (5 giây)
3. Gói bánh mì đưa mang về, dặn đi đường cẩn thận (6 giây)
- Máy quay: Từ sau vai đối thủ, nhìn lên. Tiếng: Rót nước, ghế kéo, quạt máy.
- Kiểm: trước mốc “thắng 10 trận” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `giao-su` Giáo Sư Zanshin

Phân tích chiến thắng không ai hỏi. Mở khi: đọc hết 29 trang sách.

1. Dùng mũi shinai vẽ lên sàn sơ đồ đòn cuối, càng vẽ càng rối (7 giây)
2. Chiếu lại đòn bằng tay không, tự đóng hai vai, tự thua một lần (7 giây)
3. Đẩy gọng kính không tồn tại, gật với chính mình (4 giây)
- Máy quay: Máy từ trên xuống ở động tác vẽ, sau đó cận mặt. Tiếng: Phấn viết bảng, một người vỗ tay lẻ.
- Kiểm: trước mốc “đọc hết 29 trang sách” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `quen-tay` Tay Nhanh Hơn Não

Người thắng nhưng đồ đạc thì không. Mở khi: thua 3 trận liền rồi thắng.

1. Ném kote lên bắt sau lưng, trượt, bắt lại bằng chân (5 giây)
2. Tra kiếm vào hông thật oai, trượt ba lần, lần bốn kẹp nách (6 giây)
3. Vuốt tóc, tenugui bay ra, kéo theo luôn vẻ ngầu (5 giây)
- Máy quay: Chếch thấp, đẩy tới chậm như phim, rồi giật lùi khi hỏng. Tiếng: Trống phim đứt đoạn.
- Kiểm: trước mốc “thua 3 trận liền rồi thắng” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `ngu-ngon` Dễ Như Ngủ

Buồn ngủ vì thắng dễ quá. Mở khi: thắng 2:0 dưới 60 giây.

1. Ngáp, chống shinai ngủ đứng, đổ nghiêng, tự đỡ (6 giây)
2. Lấy men làm gối, chỉnh gối hai lần cho đúng ý (6 giây)
3. Mộng du vào chudan, vẫn đúng tư thế (5 giây)
- Máy quay: Máy đứng yên ở tầm sàn. Tiếng: Dế, một tiếng ngáy.
- Kiểm: trước mốc “thắng 2:0 dưới 60 giây” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `gia-dinh` Gọi Về Nhà

Thắng thì phải khoe má. Mở khi: vào sảnh 7 ngày khác nhau.

1. Gọi điện: "Má, con thắng!" Nghe. Nghe tiếp. "Dạ, con ăn rồi." (7 giây)
2. Giơ điện thoại quay một vòng cho má xem sảnh, má chỉ thấy trần (6 giây)
3. Cúi chào điện thoại, cúi thấp hơn cả chào thầy (5 giây)
- Máy quay: Cận mặt, ngang mắt. Tiếng: Tiếng má nghe loáng thoáng, không rõ lời.
- Kiểm: trước mốc “vào sảnh 7 ngày khác nhau” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `trum-cuoi` Trùm Cuối

Tự thắp sáng cho mình như trùm game. Mở khi: thắng Musashi hai kiếm.

1. Đi chậm về máy, đèn từng cột bật theo bước, bước cuối đèn hỏng (7 giây)
2. Cắm shinai đứng xuống sàn, không đứng, giữ bằng một ngón tay cho tới hết cảnh (6 giây)
3. Thanh máu trùm tên mình hiện ra, còn một vạch, vội lấy tay che (5 giây)
- Máy quay: Từ thấp lên, lùi theo bước. Tiếng: Hợp xướng trầm, tắt theo đèn.
- Kiểm: trước mốc “thắng Musashi hai kiếm” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `dong-doi` Có Phước Cùng Hưởng

Cả đội ăn mừng, bạn chịu trận. Mở khi: thắng một trận đội.

1. Đội tung bạn lên, lần ba quên đỡ (6 giây)
2. Năm người cùng cúi chào, lệch nhau thành làn sóng (5 giây)
3. Chụp ảnh đội, bạn bị che đúng cái mặt (6 giây)
- Máy quay: Máy lùi rộng, có người chạy qua ống kính. Tiếng: Hò dô, dép lẹp kẹp.
- Kiểm: trước mốc “thắng một trận đội” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.

### `tinh-lang` Tĩnh

Gói duy nhất không hài. Mở khi: đạt 1 Dan.

1. Quay về phía sân, cúi chào thật sâu, giữ ba giây (6 giây)
2. Lau dọc thân shinai bằng khăn, chậm, một lần (7 giây)
3. Ngồi seiza đặt men trước mặt, nhắm mắt, một hơi thở thấy khói (8 giây)
- Máy quay: Rất xa, rất chậm, ngược sáng. Tiếng: Gió qua shoji.
- Kiểm: trước mốc “đạt 1 Dan” gói bị khóa và ghi rõ mốc đó; vừa đạt mốc thì mở, tải lại trang vẫn mở. Thắng ba trận liền thì không động tác nào diễn hai lần kề nhau. Bấm F giữa chừng thì tới thẳng màn xem lại từng đòn, không còn đồ rời sót trong cảnh.
