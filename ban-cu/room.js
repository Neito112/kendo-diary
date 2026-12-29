'use strict';
/* KENDO FIGHT v2 — room.js
   Phòng đấu: đội 3v3 / 5v5 (tối đa 10 người), đấu 1v1 từng bout
   theo thứ tự Senpo → … → Taisho; hòa số bout thì daihyo-sen.
   Đấu cá nhân 1v1 là trường hợp riêng (room 2 người, không đội).
   Phòng gọi match.js cho từng bout (qua factory tiêm vào —
   room không require match.js trực tiếp để test được bằng stub).
   Khán giả chỉ nhận trạng thái, không gửi input.
   Chế độ đội offline: bot lấp các vị trí còn lại để test được. */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.KFRoom = factory();
})(typeof self !== 'undefined' ? self : this, function () {

const ORDER_5 = ['Senpo 先鋒', 'Jiho 次鋒', 'Chuken 中堅', 'Fukusho 副将', 'Taisho 大将'];
const ORDER_3 = ['Senpo 先鋒', 'Chuken 中堅', 'Taisho 大将'];
const MAX_PLAYERS = 10;
const BOT_NAMES = ['Rồng Đen', 'Hạc Trắng', 'Hổ Sắt', 'Sói Lặng', 'Phượng Vàng',
  'Lá Đỏ', 'Diệc Xanh', 'Cáo Xám', 'Trâu Đá', 'Ưng Đêm'];

function createRoom(opts) {
  opts = opts || {};
  const size = opts.size || 3; // 3 | 5 | 2 (1v1)
  if (size !== 2 && size !== 3 && size !== 5) throw new Error('room size phải là 2, 3 hoặc 5');
  const order = size === 5 ? ORDER_5 : (size === 3 ? ORDER_3 : ['Senpo 先鋒']);
  const perTeam = size === 2 ? 1 : size; // 1v1: mỗi bên 1 người, chỉ 1 bout
  const room = {
    size, order: order.slice(), boutsTotal: perTeam,
    teamA: [], teamB: [], // [{name, bot, rankIdx}]
    spectators: [],       // [{name}] — chỉ nhận trạng thái
    boutIndex: 0,
    boutsWon: { A: 0, B: 0 },
    draws: 0,
    boutResults: [],      // 'A' | 'B' | 'draw' theo từng bout
    phase: 'lobby',       // lobby | bouts | daihyo | done
    winner: null,         // 'A' | 'B'
    daihyo: null,         // {A: player, B: player}
    daihyoWinner: null,
    match: null,          // match hiện tại (do factory tạo)
    log: []
  };

  function fill(list, names, prefix) {
    for (let i = 0; i < perTeam; i++) {
      const n = names && names[i];
      list.push(n ? { name: n, bot: false, rankIdx: 0 }
                  : { name: BOT_NAMES[(prefix === 'B' ? perTeam : 0) + i] || (prefix + '-máy-' + (i + 1)), bot: true, rankIdx: 0 });
    }
  }
  fill(room.teamA, opts.teamA, 'A');
  if (size === 2) {
    // 1v1: teamB chỉ có 1 người (đối thủ), không có thứ tự đội
    room.teamB = [{ name: (opts.teamB && opts.teamB[0]) || BOT_NAMES[1], bot: !(opts.teamB && opts.teamB[0]), rankIdx: 0 }];
  } else {
    fill(room.teamB, opts.teamB, 'B');
  }

  room.playerCount = function () {
    return room.teamA.length + (room.size === 2 ? room.teamB.length : room.teamB.length);
  };
  room.totalPlayers = room.playerCount;

  room.addSpectator = function (name) {
    if (room.spectators.some(s => s.name === name)) return false;
    room.spectators.push({ name });
    return true;
  };
  room.removeSpectator = function (name) {
    room.spectators = room.spectators.filter(s => s.name !== name);
  };

  room.currentBout = function () {
    if (room.phase === 'daihyo' && room.daihyo) {
      return { index: 'daihyo', a: room.daihyo.A, b: room.daihyo.B, position: 'Daihyo-sen 代表戦' };
    }
    if (room.boutIndex >= room.boutsTotal) return null;
    return {
      index: room.boutIndex,
      a: room.teamA[room.boutIndex],
      b: room.teamB[room.boutIndex],
      position: room.order[room.boutIndex]
    };
  };

  // Tạo match cho bout hiện tại bằng factory (createMatch của match.js).
  // factory(bout) -> match; room chỉ giữ tham chiếu + gắn onEvent.
  room.startBout = function (factory) {
    const bout = room.currentBout();
    if (!bout) return null;
    if (room.phase === 'lobby') room.phase = 'bouts';
    room.match = factory(bout);
    room.match.start();
    return room.match;
  };

  // Ghi kết quả 1 bout: winnerSide 'A' | 'B' | 'draw'.
  // Trả về {phase, winner} — winner chỉ có khi trận đội kết thúc.
  room.recordBoutResult = function (winnerSide) {
    if (room.phase === 'daihyo') {
      if (winnerSide === 'draw') return { phase: 'daihyo', winner: null, note: 'Daihyo-sen hòa — đánh lại' };
      room.daihyoWinner = winnerSide;
      room.winner = winnerSide;
      room.phase = 'done';
      room.log.push('Daihyo-sen: đội ' + winnerSide + ' thắng');
      return { phase: 'done', winner: winnerSide };
    }
    if (room.phase !== 'bouts' && room.phase !== 'lobby') return { phase: room.phase, winner: room.winner };
    room.boutResults.push(winnerSide);
    if (winnerSide === 'A') room.boutsWon.A++;
    else if (winnerSide === 'B') room.boutsWon.B++;
    else room.draws++;
    room.boutIndex++;
    room.match = null;
    if (room.boutIndex >= room.boutsTotal) {
      if (room.boutsWon.A !== room.boutsWon.B) {
        room.winner = room.boutsWon.A > room.boutsWon.B ? 'A' : 'B';
        room.phase = 'done';
        room.log.push('Đội ' + room.winner + ' thắng ' + room.boutsWon.A + '–' + room.boutsWon.B);
        return { phase: 'done', winner: room.winner };
      }
      // Hòa số bout -> daihyo-sen (mỗi đội cử 1 người, mặc định Taisho)
      room.phase = 'daihyo';
      room.daihyo = { A: room.teamA[room.teamA.length - 1], B: room.teamB[room.teamB.length - 1] };
      room.log.push('Hòa ' + room.boutsWon.A + '–' + room.boutsWon.B + ' — daihyo-sen');
      return { phase: 'daihyo', winner: null };
    }
    return { phase: 'bouts', winner: null };
  };

  // Bout hiện tại có phải bout quyết định không: thắng bout này thì
  // đội đạt đa số tuyệt đối (đem về điểm thắng chung cuộc).
  room.isDecisiveBout = function () {
    if (room.phase !== 'bouts') return false;
    const need = Math.floor(room.boutsTotal / 2) + 1;
    return room.boutsWon.A === need - 1 || room.boutsWon.B === need - 1;
  };

  room.getState = function () {
    return {
      size: room.size, phase: room.phase,
      order: room.order.slice(),
      teamA: room.teamA.map(p => p.name), teamB: room.teamB.map(p => p.name),
      boutsWon: Object.assign({}, room.boutsWon), draws: room.draws,
      boutIndex: room.boutIndex, boutResults: room.boutResults.slice(),
      currentBout: room.currentBout(),
      winner: room.winner,
      daihyo: room.daihyo ? { A: room.daihyo.A.name, B: room.daihyo.B.name } : null,
      spectators: room.spectators.map(s => s.name),
      matchState: room.match ? room.match.getState() : null
    };
  };

  return room;
}

return { createRoom, ORDER_5, ORDER_3, MAX_PLAYERS };
});
