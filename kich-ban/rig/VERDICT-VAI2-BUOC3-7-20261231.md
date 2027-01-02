# Verdict vai 2 độc lập — rig bước 3–7 (31/12/2026)

Vai 2 tự chạy lại, không tin log vai 1+3, không sửa sản phẩm. Local `muse/rig` 0872b61, remote `muse/rig` e55250fc (tự `git ls-remote` khớp e55250fc7cfc…; main b570828d không đổi bởi các commit này).

## Phạm vi commit (tự `git show --stat` từng commit)
- 6ab1d07: chỉ `kich-ban/kiem-dung.mjs` + `PHAN-TICH.md`. 0b11c16: `kich-ban/{dien,mac-do}.mjs`, `xem.html`, `rig/chup-xem.mjs`, 13 ảnh. 79bd8bb: 5 `kich-ban/canh/*.mjs`, `BUOC4-5.md`, ảnh, `xem.html` 1 dòng. 0464117: chỉ `vat-pham/nguon/nhan-vat.js`. 0872b61: `PHAN-TICH.md` + `nhan-vat.js` 1 dòng. Không file `web/`, `kiem/`, `ban-cu`, không chạm `main`. ĐẠT phạm vi.

## Lệnh tự chạy (nguyên dòng, tại gốc clone)
- `node kich-ban/kiem-dung.mjs` → exit 0, "đạt: máy dựng khớp sáu động tác đã duyệt"; nam vaiKhuyu max 33.92 (lowerarm_l trum-muoi), tay max 9.40 (hand_l dem-gian), kiem 3.26, roi 18.44; nữ vaiKhuyu 7.38, tay 1.78 — khớp nguyên số mục 6b.
- `node kich-ban/cham-dien.mjs --tat-ca --so` → exit 0, 11 DAT gồm đủ 5 cảnh mới can-bang-kiem/go-chuong/nhac-chan/vo-sam-seme/thua-1.
- `node kich-ban/rig/do-tay.mjs` → exit 0, "đạt: 15 động tác, hai người", lưỡi lật 0 lần mọi dòng nam/nữ.
- `node kich-ban/rig/do-ngon-cai.mjs` → exit 0; nam 0.73: 3.4/3.4 cm, 0.95: 2.7/3.4; nữ 3.7/3.7, 2.6/3.7 — khớp mục 6c.
- `node kich-ban/kiem-dien.mjs` → exit 0 "đạt". `node kich-ban/kiem-thu.mjs` → exit 0 "đạt: 54 kịch bản, 1890 lượt khớp bản C++".
- ctest: KHÔNG chạy — clone không có thư mục build/CTestTestfile.cmake (chưa build sẵn). Không tuyên ctest.
- Node độc lập tự viết `/tmp/vai2-kiemsi.mjs` (taiKho + KiemSi nam/nữ): morph than_nguoi 34, mi 14, long_may 15, rang 1; datMat mouth-open=1 (than+rang), eye-closure=0.7 lan cả eye-left/right-closure; mat_trai/mat_phai tâm nam (±0.032, 1.628, 0.131), nữ (±0.030, 1.571, 0.128), mỗi mắt 320+210+490 tam giác; quan_lot ẩn khi mặc hakama (false), hiện khi cởi (true) cả nam/nữ; ao_lot nữ false→true, nam không có lưới ao_lot (không có gì để ẩn).

## Ảnh đã mở mắt xem
`anh-xem/contact-buoc4.jpg`, `anh-xem/contact-buoc4-5.jpg` cạnh `mau-duyet/sanh-3-kich-ban.jpg` + `goi-khong-co-gi.jpg`:
- Tư thế 6 cảnh cũ khớp mẫu (dem-gian giơ kiếm quá đầu/Chị Hạnh sau lưng, ngui-kote đưa kote lên mũi, trum-muoi lé/vả, khong-co-gi quay lưng/phủi/cúi chào). Khác đã khai: nền xám lưới, shinai ống vàng, tenugui trắng trơn thay hoa văn.
- `contact-buoc4.jpg` là bản TRƯỚC sửa (tóc xuyên tenugui loang đen, đốm da tay áo). Bản chụp lại trong `contact-buoc4-5.jpg`: tenugui trắng sạch, đốm da gần hết — hai sửa đó thật.
- NHƯNG kote rời (ngui-kote-6_4) và men rời (khong-co-gi-1) trong CẢ hai contact vẫn đen đặc silhouette, không thấy chất liệu như mẫu duyệt. Tuyên "sửa đồ rời đen" chưa đạt trên ảnh bằng chứng.
- 5 cảnh mới: go-chuong (kiai vỡ giọng đọc được), nhac-chan/vo-sam-seme (chudan, cúi chào), thua-1 (diễn lại đòn) đọc được không cần chữ. can-bang-kiem 1.6s/7.2s: shinai nằm NGANG trên bàn tay, không dựng đứng trên ngón trỏ như mô tả cảnh/BUOC4-5 — máy chấm DAT nhưng hình chưa đúng ý cảnh.

## Ghi chú cortex rig-kendo-buoc3-nguong-vai-20261231
Đọc file thật `~/cortex-memory/departments/game-development/knowledge/rig-kendo-buoc3-nguong-vai-20261231.md`: nghĩa khớp số đo tự chạy lại (33,92/9,40/3,26/18,44, nữ 7,38/1,78, cơ chế vai hẹp 2,3/0,7 cm, clavicle 1,8°), source `task:kendo-diary-rig-rig-buoc3-7-3112`, evidence hash 8111535b… có mặt, query đầu bảng chính ghi chú. **PASS nghĩa/source/evidence.** Nợ .sig: không có file .sig cạnh ghi chú (approve-system exit2 duyet=False theo hub) — chưa ký, không tuyên đã duyệt ký.

## Verdict từng bước (phạm vi hẹp)
- Bước 3 (quyết ngưỡng 6b): **PASS** — assert kiem-dung.mjs:30 khớp vaiKhuyu<35/tay<10 + giữ than<2/doThan<2/doTay<0.6/mat<0.02/kiem<4/roi<20, comment trỏ 6b, số đo tự chạy khớp nguyên.
- Bước 4 (mở xem.html 6 cảnh + sửa 3 lỗi ảnh): **FAIL hẹp** — mở/chụp/tư thế khớp mẫu PASS, tóc xuyên + da lộ sửa thật, nhưng đồ rời kote/men vẫn đen đặc trên ảnh chụp lại; sửa tiếp chất liệu đồ rời rồi chụp lại mới PASS.
- Bước 5 (5 cảnh đợt đầu): **FAIL hẹp** — 5/5 DAT thật khi tự chạy, 4 cảnh hình đọc đúng; can-bang-kiem shinai ngang không dựng đứng trên ngón như mô tả, cần sửa tư thế/kiếm cảnh đó. Nhịp hài clip trọn chưa ai xem (chỉ ảnh tĩnh 2 mốc) — chưa tuyên nhịp.
- Bước 6 (KiemSi datMat + mắt): **PASS hẹp node** — tự kiểm độc lập nam/nữ khớp tuyên; chưa có ảnh cận mặt KiemSi render, liếc mắt chưa kiểm bằng mắt.
- Bước 7 (ẩn lót + nợ 6c): **PASS hẹp** — quan_lot/ao_lot tự kiểm đúng (nam ao_lot không có lưới), ngón cái khớp số; nợ vải nách/chuôi sát người (đổi tầm đòn cần Tiến duyệt)/hakama seiza khai rõ, chưa sửa là đúng phạm vi.

## Chưa kiểm được
Clip trọn 11 cảnh (nhịp hài), cận mặt KiemSi datMat/liếc bằng render, ctest (không build sẵn), binary PNG/GLB thiếu trên remote e55250fc (snapshot chữ; local 0872b61 đủ), xem.html chạy trọn trong trình duyệt của Tiến (vai 2 chỉ xem ảnh hexa đã chụp).
