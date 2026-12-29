# Nhật ký Kendo · Kendo Diary

Game đấu kendo cho PC, làm bằng Unreal Engine 5.9. Trận đấu làm trước, hình ảnh thật làm sau.

- **Chơi thử điều khiển trên trình duyệt:** https://neito112.github.io/kendo-diary/choi/ (máy tính có chuột)
- **Bản cũ:** https://neito112.github.io/kendo-diary/ (nằm trong `ban-cu/`, bản gốc giữ ở nhánh `luu/ban-cu-2026-12-13`)

## Trong repo có gì

| Thư mục | Nội dung |
|---|---|
| `Source/KendoCore` | Luật đấu, điều khiển, đối thủ máy, tư thế, máy quay. C++ thuần, không phụ thuộc Unreal |
| `web/src/inputs.js` | Hình phím và chuột trong trận, chạy theo đúng tín hiệu mà lõi nhận |
| `Source/KendoDiary` | Phần nối với Unreal: đọc phím chuột, dựng hình tạm, HUD |
| `tests` | Kiểm thử lõi |
| `web` | Mã nguồn bản chơi thử trên trình duyệt, dùng chung `KendoCore` |
| `choi` | Bản chơi thử đã đóng gói |
| `design/game-brief.md` | Một trang tóm của game, chép nguyên văn yêu cầu |
| `docs` | Điều khiển, động tác kendo kèm nguồn, quy trình làm việc, danh sách nghiệm thu |

Mọi con số chỉnh được nằm trong một file: `Source/KendoCore/Public/kendo/Tuning.h`.

## Tình trạng

- `KendoCore`: đã biên dịch và chạy kiểm thử trên Linux.
- Bản trình duyệt: chạy được, người mẫu xám và dojo là hình tạm. Mỗi lần đẩy mã, Chrome tự bấm phím và kéo chuột để kiểm, ảnh và clip nằm ở nhánh `anh-kiem-thu`.
- Phần Unreal: **chưa biên dịch lần nào trong Unreal 5.9**, vì chưa có máy cài sẵn.
- Danh sách nghiệm thu: chưa mục nào được duyệt, xem `docs/nghiem-thu.md`.

## Chạy

Kiểm thử lõi:

```
cmake -S tests -B build
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

Đóng gói lại bản trình duyệt (cần Node 22 và clang có đích wasm32):

```
cd web
npm ci
npm run build
npm test
```

Mở bằng Unreal 5.9: cài Visual Studio với bộ công cụ C++ mà Unreal 5.9 yêu cầu, bấm đúp `KendoDiary.uproject`, đồng ý biên dịch, rồi bấm Play.

## Giấy phép

Repo này công khai, nên không đưa vào đây nội dung của Epic (mẫu, MetaHuman, file engine) hay đồ tải về chưa rõ giấy phép. Bản trình duyệt có kèm three.js, giấy phép MIT.

Kho này công khai. Đồ của Epic (MetaHuman, Fab, Megascans, mẫu có sẵn) chỉ để trên máy, không đăng lên đây. `.gitignore` chặn cả `Content/` và `Plugins/`, trừ `Content/NhatKyKendo` là đồ tự làm.
