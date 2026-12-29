# Quy trình làm game

Theo [Claude Code Game Studios](https://github.com/Neito112/Claude-Code-Game-Studios) 1.3.0, mức nhẹ nhất (`rigor: minimal`): chơi được trước, giấy tờ sau. Chính tài liệu của bộ đó khuyên mức này cho một người làm, và ghi rằng bản có 30 tài liệu trước khi viết mã bị xếp cuối.

## Một vòng làm việc

1. **Nói.** Bạn chơi rồi nói một điều muốn đổi, bằng lời của bạn. Lời đó chép nguyên văn vào `design/game-brief.md`.
2. **Làm.** Một tính năng một buổi. Trước khi sửa thì so với phần Keep, Avoid và Out of scope.
3. **Tự soi.** Chạy kiểm thử, Chrome tự chơi và quay clip. Động tác thì đặt cạnh ảnh người thật.
4. **Chơi.** Bạn mở bản chơi thử. Giữ thì thôi, bỏ thì hoàn tác đúng một commit.
5. **Chốt.** Sau vài vòng, bạn chọn: làm tiếp, đổi hướng, hay bỏ.

## Hai quy trình khác nhau ở đâu

| Việc | Game Studios | Bản kế hoạch cũ | Đang theo |
|---|---|---|---|
| Tài liệu trước khi làm | Một trang tóm | Kế hoạch nhiều tab | Một trang tóm. Bản kế hoạch để tra cứu |
| Nhịp giao | Mỗi tính năng xong là chơi được ngay | Mỗi tuần một bản | Mỗi tính năng |
| Duyệt | Giữ hoặc bỏ, mỗi thay đổi một commit | 13 mục nghiệm thu | Cả hai: giữ hoặc bỏ từng thay đổi, 13 mục là đích cuối |
| Bằng chứng | Ảnh của lần chơi thử | Clip cho mọi thứ chuyển động | Clip, vì kendo sai ở chuyển động chứ không ở ảnh tĩnh |
| Khi bị bác nhiều lần | Điều kiện bỏ ghi trong bản tóm | Ba lần thì đổi cách làm | Ba lần thì đổi cách làm |
| Thứ tự | Phần hay nhất trước | Trận đấu trước, phòng sau | Trận đấu trước, phòng sau |

## Phần không đem về

| Phần | Vì sao |
|---|---|
| 15 hook tự chạy và `settings.json` | Tự chạy mỗi khi mở thư mục. Có cái gọi GitHub mỗi ngày để tìm bản mới, có cái bật thông báo Windows qua PowerShell. Chưa cần, và cài lên máy bạn thì phải hỏi bạn |
| 49 vai và 75 lệnh | Dành cho xưởng nhiều người. Một người làm với Claude thì chỉ thêm việc |
| Các cổng tài liệu, epic, story, sprint | Dễ thành luật chồng lên luật mà không có gì để chơi |
| Khung dựng sẵn cho web, Godot, Unity | Game này đã có lõi C++ riêng chạy được ở cả trình duyệt lẫn Unreal |

## Phần sẽ đem về khi cần

- Lúc trận đấu vào Unreal: ghi chép về Unreal của bộ đó (viết cho 5.8, phải đối chiếu lại với 5.9), và cách đo tốc độ khung hình.
- Lúc sắp xong: lệnh `cut`, để chọn cái gì không làm nữa.

Bộ gốc của Donchitos, giấy phép MIT, bản chép ở `docs/giay-phep/claude-code-game-studios.txt`.
