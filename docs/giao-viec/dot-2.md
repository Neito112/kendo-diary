# Đợt 2: phòng tập, Nhật ký, sách và phòng thi

Quy ước chung, cách mở trang và `window.kendo.ui` như `dot-1.md`. Mỗi mục một commit, chạy bài kiểm của mục đó trước khi sang mục sau. Các màn trong đợt này thay cho dòng "Phòng này làm ở đợt sau."

**Cảnh sau lưng** đều có sẵn trong `canh/`, gọi `courts.use`: màn 14 dùng `tap`, màn 18 tới 21 dùng `hoc`, góc máy lấy từ `courts.stage.info.may[0]`. Màn 15 tập trên sân, dùng `san1` hoặc sân người chơi chọn gần nhất: phòng `tap` chỉ có 1,9 m sau cọc, đánh xong lướt qua sẽ chui vào tường. Tệp của Claude trong `dot-1.md` vẫn không sửa.

Vòng chơi phải khép kín sau đợt này: đấu một trận, xem lại đòn, lưu vào Nhật ký, tập trên cọc rơm. Và: đọc sách, thi, lên hạng.

## Mục 4. Phòng tập: màn 14 và 15

### Bảng kĩ thuật: `web/src/data/techniques.js`

Xuất `TECHNIQUES`, mỗi dòng `{ id, name, kanji, group, line, then, counter, special, drag, foot, text, page, demo }`. `line` là số đường kiếm trong lõi, `counter` là số trong bảng phản đòn hoặc -1, `special` như `JudgeReport`, `demo` là tên động tác mẫu trong lõi hoặc `null`. Chép đúng bảng này, **không tự thêm kĩ thuật hay sửa lời**: chữ đã đối chiếu với `docs/dong-tac-kendo.md`.

| id | name | kanji | group | line | counter | special | drag | foot | page | demo |
|---|---|---|---|---|---|---|---|---|---|---|
| men | Men | 面 | Đòn cơ bản | 1 | -1 | 0 | kéo lên | giữ W, dậm về trước | 11 | Men |
| kote | Kote | 小手 | Đòn cơ bản | 2 | -1 | 0 | kéo chéo trái lên | giữ W, dậm về trước | 13 | Kote |
| dou | Dou | 胴 | Đòn cơ bản | 4 | -1 | 0 | kéo ngang trái | giữ W, dậm về trước | 15 | Dou |
| hidari-dou | Hidari-dou | 左胴 | Đòn cơ bản | 5 | -1 | 0 | kéo ngang phải | giữ W, dậm về trước | 15 | Hidari-dou |
| tsuki | Tsuki | 突き | Đòn cơ bản | 6 | -1 | 0 | kéo xuống | giữ W, dậm về trước | 17 | Tsuki |
| kote-men | Kote-men | 小手面 | Shikake waza, chủ động | 2 | -1 | 0 | kéo chéo trái lên, rồi kéo lên | giữ W cả hai đòn | 19 | null |
| debana-men | Debana-men | 出端面 | Shikake waza, chủ động | 1 | -1 | 1 | kéo lên, ngay khi họ nhích | giữ W, dậm về trước | 20 | null |
| debana-kote | Debana-kote | 出端小手 | Shikake waza, chủ động | 2 | -1 | 1 | kéo chéo trái lên, ngay khi tay họ nhấc | giữ W, dậm về trước | 20 | null |
| hiki-men | Hiki-men | 引き面 | Shikake waza, chủ động | 1 | -1 | 4 | kéo lên | giữ S, vừa lùi vừa đánh | 21 | Hiki-men |
| hiki-kote | Hiki-kote | 引き小手 | Shikake waza, chủ động | 2 | -1 | 4 | kéo chéo trái lên | giữ S, vừa lùi vừa đánh | 21 | null |
| hiki-dou | Hiki-dou | 引き胴 | Shikake waza, chủ động | 4 | -1 | 4 | kéo ngang trái | giữ S, vừa lùi vừa đánh | 21 | null |
| men-kaeshi-men | Men-kaeshi-men | 面返し面 | Oji waza, phản đòn | 1 | 0 | 0 | chuột phải kéo lên, rồi Q | tự bước chếch theo đòn | 20 | Men-kaeshi-men |
| men-kaeshi-dou | Men-kaeshi-dou | 面返し胴 | Oji waza, phản đòn | 4 | 1 | 0 | chuột phải kéo lên, rồi E | tự bước chếch theo đòn | 20 | Men-kaeshi-dou |
| kote-kaeshi-kote | Kote-kaeshi-kote | 小手返し小手 | Oji waza, phản đòn | 2 | 2 | 0 | chuột phải kéo chéo trái lên, rồi Q | tự bước chếch theo đòn | 20 | Kote-kaeshi-kote |
| kote-suriage-men | Kote-suriage-men | 小手摺り上げ面 | Oji waza, phản đòn | 1 | 3 | 0 | chuột phải kéo chéo trái lên, rồi E | tự bước chếch theo đòn | 20 | Kote-suriage-men |
| dou-uchiotoshi-men | Dou-uchiotoshi-men | 胴打ち落とし面 | Oji waza, phản đòn | 1 | 6 | 0 | chuột phải kéo ngang trái, rồi Q | tự bước chếch theo đòn | 20 | Dou-uchiotoshi-men |
| dou-kaeshi-men | Dou-kaeshi-men | 胴返し面 | Oji waza, phản đòn | 1 | 7 | 0 | chuột phải kéo ngang trái, rồi E | tự bước chếch theo đòn | 20 | Dou-kaeshi-men |
| tsuki-suriage-men-phai | Tsuki-suriage-men phải | 突き摺り上げ面 | Oji waza, phản đòn | 1 | 11 | 0 | chuột phải kéo xuống, rồi E | tự bước chếch theo đòn | 20 | Tsuki-suriage-men |

Thêm hai dòng men chéo, mới có trong lõi, ngay sau `men`. Hai dòng này có thêm trường `side`; dòng khác `side` là 0:

| id | name | kanji | group | line | counter | special | drag | foot | page | demo | side |
|---|---|---|---|---|---|---|---|---|---|---|---|
| migi-men | Migi-men | 右面 | Đòn cơ bản | 1 | -1 | 0 | kéo lên | giữ A, bước chếch trái | 11 | Migi-men | 1 |
| hidari-men | Hidari-men | 左面 | Đòn cơ bản | 1 | -1 | 0 | kéo lên | giữ D, bước chếch phải | 11 | Hidari-men | 2 |

`core.judge(0).side` cho biết đòn vừa rồi là 1, 2 hay 0. Bài men chéo chỉ đạt khi đúng `side`, sai thì nhắc "Giữ A để vào men phải" hoặc "Giữ D để vào men trái". Bài `men` thì `side` nào cũng được.

`then` chỉ `kote-men` có, bằng 1; dòng khác `null`. `text`:

| id | text |
|---|---|
| men | Giơ kiếm qua đầu tới khi thấy men đối thủ giữa hai tay, dậm bước và chém thẳng xuống giữa men trong một nhịp liền. |
| migi-men | Bước chếch trái, giơ thẳng qua đầu, lật cổ tay trên đầu rồi chém chéo xuống men phải của đối thủ. Tay trái vẫn ở giữa thân. |
| hidari-men | Bước chếch phải, lật cổ tay trên đầu rồi chém chéo xuống men trái của đối thủ. |
| kote | Giơ vừa đủ thấy cổ tay phải của đối thủ qua giữa hai tay, chém thẳng xuống, tay trái dừng ngang rốn. |
| dou | Giơ như men, lật cổ tay trên đầu rồi chém chéo 45 độ vào hông phải của đối thủ. |
| hidari-dou | Giơ như men, lật cổ tay sang bên kia rồi chém chéo vào hông trái của đối thủ. |
| tsuki | Không giơ kiếm. Đưa cả thân tới, mũi kiếm vào giữa họng, rồi về chudan ngay và giữ khoảng cách. |
| kote-men | Đánh kote trước, bước tiếp và đánh men ngay, không ngừng giữa hai đòn. |
| debana-men | Đối thủ vừa nhích lên định đánh thì đánh men trước, đúng lúc đòn của họ mới bắt đầu. |
| debana-kote | Đối thủ vừa nhấc tay để đánh thì kote hở ra. Đánh ngắn, đánh ngay lúc đó, không đợi thấy đòn. |
| hiki-men | Từ cự ly sát, vừa lùi vừa đánh men, mũi kiếm vẫn hướng về đối thủ khi ra xa. |
| hiki-kote | Từ cự ly sát, vừa lùi vừa đánh kote, mũi kiếm vẫn hướng về đối thủ khi ra xa. |
| hiki-dou | Từ cự ly sát, vừa lùi vừa chém dou, mũi kiếm vẫn hướng về đối thủ khi ra xa. |
| men-kaeshi-men | Đỡ men bằng mặt bên của shinai, lật cổ tay rồi đánh lại men. |
| men-kaeshi-dou | Đỡ men bằng mặt bên của shinai, lật cổ tay, bước chếch rồi chém dou. |
| kote-kaeshi-kote | Đỡ kote, lật cổ tay rồi đánh lại kote. |
| kote-suriage-men | Vuốt kiếm lên cho đòn kote trượt đi, rồi đánh men liền trong cùng nhịp. |
| dou-uchiotoshi-men | Gạt đòn dou xuống phía trước, rồi đánh men khi kiếm họ còn ở thấp. |
| dou-kaeshi-men | Đỡ dou, lật cổ tay rồi đánh men. |
| tsuki-suriage-men-phai | Vuốt chếch lên cho mũi kiếm trượt qua vai, rồi đánh men. |

Xuất `mastery(last)`: đếm số lượt đủ năm điều kiện (31) trong 20 lượt gần nhất; từ 3 là 1, từ 6 là 2, từ 10 là 3, từ 14 là 4, từ 18 là 5.

### Màn 14

- "Từ Nhật ký của tôi": các kĩ thuật đã lưu, lần tập gần nhất đứng đầu, tối đa 6 dòng, dài hơn thì cuộn. Bên phải là "48 lượt". Chưa lưu gì thì một dòng "Chưa lưu kĩ thuật nào", F dẫn tới thư viện 17.
- "Bài nền": Đánh cọc rơm tự do; Tập đỡ, cọc thay bằng người máy; Bộ pháp và fumikomi; Suburi 100 lượt.
- "Bài này", khóa cho `ui.focus`: `reps` (5, 10, 20, 30, 50, không giới hạn), `speed` (0,5× chậm, 0,7× chậm, 1× thật), `cue`, `slow`, `keys`. W S đi qua hết hai cột: hết danh sách trái thì sang cột phải. A D đổi giá trị, lưu ngay vào `practice`.
- N mở màn 16, F bắt đầu, Esc về sảnh.

### Màn 15

`ui.go("15", { technique: "men" })` hoặc `{ drill: "tudo" | "do" | "bophap" | "suburi" }`. Dùng `start()` với chế độ tập của lõi, HUD trận ẩn đồng hồ và chấm ippon.

| Kĩ thuật | Đối diện là gì | Lõi |
|---|---|---|
| Đòn cơ bản, `kote-men`, `hiki-*` | Cọc rơm | `Dummy` |
| `debana-*` | Người máy sắp đánh men | `Feeder`, `feed = 1` |
| Phản đòn | Người máy đánh đúng đòn cần đỡ | `Feeder`, `feed` là đường của thế đỡ: men 1, kote 2, dou 4, tsuki 6 |

Thêm `kd_feed(int line)` vào `bind.cpp` để đặt `gAi[1].feed`, 0 là trộn. Không sửa `Ai.cpp`. `hiki-*` bắt đầu ở cự ly 1,2 m: thêm `kd_gap(float)` gọi `Match::SetGap`.

Cọc rơm: ẩn `figs[1]`, vẽ cọc ở chỗ đối thủ, quay mặt về người chơi. Đầu cọc cao 1,62 m, có thanh ngang ở chỗ kote cao 1,0 m và thân rơm ở chỗ dou, khớp với chỗ lõi tính trúng. Trúng thì cọc rung tắt dần trong 0,4 giây, vài sợi rơm bay.

- **Một lượt** là một đòn đúng bài, từ lúc ra đòn tới lúc có `EV.Judge`. `kote-men` là hai đòn, đòn sau bắt đầu không quá 0,8 giây sau khi kote chạm; điểm của lượt là phần chung của hai đòn. Đánh sai bài thì không tính lượt, nhắc "Bài này là kote".
- **Đạt** là đủ năm điều kiện, và đúng `special` nếu bài có. Lượt hụt hay bị đỡ ghi cờ thật của lõi.
- Ghi vào `techniques[id]`: `tries`, `full`, `last` (20 số gần nhất, mới nhất ở cuối), `at`. Bài nền không ghi vào kĩ thuật nào.
- **Trên màn:** tên bài và "lượt 7 / 20, đạt 4" ở giữa trên. Năm lượt gần nhất ở mép phải, mỗi lượt năm chấm và một chữ ngắn. Sau mỗi lượt hiện **một câu sửa một lỗi** ở giữa dưới trong 2,2 giây. Chọn lỗi theo thứ tự: đúng chỗ, đúng phần kiếm, đúng hướng lưỡi, cùng lúc, zanshin, đúng `special`.

| Thiếu | Câu |
|---|---|
| Đúng chỗ, kiếm chưa tới | Xa quá, tiến thêm nửa bước rồi đánh |
| Đúng phần kiếm | Đứng gần quá, đánh từ xa hơn để trúng bằng đầu kiếm |
| Đúng hướng lưỡi | Lưỡi kiếm lệch, để mũi kiếm về giữa rồi mới kéo |
| Khí, kiếm, thân cùng lúc | Chân chưa vào cùng kiếm, giữ phím hướng khi đánh |
| Zanshin | Giữ thế thêm nửa giây, đừng bấm chuột hay quay lại ngay |
| `special` debana | Đợi họ nhích rồi đánh trước, đừng đánh lúc họ đứng yên |
| `special` hiki | Giữ S để vừa lùi vừa đánh |
| Đủ cả | Đủ năm điều kiện, giữ y như vậy |

- `speed` nhân vào `core.step`. `cue` bật mũi tên báo hướng đang có. `keys` bật hình phím.
- `slow`: đòn trúng mà thiếu điều kiện thì phát lại chậm một lượt bằng `reelOpen` góc 4, khoảng 1,5 giây, phím bất kỳ là bỏ qua. `Recorder` hiện chỉ ghi trận thật: thêm `kd_record(int on)` cho phép ghi khi tập, và gọi `gRec.Start()` lại lúc hai bên đang chudan nếu đã ghi quá 300 giây hoặc quá 30 đòn. Đòn hụt thì chỉ hiện câu nhắc.
- Đủ số lượt: bảng tổng kết ngắn, đạt bao nhiêu, lỗi hay gặp nhất, "F Tập lại", "Esc Về phòng tập". Esc giữa bài: màn 13 với Tiếp tục, Cài đặt, Thôi tập.
- Bộ pháp: năm việc lần lượt, mỗi việc ba lần, chấm bằng sự kiện `EV.StepSmall`, `EV.Dodge` và trạng thái bước: bước nhỏ W, đúp A, đúp D, đúp S, đúp S rồi W ngay. Suburi: đếm mỗi `EV.Strike`, không cần trúng.

Kiểm: `MUC=4 npm run cham:man`

## Mục 5. Nhật ký và thư viện: màn 16 và 17

**Màn 16** là quyển sổ mở trên bàn. Hai trang giấy và mép sổ vẽ bằng CSS, giấy `#d9c8a6` có vân rất nhẹ, chữ nâu `#2a2018`, vạch đỏ giữa gáy. Cảnh bàn gỗ sau sổ là mặt gỗ của `dojo.js`, đèn ấm. Bốn trang bên trái màn, A D chuyển:

1. **Kĩ thuật đã lưu:** danh sách trái, chi tiết phải: tên, chữ Nhật, `text`, Kéo chuột, Chân, Đã tập ("48 lượt, trúng đủ điều kiện 11"), ghi chú, năm chấm thuần thục, ngày tập gần nhất viết như "hôm nay", "hôm qua", "3 ngày trước", rồi "20/12". F tập ngay (màn 15), B mở đúng trang sách, T mở thư viện, Delete hai lần để bỏ lưu mà không mất số lượt đã tập.
2. **Các trận đã đấu:** 50 trận, mới nhất trước: đối thủ, hạng, tỉ số, ngày, điểm. Bên phải là các đòn của trận đang chọn với kết quả năm điều kiện. Đòn đã lưu có dấu, F mở màn `"don"`. Dưới cùng là danh sách đòn đã lưu.
3. **Trang sách đánh dấu:** F mở trang.
4. **Ngày tháng tập:** lịch tháng, ngày có tập hay đấu thì chấm mực, đậm theo số lượt. Không chuỗi ngày, không nhắc nhở, không trách móc.

**Ghi chú** (`ui.focus("note")` đưa con trỏ vào ô): nhấn Enter ở dòng ghi chú để viết, Esc để thôi, lưu khi thôi hoặc sau 1 giây ngừng gõ. Tối đa 400 ký tự. Gõ tiếng Việt bằng Telex, VNI phải bình thường: bỏ qua phím khi `e.isComposing`. Chữ người chơi gõ luôn đưa vào bằng `textContent`, không bao giờ bằng `innerHTML`.

**Màn 17, thư viện.** Nhóm và số đếm lấy từ `TECHNIQUES`, không chép số trong bản vẽ. Hai người mẫu ở giữa diễn động tác `demo` bằng `core.demo`, chậm 0,25×, lặp lại; `demo` là `null` thì họ đứng chudan và ghi "Chưa có động tác mẫu". Mũi tên trái phải: tua một khung, giữ để tua nhanh; động tác mẫu không ghi lại được nên tua lùi là `core.demo(i)` rồi chạy tới đúng thời điểm. Rê chuột xoay quanh. L lưu hoặc bỏ lưu, F tập ngay, B mở trang sách, Esc về màn vừa đến.

Kiểm: `MUC=5 npm run cham:donvi` và `MUC=5 npm run cham:man`

## Mục 6. Sách: màn 18

- Dữ liệu `book.json` của đợt 0, 29 trang. Trang trái là mục lục, trang phải là nội dung. Cùng kiểu sổ với màn 16.
- Tên trang hiện trong game thay " — " bằng ", ": "Seme, ép đối thủ". Tệp dữ liệu giữ nguyên.
- Nội dung là HTML có sẵn trong kho. Trước khi đưa vào trang, dựng lại bằng danh sách thẻ cho phép (`p`, `strong`, `em`, `h3`, `h4`, `ul`, `ol`, `li`, `figure`, `figcaption`, `img`, `table`, `thead`, `tbody`, `tr`, `th`, `td`, `br`) và chỉ giữ `src`, `alt`. Nội dung dài thì cuộn trong trang phải, có vạch báo còn nữa; W S cuộn khi đang đọc.
- A D lật trang, có chuyển động lật 0,25 giây. Dừng ở trang 1 và 29. Mở một trang quá 3 giây, hoặc lật sang trang kế, là đã đọc: `book.read` không trùng, không mất. Lần đầu đọc một trang cộng 1 điểm hạng, đúng một lần, khóa `book-N` trong `study.rankAwarded`, y như bản 2D.
- L đánh dấu trang. F "Tập trang này": trang có kĩ thuật trong `TECHNIQUES` thì mở màn 15 với kĩ thuật đầu tiên của trang; không có thì phím này không hiện.
- **Video:** không tự gọi ra mạng. V hiện tên video, kênh, nội dung, cùng dòng "Mở YouTube trong thẻ mới". Chỉ khi người chơi xác nhận mới mở `https://www.youtube.com/watch?v=<id>` bằng `window.open` với `noopener`. Không nhúng khung YouTube.
- Bên trái: Sách kĩ thuật, Phòng thi (màn 19), Luyện theo chương (chín chương, không tính giờ, trả lời xong hiện đáp án và lời giải, luật điểm như `ban-cu/study.js`).

Kiểm: `MUC=6 npm run cham:donvi` và `MUC=6 npm run cham:man`

## Mục 7. Phòng thi: màn 19, 20, 21

- Luật lấy từ `exam.js` của đợt 0, tức của bản 2D. Không đặt lại số câu, giờ, điểm.
- **Màn 19:** mười một thẻ gỗ. Thẻ đang chọn có viền sáng, A D chuyển, mở màn thì đứng ở cấp kế tiếp chưa đỗ. Dưới thẻ: "đã đỗ", "thi được", "chưa mở". Phần bên phải theo thẻ đang chọn: số câu, phút, số câu cần đúng, và nếu chưa thi được thì lý do thật, như "Cần 100 điểm học, đang có 86" hoặc "Thi vào Chủ nhật, còn 3 ngày". W S xuống ba đề theo độ khó. F vào thi. S trong bản vẽ trùng với phím chọn: "Mở sách" đổi sang phím B.
- **Màn 20:** một câu một màn. Phím 1 tới 4 chọn và cho đổi, A D đổi câu. Vạch tiến độ: câu đã trả lời màu đồng, câu đang xem màu sáng. Không báo đúng sai. Đồng hồ tính bằng giờ thật (`performance.now` cộng dồn, khi `kiem=1` thì theo `advance`), còn 60 giây thì đổi màu đỏ sáng. Hết giờ tự nộp.
- F nộp bài: còn câu trống thì hỏi lại một lần "Còn 3 câu chưa trả lời, nộp luôn?". Esc: hỏi "Bỏ bài thi? Không tính đỗ hay trượt." Kì dan thì bỏ là trượt kì đó và phải nói rõ trước.
- `ui.exam.items`: các câu của đề, có `answer` là số thứ tự đáp án đúng, chỉ gắn khi `kiem=1`.
- **Màn 21:** đỗ thì con dấu son đóng xuống trong 0,25 giây, rồi ba khối: Điểm hạng, Mở đồ mới, Bước tiếp. **Chỉ ghi thứ có thật:** cấp đó không mở món đồ nào thì khối giữa ghi "Lần này chưa mở món mới". Điều kiện mở đồ lấy từ `ban-cu/items.js`; món kiểu `paid` coi như chưa có, không nhắc tới tiền. Trượt thì dùng cùng màn: "Chưa đỗ 3 Kyu", số câu đúng, "Cần 7 câu", không dấu, F thi lại, X xem câu sai.
- Xem câu sai: từng câu, câu của bạn, đáp án đúng, lời giải.
- Danh hiệu (renshi, kyoshi, hanshi) và huy hiệu theo đúng `ban-cu/study.js`. Bỏ `shogoForRank` trong `ban-cu/profile.js`: hai nơi nói khác nhau, lấy nơi mới hơn.

Kiểm: `MUC=7 npm run cham:donvi` và `MUC=7 npm run cham:man`

## Mục K. Chỗ diễn cho kịch bản sảnh và ăn mừng

Chỉ làm khi bản gửi việc nói đã có nhánh `kich-ban/sanh-va-an-mung`. Phần này có tài liệu riêng trong `kich-ban/` của nhánh đó. Đợt này chỉ làm tới: `node kich-ban/kiem-thu.mjs` chạy qua trong kho đã gộp, và gói ăn mừng `khong-co-gi` diễn được sau trận thắng, sau công tắc `?an-mung=1`. Mặc định tắt vì Neito chưa chấm.
