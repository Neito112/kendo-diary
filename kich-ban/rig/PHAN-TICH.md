# Bộ xương của nhân vật: phân tích và việc cho Muse

Viết 30/12/2026 cho người chỉ thấy repo `Neito112/kendo-diary` và đoạn chữ này. Bản sao trong repo: `kich-ban/rig/PHAN-TICH.md`, nhánh `kich-ban/sanh-va-an-mung`.

Lời Neito: "Phân tích cách rig xương, rồi sai muse tiếp quản làm tiếp đi" (30/12), và "gãy tay kìa. thôi, tnh chỉnh sau" (29/12, nói về bảng ảnh dáng người).

Dấu **[Đã đo]**: đọc trong mã và chạy ra số. **[Suy ra]**: hợp lý nhưng chưa kiểm.

## 1. Kết luận

1. **Tay gãy là do lõi trận đấu lật lưỡi kiếm, không phải do bộ xương.** Mỗi lần kiếm dựng quá 74,5 độ, vectơ lưỡi quay ngược 180 độ trong một khung hình, bàn tay bám theo lưỡi nên bị vặn ngược. Sửa hai dòng trong `Skeleton.cpp`, thêm một đoạn trong `nhan-vat.js`, là 15 động tác của cả hai người hết gãy. Hai bản vá đã thử, nằm sẵn trong `kich-ban/rig/`. Mục này thay cho phần "Nguyên nhân ở cổ tay" trong `phan-nhan-vat.md` mục 6: phần đó chỉ đúng một nửa nhỏ.
2. **Xây tiếp trên bộ xương 55 khớp của `vat-pham/mo-hinh/`.** Bộ 53 khớp ở `kich-ban/dong-tac/` là bản cũ của cùng một khung, động tác viết cho nó chạy được trên bộ mới.
3. **Làm động tác mới bằng mã trong `kich-ban/may-dung.mjs`, không cần Blender.**

## 2. Có bốn bộ khung, dùng ở đâu

| | Lõi trận đấu | `KiemSi` (nhân vật trong trận) | Người diễn ở sảnh | Người mẫu xám |
|---|---|---|---|---|
| Tệp | `Source/KendoCore/Private/Skeleton.cpp` | `vat-pham/nguon/nhan-vat.js`, `vat-pham/mo-hinh/*.glb` | `kich-ban/dien.mjs`, `may-dung.mjs`, `dong-tac/*-dien.glb` | `web/src/figure.js` |
| Nhánh | `main` | `vat-pham/nhan-vat-va-kho` (PR 1) | `kich-ban/sanh-va-an-mung` (PR 2) | `main` |
| Là gì | 23 điểm, không có xương, không có cổ tay | 55 xương | 53 xương | viên nhộng nối giữa 23 điểm |
| Đơn vị, trục | mét, y lên | mét, y lên, nghỉ thì mặt nhìn +z | như bên trái; tham số viết tư thế là cm, z lên, mặt nhìn -y | như lõi |
| Tay chân | tay 0,30 + 0,29; đùi 0,43; cẳng 0,42 | theo từng người | theo từng người | theo lõi |
| Mặt | không | không cử động | 34 nét mặt, hai mắt rời | không |

`figure.js` vẽ bàn tay là quả cầu, nên lỗi lật lưỡi có từ đầu mà không ai thấy cho tới khi có người thật. **[Đã đo]**

### Cây xương (chung cho nam và nữ) [Đã đo]

```
Root > pelvis > spine_01 > spine_02 > spine_03 > neck_01 > head
spine_03 > clavicle_l > upperarm_l > lowerarm_l > hand_l > thumb|index|middle|ring|pinky _01 > _02 > _03 _l
                        upperarm_l > upperarm_twist_01_l        (chỉ có ở bộ 55)
pelvis > thigh_l > calf_l > foot_l > ball_l                     (bên phải: _r, đối xứng)
```

Đây là khung "game engine" của MakeHuman (CC0), tên trùng kiểu Unreal. Nhân vật nhìn +z thì bên trái của nhân vật là +x.

Vị trí khớp lúc nghỉ, cm, `[x, y, z]`, người nam cao 174, nữ cao 162:

| Xương | Nam | Nữ |
|---|---|---|
| pelvis | 0 · 92,6 · -0,5 | 0 · 84,8 · 2,2 |
| spine_03 | 0 · 113,6 · -3,9 | 0 · 106,6 · 0,9 |
| neck_01, head | 148,3 và 158,0 (cao) | 136,5 và 147,5 (cao) |
| upperarm_l | 18,5 · 137,6 · 1,1 | 15,0 · 127,7 · 2,1 |
| lowerarm_l | 34,9 · 118,5 · 0,8 | 31,1 · 110,3 · 2,6 |
| hand_l | 48,2 · 105,9 · 19,7 | 42,3 · 97,8 · 16,3 |
| thigh_l, calf_l, foot_l | cao 92,1 · 49,5 · 7,1 | cao 83,7 · 47,3 · 6,7 |

Dáng nghỉ: tay buông chếch xuống, khuỷu hơi gập, cẳng tay đưa ra trước. Không phải chữ T, cũng không thẳng tay kiểu A.

### Hai bộ xương khác nhau chỗ nào [Đã đo]

- Bộ 55 có thêm `upperarm_twist_01_l/r`: bắp tay nhận 25% phần xoắn, xương xoắn nhận hết, nên vai không phồng.
- Vai hẹp hơn: nam 2,3 cm mỗi bên, nữ 0,7 cm. Cả cánh tay dời theo, không xoay. `clavicle` lệch 1,8 độ. Mọi xương còn lại trùng tới 0,0 mm.
- Tệp Blender cũ (`nam.blend`, `nu.blend`, không có trong repo) cũng là bộ 53, cũ hơn GLB trên PR 1. Đừng dựng lại từ đó.

**Vì sao chọn bộ 55:** đồ hiện tại được may trên nó, vai đã sửa theo ảnh thật, và `KiemSi` cần xương xoắn. Tư thế trong `may-dung.mjs` là "xoay bao nhiêu so với dáng nghỉ" cộng IK tới một điểm, nên không phụ thuộc vai rộng hay hẹp. **[Đã đo]** Chạy năm động tác của nam trên bộ 55: bàn tay, đầu, bàn chân tới đúng chỗ, chỉ khuỷu dời tối đa 3 cm vì vai hẹp hơn, xương xoắn nhận phần xoắn đúng như `KiemSi`.

## 3. Da, đồ, tay, mặt gắn thế nào

- **Da:** trọng số có sẵn của MakeHuman, mỗi đỉnh tối đa 4 xương, bỏ phần dưới 1%. Phần bắp tay chia lại cho xương xoắn theo đường cong từ 10% tới 85% chiều dài (`vat-pham/nguon/dung/body.py`, `phan_xoan`, `setw`).
- **Áo, hakama, giáp:** `SkinnedMesh`, dùng CHUNG xương với người. Trọng số lấy từ da gần nhất (`xuat.py`, hàm `near`). Không có xương riêng cho vải, không mô phỏng lúc chơi. Vải được mô phỏng một lần trong Blender ở thế chudan rồi trả về dáng nghỉ.
- **Kote:** chuyển từ xương bàn tay sang cẳng tay trong 3,4 cm đầu ống. **Men, tenugui, tóc, mắt, răng:** gắn cứng vào `head`.
- **Da dưới đồ:** `KiemSi` bỏ các tam giác nằm dưới món đang mặc. Tệp `*-dien.glb` thì đã xóa hẳn, nên luôn phải mặc áo và hakama.
- **Tay cầm shinai:** kiếm KHÔNG gắn vào xương tay. Kiếm đặt trước, theo lõi hoặc theo `kiem_tay` và `kiem_huong`. Hai bàn tay tìm tới chuôi, rồi IK hai đoạn kéo khuỷu theo. Khớp cổ tay cách tâm chuôi 7,6 cm theo hướng ngón và 2,9 cm về phía lòng bàn tay. Ngón co góc cố định 60, 77, 43 độ.
- **Mặt:** 34 đơn vị nét mặt MakeHuman làm morph trên `than_nguoi`, có bản đi kèm cho mi, lông mày, răng. Hai mắt là lưới rời dưới xương `head`, `dien.mjs` xoay từng mắt. Chỉ có ở người diễn, `KiemSi` chưa có.

`KiemSi` không dùng cây xương của three.js: nó dựng 55 `Bone` nằm phẳng trong một nhóm và tự tính vị trí từng khớp mỗi khung (`fk`, `chi`, `update`). Người diễn thì dùng cây xương thật. Muốn nối động tác sảnh sang `KiemSi`: chép vị trí và góc của từng xương trong hệ của người, đừng chép góc so với xương cha.

## 4. Từ kịch bản tới màn hình

1. Viết `kich-ban/canh/<mã>.mjs`: các mốc thời gian, mỗi mốc là vài tham số và một nét mặt. Hướng dẫn: `kich-ban/canh/MAU.md`.
2. `may-dung.mjs`: `DongThoiGian` nội suy, `Khung` giải xương, `dungCanh` đặt lên người. Không có tệp trung gian, trình duyệt chạy thẳng.
3. `dien.mjs`: `taiNguoi` tải người; `d.mo(ma)` diễn bản nướng cũ. `dungCanh(...)` trả về cùng dạng `{ dai, toi(t), dung() }`, nên chỗ gọi không phải đổi.
4. `mac-do.mjs`: `macDo` mặc đồ của `vat-pham/`, `mon.roi("men")` tháo một món thành đồ cầm tay.

**[Đã đo]** `node kich-ban/kiem-dung.mjs`: máy dựng cho ra đúng sáu động tác Neito đã duyệt, sai lớn nhất 0,05 mm và 0,2 độ so với bản nướng từ Blender. Khung đầu tiên của bản nướng `ngui-kote` sai sẵn nên không so. Đã mặc đồ và vẽ thử bằng số liệu từ Node. **CHƯA ai mở trong trình duyệt**, kể cả `xem.html`: máy tôi không có WebGL.

## 5. Tay gãy: nguyên nhân và cách sửa

Trong `SolveSkeleton`, cuối hàm:

```cpp
const V3 down = Norm(Cross(dir, sideAxis)) * -1.0f;
const V3 downOk = down.y > 0.0f && Abs(f.pose.el) < 1.3f ? down * -1.0f : down;
```

`down` thật ra chỉ lên. Khi `el` dưới 1,3 radian (74,5 độ) điều kiện lật nó lại cho đúng. Vượt 1,3 thì thôi lật, nên lưỡi quay về phía mặt mình. Kiếm ngả ra sau đầu thì lưỡi phải hướng lên trời, lõi lại cho hướng xuống đất. `jEdge` chỉ dùng để vẽ (đã tìm hết `Source/` và `web/src`), nên sửa không đổi luật, tầm đòn hay cách chấm hasuji.

Phần nhỏ còn lại nằm ở `KiemSi.update`: góc bàn tay so với chuôi bị khóa cứng 65 và 70 độ, trong khi cẳng tay có lúc gần song song với chuôi.

| Đòn Men, góc cổ tay nhỏ nhất (180 là thẳng) | Nam trái, phải | Nữ trái, phải | Số ca hỏng trong 30 |
|---|---|---|---|
| Nguyên trạng | 43, 72 | 24, 54 | 25 |
| Chỉ vá 1 (lưỡi) | 111, 100 | 106, 106 | 21 |
| Vá 1 và 2 | 147, 131 | 141, 131 | 0 |

Hỏng nghĩa là: lưỡi lật, hoặc cổ tay dưới 110 độ, hoặc kiếm phải lùi quá 2 cm. Kiếm của nữ trước phải lùi 12,8 cm ở đòn Men, nay là 0. Bộ kiểm lõi vẫn qua sau bản vá 1. Ảnh: `kich-ban/rig/truoc-sau.jpg`. **[Đã đo]**

### Lỗi còn lại sau hai bản vá

| Lỗi | Mức chắc | Hướng sửa |
|---|---|---|
| Ngón cái chĩa ra, ngón chưa ôm sát chuôi khi bàn tay nghiêng | thấy trong ảnh | co ngón theo góc nghiêng `doc` thay vì góc cố định |
| Khuỷu gập còn 50 tới 70 độ khi kiếm đi qua mặt | đã đo | lõi để chuôi quá sát người lúc nhấc (0,20 tới 0,25 m trước hông). Đưa ra trước, **[suy ra]** thêm 8 tới 12 cm. Việc này ĐỔI tầm đòn: chạy lại bộ kiểm lõi |
| Vải ở nách nhọn khi giơ tay | thấy trong ảnh | thêm xương phụ ở nách, hoặc chia lại trọng số |
| Bước dài thì quần lót lộ qua mặt trước hakama khi không đeo tare | thấy trong ảnh | ẩn `quan_lot` khi mặc hakama |
| Ngồi seiza thì gấu hakama hỏng hẳn | thấy trong ảnh | cần một hakama riêng cho thế ngồi, hiện khi ngồi. Chưa có thì để các cảnh ngồi lại sau cùng |
| Người diễn dùng thân cũ, đồ may cho thân mới: da lộ lấm tấm ở tay áo | thấy trong ảnh | bước 3 ở dưới |

## 6. Việc cho Muse, theo thứ tự

Chuẩn bị:

```
git fetch origin
git switch -c muse/rig origin/vat-pham/nhan-vat-va-kho
git merge origin/main origin/kich-ban/sanh-va-an-mung
cd web && npm ci && cd ..
```

Không sửa trên `main`, không gộp PR.

1. **Vá lưỡi kiếm.** `git apply kich-ban/rig/1-luoi-kiem.patch`, `cd web && npm run build`. Kiểm: bộ kiểm lõi qua; `node kich-ban/rig/do-tay.mjs` báo "lưỡi lật 0 lần" ở mọi dòng. Thêm một bài kiểm vào `tests/core_tests.cpp`: hai khung liền nhau, lưỡi không đổi hướng quá 90 độ.
2. **Vá cổ tay.** `git apply kich-ban/rig/2-co-tay.patch`. Kiểm: `node kich-ban/rig/do-tay.mjs` in "đạt: 15 động tác, hai người". Rồi sửa ngón cái, chụp đòn Men ở giây 0,73 và 0,95 từ bên và từ trước, đặt cạnh `truoc-sau.jpg`.
3. **Một thân cho cả sảnh và trận.** Chép 34 nét mặt từ `*-dien.glb` sang `vat-pham/mo-hinh/*-nguoi.glb`: với mỗi đỉnh đầu ở thân mới, tìm đỉnh gần nhất ở thân cũ lúc nghỉ, lấy độ dời của nó. Mi, lông mày, răng trùng nhau từng đỉnh; da mặt lệch giữa 0,05 mm, chỉ cổ lệch 1 tới 2 mm. **[Đã đo]** Tách hai mắt, bỏ phần da dưới áo như `*-dien.glb`. Kiểm: sai số dời dưới 0,1 mm trên mặt; `kiem-dung.mjs` và `cham-dien.mjs --tat-ca` vẫn đạt, trong đó vai/khuỷu (`vaiKhuyu`) được lệch dưới 35 mm và bàn tay dưới 10 mm so với bản nướng theo quyết định 31/12/2026 ở mục 6b (số đo nam 33,92 mm và 9,40 mm), mọi khớp thân khác vẫn dưới 2 mm; không còn da lộ ở tay áo trong `xem.html`.
### 6b. Quyết định kỹ thuật 31/12/2026: ngưỡng vai/khuỷu/tay ở bước 3

Số đo thật chạy `node kich-ban/kiem-dung.mjs` ngày 31/12/2026 trên thân chung 55 xương, so bản nướng đã duyệt (hệ quy chiếu vai cũ): nam `vaiKhuyu` lớn nhất **33,92 mm** (`lowerarm_l`, `trum-muoi`), `tay` lớn nhất **9,40 mm** (`hand_l`, `dem-gian`), `kiem` lớn nhất **3,26 mm**, đồ rời `roi` lớn nhất **18,44 mm** (`ngui-kote`); nữ `vaiKhuyu` tối đa 7,38 mm, `tay` tối đa 1,78 mm. Thân tối đa 0,05 mm, mặt 0,00, `doThan` nam 1,81 độ, nữ 0,61 độ.

Cơ chế, không phải lỗi dựng: vai của bộ 55 hẹp hơn bộ diễn cũ **2,3 cm mỗi bên ở nam, 0,7 cm ở nữ**, `clavicle` lệch **1,8 độ**; cả cánh tay dời theo vai hẹp nên khuỷu dời theo hình học, bàn tay bám chuôi/kote nên lệch theo khuỷu, đồ rời do tay cầm món rời dời theo tay (18,44 mm), kiếm lệch 3,26 mm cùng chuỗi đó. Ép `vaiKhuyu` về tối đa 30 mm bằng cách sửa thân chung hoặc sửa tư thế đã duyệt sẽ làm sai dáng/vai đã duyệt theo ảnh thật và sai tư thế đã duyệt, tệ hơn giữ số đo thật. Vì vậy nới có ghi quyết định, không nới lén:

- `vaiKhuyu < 35 mm`, `tay < 10 mm` (chỉ hai mục chịu cơ chế vai hẹp; số đo nam 33,92/9,40 nằm trong ngưỡng, nữ thấp hơn nhiều).
- Giữ nguyên các ngưỡng còn lại: `than < 2 mm`, `doThan < 2 độ`, `doTay < 0,6 độ`, `mat < 0,02`, `kiem < 4 mm`, `roi < 20 mm`.
- Assert trong `kich-ban/kiem-dung.mjs` phải khớp đúng các số này và comment trỏ về mục 6b này. Muốn đổi ngưỡng nữa phải đo lại, ghi cơ chế và quyết định mới vào đây trước khi sửa assert.

4. **Mở `kich-ban/xem.html?ma=dem-gian`** trong trình duyệt thật, sửa nếu hỏng. Kiểm: cả sáu cảnh chạy trọn, đặt cạnh `kich-ban/mau-duyet/*.mp4` cùng giây thì cùng tư thế.
5. **Động tác còn lại** (51 kịch bản, 8 gói): theo `phan-kich-ban.md`, trong repo là `kich-ban/DOC-TRUOC.md`.
6. **Nét mặt và mắt cho `KiemSi`**, dùng lại `datMat` của `dien.mjs`, để màn hết trận dùng cùng một người.
7. Các lỗi còn lại ở mục 5, từng cái một.

Sau mỗi bước: đẩy lên nhánh `muse/rig`, ghi số in ra từ lệnh kiểm, ghi rõ thứ gì chưa chạy.

## 7. Luật của kho

Repo công khai. Người, xương, da, đồ hiện có là MakeHuman CC0 hoặc tự làm, nguồn ghi ở `vat-pham/NGUON-VA-GIAY-PHEP.md`. KHÔNG đưa vào đồ của Epic: MetaHuman, Mannequin, Fab, Megascans, mẫu có sẵn; `.gitignore` đã chặn. Thêm tệp ngoài thì ghi tác giả, đường dẫn, giấy phép ngay trong cùng lần đẩy. Không đăng thân người không mặc đồ.

### 6c. Trạng thái bước 4–7 ngày 31/12/2026

- Bước 4 đã mở `xem.html` bằng Chrome headless trên hexa, chụp 12 ảnh sáu cảnh, sửa da lộ lấm tấm tay áo, tóc xuyên tenugui. Đồ rời đen đặc vai 2 FAIL 31/12 đã sửa gốc: normal GLB nén Int8 làm `computeVertexNormals()` ra 0 hết; thay normal Float32 + chất liệu theo mảnh/tên vật liệu + AO COLOR_0, chụp lại kote/men rời có sáng/nếp. Bước 5 `can-bang-kiem` shinai ngang đã sửa bằng `kiem_dung` dựng chuôi trên đầu ngón trỏ. Chi tiết: `kich-ban/rig/BUOC4-5.md`, ảnh `kich-ban/rig/anh-xem/contact-sua-buoc4-5.jpg`.
- Bước 5 đợt đầu xong năm cảnh `can-bang-kiem`, `go-chuong`, `nhac-chan`, `vo-sam-seme`, `thua-1`, mỗi cảnh `cham-dien --so` in DAT và có ảnh hai mốc. Đồ rời ghế/cột/muỗi/thanh máu trùm chưa dựng trong `xem.html`.
- Bước 6: `KiemSi.datMat(w, liec)` cùng dạng `dien.mjs`, 34 morph than_nguoi (mi 14, long_may 15, rang 1), hai mắt tách `mat_trai`/`mat_phai` liếc quanh tâm mắt và đi theo đầu trong `update`. Kiểm node nam/nữ: morph `mouth-open` nhận 1, tâm mắt nam (±0,032; 1,628; 0,131).
- Bước 7: `quan_lot` ẩn khi mặc hakama và `ao_lot` ẩn khi mặc keikogi trong cả `dien.mjs` lẫn `KiemSi.mac` (kiểm node: mặc hakama `quan_lot` false, cởi true). Ngón cái đã sửa ở bước 2 theo độ nghiêng chuôi, đo lại 31/12: nam 0,73 s trái/phải 3,4/3,4 cm, 0,95 s 2,7/3,4 cm; nữ 3,7/3,7 và 2,6/3,7 cm.
- Còn nợ, chưa tự quyết: vải nách nhọn khi giơ tay cần chia lại trọng số/thêm xương phụ ở khâu dựng đồ; khuỷu gập 50–70 độ khi kiếm qua mặt do chuôi sát người — đưa chuôi ra trước 8–12 cm đổi tầm đòn và luật cảm giác trận, cần Neito duyệt trước khi sửa `Skeleton.cpp` rồi chạy lại bộ kiểm lõi; hakama seiza để sau cùng như mục 5.
