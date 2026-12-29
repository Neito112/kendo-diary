# Tua lại đòn hay và chỗ nối cho màn ăn mừng

Neito, 29/12/2026: "với cả tua lại high light".

## Người chơi thấy gì

Hết trận, chờ zanshin của đòn cuối xong thì game tự tua lại. Mỗi ippon hai lượt: một lượt thấy cả pha, một lượt quay chậm sát chỗ chạm. Bấm F, Space, Enter, Esc hoặc chuột là bỏ qua hết. Bảng kết quả có nút xem lại.

Thứ tự chọn, tối đa bốn đòn, phát theo thứ tự trong trận:

1. Mọi ippon. Ippon do đối thủ phạm lỗi thì không có đòn để xem nên bỏ.
2. Phản đòn sau khi đỡ hoàn hảo, trúng nhưng thiếu đúng một điều kiện.
3. Hai bên cùng trúng.
4. Đòn suýt được: trúng nhưng thiếu đúng một điều kiện.

## Lõi

`kendo/Replay.h`, không phụ thuộc engine.

- `Recorder`: gọi `Before` trước và `After` sau mỗi `Match::Tick`. Lưu phím đã bấm và ảnh chụp trạng thái, không lưu tư thế. Nặng 1,3 MB, đừng đặt trên ngăn xếp.
- `Player`: mở một khoảnh khắc rồi `Tick` từng nhịp. Ra đúng y như lúc đấu, bài kiểm thử "xem lại đúng y như lúc đấu" so từng khung.
- `Player::View`: năm góc máy. `ReplaySpeed`: tốc độ phát quanh lúc chạm.

Màn 12 (xem lại từng đòn, tua từng khung) sẽ dùng chung phần này: `Moment::flags` là năm điều kiện của đòn.

## Chỗ nối cho gói ăn mừng (bản trình duyệt)

`web/src/celebrate.js` có `celebration.play`. Gán vào đó một hàm:

```js
celebration.play = ({ winner, mine, score, last, scene, camera, figs, core }) => {
  // winner: 0 đỏ, 1 trắng. last: đòn cuối, có line, technique, kind. figs[winner] là người thắng.
  return { step(dt) { /* diễn, trả về true khi xong */ }, skip() { /* dọn khi bị bỏ qua */ } };
};
```

Game gọi hàm này ngay sau phần tua lại, chờ `step` trả về `true` rồi mới hiện bảng kết quả. Trong lúc diễn, F cũng là bỏ qua. Chưa gán thì game đi thẳng tới bảng kết quả.

Kendo thật: ăn mừng trên sân có thể bị trọng tài hủy ippon, nên màn ăn mừng chỉ chạy sau khi trận đã khép lại.
