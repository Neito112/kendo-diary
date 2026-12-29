# Game Brief: Nhật ký Kendo · Kendo Diary

<!-- Một trang duy nhất của game. Khung lấy từ Claude Code Game Studios (docs/templates/game-brief.md, giấy phép MIT).
     Tiêu đề và dấu giữ tiếng Anh theo khung. Khối "In your words" chép nguyên văn, không ai được rút gọn hay viết lại. -->

## In your words

> song song đội sửa, tôi sẽ mô tả cách điều khiển, bạn đọc mô tả và vẽ lại theo ý hiểu
>
> trên PC:
> ** phím di chuyển a,w,s,d như bình thường. a và d là 2 phím di chuyển sang trái phải như bình thường, w và s vẫn là tiến phía trước và lùi lại, mọi lần ấn hoặc khi ấn giữ chỉ bước từng bước nhỏ trong kĩ thuật bộ pháp, chỉ khác là các phím này đều có cơ chế kết hợp và nhấp đúp. khi ấn đúp a sẽ di chuyển nhanh sang bên trái và đúp d thì ngược lại. đúp s sẽ lùi sâu và nếu ấn w ngay lập tức thì sẽ kích hoạt lao lên nhanh, nếu ngoài timeout của w được coi ấn nhanh thì chỉ tiến lên từng bước như bình thường. các phím di chuyển này khi kết hợp với đòn tấn công tùy vào hướng di chuyển người chơi ấn nó sẽ fumikumi theo đúng hướng đã bấm kèm zanshin nối tiếp chuẩn hướng đó.
> ** chuột sẽ dùng chính là chuột trái/phải. trái là tấn tông còn phải là phòng thủ. cụ thể thì khi ấn giữ chuột trái và kéo vuông góc lên trên sẽ là đánh men, kéo chéo trái 45 độ phía trên là kote ( trong trường hợp đối thủ nitou sẽ có thể kéo 45 độ chéo phải ). kéo ngang sang trái sẽ là dou bên trái, kéo ngang sang phải sẽ là dou bên phải. khi ấn giữ chuột trái sẽ hiện vòng tròn seme, và đòn đánh sau đó phải kéo chuột ra khỏi vòng tròn mới kích hoạt đòn đánh. seme có 1 nhược điểm có là stamina, khi giữ trang thái seme quá lâu thì tốc độ chuyển hướng mũi kiếm sẽ giảm dần theo thời gian và nếu tiemout sẽ delay luôn cả việc kích hoạt đòn đánh và thủ. cơ chế chuột phải phòng thủ gần như y hệt tấn công nhưng không thể ấn giữ, cũng kéo như các hướng của tấn công nhưng kết quả lại cho ra động tác thủ, khi trạng thái seme chưa thoát ra được vòng tròn thì có thể nhả ra và ấn chuột phải vào cơ chế kéo hướng đỡ đòn. stamina cho seme có làm cho việc chuyển qua đỡ đòn bị chậm, timeout thì khóa nút chuột phải luôn. cơ chế hậu đỡ đòn,  đỡ đòn hoàn toàn có thể bị nhìn ra và người tấn công hoàn toàn có thể đổi đòn đánh nếu người đỡ đòn kích hoạt quá sớm ( gọi là đỡ hụt đấy ) hoặc đỡ quá muộn thì vẫn dính đòn. khi đỡ đòn hoàn hảo sẽ kích hoạt phản đòn, cơ chế phản đòn  sẽ cho lựa chọn kéo sang trái phải hoặc ấn nút e/q tương ứng trái phải. mỗi tư thế đỡ đòn sẽ cho ra 1 kết quả phản đòn khác nhau chuẩn theo tư thế ngoài đời thật.
> ** cơ chế tự động, 2 nhân vật sẽ luôn cố hắng hướng thẳng kiếm về hướng nhau, và khi stamina càng ít thì tốc độ bám hướng kiếm về đối thủ sẽ càng bị chậm. khi đối thủ hoặc ta ấn đúp a/d thì sẽ có khoảng thời gian ngắn kiếm của người còn lại k bắt theo kịp, nhưng nếu phản xạ nhanh thì vẫn có thể dùng các biện pháp đỡ đòn và dùng đúp a/d để né .
>
> bổ sung kéo xuống dưới là tsuki nhé
>
> vẽ hình nút ingame ấy, để sau dựa vào đó mà tạo luôn
>
> có đọc được ra đúng yêu cầu không đấy và vẽ hết mọi thứ hiện cùng lúc vậy. đọc kĩ lại yêu cầu

After play: (29/12) "nhìn mượt phết nhỉ, nhưng k thấy hoạt ảnh UI của các phím bấm đâu"
After play: (29/12) "về cơ bản thì khá ok. cái tôi cần là phím di chuyển hiện bên trái. tham khảo các dòng game soul nhé"
After play: (29/12) "nghiên cứu lại các khái niệm và động tác kendo đi nhé. sai sai rồi đó"

**Pitch:** Một trận kendo một chọi một mà người tập kendo nhìn vào thấy đúng, cầm chuột vào thấy sướng.

**Genre:** Đấu kiếm một chọi một, hình ảnh điện ảnh kiểu game soul.

**Controls:** Nguyên văn ở trên. Bảng tóm để tra nhanh: `docs/dieu-khien.md`.

**Question:** Seme, đọc đòn, đỡ đúng lúc rồi phản đòn có hay đến mức muốn đấu thêm trận nữa không? *(guessed)*

**Hooks:** Vòng tròn seme ăn thể lực; đỡ hoàn hảo mở ra phản đòn đúng theo thế đỡ ngoài đời; ippon cần đủ năm điều.

## Look and references
- Look: Realistic, người giống thật, dojo sàn gỗ. Không người hộp, không low-poly, không icon hoạt hình, không nút điện thoại.
- References: các dòng game soul (HUD tối, ít, chỉ hiện khi cần); kendo thật theo `docs/dong-tac-kendo.md`.
- View: 3D · Camera: chếch bên vai, luôn thấy trọn hai shinai.

## First minute
Vào trận ở thế chudan, hai mũi kiếm vừa chạm nhau. Giữ chuột trái là hiện vòng seme, kéo ra khỏi vòng là đánh. Đối thủ đánh lại, kéo chuột phải đúng hướng và đúng lúc thì hai kiếm bắt chéo, Q và E hiện lên, chọn một là phản đòn. *(guessed)*

## Challenge
Đối thủ máy từ 9 Kyu tới 3 Dan. Hạng cao hơn thì đọc đòn nhanh hơn, đỡ đúng lúc hơn, đổi đòn khi bạn đỡ sớm. *(guessed)*

## Core loop
- Giữ cự ly, seme để ép, rình lúc đối thủ hở.
- Đánh, hoặc đỡ rồi phản đòn.
- Giữ zanshin để trọng tài công nhận ippon, rồi về vạch đấu tiếp.

## Goal & fail state
- Hai ippon trước là thắng. Hết giờ mà hòa thì encho, ai ghi điểm trước thắng. Ra khỏi sân hai lần thì đối thủ được một ippon.

## Features
- [x] Vòng seme, sáu hướng đòn, đòn giả và đổi đòn
- [x] Đỡ theo hướng, đỡ hoàn hảo, phản đòn Q và E theo từng thế đỡ
- [x] Bộ pháp, đúp phím, fumikomi và zanshin theo phím hướng
- [x] Hình phím và chuột trong trận: di chuyển bên trái, chỉ hiện phím đang bấm
- [x] Động tác theo giáo trình kendo, có chế độ xem từng động tác
- [ ] Trận đấu chạy trong Unreal 5.9 với người thật, bogu tách món, dojo sàn gỗ
- [ ] Chuyển động lấy từ người tập kendo thật

## Keep
- "nhìn mượt phết" *(you said, 29/12)*

## Avoid
- "sai sai rồi đó" về động tác: không tự nghĩ ra tư thế, mọi tư thế phải có nguồn *(you said, 29/12)*
- Hiện mọi nút cùng lúc *(you said, 15/12)*

## Out of scope
- Các phòng ngoài trận, kho đồ, cửa hàng và nhật ký: có người làm thiết kế và đồ hình song song, chỉ ghép vào sau khi trận đấu được duyệt.
- Chơi mạng, bản điện thoại.

## Build order
1. Trận đấu bằng người mẫu xám trên trình duyệt, chơi và sửa tới khi đúng ý.
2. Đưa trận đó vào Unreal 5.9 trên máy ở nhà.
3. Người thật, bogu, dojo và chuyển động thật.
4. Các phòng ngoài trận.

---
**Kill condition:** Sau ba lần sửa cùng một chỗ mà vẫn bị bác thì bỏ cách làm đó, đổi cách khác. *(from the plan)*

**Who it's for / what they feel:** Người tập kendo và người mê game đấu kiếm: thấy đúng kendo, thấy mình đọc được đối thủ. *(guessed)*

**Games you love / don't:** Thích các dòng game soul.
