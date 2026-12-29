# Làm việc trong repo này

Đọc `design/game-brief.md` trước mỗi lần làm. Quy trình đầy đủ và lý do: `docs/quy-trinh.md`.

- Mỗi buổi một tính năng. Người chơi nói gì sau khi chơi thì chép nguyên văn vào dòng `After play:` của bản tóm, không viết lại.
- Trước khi sửa, so yêu cầu với Keep, Avoid, Out of scope trong bản tóm. Đụng Keep thì hỏi trước.
- Mỗi thay đổi là một commit riêng, để bỏ thì chỉ cần hoàn tác một commit.
- Thứ gì chuyển động thì phải có clip. Ảnh tĩnh và số bài kiểm thử không thay cho clip.
- Tư thế, đòn và luật kendo chỉ sửa theo nguồn trong `docs/dong-tac-kendo.md`. Thêm cái mới thì thêm nguồn.
- Không ghi "đạt" cho tới khi người chơi đã chơi và nói đạt. Cuối mỗi lần giao, ghi rõ phần nào chưa ai chơi.
- Luật đấu nằm trong `Source/KendoCore`, không phụ thuộc Unreal. Số chỉnh được nằm trong `Tuning.h`.
- Repo công khai: không đưa vào đây đồ của Epic hay đồ chưa rõ giấy phép.
- Kiểm thử: `cmake -S tests -B build && cmake --build build && ctest --test-dir build`; bản trình duyệt: `cd web && npm run build && npm test`.
