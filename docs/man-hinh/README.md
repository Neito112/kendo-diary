# Bố cục 31 màn hình

Neito đã duyệt cách đặt chữ, phím và menu (29/12/2026). Đồ họa cảnh thì chưa.

- `NN.html`: màn số NN ở đúng 1920x1080, chữ thật, số đo thật. Mở bằng trình duyệt, dùng công cụ xem phần tử để lấy tọa độ, cỡ chữ, màu. Đây là nguồn số đo chính.
- `anh/NN.jpg`: ảnh cùng màn có cảnh phía sau, để thấy ánh sáng và chỗ đứng của máy quay.
- **Người, bogu và shinai trong ảnh là sai, Neito đã bác. Không lấy hình dáng đồ từ đây.** Tên, hạng, số liệu trên màn là ví dụ.
- Ảnh 03 và 04 còn vẽ phím E, và ảnh 31 còn tên sân cũ. Theo tệp HTML và theo phần Phím dưới đây: ngoài trận dùng F.
- Đổi cỡ: 1 px trong bản vẽ là `1 * var(--u)`, với `--u: calc(100vh/1080)`. Phần tử neo mép phải thì neo bằng `right`, phần tử giữa màn thì neo từ `50%`, để màn rộng hơn 16:9 không lệch.

Màn 08 tới 12 đã có trong bản chơi thử.

## Số đo, tính ở 1920x1080
- Lề hai bên 96 px. Tên phòng góc trái trên (96, 62). Thanh phím góc phải dưới, tối đa năm phím.
- Chữ trong game: EB Garamond (giấy phép OFL), chữ Nhật đi kèm: Shippori Mincho. Tiêu đề 44 đến 50, mục menu 34 đến 38, chữ phụ 22 đến 26, nhỏ nhất 20.
- Màu: mực #0E0B09, giấy #EFE6D3, giấy cũ #C3B9A5, chữ mờ #A0957F, đỏ #C5352B, đỏ sáng cho chấm ippon #EE7A6F, đồng #E0B768, gỗ thẻ tên #B98A50.
- Mục đang chọn: chữ sáng, có dòng giải thích, đứng trên một vạch trắng 3 px mờ dần về phải. Mục khác chỉ có tên.
- Nền chữ là dải tối mờ ở mép cảnh, không có khung.
- Đỏ bên trái, trắng bên phải. Chuyển màn trong cùng phòng: chữ mờ 0,2 giây, cảnh giữ nguyên.

## Phím
- Q và E chỉ dành cho phản đòn trong trận. Ngoài trận: F để vào hoặc xác nhận, A D đổi trang hoặc đổi chỗ, W S hoặc mũi tên chọn mục, Esc lùi, giữ Tab ở sảnh để hiện mọi lối vào, phím số để đi thẳng.
- Sau ippon cuối, bỏ qua phím đang giữ khoảng nửa giây để không lướt mất màn kết quả.
- Tên đòn theo docs/dong-tac-kendo.md: men-kaeshi-dou, kote-suriage-men, dou-uchiotoshi-men.

## HUD trận (màn 08 tới 11) so với bản đang chạy
- 08 thủ thế: chấm ippon 19 px và đồng hồ 40 px ở giữa mép trên, y = 26. Bốn phím WASD nằm cố định bên trái, luôn mờ, phím đang bấm chỉ sáng nhẹ (Neito, 30/12).
- 09 giữ chuột trái: vòng seme bán kính 65 ở giữa màn; stamina là cung đồng bán kính 72 ôm vòng, vơi theo chiều kim đồng hồ; hướng đã chọn hiện bằng một vạch và tên đòn cạnh vòng. Không vẽ hình chuột (Neito, 30/12: "bỏ hẳn nó đi").
- 10 đỡ hoàn hảo: Q kết thúc ở x = 910, E bắt đầu ở x = 1010, y = 850, vạch đồng rộng 300 ở y = 984 ngắn dần theo thời gian còn lại. Bốn phím WASD vẫn mờ tại chỗ.
- 11 ippon: tên đòn và năm chấm điều kiện, tự tắt khi về vạch.

## Chưa chốt, đừng tự quyết
Điều khiển trên điện thoại · phím cho hai người chung máy · thông số riêng của từng cây shinai.

## Từng màn

### 01. Mở đầu (giai đoạn 5)
- Neito yêu cầu: Tên game Nhật ký Kendo, tiếng Anh Kendo Diary. Chất điện ảnh dòng soul.
- Đề xuất: Mở đầu là một người ngồi seiza trước vườn sương, chưa mặc giáp. Không có màn hình quảng cáo hay tin tức chen vào.

### 02. Tạo kiếm sĩ (giai đoạn 5)
- Neito yêu cầu: Nhân vật nam và nữ, có tóc, lưu lại giới tính và tóc.
- Đề xuất: Thêm vóc người và câu hỏi trình độ để người mới được hướng dẫn, người biết kendo thì bỏ qua.

### 03. Sảnh (giai đoạn 4 và 5)
- Neito yêu cầu: Sảnh là một shiai-jo thật, có công năng và lối đi. HUD mỏng, không hiện hết cùng lúc.
- Đề xuất: Đi tới chỗ nào thì chỉ tên chỗ đó hiện lên. Góc trái trên chỉ có tên và hạng, tự mờ sau 3 giây.

### 04. Nhìn quanh sảnh (giai đoạn 5)
- Neito yêu cầu: Đi theo phòng, không có bản đồ mở.
- Đề xuất: Giữ Tab thì mọi lối vào hiện tên ngay tại chỗ của nó, bấm số là tới luôn. Ai thích đi bộ vẫn đi, ai vội thì một phím.

### 05. Sân đấu, chọn kiểu đấu (giai đoạn 5)
- Neito yêu cầu: Đấu hạng, đấu máy Musashi hai kiếm, đội 3v3 và 5v5, hai người chung máy, đấu mạng làm sau. Ippon không máu, 3 phút, encho, hansoku.
- Đề xuất: Luật của kiểu đang chọn nằm ngay dưới danh sách. Kiểu chưa mở vẫn hiện, kèm điều kiện mở.

### 06. Trước trận (giai đoạn 5)
- Neito yêu cầu: Hai ippon, 3 phút, AI chia hạng 9 Kyu tới 3 Dan.
- Đề xuất: Hiện đúng ba điều đáng biết về đối thủ để bạn tính cách đánh. Đỏ bên trái, trắng bên phải, giữ nguyên suốt trận.

### 07. Đấu đội, xếp thứ tự (giai đoạn 5)
- Neito yêu cầu: Đấu đội 3v3 và 5v5.
- Đề xuất: Mỗi người là một thẻ tên gỗ như trên tường võ đường, kéo đổi chỗ được. Thấy trước ai gặp ai. Chỗ trống do máy lấp.

### 08. HUD trận, đứng thủ thế (giai đoạn 2, đẹp ở 4)
- Neito yêu cầu: Thường chỉ có ippon và đồng hồ sát mép. Phím di chuyển nằm bên trái, mờ cố định (đổi ngày 30/12, ảnh 08 còn vẽ kiểu cũ).
- Đề xuất: Đỏ và trắng là chấm tròn theo màu dây buộc lưng. Bản chơi thử đã chạy đúng kiểu này, màn này để thống nhất với các phòng khác.

### 09. HUD trận, giữ seme và kéo đòn (giai đoạn 2, đẹp ở 4)
- Neito yêu cầu: Giữ chuột trái mới hiện vòng seme và cung stamina. Kéo ra khỏi vòng mới đánh, chỉ hiện hướng đã chọn. Không còn hình chuột (đổi ngày 30/12, ảnh 09 còn vẽ kiểu cũ).
- Đề xuất: Stamina là cung vàng ôm quanh vòng, vơi theo chiều kim đồng hồ, để mắt không phải rời mũi kiếm.

### 10. HUD trận, đỡ hoàn hảo rồi phản đòn (giai đoạn 2, đẹp ở 4)
- Neito yêu cầu: Đỡ hoàn hảo mới hiện Q và E, mỗi tư thế đỡ cho hai phản đòn khác nhau. Lúc này mọi thứ khác ẩn hết.
- Đề xuất: Đặt dưới hai lưỡi kiếm để không che điểm chạm. Vạch vàng ngắn dần là thời gian còn lại để chọn.

### 11. HUD trận, có ippon (giai đoạn 4)
- Neito yêu cầu: Ippon không máu, trọng tài công nhận, đủ năm điều kiện mới tính.
- Đề xuất: Trọng tài phất cờ trong cảnh, chữ hô đúng lời ngoài sân (men ari). Điểm ghi bằng ký hiệu bảng điểm thật: メ, コ, ド, ツ.

### 12. Hết trận, xem lại đòn (giai đoạn 5)
- Neito yêu cầu: Thiếu một điều kiện là không có ippon. Điểm đấu đổ vào hạng.
- Đề xuất: Xem lại từng đòn kèm lý do được hay không, có thanh thời gian tua từng khung. Lưu đòn vào Nhật ký ngay từ đây.

### 13. Tạm dừng giữa trận (giai đoạn 2)
- Neito yêu cầu: Không yêu cầu riêng, game nào cũng cần.
- Đề xuất: Làm mờ cảnh, giữ nguyên tỉ số và giờ. Bỏ trận đấu hạng thì nói rõ mất gì.

### 14. Phòng tập, chọn bài (giai đoạn 5)
- Neito yêu cầu: Phòng tập có cọc rơm hình nhân để tập kĩ thuật đã lưu. Tập đánh, tập đỡ.
- Đề xuất: Kĩ thuật trong Nhật ký đứng đầu danh sách. Chỉnh được nhịp, số lượt và tự quay chậm khi đánh hỏng.

### 15. Phòng tập, đang tập (giai đoạn 5)
- Neito yêu cầu: Tập kĩ thuật trên cọc rơm, phím mờ cố định bên trái, không vẽ chuột, HUD mỏng.
- Đề xuất: Năm lượt gần nhất hiện ở mép phải bằng năm chấm, mỗi chấm một điều kiện ippon. Mỗi lượt chỉ sửa một lỗi, bằng một câu.

### 16. Nhật ký của tôi (giai đoạn 5)
- Neito yêu cầu: Lưu kĩ thuật yêu thích từ thư viện, mở nhanh, ôn nhanh, rồi tập kĩ thuật đã lưu trên cọc rơm.
- Đề xuất: Nhật ký là quyển sổ thật trên bàn, chữ nằm trên trang giấy. Có chỗ bạn tự ghi chú, và năm chấm tròn cho mức thuần thục.

### 17. Thư viện kĩ thuật (giai đoạn 5)
- Neito yêu cầu: Người chơi lưu kĩ thuật yêu thích từ thư viện kĩ thuật về Nhật ký.
- Đề xuất: Chia nhóm theo cách dạy ở võ đường. Hai người diễn mẫu đứng giữa, tua chậm và xoay quanh được.

### 18. Học: sách kĩ thuật (giai đoạn 5)
- Neito yêu cầu: Học và Thi gộp trong game: sách 29 trang có hình và video.
- Đề xuất: Cùng kiểu sổ giấy với Nhật ký. Mỗi trang kĩ thuật có nút tập ngay, đọc xong là ra cọc rơm thử được.

### 19. Thi lên đai (giai đoạn 5)
- Neito yêu cầu: Trắc nghiệm 70 câu, thi 6 Kyu tới 5 Dan, huy hiệu, Shogo, điểm đổ vào hạng 9 Kyu tới 3 Dan.
- Đề xuất: Mười một cấp là mười một thẻ gỗ treo một hàng, nhìn là biết mình ở đâu. Số câu, giờ và điểm lấy theo bản 2D.

### 20. Đang thi (giai đoạn 5)
- Neito yêu cầu: Thi trắc nghiệm trong game, câu lấy từ bộ 70 câu.
- Đề xuất: Mỗi màn một câu, chữ to, ban giám khảo mờ phía sau. Đang thi không báo đúng sai.

### 21. Đỗ và mở đồ mới (giai đoạn 5)
- Neito yêu cầu: Đỗ thì có điểm, huy hiệu, điểm hạng mở trang bị.
- Đề xuất: Một dấu son thay cho pháo hoa. Mỗi lần đỗ chỉ nói ba thứ: được gì, mở gì, làm gì tiếp.

### 22. Phòng thay đồ, trang phục (giai đoạn 5)
- Neito yêu cầu: Đồ thật từng món (áo, quần, men, kote, do, tare), tháo áo quần còn đồ lót, tenugui mặc định, trang phục thuần thời trang.
- Đề xuất: Tên từng món nối thẳng vào chỗ mặc trên người, khỏi cần biểu tượng. Hình món đồ thật sẽ lấy từ kho vật phẩm đang làm.

### 23. Phòng thay đồ, giá kiếm (giai đoạn 5)
- Neito yêu cầu: Năm loại shinai, có chỉ số Tốc và Chính xác, thông tin thật, xem gần từng cây.
- Đề xuất: Kiếm nằm trên giá thật, chọn cây nào đèn rọi cây đó. Cân nặng riêng từng cây để trống tới khi có số đo thật.

### 24. Khán đài, chọn trận (giai đoạn 5, qua mạng ở 7)
- Neito yêu cầu: Phòng đội khán giả, xem trận. Xem máy đấu máy trước, xem người thật khi có mạng.
- Đề xuất: Gộp trận đang diễn ra và trận cũ của chính bạn vào một danh sách.

### 25. Khán đài, đang xem (giai đoạn 5, qua mạng ở 7)
- Neito yêu cầu: Xem trận từ khán đài.
- Đề xuất: Đổi bốn góc máy, lưu một đòn hay của người khác vào Nhật ký để tập.

### 26. Câu lạc bộ (giai đoạn 5, qua mạng ở 7)
- Neito yêu cầu: Chat nhiều kênh, phòng 3D mỗi kênh tối đa 20 nhân vật, đông hơn thì chia kênh, có chat chung của câu lạc bộ.
- Đề xuất: Phòng buổi tối, mọi người ngồi quanh đèn. Kênh đầy thì game tự mở kênh số 2. Trước khi có mạng, phòng vẫn vào được với người máy.

### 27. Bảng tên: thành tích (giai đoạn 5)
- Neito yêu cầu: Hồ sơ có hạng, điểm, huy hiệu, Shogo.
- Đề xuất: Hồ sơ là bảng tên gỗ của võ đường, lên hạng thì thẻ của bạn được treo cao hơn một hàng. Huy hiệu dùng một chữ, không dùng hình hoạt hình.

### 28. Bảng tên: lối chơi (giai đoạn 5)
- Neito yêu cầu: Không yêu cầu riêng. Bản 2D đã có bảng lối chơi.
- Đề xuất: Rút ra một câu nhận xét trước, số liệu sau, rồi dẫn thẳng tới bài tập sửa đúng lỗi hay gặp.

### 29. Cài đặt (giai đoạn 5)
- Neito yêu cầu: Trang cài đặt riêng, lưu bền. Xóa tiến độ phải hỏi lại.
- Đề xuất: Chỉnh độ nhạy là kéo thử được ngay dưới, không phải vào trận mới biết. Mục Dữ liệu đã lưu giữ nút xóa, hỏi lại hai lần.

### 30. Màn chờ giữa hai phòng (giai đoạn 5)
- Neito yêu cầu: Các phòng nối nhau bằng cửa và màn hình chờ ngắn.
- Đề xuất: Mỗi màn chờ là một món đồ quay gần và một câu về lễ nghi hoặc cách giữ đồ, lấy từ kho kiến thức.

### 31. Chọn sân (giai đoạn 5)
- Neito yêu cầu: Nhiều bộ sân khác nhau, có cả ngoài trời.
- Đề xuất: Cảnh sau lưng đổi ngay theo sân đang chọn, không dùng hình thu nhỏ. Hai kiếm sĩ đã đứng sẵn trên sân để thấy trước ánh sáng. Đấu hạng thì game tự bốc sân.
