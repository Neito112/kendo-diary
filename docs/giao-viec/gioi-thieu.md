# Bàn giao: code đang có gì, chạy thế nào, bẫy ở đâu

Viết ngày 29/12/2026 cho người mới vào repo này. Lời Neito và các quyết định nằm ở `quyet-dinh.md`, việc phải làm nằm ở `dot-1.md`.

## 1. Đã đổi gì so với các bản cũ, vì sao

| Trước 29/12/2026 | Bây giờ | Vì sao |
|---|---|---|
| Game 2D vẽ sprite trên canvas, mã JavaScript ở gốc repo | Chuyển nguyên vào `ban-cu/`, bản gốc giữ ở nhánh `luu/ban-cu-2026-12-13`. Trang chính vẫn mở bản này | Neito: "trên đó chưa có gì dùng được cả đâu, xóa hết đi làm lại cũng đc" |
| Thử nhiều engine: các nhánh `engine/babylon`, `flutter`, `godot`, `threejs`, `unity` | Không dùng nhánh nào | Neito chọn: "Chuyển sang Unreal 5.9" |
| Luật đấu nằm lẫn trong mã vẽ hình | Một lõi C++ riêng, `Source/KendoCore`, không biết gì về engine | Cùng một luật chạy trong Unreal, trong trình duyệt và trong bài kiểm thử |
| Chưa có cách chơi thử nhanh | Bản chơi thử trên trình duyệt ở `/choi/`, dùng đúng lõi đó | Neito chơi ngay được, không cần cài Unreal |

Chỉ có một gốc để làm tiếp: nhánh `main` hiện tại. Đừng đem mã, tài sản hay ghi chú từ bản Unity, Babylon, Godot hay workspace cũ vào. Cần gì từ bản 2D thì `dot-1.md` chỉ đúng tệp trong `ban-cu/`.

## 2. Game đang đứng ở đâu

Chạy được, và đã có kiểm thử:
- Trận một chọi một trọn vẹn: seme, sáu hướng đòn, đòn giả, đổi đòn, đỡ, phản đòn Q và E, bộ pháp, năm điều kiện ippon, encho, hansoku.
- Đối thủ máy 12 hạng, từ 9 Kyu tới 3 Dan. Hai máy tự đấu.
- 15 động tác xem chậm rồi nhanh.
- HUD trận theo bố cục đã duyệt (màn 08 tới 11), tua lại đòn hay, xem lại từng đòn (màn 12).

Chưa đúng hoặc chưa có:
- **Neito chưa duyệt mục nào** trong 13 mục của `docs/nghiem-thu.md`. Đừng ghi "đạt" thay Neito.
- Hai người là mẫu xám. Nhân vật và bogu thật ở PR số 1, Neito đã chê dáng hai lần, chưa được gắn vào.
- Động tác đã sửa theo sách nhưng chưa có người tập kendo nào xem lại. Thân còn cứng, chưa có tiếng hô, chưa có men trái và men phải. Danh sách đủ ở cuối `docs/dong-tac-kendo.md`.
- Phần Unreal trong `Source/KendoDiary` chưa biên dịch lần nào. Người khác lo phần đó.
- Ngoài trận chưa có gì: không sảnh, không lưu hạng, menu là bảng thử đơn giản. Đây là việc của bạn.

## 3. Dạo một vòng repo

### Lõi: `Source/KendoCore`, C++17, 120 nhịp một giây

| Tệp | Lo việc gì |
|---|---|
| `Public/kendo/Math.h` | V2, V3, góc, số ngẫu nhiên có hạt giống. Bản trình duyệt lấy sin, cos từ JavaScript |
| `Public/kendo/Tuning.h` | **Mọi con số chỉnh được**, có tên và khoảng cho bảng chỉnh |
| `Public/kendo/Fighter.h` | Toàn bộ trạng thái một kiếm sĩ, các enum (`Line`, `Act`, `Move`, năm cờ điều kiện), 23 khớp |
| `Public/kendo/Match.h`, `Private/Match.cpp` | Trận đấu: `Tick(a, b)` nhận phím của hai bên, chạy một nhịp, phát sự kiện. Chân ở `HandleFeet`, chuột ở `HandleMouse`, lúc chạm ở `ResolveContact`, chấm ở `Judge` |
| `Private/Tables.cpp` | Bảng đòn, tầm với, phản đòn theo thế đỡ, tên gọi |
| `Private/Skeleton.cpp` | Từ trạng thái ra 23 khớp để vẽ (`SolveSkeleton`) |
| `Ai.h`, `Ai.cpp` | Đối thủ máy. Nó trả về `Input` như người chơi, nhìn đối thủ qua một độ trễ. `Duel` đấu, `Dummy` đứng yên, `Feeder` đánh đều cho người tập đỡ |
| `Demo.h`, `Demo.cpp` | Kịch bản 17 động tác mẫu |
| `Replay.h`, `Replay.cpp` | `Recorder` ghi trận, `Player` phát lại đúng từng nhịp |

### Bản trình duyệt: `web`

| Tệp | Lo việc gì |
|---|---|
| `src/bind.cpp` | Cửa duy nhất giữa C++ và JavaScript, các hàm `kd_*`. Không chứa luật chơi |
| `src/core.js` | Bọc các hàm `kd_*` thành tên dễ dùng. Mã khác chỉ gọi qua đây |
| `src/main.js` | Vòng vẽ, phím chuột, HUD, menu thử, trình tự sau trận |
| `src/inputs.js` | Hình phím trong trận. Còn mã vẽ chuột kiểu cũ, `tran.md` mục 4 bảo bỏ |
| `src/figure.js` | Người mẫu xám và shinai, dựng từ 23 khớp |
| `src/courts.js` | Danh sách sân và phòng, nạp, đổi, dọn, tải hỏng thì dùng sàn đơn giản. Tệp của Claude |
| `canh/nap-canh.js` | Nạp một cảnh trong `/canh` lên three.js. Tệp của Claude |
| `src/quality.js` | Mức hình: tự đo máy, chỉnh tay, bóng nắng của sân. Tệp của Claude |
| `src/anime.js` | Kiểu hình Tả thực và Anime. Tệp của Claude |
| `src/dojo.js` | Sàn tập đơn giản, dựng bằng mã, dùng khi cảnh không tải được |
| `src/reel.js` | Tua lại đòn hay ngay sau trận |
| `src/review.js` | Màn 12, xem lại từng đòn |
| `src/keys.js` | Hàng phím gợi ý góc phải dưới, dùng chung |
| `src/celebrate.js` | Chỗ nối cho màn ăn mừng |
| `src/audio.js` | Tiếng tạo bằng mã |
| `src/index.html` | Cả trang: HTML và toàn bộ CSS |
| `build.mjs` | C++ ra `kendo.wasm`, JavaScript ra `game.js`, chép chữ, gắn mã phiên bản. Kết quả ở `choi/` |
| `wasm-test.mjs`, `e2e.mjs` | Kiểm bản đóng gói; Chrome tự chơi và chụp ảnh |
| `kiem/` | Bộ chấm việc giao cho bạn. Chạy thoải mái, **không sửa** |

`choi/` là kết quả đóng gói. Không sửa tay. Sửa trong `web/src` rồi `npm run build`, và commit cả `choi/` vì trang thật lấy thẳng từ đó.

### Còn lại
`tests/core_tests.cpp` kiểm lõi, 29 bài. `docs/dong-tac-kendo.md` là nguồn của mọi tư thế. `docs/dieu-khien.md` là bảng phím. `docs/tua-lai.md` nói về ghi và phát lại. `docs/man-hinh/` là bố cục 31 màn. `.github/workflows/kiem-thu.yml` chạy mọi kiểm thử khi đẩy mã.

## 4. Một khung hình đi từ phím tới màn hình

1. Trình duyệt báo phím, chuột. `main.js` đổi thành `core.key(bit, 1 hoặc 0)` và `core.mouse(dx, dy)`. `dx`, `dy` tính theo **phần chiều cao màn hình**, lên là dương.
2. `frame()` gọi `advance(dt, true)`, trong đó `core.step(dt)`.
3. `kd_step` cộng dồn thời gian rồi chạy đủ số nhịp 1/120 giây. Mỗi nhịp: máy nghĩ ra `Input` cho trắng, người chơi là đỏ, `gRec.Before`, `gMatch.Tick(a, b)`, `gRec.After`, rồi tính lại 23 khớp.
4. Trong `Tick`: chân, chuột, trạng thái, bước, tách hai thân, tư thế, chạm, chấm điểm.
5. `main.js` đọc hết sự kiện bằng `core.event()` cho tới khi hết. Mỗi sự kiện thành tiếng, chữ hoặc hình.
6. `core.state()` cho HUD và máy quay. `core.pose()` cho khớp, **đã nội suy** giữa hai nhịp.
7. `Figure.update` đặt hình theo khớp, `drawHud` cập nhật HUD, `renderer.render`.

Sau trận: `after.begin` chờ 1,9 giây, `reel` tua lại đòn hay, `celebration.play` nếu có, rồi `review` là màn 12. Khi tua lại, `kd_pose` và máy quay lấy từ `Player` thay vì trận thật.

## 5. Từ dùng trong mã

| Từ | Nghĩa |
|---|---|
| Đỏ, trắng | Kiếm sĩ 0 và 1. Người chơi luôn là 0, đỏ. Đỏ đứng ở z dương, nhìn về z âm; góc 0 là nhìn về z âm |
| `Line` | Đường kiếm, gọi theo phía của người **bị** đánh. `DouMigi` là hông phải của đối thủ, tức kéo chuột sang trái |
| Seme | Giữ chuột trái, ép đối thủ bằng mũi kiếm. Vòng tròn giữa màn |
| Fumikomi | Bước dậm khi đánh |
| Zanshin | Giữ thế và khí sau khi đánh. Mất là mất điểm |
| Hasuji | Hướng lưỡi kiếm. Trong mã là `aimErr`, dưới 5 độ mới tính |
| Kikentai | Khí, kiếm, thân cùng lúc. Trong mã là `footOff` |
| Monouchi | Phần gần đầu kiếm. Trong mã là `bladeAt`, 1 là mũi |
| Technique | 0 là đòn chủ động. Khác 0 là phản đòn số `technique - 1` trong bảng phản đòn |
| Special | 1 debana, 2 hikibana, 3 nuki, 4 hiki |
| Moment | Một đòn đã trúng mà máy ghi giữ lại |
| Nhịp | Một `Tick`, 1/120 giây |
| Màn | Một màn hình ngoài trận, gọi theo số trong `docs/man-hinh` |

## 6. Bẫy đã dính, đừng dính lại

1. **Không có thư viện C trong bản wasm.** `-nostdlib -ffreestanding`: không `std::vector`, không `printf`, không `new`. Mảng cố định, bộ nhớ tĩnh. `Recorder` nặng 1,3 MB, đặt trên ngăn xếp là hỏng bộ nhớ không báo lỗi.
2. **`core.pose()` và `core.state()` trỏ thẳng vào bộ nhớ wasm.** Muốn giữ thì chép ra (`[...core.pose()]`), vì lần gọi sau ghi đè.
3. **Phải đọc hết sự kiện mỗi khung.** Bỏ sót thì tiếng và chữ của trận trước hiện ở trận sau.
4. **Chuyển cảnh thì xóa `figs[i].hist.length = 0`**, không thì vệt kiếm kéo một vạch ngang màn.
5. **Chế độ kiểm `?kiem=1` không tự chạy thời gian.** Phải gọi `window.kendo.advance(dt, vẽ)`. Đừng dùng `setTimeout` hay `Date.now` cho thứ thuộc về game, hãy cộng `dt`; dùng thì bài kiểm sẽ đứng.
6. **Khóa con trỏ:** trong trận trình duyệt giữ chuột, bấm Esc thì trình duyệt thả chuột **mà không gửi phím Esc**. Tạm dừng vì thế nghe `pointerlockchange`. Chrome không khóa lại được trong khoảng một giây sau khi thả. Chrome không giao diện thì không khóa được, nên phải nghe cả hai.
7. **Phím còn giữ từ trong trận** lọt vào màn sau. Các màn sau trận bỏ qua phím bấm trong khoảng nửa giây đầu và bỏ mọi `e.repeat`.
8. **Đừng đổi tên hay đổi chỗ các `id` trong phần HUD** của `index.html`: `main.js`, `inputs.js` và `e2e.mjs` đều gọi thẳng.
9. **Mọi cỡ tính theo `--u`** (`100vh/1080`), không dùng `px` hay `vw` trần. Phần tử bên phải neo `right`, phần tử giữa neo từ `50%`.
10. **Chữ Nhật:** `web/fonts/shippori-mincho-kana.woff2` chỉ có những chữ đang dùng. Chữ lạ sẽ hiện bằng phông khác. Cần thêm thì cắt lại bằng `pyftsubset` từ gói `@fontsource/shippori-mincho`.
11. **Trận tập không được ghi.** `Recorder` chỉ chạy khi `gMatch.practice` là sai.
12. **Trang đã đẩy vẫn chạy mã cũ** nếu thiếu `?v=`. `build.mjs` tự gắn, đừng bỏ.
13. **Chrome trên GitHub vẽ bằng CPU**, mỗi khung mất vài phần mười giây. Bài kiểm chạy theo thời gian game, đừng thêm đoạn quay dài. `apt` ở đó đôi khi quá giờ: chạy lại việc hỏng, không phải lỗi của bạn.
14. **Bài kiểm qua chưa phải là đúng.** Men-kaeshi-dou từng không bao giờ được điểm suốt một ngày vì lưỡi lệch đúng 6 độ, mọi bài kiểm vẫn qua. Chỉ khi hiện số đo lên màn 12 và cho máy đấu 120 trận mới thấy. Cho máy tự đấu nhiều trận rồi đếm là cách tìm lỗi rẻ nhất.
15. **Ảnh tĩnh không thấy lỗi chuyển động.** Hai người từng đi xuyên qua nhau mà ảnh nào cũng đẹp. Thứ gì chuyển động thì quay clip.
16. **Tư thế không được nghĩ ra.** Neito: "sai sai rồi đó". Mỗi tư thế phải có nguồn trong `docs/dong-tac-kendo.md`. Đợt này bạn không đụng tới tư thế trong trận.
