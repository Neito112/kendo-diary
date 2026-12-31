# Động tác kendo trong game

Mọi tư thế trong `Source/KendoCore` lấy từ các nguồn dưới đây. Số đo tính cho người cao khoảng 1,75 m. Muốn sửa một tư thế thì sửa nguồn trước, rồi mới sửa số.

## Nguồn

- **[A]** Bộ Giáo dục Nhật (MEXT), sách hướng dẫn dạy kendo, [phần động tác cơ bản](https://www.mext.go.jp/a_menu/sports/jyujitsu/__icsFiles/afieldfile/2011/05/24/1306064_02.pdf), trang 26 đến 44, có ảnh từng nhịp.
- **[B]** Cùng sách, [phần kỹ thuật với đối thủ](https://www.mext.go.jp/a_menu/sports/jyujitsu/__icsFiles/afieldfile/2011/05/24/1306064_03.pdf).
- **[C]** Nippon Budokan, [sách hướng dẫn kendo, phần 2](https://nipponbudokan.or.jp/pdf/shidosho/kendo/Kendo-02.pdf): danh sách kỹ thuật, cự ly, zanshin.
- **[D]** Liên đoàn kendo toàn Nhật (AJKF), [tài liệu dạy kendo ở trường](https://www.kendo.or.jp/wp/wp-content/uploads/2022/06/kendojugyonotenkai_digest_04_all.pdf).
- **[E]** Liên đoàn kendo quốc tế (FIK), [luật thi đấu và trọng tài](https://kendo.rs/files/202107-Regulations-of-Kendo-Shiai-and-Shinpan.pdf) và [sổ tay trọng tài 2025](https://www.kendo-fik.org/wp-content/uploads/2026/01/FIK-Handbook-for-Kendo-Shiai-and-Shinpan-Management-20250707.pdf).
- **[F]** Hai nghiên cứu đo người thật: [thời điểm kiếm và chân](https://nifs-k.repo.nii.ac.jp/record/801/files/takenaka.pdf), [cú đạp khi đánh men](https://chukyo-u.repo.nii.ac.jp/record/18439/files/139010010104murase-chukyo-u.pdf).

## Đã sai gì, sửa thế nào

| Chỗ | Trước đây trong game | Đúng ra | Nguồn |
|---|---|---|---|
| Chudan, mũi kiếm | Ngẩng 16 độ, thấp ngang bụng | Mũi kiếm từ ngực tới họng, kéo dài ra thì chỉ vào mắt đối thủ. Game: 18 đến 23 độ, tự chỉnh theo cự ly | A tr.27, D |
| Chudan, tay | Đúng chỗ nhưng vai phải đưa ra trước | Nắm tay trái ngang rốn, trước bụng một nắm tay, trên đường giữa thân. Tay phải cách tsuba một chút. Hai vai vuông | A tr.27 |
| Chudan, chân | Hai chân cách trước sau 38 cm, quá dài | Hai bàn song song, cách nhau một bàn chân, mũi chân trái ngang gót chân phải, gót trái hơi nhấc. Game: 27 cm | A tr.27 |
| Giơ men | Nắm tay trái dừng ngang họng | Hai tay lên trên trán, nhìn thấy men đối thủ qua giữa hai tay | A tr.35, 42 |
| Giơ và chém | Dừng một nhịp ở trên cao | Một nhịp liền | A tr.36 |
| Lúc men chạm | Hai tay quá cao | Nắm tay trái ngang ức, tay phải thấp hơn vai một chút | A tr.36 |
| Kote | Giơ quá thấp, chỉ ngang ngực | Giơ tới khi thấy kote qua giữa hai tay; lúc chạm nắm tay trái ngang rốn, hai tay duỗi | A tr.37 |
| Dou | Chém ngang từ bên cạnh | Giơ như men, lật cổ tay trên đầu, chém chéo 45 độ; nắm tay trái ngang hông, giữa thân | A tr.38 |
| Tsuki | Đánh xong đi lướt qua như men | Không giơ kiếm, đâm xong về chudan ngay rồi lùi giữ khoảng cách | A tr.39, 44 |
| Fumikomi | Gối phải nhấc cao, thân dừng lại đúng lúc chạm | Bàn chân phải lướt sát sàn rồi giậm cả bàn. Chân trái đạp, duỗi thẳng phía sau. Thân không dừng | A tr.32 |
| Đi qua sau khi đánh | Hai chân chạy thay nhau | Okuri-ashi: chân trái không bao giờ vượt chân phải, 3 đến 4 bước thẳng rồi quay lại | A tr.32, 42 |
| Zanshin | Kiếm chĩa thẳng, dừng sát đối thủ | Mũi kiếm dựng lên trước mặt khi đi qua, quay lại chudan ở cự ly an toàn | A tr.42, C |
| Đỡ men | Kiếm chắn ngang trước đầu | Hai tay duỗi ra trước, kiếm chếch lên, đỡ bằng mặt bên của shinai, xa thân | A tr.39, 40 |
| Đỡ kote | Kiếm dựng 52 độ sang bên | Đẩy nhẹ kiếm về phải trước, mũi kiếm không rời người đối thủ | A tr.40 |
| Đỡ dou | Chúc mũi kiếm xuống sàn | Gạt xuống ở phía trước chếch bên, kiếm gần nằm ngang | A tr.41 |
| Đỡ tsuki | Tay lệch sang trái | Vuốt chếch lên bằng mặt bên | A tr.41 |
| Bị đỡ | Kiếm người đánh xuyên qua kiếm người đỡ | Hai kiếm bắt chéo và dừng ở đó | A tr.39 |
| Tên phản đòn | "Kaeshi-men", "Suriage-men" dùng lẫn | Gọi đủ: đòn của đối thủ trước, cách đáp sau, như men-kaeshi-dou, kote-suriage-men, dou-uchiotoshi-men | B, C |
| Tên dou | Tên lúc kéo và lúc chấm ngược nhau | Một nơi giữ tên: dou là dou phải của người bị đánh, gyaku-dou là dou trái (luật FIK ghi hidari-dou). Kéo ngang trái ra dou, kéo ngang phải ra gyaku-dou, cả hai lúc ghi cùng một tên | E |
| Ra khỏi sân | Tính theo giữa thân | Một bàn chân ra hẳn ngoài vạch. Luật còn tính cả ngã hoặc chống tay, chống shinai ra ngoài vạch, nhưng game chưa có ngã | E |
| Men trái, men phải | Chưa có, bước chếch vẫn chém thẳng giữa đầu | Giơ qua đầu, lật cổ tay trên đầu chứ không trước mặt, chém xuống chừng 45 độ, tay trái không rời đường giữa thân, thân luôn quay về đối thủ. Giữ A khi đánh men là vào men phải của đối thủ (migi-men), giữ D là men trái (hidari-men) | A tr.31, 36, 37 |
| Áp sát (tsubazeriai) | Đứng áp sát bao lâu cũng được | Phải đánh hoặc tách ra. Quá một hơi thở, chừng 3 giây, là kéo dài. Game: trọng tài hô wakare, hai bên lùi tới chỗ không đánh ngay được rồi đấu tiếp, chưa ai bị phạt | E, sổ tay tr.9, 11, 31 |
| Zanshin của đòn đáp trả | Bắt giữ nửa giây như đòn thường | Thoáng qua cũng được. Game: 0,25 giây | E |

Phần vốn đã đúng và giữ nguyên: kiếm chạm trước, bàn chân phải xuống sau vài phần trăm giây (người tập lâu năm đo được khoảng 43 phần nghìn giây, F); thời gian từ lúc động tới lúc men chạm khoảng 0,7 đến 0,8 giây (F); hai vạch xuất phát cách nhau 2,8 m; ippon cần đủ khí thế, tư thế, đúng chỗ, đúng hướng lưỡi và zanshin (E).

## Cho người làm nhân vật, bogu và shinai

- Tay trái: ngón út trùm hết đầu chuôi. Tay phải: cách tsuba khoảng 1 đến 2 cm. Hai nắm tay cách nhau khoảng 19 cm tính từ giữa.
- Dây tsuru nằm ở mặt trên khi thủ thế, đối diện mặt đánh.
- Shinai dài 1,18 m, tsuba ở 0,30 m tính từ đầu chuôi. Chỗ đánh là một phần tư phía mũi, quanh nút nakayui.
- Khi giơ men, hai khuỷu mở ra hai bên và hai nắm tay cao hơn trán: vai áo, dây đeo dou và cánh men phải chừa chỗ cho tầm với đó.
- Lúc fumikomi hai chân cách nhau tới 0,98 m và gót trái nhấc cao: hakama và tare phải mở được chừng đó.
- Lúc kote chạm, hai tay duỗi gần hết ngang rốn: ống kote không được cấn vào dou.

## Còn chưa đúng hoặc chưa có

- Thân người mẫu cứng: chưa có xoay hông, siết cổ tay lúc chạm (tenouchi), và ngón chân không gập.
- Tsuki-suriage-men bên trái phải vuốt bằng mặt phải của shinai (B tr.56). Game mới có đường vuốt bằng mặt trái.
- Chưa có tiếng hô (kiai), trong khi luật đòi khí thế đầy đủ mới được ippon.
- Đòn vào người đang giữ mũi kiếm ở ngực mình chưa bị loại (E, sổ tay tr.22). Thêm luật này thì đánh thẳng vào người đang đứng chudan sẽ khó được điểm hơn hẳn, nên chờ Neito quyết.
- Áp sát: chưa phạt hansoku khi cố tình kéo dài, chưa có thế đẩy nhau.
- Máy hầu như chưa tự đánh men chéo.
- Gyaku-dou-kaeshi-men và gyaku-dou-uchiotoshi-men không có trong sách, cần người tập kendo xem lại. Đỡ kote bên trái cũng vậy.
- Trận dài 3 phút, trong khi luật quốc tế là 5 phút. Đây là lựa chọn cho game, chỉnh được ở màn hình chính.
