# Kho vật phẩm và nhân vật

Xem ngay: mở `/vat-pham/` trên trang của repo. Chọn nam hoặc nữ, mặc và cởi từng món, xem 15 động tác của lõi trận đấu.

| Tệp | Nội dung |
|---|---|
| `du-lieu.json` | 24 món: tên, thông tin, chỉ số (chỉ shinai có), cách mở khoá, ảnh, ảnh thật, nguồn, ghi chú khuôn dùng chung |
| `chat-lieu.json` | Bảng chất liệu và ô chất liệu của từng lưới |
| `mo-hinh/` | Nam, nữ, bộ đồ của mỗi người, năm shinai. Lưới nhẹ cho trình duyệt |
| `chat-lieu/` | Ảnh vải, da, tre, sơn. Tự sinh bằng mã |
| `anh/` | Ảnh xem trước, dựng bằng Blender từ chính các mô hình này |
| `anh-that/` | Ảnh chụp đồ thật để đối chiếu, không dùng làm chất liệu |
| `nguon/nhan-vat.js` | Lớp `KiemSi`, thay cho `Figure` |
| `nguon/dung/` | Mã Python dựng mọi mô hình (Blender 5). Đường dẫn trong mã theo máy đã dựng, chạy nơi khác thì sửa lại |

## Gắn vào bản chơi thử

`KiemSi` có cùng `update(pose, offset, cutting, firstPerson)` như `Figure`, đọc cùng 23 điểm khớp.

```js
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { taiKho } from "../../vat-pham/nguon/nhan-vat.js";
const kho = await taiKho({ THREE, GLTFLoader, MeshoptDecoder, goc: "../vat-pham/" });
const figs = [new kho.KiemSi(scene, { nguoi: "nam", ribbon: 0xb3231d }), new kho.KiemSi(scene, { nguoi: "nu", ribbon: 0xf1ede4 })];
figs[0].mac("men", "men_4mm");   // null là cởi ra
```

Cần biết khi gắn:

- Vật liệu phản chiếu cần `scene.environment`, nếu không sơn dou và nan men sẽ tối.
- Góc nhìn thứ nhất chuyển đầu và men sang lớp vẽ 1, nên bóng đổ của đầu cũng theo lớp đó.
- Lõi đặt tsuba cách đầu chuôi 30 cm, tay phải 24 cm. Chuôi thật dài khoảng 37 cm. `KiemSi` lùi kiếm 6 cm để hai tay nắm đúng chỗ; sửa số này trong lõi thì đặt `LUI` về 0.
- Mỗi người mặc đủ bộ khoảng 166 nghìn tam giác.

Số đã đo trên 15 động tác, bản mặc định: nam tay lệch chuôi không quá 0,4 cm, chân không quá 0,6 cm. Nữ ở đòn men tay lệch tới 1,7 cm, chân hụt tới 3 cm và kiếm lùi thêm tới 12 cm vì sải tay ngắn hơn khung của lõi.

`chinh()` trong `nhan-vat.js` hạ hông, nới bước và ngả thân lúc chạm theo ảnh người thật. Đây là bản làm thử, nơi đúng của nó là lõi. Tắt bằng `chinhDang = false`.

## Chưa đạt hoặc chưa kiểm

- Khuôn mặt và tóc là MakeHuman, đứng gần còn giống tượng. Tóc là khối, chưa có sợi rời.
- Bước dài thì hakama chọc qua tare; tay giơ cao thì kote và tay áo cắt vào nhau. Gấu hakama nhìn sau còn loe. Ngón cái của kote còn to.
- Ảnh xem trước trong `anh/` là dáng cũ.
- Vải đi theo xương, chưa bay theo gió hay đà.
- Đồ khác tên trong cùng loại (trừ shinai) dùng chung khuôn, xem `ghi_chu` của từng món.
- Hướng đường chần trên men và phần lớn chi tiết may chưa được người chơi kendo xác nhận.
- Chưa mở trong Unreal.
