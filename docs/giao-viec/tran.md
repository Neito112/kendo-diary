# Trận đấu: góc nhìn, tên đòn, phím

Neito chơi bản đang chạy ngày 30/12 và nói ba điều. Nguyên văn:

> góc nhìn hiện tại hơi khó để nhìn sang tay phải đối thủ, nghiên cứu tinh chỉnh góc nhìn. và tạo cả chế độ góc nhìn thứ 1

> tên các đòn đánh đang bị sai

> k hiện phín chuột khi dùng nữa. phím hiện mờ cố định. sao vẫn giữ bản cũ thế. bỏ hẳn nó đi.

Phần nghiên cứu đã xong, số đo nằm ở dưới. Việc của bạn là đưa vào game đúng như số đo. Bốn mục, mỗi mục một commit, đẩy ngay sau mỗi commit.

**Tệp được sửa ở việc này:** `Source/KendoCore/Private/Match.cpp` (chỉ `UpdateCamera`, chỗ đặt `rep.special`, và chỗ ghi cự ly lúc ra đòn trong `StartStrike`), `Private/Tables.cpp`, `Private/Demo.cpp` (chỉ tên và ghi chú), `Private/Replay.cpp` và `Public/kendo/{Match,Fighter,Replay}.h` (chỉ thêm trường cần cho mục 1 tới 3), `web/src/{main,inputs,core,review,reel}.js`, `web/src/figure.js` (chỉ phần ẩn tay ở mục 2), `web/src/bind.cpp`, `web/src/index.html`, `docs/dieu-khien.md`, `docs/dong-tac-kendo.md`, và `choi/` do `npm run build` tạo ra.

**Không đụng:** cách bấm (nguyên văn 15/12 ở `quyet-dinh.md`), hướng kéo nào ra đòn nào, thời gian và luật ippon, `Skeleton.cpp`, `Ai.cpp`, `Tuning.h`, `courts.js`, `quality.js`, `anime.js`, `web/canh/`, `canh/`, `web/kiem/`, `web/e2e.mjs`, `tests/`, `ban-cu/`, `Source/KendoDiary/`. `Source/KendoDiary` đang gọi `LineName(line, swapDou)` và `CounterName`, nên giữ hai hàm đó với đúng tham số cũ.

**Tự kiểm**, chạy từ gốc kho:

```
cmake -S tests -B build
cmake --build build --target tran_goc && ./build/tran_goc
cmake --build build --target tran_ten && ./build/tran_ten
cmake --build build --target core_tests && ./build/core_tests
cd web && npm ci && npm run build && npm test && npm run cham:tran && npm run e2e
```

`tran_goc` lúc bắt đầu ra 2 đạt, 7 hỏng. `tran_ten` chưa biên dịch được cho tới khi có `StrokeName`. `cham:tran` và `e2e` đã đổi sẵn theo ý mới nên lúc đầu cũng hỏng. Thiếu clang hoặc Chrome thì đẩy nhánh lên, GitHub chạy đủ và để ảnh ở nhánh `anh-kiem-thu-muse`.

## Mục 1. Góc máy sau vai

**Vì sao khó thấy.** Máy đang đứng bên phải người chơi. Đối thủ quay mặt lại, nên tay phải của họ nằm phía bên kia, sau tay trái và chuôi kiếm. Lại thêm góc mở rộng 58 độ làm đối thủ nhỏ đi. Ở khung 720p, đoạn cẳng tay phải là chỗ đánh kote chỉ dài 16 điểm ảnh, lúc áp sát thì gần một nửa bị che.

**Cách sửa đã đo.** Đứng sang bên trái, lùi ra một chút, góc mở hẹp lại:

| | Bản đang chạy | Bản mới |
|---|---|---|
| Kote phải đối thủ, thấy được | 89% | 98% |
| Độ dài trên khung 720p | 16 điểm ảnh | 31 điểm ảnh |
| Thấy hai lưỡi kiếm | 99% và 98% | 99% và 98% |
| Áp sát, thấy kote | 58% | 89% |

Trong `UpdateCamera`, nhánh sau vai, thay bằng đúng các số này. `gap` là khoảng cách hai thân, `z` là số thu phóng đang có, không đổi cách tính `z`:

```
near = ClampF((2.10 - gap) / 0.60, 0, 1)
pos  = me.pos - fw * (Lerp(1.50, 1.45, near) * z) + rg * (Lerp(1.85, 1.75, near) * z * side)
       + cao (1.25 + 1.35 * z + 0.70 * near)
look = me.pos + fw * (gap * Lerp(0.52, 0.60, near)) + cao Lerp(1.28, 1.20, near)
fov  = 45
```

- `Camera::side` và `sideGoal` mặc định là -1, tức bên trái. Phím C vẫn đổi bên.
- **Người đã chơi bản cũ có `side: 1` lưu sẵn trong máy.** Không xử lý thì họ, kể cả Neito, mở lại vẫn thấy góc cũ. Thêm số phiên bản vào `opt`, ví dụ `cam: 2`; bản lưu chưa có số này thì đặt `side = -1` đúng một lần, các lựa chọn khác giữ nguyên. Sau đó người chơi bấm C thì nhớ như thường.
- Trận hai máy đấu ở màn hình chính và "Xem hai máy đấu" cũng dùng góc này. Tua lại, xem lại đòn, xem từng động tác có góc riêng, không đổi.
- Giữ phần làm mượt, phần chặn trong sân (`lim`) và `courts.hold`.

Kiểm: `tran_goc`, sáu dòng đầu.

## Mục 2. Góc nhìn thứ nhất

Phím V đã có một bản thô nhưng ít người biết và khó chơi: mắt nằm đúng đường kiếm nên kiếm mình che kín kiếm đối thủ, lúc đánh tay che mất men, đầu nhún 16 cm và máy quay giật tới 435 độ mỗi giây.

**Nghiên cứu rút ra:**
- Người tập lâu năm nhìn vào mắt đối thủ và thấy cả thân bằng khóe mắt, không nhìn chằm chằm vào kiếm ([nghiên cứu về enzan no metsuke, 2020](https://www.frontiersin.org/articles/10.3389/fspor.2020.00040)). Nên tâm nhìn đặt ở ngực trên của đối thủ, men và kote đều nằm trong khung.
- Người thật có hai mắt nên nhìn vòng qua được thân kiếm. Máy quay chỉ có một. Đặt máy lệch sang trái 5 cm, tức chỗ mắt trái, thì thấy kiếm đối thủ lúc chudan từ 39% lên 65%, thấy men lúc mình đang đánh từ 48% lên 79%. Lệch sang phải thì mất kote.
- Hướng dẫn tiếp cận của Xbox, [mục 117](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117): tránh rung và nhún máy, cho chỉnh góc mở, cho chọn giữa góc thứ nhất và thứ ba.

**Làm gì.** Trong nhánh `cam.first`, `dt / (T + dt)` là hệ số làm mượt với thời gian `T`:

```
yaw   bám theo me.yaw, T = 0.10 giây, không quá 200 độ mỗi giây
eye   = khớp đầu + trước 0.02 + trái 0.05 (theo yaw đã mượt); cao = 1.64 + (cao thật - 1.64) * 0.20
pos   bám theo eye, T = 0.05 giây
pitch bám theo Atan2(1.22 - pos.y, MaxF(1.2, gap)), T = 0.16 giây
look  = pos + hướng yaw, pitch
fov   = 75, chỉnh được 65 tới 90
```

Lúc hai bên về vạch hoặc vừa đổi góc nhìn thì đặt thẳng, không mượt từ chỗ cũ. Chân trời luôn nằm ngang. Không rung, không nhún, không lắc khi trúng đòn.

- Giữ như đang có: thấy hai tay và kiếm của mình, giấu đầu và cổ mình. Kiểm cả hai kiểu hình Tả thực và Anime.
- **Lúc giơ kiếm, hai tay đi qua sát mắt** (cách chừng 10 tới 25 cm) nên cẳng tay choán nửa màn hình. Ở góc thứ nhất, trong `Figure.update`: khi một bàn tay của mình cao quá tầm mắt trừ 5 cm, hoặc một cẳng tay cách mắt dưới 0,32 m, thì ẩn trọn cả hai tay cùng lúc (vai, bắp tay, khuỷu, cẳng tay, bàn tay) cùng phần chuôi kiếm trong lòng tay, vì chuôi cũng đi sát mắt. Tsuba và thân kiếm vẫn vẽ. Tay hạ xuống và xa quá 0,38 m thì hiện lại cả hai. Hai cách đã thử và hỏng, đừng làm lại: đẩy `camera.near` ra xa (kiếm bị cắt hở ruột), và ẩn riêng từng khúc tay (còn khúc trơ lơ lửng). Đặt máy quay của khung đó trước rồi mới cập nhật hai người, để phép đo dùng đúng chỗ đặt mắt. Soi đủ sáu ảnh `7b-gio-that-*` và sáu ảnh `7b-gio-anime-*`: không ảnh nào có khúc tay, chuôi kiếm trơ hay kiếm rỗng ruột.
- Không vẽ song sắt của men. Người đội men nhìn xuyên qua, mắt không để ý; vẽ ra thì chỉ che thêm.
- **Chỗ chọn:** thêm ô `Góc nhìn` gồm `Sau vai` và `Thứ nhất` ở màn hình chính và ở bảng tạm dừng, cạnh ô Kiểu hình: `<select class="goc">`, giá trị `vai` và `mat`. Ở màn hình chính thêm thanh `Góc mở khi nhìn thứ nhất`: `<input type="range" class="goc-mo" min="65" max="90">`. V vẫn đổi nhanh trong trận. Ba chỗ luôn khớp nhau và được lưu. Đừng dùng lớp `.view`, "Xem từng động tác" đang dùng.
- `kd_camera` nhận thêm góc mở. Cuộn chuột chỉ thu phóng góc sau vai.
- Vòng seme, tên đòn, Q E, tỉ số giữ nguyên chỗ. Cách kéo chuột không đổi, chuột không xoay đầu.
- Hết trận: tua lại, ăn mừng, xem lại đòn luôn ở góc ngoài, thấy đủ đầu người chơi.

Kiểm: `tran_goc` ba dòng cuối, và ba dòng "góc nhìn thứ nhất", "góc mở", "người chơi cũ" của `cham:tran`.

## Mục 3. Tên đòn

**Bốn chỗ sai, đếm trên 30 trận máy đấu máy, 139 đòn trúng:**

| Lúc nào | Đang ghi | Phải ghi | Vì sao |
|---|---|---|---|
| Kéo ngang phải | Lúc kéo "Dou phải", lúc chấm "Hidari-dou" (dou trái). Một đòn hai tên ngược nhau | Gyaku-dou, cả hai lúc | Lúc kéo gọi theo tay người chơi, lúc chấm gọi theo người bị đánh. Luật FIK ghi hidari-do, người tập gọi gyaku-dou |
| Kéo ngang trái | Lúc kéo "Dou trái", lúc chấm "Dou" | Dou, cả hai lúc | Như trên |
| Đòn trúng khi đối thủ cũng đang đánh | "Debana-" cho mọi đòn, kể cả Debana-dou, Debana-tsuki. 35 trên 53 lần đối thủ đã đi quá nửa đòn | Chỉ Debana-men, Debana-kote, và chỉ khi đối thủ vừa khởi động | Sách MEXT và Nippon Budokan: đòn bắt lúc động tác vừa khởi, đợi họ đánh ra rồi thì muộn. Cả hai sách chỉ có men và kote |
| Đối thủ đánh hụt rồi mình trúng | "Nuki-men", "Nuki-dou" | Gọi đủ: Men-nuki-dou, Men-nuki-men, Men-nuki-kote, Kote-nuki-men | Sách gọi đòn của đối thủ trước, cách đáp sau, như men-kaeshi-dou |

Kèm ba chỗ nhỏ: "Hikibana-" không có trong hai sách trên, bỏ. "Hiki-" chỉ dành cho đòn lùi từ thế áp sát. Màn xem lại ghi "trúng giữa men" cả khi đánh men chéo.

Nguồn: [MEXT, phần kỹ thuật với đối thủ](https://www.mext.go.jp/a_menu/sports/jyujitsu/__icsFiles/afieldfile/2011/05/24/1306064_03.pdf); [Nippon Budokan, phần 2](https://nipponbudokan.or.jp/pdf/shidosho/kendo/Kendo-02.pdf); [luật FIK, điều 14 và bảng hiệu lệnh](https://kendo.rs/files/202107-Regulations-of-Kendo-Shiai-and-Shinpan.pdf).

**Một nơi giữ tên.** Thêm vào lõi, khai báo ở `Fighter.h` cạnh `CallName`:

```
KENDOCORE_API const char* StrokeName(Line line, int technique, int special, int side, Line against);
```

Trả về chuỗi cố định, xét theo thứ tự:

1. `technique > 0`: `CounterName(technique - 1)`, không thêm gì phía trước.
2. `special == 3` (nuki): theo cặp `against`, `line`: Men và DouMigi là Men-nuki-dou; Men và Men là Men-nuki-men; Men và KoteMigi là Men-nuki-kote; KoteMigi và Men là Kote-nuki-men. Cặp khác thì xuống bước sau như đòn thường.
3. `special == 1` (debana): Debana-men, Debana-kote. Đường khác thì như đòn thường.
4. `special == 4` (hiki): Hiki-men, Hiki-kote, Hiki-dou (chỉ DouMigi). Đường khác thì như đòn thường.
5. Men có `side` 1 là Migi-men, 2 là Hidari-men.
6. Còn lại là `CallName`: Men, Kote, Hidari-kote, Dou, Gyaku-dou, Tsuki.

**Khi nào đặt `special`**, trong `ResolveContact`. Phản đòn thì luôn là 0:

| Số | Điều kiện |
|---|---|
| 1 | Đối thủ đang `Strike`, chưa chạm, không phải phản đòn, và `op.actT <= 0.35 * op.strike.contact` |
| 3 | Mình vừa lách (`sinceDodge < 1`), đòn của đối thủ hụt chưa quá 1 giây. Ghi đường của đòn hụt đó vào `JudgeReport::against` |
| 4 | Lùi khi đánh (`move == Back`) và lúc ra đòn hai bên cách nhau không quá 1,35 m |

Số 2 bỏ, không dùng lại cho việc khác. `against` là `Line::None` khi không phải nuki. `special` và `against` phải đặt lại ở mọi đòn, kể cả hụt và bị đỡ, và đi theo `Moment` để tua lại với xem lại ghi cùng một tên. `kd_judge` và `kd_reel_what` đưa thêm `against` ở cuối.

**Chỗ dùng:**
- Xuất `kd_stroke_name(line, technique, special, side, against)`, trong `core.js` là `core.strokeName(...)` cùng thứ tự. Bỏ `hud.strokeName`, bảng `SPECIAL`, "Migi-men", "Hidari-men" trong `main.js`.
- `LineName` giữ tham số, trả về đúng như `CallName`. Vạch lúc kéo ghi "Dou", "Gyaku-dou"; lúc đỡ ghi "Đỡ dou", "Đỡ gyaku-dou".
- Trọng tài vẫn hô "Men ari", "Kote ari", "Dou ari", "Tsuki ari" như đang có. Bảng hiệu lệnh FIK không gọi trái phải.
- `CounterName`: "Hidari-dou-kaeshi-men" thành "Gyaku-dou-kaeshi-men", "Hidari-dou-uchiotoshi-men" thành "Gyaku-dou-uchiotoshi-men". Hai tên này vẫn là đòn chưa có nguồn, giữ `sourced = false`. Hai "Tsuki-suriage-men" bỏ chữ trái, phải; ở ô chọn Q và E, dòng nhỏ ghi "lách trái, hoặc kéo trái" và "lách phải, hoặc kéo phải" riêng cho cặp này.
- Danh sách từng động tác: "Hidari-dou" thành "Gyaku-dou", ghi chú "Luật ghi là hidari-dou. Như dou nhưng lật sang bên kia, vào dou trái của đối thủ."
- `review.js`: thêm "của đối thủ" sau "dou bên phải", "dou bên trái", "cổ tay phải", "cổ tay trái". Men chéo ghi "trúng men bên phải của đối thủ" khi `side` là 1, "bên trái" khi là 2.
- Sửa bảng trong `docs/dieu-khien.md` và dòng "Tên dou" trong `docs/dong-tac-kendo.md` cho khớp.

Kiểm: `tran_ten`, và dòng "tên hiện lúc kéo" của `cham:tran`.

## Mục 4. Phím mờ cố định, bỏ hẳn hình chuột

- **Bốn phím W A S D** hiện suốt trận ở đúng chỗ đang có, bên trái. Độ mờ cố định 0,35. Phím đang bấm chỉ lên 0,55 và lún xuống: người chơi đủ biết là đã nhận phím, mà vẫn thuộc loại mờ. Nhả ra thì về 0,35 trong 0,15 giây. Không tự hiện, không tự tắt, không phóng to, không nhấp nháy mời bấm W. Lúc ippon, lúc chọn phản đòn, lúc cạn sức vẫn nằm yên đó.
- **Hình chuột bỏ hẳn**, không giấu sau tùy chọn: thân chuột, vệt kéo, nét bút theo hướng, 16 khung hình chuột, 2 khung chuột đỏ, `#mouse`, `#mouse-body`, `#mouse-trail`, `shell`, `drawTrail`, `stroke`, `deny`, `LINGER`, `FADE`, và CSS của chúng. Mở trang cũng nhẹ đi vì không phải dựng các khung đó.
- **Báo khóa đỡ khi cạn sức** (`#locked`): vòng seme tối màu như đang có, dưới vòng một dòng chữ cỡ 24, màu `--red-lit`: "Hết sức, chưa đỡ được". Hiện đúng lúc hình chuột đỏ từng hiện, không chớp. Không hình. Sàn gỗ màu nâu đỏ nên chữ đỏ trần rất khó đọc: đặt trên một dải nền tối mờ như dải của Q và E, và soi ảnh `web/anh/tran/5-can-suc.png` ở cỡ thật.
- **Q và E** chỉ hiện lúc đỡ hoàn hảo, như đang có.
- Hướng kéo vẫn nhìn được nhờ vòng seme, vạch hướng và tên đòn ở giữa màn. Đừng thêm gì thay cho hình chuột.
- Ô "Hiện phím đang bấm" đổi chữ thành "Hiện phím di chuyển", tắt thì ẩn cả bốn phím. Xem hai máy đấu vẫn hiện phím của kiếm thủ đỏ.

Kiểm: sáu dòng đầu của `cham:tran`, và `e2e`.

## Báo cáo

Dán nguyên kết quả của năm lệnh tự kiểm. Kèm ảnh `web/anh/tran/1`, `3`, `7`, `7b`, `9`, `10`. Chỗ nào làm khác tài liệu này thì ghi rõ vì sao. Không tự nhận xét "đã đạt" thay cho số.
