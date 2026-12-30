# Đợt 1: nền menu, sảnh, đường vào trận, lưu đòn

Mỗi mục đứng riêng: có tệp phải đụng, cách chạy, trường hợp lạ, thứ không được đổi, và bài kiểm của nó. Làm theo thứ tự. Xong mục nào thì chạy bài kiểm mục đó, rồi một commit.

Đợt 0 đã có `save.js`, `progress.js`, `exam.js`, `book.json`, `questions.json`. Phần nào chưa xong thì làm nốt trước, theo tên hàm trong `web/kiem/don-vi.mjs`. Sách và đề thi đợt này chưa cần màn hình, nhưng bài kiểm đơn vị của chúng vẫn phải qua.

## Quy ước chung

**Mở trang.** `main.js` đọc địa chỉ:

| Địa chỉ | Ra gì |
|---|---|
| `choi/` | Giao diện mới, màn 01 |
| `choi/?man=05` | Giao diện mới, thẳng vào màn 05 |
| `choi/?ban=thu`, hoặc có `kiem=1` mà không có `man` | Bảng thử cũ như hôm nay. `web/e2e.mjs` đang dựa vào nó |
| thêm `kiem=1` | Thời gian chỉ trôi khi gọi `kendo.advance(dt, vẽ)`, số ngẫu nhiên lấy từ `hat` |

**Mỗi màn** là một phần tử `<section class="man" data-man="05">` trong `web/src/index.html` hoặc do JavaScript tạo. Mỗi lúc chỉ một màn hiện, các màn khác `hidden`. Trong trận thì không màn nào hiện. Màn 12 là `#review` đang có, gắn thêm `data-man="12"`.

**Cửa cho bài kiểm.** Thêm vào `window.kendo`, bên cạnh những gì đang có:

| Tên | Là gì |
|---|---|
| `kendo.camera` | Máy quay three.js đang dùng |
| `kendo.ui.screen` | Chuỗi tên màn đang mở: `"01"` tới `"31"`, `"tran"` khi đang đấu, `"don"` khi xem đòn đã lưu |
| `kendo.ui.go(id, data)` | Mở một màn. Dùng chung hàm mà phím bấm dùng, không viết đường riêng cho bài kiểm |
| `kendo.ui.save(patch)` | Trộn `patch` vào bản lưu, ghi xuống máy, trả về bản lưu. Không có `patch` thì chỉ trả về |
| `kendo.ui.focus(key)` | Đưa con trỏ chọn tới dòng có khóa `key` trong màn đang mở |
| `kendo.ui.lobby` | `{ x, z, yaw, near }` ở sảnh. `near` là tên màn của cửa đang đứng gần, hoặc `null` |
| `kendo.ui.doors` | Danh sách `{ go, name, x, z }` của tám lối vào |
| `kendo.ui.warp(x, z)` | Đặt người chơi vào một chỗ trong sảnh |
| `kendo.ui.courts` | Danh sách sân, xem mục 3 |

**Chia tệp.** Đừng dồn vào `main.js`. Gợi ý: `web/src/ui/ui.js` giữ danh sách màn và chuyển màn, `web/src/ui/parts.js` giữ các mảnh dùng chung, mỗi màn hoặc nhóm màn một tệp trong `web/src/ui/`. Mỗi màn là một đối tượng `{ open(data), close(), step(dt), key(e) }`; `key` trả về `true` khi đã dùng phím. CSS để trong `web/src/index.html` như hiện nay.

**Bố cục** lấy từ `docs/man-hinh/NN.html`. Dòng chữ cố định phải đúng chỗ trong 16 px và đúng cỡ trong 2 px ở 1920x1080, bài kiểm đo điều này. Dữ liệu thật thay cho chữ ví dụ.

**Phím ngoài trận.** W S hoặc mũi tên lên xuống chọn dòng, chạy vòng từ cuối về đầu. A D hoặc mũi tên trái phải đổi giá trị, đổi trang. F hoặc Enter xác nhận. Esc lùi. Chuột: rê là chọn, bấm là xác nhận. **Q và E không dùng ở đâu ngoài trận.** Đang gõ trong ô chữ thì mọi phím tắt trừ Esc và Enter đều nghỉ. Bỏ qua `e.repeat` cho F và Esc.

**Tệp của Claude, không sửa:** `web/src/courts.js`, `web/src/dojo.js`, `web/src/quality.js`, `web/src/anime.js`, `web/canh/`, `canh/`, `Source/KendoCore/Private/Match.cpp`, `Skeleton.cpp`, `Tables.cpp`, `Ai.cpp`, `Demo.cpp`, `Tuning.h`. Claude đang làm thêm sân và động tác trong các tệp này song song với bạn. Cần đổi thì ghi vào báo cáo. Riêng `Skeleton.cpp` có một chỗ giao cho bạn ở việc xương, làm trên nhánh `muse/rig` theo tài liệu của việc đó, không làm ở đợt này.

**Cảnh nặng.** Mỗi cảnh 6 tới 9 MB. Thêm `&canh=dojo` vào địa chỉ thì mọi nơi dùng sàn đơn giản, bài kiểm chạy như vậy cho nhanh. Vì thế đừng đọc vị trí đồ từ lưới của cảnh: dùng bảng số trong tài liệu này. Trước khi báo xong phải mở ít nhất một lần không có `canh=dojo` và chụp sảnh, màn 31 trên cả hai sân.

**Phòng chưa làm.** Các màn 14, 16, 18, 19, 22, 24, 26, 27, 29 đợt này chỉ cần tên phòng đúng chỗ, một dòng "Phòng này làm ở đợt sau." cỡ 26, và phím Esc về sảnh. Không vẽ thêm gì, không giả vờ có dữ liệu.

## Mục 0. Khởi động

Mục đích: thấy bạn sửa, đóng gói và đẩy được từ đầu tới cuối.

- Trong bảng thử cũ, dưới tiêu đề, thêm một dòng nhỏ `<p id="ban-dung">Bản dựng 0123456789</p>`: mười ký tự là đúng mã phiên bản mà `build.mjs` gắn sau `?v=`.
- Lấy mã từ địa chỉ của chính mô-đun (`import.meta.url`), không gõ tay, không đổi cách tính mã.
- Mở `choi/?ban=thu` chụp một ảnh, đưa vào báo cáo.

Kiểm: `MUC=0 npm run cham:man`

Trả lời ngắn trong báo cáo, mỗi câu kèm tệp và dòng:
1. Vì sao men-kaeshi-dou từng không bao giờ được điểm, và chỗ nào trong mã đã chữa?
2. Bấm Esc trong trận khi chuột đang bị khóa: hàm nào chạy, vì sao không phải là `keydown`?
3. `Player::Seek` lùi lại một nhịp bằng cách nào khi lõi không biết chạy ngược?
4. Người chơi giữ A từ trước khi hết trận. Chỗ nào ngăn phím đó làm gì ở màn 12?

## Mục 1. Nền: chuyển màn, bản lưu, menu dùng chung, màn 01 và 13

**Mảnh dùng chung** (`parts.js`), số đo ở `docs/man-hinh/README.md` và các tệp HTML:
- `head(tên, chữ Nhật, dòng phụ)`: tên phòng ở (96, 62), cỡ 58; chữ Nhật cỡ 27 màu `--faint`; dòng phụ cỡ 24.
- `menu(các dòng)`: mỗi dòng `{ key, name, sub, right, locked }`. Dòng đang chọn lớn hơn 4 px, chữ sáng, hiện `sub`, nền mờ dần về phải, đứng trên vạch trắng 3 px mờ dần. Dòng khóa màu `--faint`, chọn tới được nhưng F không làm gì.
- Dòng chỉnh giá trị: tên bên trái, `‹ giá trị ›` bên phải.
- Thanh phím dùng `keys.js` đang có. Tối đa năm mục.
- Nền tối mờ ở mép cảnh, không viền khung. Chữ nhỏ nhất 20 px, trừ chữ trên phím.

**Chuyển màn.** Trong cùng phòng: chữ mờ đi rồi hiện lại trong 0,2 giây, cảnh giữ nguyên. Sang phòng khác: tối đen 0,25 giây rồi sáng lại. Màn chờ số 30 để đợt sau. Người bật giảm chuyển động thì đổi ngay.

**Bản lưu.** Dùng `save.js` của đợt 0. Đọc một lần lúc mở trang, ghi ngay sau mỗi thay đổi, khóa `kendo-nhat-ky`. Trình duyệt chặn lưu thì game vẫn chạy và báo một dòng ở màn 01: "Trình duyệt đang chặn lưu, tiến độ sẽ mất khi đóng trang." Các khóa cũ `kendo-thu-*` giữ nguyên cho bảng thử.

**Màn 01.** Bốn dòng theo bản vẽ. "Vào võ đường" tới sảnh; dòng phụ ghi tên và hạng thật, người mới thì ghi "Bắt đầu từ 9 Kyu". "Tạo kiếm sĩ khác" đợt này khóa, ghi "Làm ở đợt sau". "Cài đặt" mở màn 29. "Thoát" chỉ hiện khi trang đóng được cửa sổ (`window.opener` hoặc chạy như ứng dụng), không thì vẫn hiện nhưng khóa. Cảnh sau lưng: trận hai máy tự đấu đang có sẵn.

**Màn 13, tạm dừng.** Thay `#pause` khi ở giao diện mới. Mở khi bấm Esc hoặc P, khi con trỏ bị thả, khi cửa sổ mất tiêu điểm. Trận đứng yên hoàn toàn, tỉ số và giờ ở dòng phụ như "1:0, còn 2:11".
- Tiếp tục: về trận. Khóa chuột lại; Chrome từ chối vì mới thả thì cho chơi tiếp, lần bấm chuột kế tiếp khóa lại.
- Xem lại cách bấm: hiện bảng cách bấm đang có trong menu thử, Esc quay về màn 13. Chữ trong bảng giữ nguyên.
- Cài đặt: màn 29, Esc quay về màn 13 chứ không về sảnh.
- Đánh lại từ đầu: trận mới cùng đối thủ. Đấu hạng thì dòng này khóa, để không né được trận thua.
- Bỏ trận: đấu hạng thì dòng phụ "Tính là thua, trừ 15 điểm", con số lấy từ `singlePoints`, và phải bấm F hai lần. Giao hữu thì về màn 05 ngay.

Không được đổi: cách bấm trong trận, `#hud` và mọi `id` bên trong, thứ tự sau trận.

Kiểm: `MUC=1 npm run cham:donvi`, `MUC=1 npm run cham:man`, và `npm run e2e` vẫn qua.

## Mục 2. Sảnh: màn 03 và 04

Sảnh là cảnh `sanh` có sẵn trong `canh/`, Neito đã duyệt hình ("đẹp rồi"). Nạp bằng `await courts.use("sanh")`, không dựng đồ, không thêm đèn, không sửa cảnh. Tải hỏng thì `courts` tự dùng sàn đơn giản, sảnh vẫn phải đi được. Người chơi đi bộ trong đó. Người mẫu vẫn là mẫu xám.

**Hệ trục.** Phòng 14,4 x 14,4 m, tường ở ±7,2. Người chơi bắt đầu ở (0, 4,2), nhìn về z âm, đúng góc của ảnh duyệt `canh/anh-duyet/phong-sanh.jpg`. Nhìn về z âm thì bên phải màn hình là x dương.

| Số | `go` | Tên hiện lên | x, z | Đồ có sẵn trong cảnh ở chỗ đó |
|---|---|---|---|---|
| 1 | 05 | Sân đấu | 0, 0 | Vạch sân, hai kiếm sĩ đứng chudan |
| 2 | 14 | Phòng tập | -6, -5,9 | Cọc rơm |
| 3 | 16 | Nhật ký của tôi | -5,9, -2,2 | Bàn thấp, đệm, đèn giấy |
| 4 | 18 | Học và Thi | -3,6, 7 | Cửa rèm bên trái, sau lưng lúc bắt đầu |
| 5 | 22 | Phòng thay đồ | 6,9, -1,8 | Kệ giáp |
| 6 | 24 | Khán đài | 3,6, 7 | Cửa rèm bên phải, sau lưng lúc bắt đầu |
| 7 | 26 | Câu lạc bộ | 7, 6 | Cửa rèm cuối tường bên phải |
| 8 | 27 | Bảng tên của tôi | -4,1, -7,1 | Dãy thẻ gỗ trên tường |

Toạ độ lấy từ mã dựng cảnh. Mở ra thấy món nào lệch quá 0,3 m so với bảng thì theo cảnh và ghi vào báo cáo.

**Hai kiếm sĩ giữa sân:** `core.start(2, 0, 0, 1, 0)` rồi cứ `core.step(dt)`, họ đứng chudan và thở. Không tiếng, không HUD.

**Người chơi:** thêm một `Figure` thứ ba, tư thế do `web/src/ui/walker.js` tự tính vào mảng 23 khớp cùng thứ tự với `J` trong `core.js`. Tư thế đứng thả lỏng, trục người: x phải, y lên, z tới trước, mét:

| Khớp | x, y, z | Khớp | x, y, z |
|---|---|---|---|
| Pelvis | 0, 0,95, 0 | HipL, HipR | ∓0,09, 0,92, 0 |
| Chest | 0, 1,30, 0,01 | KnL, KnR | ∓0,10, 0,50, 0,02 |
| Neck | 0, 1,47, 0 | AnL, AnR | ∓0,10, 0,08, -0,02 |
| Head | 0, 1,62, 0,02 | ToL, ToR | ∓0,11, 0,03, 0,17 |
| ShL, ShR | ∓0,18, 1,42, 0 | Tsuba | -0,22, 0,94, 0,12 |
| ElL, ElR | ∓0,24, 1,15, -0,02 | Butt | -0,22, 1,07, 0,39 |
| HaL | -0,22, 0,93, 0,10 | Tip | -0,22, 0,55, -0,67 |
| HaR | 0,24, 0,89, 0,04 | Edge, Fwd | vectơ: (0, -0,9, 0,44) và (0, 0, 1) |

Kiếm xách ở tay trái bên hông, mũi chúc ra sau. Khi đi: hai bàn chân đưa trước sau xen kẽ theo quãng đường đã đi, sải 0,62 m, bàn chân đang trụ không trượt trên sàn, nhấc 5 cm; tay phải vung nhẹ 8 độ; hông nhún 1 cm. Dáng đi này là tạm, Neito sẽ xem sau.

**Đi:** W A S D theo hướng máy quay, 1,6 m mỗi giây, lên đủ tốc trong 0,15 giây. Người xoay theo hướng đi, 540 độ mỗi giây. Giữ Shift không làm gì. Không ra khỏi ±6,7 m. Không xuyên qua hai kiếm sĩ (vòng 0,6 m) và đồ vật: cọc rơm vòng 0,7 m; bàn Nhật ký hộp 1 x 1,6 m; kệ giáp hộp x từ 6,5 trở ra, z từ -3,6 tới 0; giá shinai hộp x từ 2,9 tới 5,5, z từ -6,7 trở vào tường; hai ghế và trống nhìn ảnh mà đặt hộp: bị chặn thì trượt dọc theo mép, không khựng.

**Máy quay:** sau lưng 2,7 m, lệch sang phải 0,62 m để người đứng chệch trái như ảnh 03, cao 1,75 m, nhìn hơi xuống, góc mở 50 độ. Bấm vào cảnh thì khóa con trỏ và rê chuột xoay nhìn, lên xuống trong khoảng -20 tới 25 độ. Không khóa thì vẫn đi được bằng phím. Máy quay không chui qua tường: x và z giữ trong ±6,9 m, gần tường thì tiến lại sát người.

**Chữ:** góc trái trên là tên và hạng thật, mờ sau 3 giây đứng yên, hiện lại khi bấm phím bất kỳ. Đứng trong 1,9 m của một chỗ (sân đấu là 3 m) thì hiện nhãn đứng đúng tại chỗ đó trong cảnh, cùng dòng "F Vào phòng tập" ở giữa dưới. Hai chỗ cùng gần thì lấy chỗ gần giữa màn hình hơn. Phím: Tab nhìn quanh, N mở màn 16, Esc mở màn 13 bản sảnh, chỉ có Tiếp tục, Cài đặt, Về màn mở đầu.

**Màn 04:** giữ Tab thì cảnh tối đi 34%, cả tám nhãn hiện tại chỗ, có số. Nhãn ở sau lưng thì ghim vào mép màn. Hai nhãn đè nhau thì đẩy lên. Thả Tab là về 03. Nhớ `preventDefault`, không thì Tab nhảy ra thanh địa chỉ. Cửa sổ mất tiêu điểm khi đang giữ Tab thì coi như đã thả. Bấm số 1 tới 8, có giữ Tab hay không, là tới thẳng phòng đó.

**Về sảnh** từ phòng nào thì đứng trước cửa phòng đó, cách 1,2 m, quay lưng lại cửa.

**Chỗ nối cho kịch bản hài** (người khác làm): `web/src/ui/lobby.js` xuất `lobbyActor = { play: null }`. Khi khác `null`, mỗi khung gọi `lobbyActor.play({ dt, player, idle, near })`; trả về mảng 23 khớp thì dùng mảng đó thay cho dáng đứng, trả về `null` thì thôi. Bấm phím đi là dáng đi được dùng ngay, không chờ.

Rời sảnh thì bỏ `Figure` thứ ba khỏi cảnh, giải phóng hình khối; cảnh thì `courts` tự dọn khi nạp cảnh khác. Vào ra 20 lần, `renderer.info.memory.geometries` không được tăng dần.

Kiểm: `MUC=2 npm run cham:man`

## Mục 3. Vào trận: màn 05, 06, 31, trận hạng và chọn sân

**Màn 05**, sáu dòng theo bản vẽ:

| Dòng | F làm gì |
|---|---|
| Đấu hạng | Tự bốc sân trong các sân sàn gỗ đã sẵn, tới màn 06 |
| Đấu Musashi hai kiếm | Khóa. Dưới 3 Kyu ghi "Mở ở 3 Kyu", từ 3 Kyu ghi "Chưa có hình hai kiếm" |
| Đấu đội | Khóa, "Làm ở đợt sau" |
| Hai người chung máy | Khóa, "Chưa chốt phím" |
| Giao hữu với máy | Màn 31 rồi 06 |
| Đấu qua mạng | Khóa, "Làm sau cùng" |

Bên phải dòng Đấu hạng là hạng và điểm thật, như "5 Kyu, 40/100". Luật ở chân màn ghi số phút thật.

**Màn 06.** `data`: `{ mode: "hang" | "giaohuu", court }`. Đỏ bên trái là người chơi, trắng bên phải là đối thủ.
- Đối thủ đấu hạng: hạng của người chơi cộng một số ngẫu nhiên -1, 0 hoặc 1, giữ trong 0 tới 11. Giao hữu: A D chọn hạng, nhớ lần chọn trước.
- Tên đối thủ lấy từ danh sách: Lá Đỏ, Sói Lặng, Hổ Sắt, Rồng Đen, Diệc Xanh, Cáo Xám, Ưng Đêm, Trâu Đá, Hạc Trắng. Cùng tên thì cùng hạng gốc và lối đánh ghi trong một bảng, để "Gặp bạn" có nghĩa.
- Ba dòng về người chơi: Shinai, Hay ghi bằng (đòn có nhiều ippon nhất trong bản lưu), Chuỗi. Chưa có số liệu thì ghi "chưa có". Đối thủ: Shinai, Hay ghi bằng, Gặp bạn. **Chỉ ghi điều có thật trong dữ liệu.**
- Hàng dưới: Thời gian (đấu hạng luôn 3 phút; giao hữu 3 hoặc 5), Cách tính, Góc máy, Nếu thắng (số điểm từ `singlePoints`; giao hữu ghi "không tính điểm").
- T dẫn tới màn 22, đợt này là phòng chưa làm. F vào trận.

**Trận** là màn `"tran"`: `ui.go("tran", { mode, rank, rank2, court, opponent })`. `mode` là `hang`, `giaohuu` hoặc `xem` (hai máy đấu, `rank` là trắng, `rank2` là đỏ). Dùng lại `start()` đang có, không viết trận mới. HUD giữ nguyên.

**Hết trận:** tua đòn hay, ăn mừng nếu có, rồi màn 12 như đang chạy. Thêm vào màn 12 khi là đấu hạng: khối điểm ở (96, 686) theo bản vẽ, "+30 điểm" màu `--gold`, trừ thì màu `--red-lit`, dòng hạng và thanh tiến độ sau trận. Lên hay xuống hạng thì ghi thêm "Lên 4 Kyu" hoặc "Xuống 6 Kyu". R là đấu lại (đấu hạng thì bốc đối thủ mới), F về màn 05.

**Ghi bản lưu, đúng một lần cho mỗi trận**, ngay khi trận kết thúc, trước khi tua lại, để đóng trang giữa chừng không mất:
- `matches` thêm vào đầu, giữ 50 trận: `{ at, mode, opp: { name, rank }, score: [tôi, họ], seconds, delta, court, strikes }`. `strikes` lấy từ `core.reel()`, bỏ `i`, `from`, `ready`, `began`, `to`.
- Đấu hạng: `points.total` không xuống dưới 0, `points.single`, `single`, `streak` (thua thì về 0, hòa giữ nguyên), `records.ippon`, `records.shutouts`.
- Mọi trận có người chơi: `style`. Đếm từ sự kiện: `EV.Strike` của mình theo đường kiếm (đánh khi lùi, `special` 4, tính vào `hiki`), `EV.Ippon`, `EV.GuardUp`, `EV.Clash`, `EV.Perfect`, thời gian ở thế seme, và điều kiện còn thiếu của đòn trúng mà không được tính.
- `xem` không ghi gì. Bỏ trận đấu hạng ghi như thua, tỉ số lúc bỏ, `delta` theo `singlePoints`.

**Mức hình và kiểu hình đã làm xong, đừng làm lại.** Neito yêu cầu ngày 30/12: "tạo setting chất lượng tối ưu máy", "để ai cũng chơi đc", "đồ họa cho 1 kiểu là style anime, chất render ra nhìn như đang xem anime ấy". Claude làm trong `quality.js` và `anime.js`. Khi dời menu sang khung mới, giữ hai ô chọn cho người chơi, ở menu và ở bảng tạm dừng:

- Danh sách: `QUALITY` trong `quality.js` (Tự động, Cao, Vừa, Thấp, Rất nhẹ) và `LOOKS` trong `anime.js` (Tả thực, Anime).
- Mức: đọc `quality.choice`, đổi bằng `quality.set(id)`, dòng trạng thái lấy từ `quality.label()`.
- Kiểu: đọc `look.id`, đổi bằng `setLook(id)` trong `main.js`.
- Màn hay cảnh mới của bạn phải vẽ qua `look.render(dt, (pane) => renderer.render(scene, camera))`, không gọi `renderer.render` thẳng ra màn hình, kẻo mất kiểu Anime. Người và đồ thêm vào `scene` phải nhìn được ở cả hai kiểu.
- Bài kiểm mở `?hinh=thap` hay `?kieu=anime` để ép mức và kiểu.

**Chọn sân, màn 31.** `web/src/courts.js` đã có sẵn và **là tệp của Claude, không sửa**. Nó lo danh sách, nạp, đổi, dọn, màn chờ và lúc tải hỏng. Bạn chỉ làm màn chọn:

| Có sẵn | Là gì |
|---|---|
| `COURTS` | Chín sân `{ id, name, group: "trong" hoặc "ngoai", floor, ranked, ready }`. `ui.courts` trả thẳng danh sách này |
| `await courts.use(id)` | Đổi sân, trả về sân thật sự đang dùng. Hỏng thì trả về `"dojo"`. Gọi dồn dập thì chỉ lần cuối được nạp |
| `courts.id`, `courts.loading` | Sân đang dùng, đang nạp hay không |

- Hiện hai nhóm, sân `ready: false` màu `--faint`, bên phải ghi "đang dựng", F không chọn được. Hiện có `san1` và `san2` sẵn, bảy sân kia Claude đang dựng, khi xong chỉ đổi một chữ trong `courts.js`: đừng ghi cứng số sân.
- Dòng Nền lấy từ `floor`. **Bỏ dòng Giờ và Trời, bỏ phím A D**: mỗi sân hiện chỉ có một giờ, một kiểu trời.
- Dừng trên một sân sẵn 0,35 giây thì cảnh sau lưng đổi sang sân đó, hai kiếm sĩ đứng sẵn. Lướt nhanh thì không nạp. Trong lúc nạp vẫn bấm phím chọn được: màn chờ chung che cả màn, nên ở màn 31 hiện chữ "Đang mở" cạnh tên sân thay cho màn chờ, bằng cách gán tạm `courts.screen` rồi trả lại khi rời màn.
- R bốc ngẫu nhiên trong các sân sẵn, F lấy sân, Esc về 05 và giữ sân cũ. Sân đã chọn ghi vào bản lưu, lần sau mở lại đúng sân đó.
- Đấu hạng tự bốc trong các sân `ready` và `ranked`. Vào trận thì `await courts.use(court)` rồi mới `start()`.

Mọi sân cùng kích thước và vạch, **không sân nào được đổi luật hay cỡ sân trong lõi**.

Không được đổi: `Source/KendoCore/Private/Match.cpp`, `Skeleton.cpp`, `Tables.cpp`, `Ai.cpp`, `Tuning.h`.

Kiểm: `MUC=3 npm run cham:man`

## Mục L. Lưu một đòn để xem lại sau này

Người chơi bấm L ở màn 12, đòn đang chọn vào bản lưu. Đóng trang, mở lại, vẫn tua được từng khung.

**Trong lõi** (`Replay.h`, `Replay.cpp`, thêm chứ không sửa hàm cũ):
- `int Recorder::Save(int moment, unsigned char* out, int cap) const`: viết gói, trả về số byte, hoặc 0 nếu không đủ chỗ hay sai số thứ tự.
- `bool Recorder::Load(const unsigned char* in, int n)`: kiểm rồi nạp thành một `Recorder` chỉ có đúng đòn đó. Sai bất cứ gì thì trả về `false` và **không đụng** dữ liệu đang có.
- Gói gồm: 4 byte `KDM1`; `uint32` độ dài phần thân; `uint32` FNV-1a của phần thân; `uint32 sizeof(Match)`; `uint32 sizeof(Moment)`; `int32` nhịp của ảnh chụp; `Moment`; `Match` của ảnh chụp (`base_[moment]`); rồi phím của hai bên cho từng nhịp từ ảnh chụp tới `min(moment.to, Ticks())`. Khoảng 10 tới 20 KB.
- Kiểm mọi con số đọc được trước khi dùng: độ dài, thứ tự `base <= from <= hit <= to`, `to < kMaxTicks`. Gói hỏng hay cụt không được đọc ra ngoài mảng.
- `static_assert(std::is_trivially_copyable...)` không dùng được trong bản wasm vì thiếu thư viện chuẩn; dùng `__is_trivially_copyable(Match)`.

**Cửa nối** (`bind.cpp`, `core.js`): bộ đệm tĩnh 40 000 byte. `core.reelExport(i)` trả về bản chép `Uint8Array`. `core.reelImport(bytes)` trả về `true` hoặc `false`; sau khi `true`, `core.reel()` cho đúng một đòn và `reelOpen`, `reelSeek` dùng như thường. Dài quá bộ đệm thì `false`, không chép.

**Trong bản lưu**, `moves`, mới nhất đứng đầu, nhiều nhất 60: `{ id, at, title, rank, opp, ...các trường của core.reel() trừ i, wasm, data }`. `data` là base64 của gói. `wasm` là FNV-1a 32 bit của `kendo.wasm` lúc lưu, tính một lần khi mở trang.

**Trên màn hình:**
- Màn 12 thêm "L Lưu vào Nhật ký" vào thanh phím, đứng trước R. Thanh chỉ được năm mục: bỏ "W S Chọn đòn" khỏi thanh, phím vẫn chạy. Lưu xong đổi thành "Đã lưu". Bấm lại trên đòn đã lưu thì không lưu hai lần.
- Đầy 60 thì không tự xóa đòn cũ: báo "Nhật ký đã đủ 60 đòn, xóa bớt rồi lưu". Trình duyệt hết chỗ lưu thì báo "Máy hết chỗ lưu", bản lưu cũ còn nguyên.
- `ui.go("don", { id })` mở lại đòn đó bằng chính màn 12 với một đòn, tiêu đề là tên đòn, không có R. Esc và F về màn 16.
- `wasm` khác bản đang chạy: không nạp gói, vẫn hiện tên đòn và năm điều kiện, kèm dòng "Đòn này lưu từ bản cũ của trận đấu nên không tua lại được."
- Đợt này màn 16 chưa có danh sách. Thêm tạm dưới dòng "Phòng này làm ở đợt sau." danh sách tên đòn đã lưu, F mở, Delete hai lần thì xóa.

Thêm một bài vào `tests/core_tests.cpp`: lưu rồi nạp mọi đòn của ba trận, tua lại trùng từng khớp; đổi một byte bất kỳ hoặc cắt cụt ở bất kỳ độ dài nào thì `Load` trả về `false`.

Kiểm: `MUC=L npm run cham:donvi`, `MUC=L npm run cham:man`, và bộ kiểm lõi.

## Trước khi báo xong

```
cmake -S tests -B build
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
cd web
npm run build
npm test
npm run cham:donvi
npm run cham:man
npm run e2e
```

`cham:donvi` và `cham:man` không đặt `MUC` thì chạy đủ các mục của đợt, ghi ở `web/kiem/dot.json`. `MUC=tat-ca` chạy cả các mục của đợt sau, lúc này hỏng là bình thường. Ảnh từng màn ở `web/anh/cham`. Mở xem từng ảnh cạnh `docs/man-hinh/anh`: chữ đè nhau, chữ tràn, cảnh tối om là lỗi dù bài kiểm qua.

Chơi tay một lượt: màn 01, sảnh, đi tới sân đấu, đấu hạng một trận, xem lại, lưu một đòn, về sảnh, tải lại trang, mở đòn đã lưu.
