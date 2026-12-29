// Chỗ nối cho màn ăn mừng sau trận. Gói ăn mừng chỉ cần gán celebration.play, xem docs/tua-lai.md.
// play(info) trả về { step(dt) } , step trả về true khi diễn xong; skip() là tùy chọn, gọi khi người chơi bấm bỏ qua.
// info: { winner: 0 đỏ hoặc 1 trắng, mine: người thắng có phải người chơi, score: [đỏ, trắng], last: đòn cuối, scene, camera, figs, core }
export const celebration = { play: null };
