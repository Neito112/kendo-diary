# Verdict vai 2 độc lập — sửa hai FAIL bước 4/5 (31/12/2026)

Vai 2 tự kiểm lại, không sửa sản phẩm, không tin log vai 1+3. Local `muse/rig` ab9164b (trên 6030659 verdict cũ, 0872b61).

## Phạm vi commit ab9164b (tự `git show --stat ab9164b`)

12 file, 25 thêm/15 bớt: `kich-ban/canh/can-bang-kiem.mjs`, `kich-ban/mac-do.mjs`, `kich-ban/may-dung.mjs`, `kich-ban/rig/BUOC4-5.md`, `kich-ban/rig/PHAN-TICH.md`, `kich-ban/xem.html` và 6 ảnh `anh-xem/` (can-bang-kiem-1_6/7_2, contact-sua-buoc4-5.jpg mới, dem-gian-6_3, khong-co-gi-1-2_5, ngui-kote-6_4). Không file `web/`, `kiem/`, không chạm `main`. Đúng phạm vi hai FAIL.

## Lệnh tự chạy (nguyên dòng, tại gốc clone)

- `node kich-ban/cham-dien.mjs --tat-ca` → exit 0, 11 dòng DAT: can-bang-kiem, dem-gian, go-chuong, khong-co-gi-1/2/3, ngui-kote, nhac-chan, thua-1, trum-muoi, vo-sam-seme.
- `node kich-ban/kiem-dung.mjs` → exit 0, dòng cuối "đạt: máy dựng khớp sáu động tác đã duyệt"; nam vaiKhuyu max 33.92, tay max 9.40, kiem 3.26, roi 18.44 — không hồi quy so verdict cũ.
- `node kich-ban/rig/do-tay.mjs` → exit 0, "đạt: 15 động tác, hai người", lưỡi lật 0 lần mọi dòng nam/nữ (17 dòng mỗi người kể Chudan).
- Script node riêng vai 2 tự viết `/tmp/vai2-normal-shinai.mjs` (không dùng script vai 1): nạp `vat-pham/mo-hinh/{nam,nu}-do.glb`, mô phỏng đường cũ (clone geometry + `computeVertexNormals()` trên normal Int8 gốc) và gọi thật `macDo().roi("kote_r"/"men")` của bản mới; đo shinai qua `dungCanh` cảnh can-bang-kiem.

## Số đo normal đồ rời (script riêng)

Normal gốc GLB là Int8Array, độ dài ≈1, 0 đỉnh bằng 0. Đường cũ sau `computeVertexNormals()`:

- nam kote_r: 5588/6271 đỉnh normal 0 (89,11%); nam men: 14589/15126 (96,45%).
- nữ kote_r: 5470/6233 (87,76%); nữ men: 14589/15128 (96,44%).
- Từng mảnh dao động 34,25% (futon kote nữ) tới 100% (da_den/day_den/day, son_do_men/son_den/nan_bac/day của men). Tuyên "100% normal độ dài 0" trong BUOC4-5.md là nói quá theo tổng, nhưng gốc lỗi đúng: phần lớn normal bị cắt thành 0 nên đồ rời đen đặc.
- Đường mới qua `roi()` thật: cả 7 mảnh kote_r + 8 mảnh men, nam và nữ, normal Float32Array, **0 đỉnh bằng 0**, độ dài min=max=trung bình=1. Mọi mảnh có COLOR_0 (vertexColors AO dùng được), chất liệu từng mảnh giữ tên gốc: kote da_cham/da_khoi/da_den/lot/day_den/futon/day; men son_do_men/son_den/da_den/lot/nan_bac/futon/da_cham/day.

## Ảnh đã mở mắt xem

`anh-xem/contact-sua-buoc4-5.jpg`, `ngui-kote-6_4.png`, `khong-co-gi-1-2_5.png`, `can-bang-kiem-1_6.png`, `can-bang-kiem-7_2.png`, `dem-gian-6_3.png` cạnh `kich-ban/mau-duyet/goi-khong-co-gi.jpg` và contact cũ `anh-xem/contact-buoc4-5.jpg` (kote/men đen đặc, shinai nằm ngang); có cắt phóng vùng kote/men/bàn tay để soi:

- **Kote rời (ngui-kote 6,4 s): hết đen đặc.** Xanh chàm có sáng/nếp dọc ống kote, vòng ngón cái đọc rõ khối, dây buộc nâu ở mép thấy được. Chất liệu mức trung bình: bề mặt còn khá phẳng/đều màu, chưa có độ sần/chỉ may như mẫu duyệt, nhưng không còn silhouette đen và đọc được là kote.
- **Men rời (khong-co-gi-1 2,5 s): hết đen đặc.** Thấy lót nâu/tan, viền xanh, dây nâu, son đỏ của do bên hông, tare có viền tan. Nhưng khung này men quay lưng/kẹp bên hông nên **không thấy lưới nan_bac/son_do mặt men** như mẫu duyệt (mẫu chụp mặt trước) — phần lưới chưa kiểm được bằng ảnh bằng chứng này, chỉ kiểm được lót/dây/viền hết đen.
- **can-bang-kiem 1,6 s và 7,2 s: shinai dựng đứng, mũi trong khung cả hai ảnh** (khác hẳn ảnh cũ nằm ngang tràn khung). Ngón trỏ phải chỉ lên, các ngón còn lại co. Cắt phóng bàn tay: chuôi nằm sát nhưng lệch cạnh/sau đầu ngón trỏ, chưa chồng đúng lên đầu ngón — ở khung toàn người đọc được là cân kiếm trên ngón, soi crop thì điểm tỳ chưa khít (số đo dưới: lệch ~3 cm chiều sâu so khớp index_03).
- dem-gian 6,3 s: đồ mặc xanh chàm có nếp, tenugui trắng; mũi shinai vẫn cụt trên mép khung như trước (ngoài hai FAIL này).

## Số đo shinai can-bang-kiem (script riêng, dungCanh thật)

Dài shinai 1,190 m mọi mốc; góc so trục đứng: t=0: 0,0°; 1,6: 4,7° (hướng x +0,082); 2,2: 5,0°; 3,1: 11,2°; 4,6: 8,2° (x −0,139, đổi dấu); 5,6: 12,3° (x +0,208); 6,6: 10,4° (x −0,173); 7,2: 11,2° (x +0,191); 8,0: 9,1°; 8,6 và 9,5: shinai null (kiếm mất sau cộp). Nghiêng đổi dấu thật giữa các mốc và thấy được trên ảnh (1,6 gần thẳng, 7,2 nghiêng rõ). Chuôi t=1,6 ở (−0,209; 1,352; 0,365), khớp index_03_r cùng hệ (trừ offset người) x/y khớp, z lệch ~3,1 cm.

## Verdict từng điểm (phạm vi hẹp)

- Bước 4 — đồ rời kote/men đen đặc: **PASS hẹp.** Normal mới 0 đỉnh 0 cả nam/nữ, ảnh hết silhouette đen, chất liệu từng mảnh đọc được (kote xanh chàm có nếp/dây; men lót nâu/dây/viền). Chưa đạt mức mẫu duyệt về độ sần bề mặt và lưới mặt men chưa có ảnh mặt trước để kiểm — đó là nợ chất liệu/ảnh, không còn là lỗi đen đặc của FAIL cũ.
- Bước 5 — can-bang-kiem shinai nằm ngang: **PASS hẹp.** Shinai dựng đứng trên vùng ngón trỏ, mũi trong khung ở 1,6/7,2 s, nghiêng 4,7°→11,2° và đổi dấu giữa các mốc theo số đo, kiếm mất từ 8,6 s. Nợ điểm tỳ: crop thấy chuôi lệch cạnh/sau đầu ngón ~3 cm chiều sâu, chưa khít đúng đầu ngón trỏ.
- Không hồi quy: cham-dien 11/11 DAT, kiem-dung đạt, do-tay đạt khi tự chạy lại.

## Chưa kiểm được

Clip trọn can-bang-kiem/ngui-kote (nhịp hài, nghiêng chạy theo người trong chuyển động), lưới mặt men ở góc mặt trước, ctest (không build sẵn trong clone), binary PNG/GLB trên remote (chỉ kiểm local ab9164b, không đẩy kho).
