# Nhật ký Kendo · Kendo Diary — Godot 4

Nhánh `engine/godot`. Godot 4.3 GDScript, GL Compatibility, điện thoại màn hình ngang.

- Nhân vật HairSample_Male VRoid CC0 thư viện ngoài, mặc định keikogi chàm sashiko + hakama + bogu (men lưới mengane, do sơn mài, tare, kote) từ trang phục CC0, bỏ texture gốc phủ vật liệu riêng.
- Phòng thay đồ: chọn tóc gốc/buộc/dựng/ngắn, bật tắt bogu.
- Sảnh tự nhiên: thở, nhìn quanh, chỉnh hakama, lau shinai, vung thử nhẹ, seiza, cúi chào, xoay vai, kiểm tra kote, ngắm kiếm — ngẫu nhiên, chuyển động mượt.
- Thỉnh thoảng nhân vật đi khuất thay trang phục thường ngày (hoodie) rồi quay lại, sau đó đi thay về keikogi hakama. Không đổi đồ tức thì.
- Nén: model 18,95→5,22 MB, trang phục ~0,7–0,9 MB/món (`tools/compress_glb.py`), gói web 109→47 MB (pck 12 MB, wasm 34 MB; gzip tải ~19 MB).
- Vải mềm: hakama lưới 7 nếp gấp hình học + gấu sóng, tay áo rủ theo khuỷu tay, men-dare/tare/himo tấm vải nhiều đoạn, vertex shader đung đưa theo hành động chờ và bước đi (nhẹ cho điện thoại). Giảm phơi sáng: shoji/sàn gỗ giữ chi tiết, ánh sáng ấm dịu, nhân vật chàm nổi rõ.
- Chiến đấu đóng băng chờ chốt điều khiển.

Chạy: Godot 4.3 mở project, F5. Xuất web preset Web, thread support tắt.
Ảnh kiểm chứng: shot-desktop.png, shot-phone.png, shot-actions.png, shot-outfit-cycle.png.
