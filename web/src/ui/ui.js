// Giao diện mới: màn 01, sảnh 03/04, sân đấu 05/06/31, tạm dừng 13, phòng chưa làm.
// Luật trận và cảnh nằm ở main.js/courts.js; tệp này chỉ giữ màn, phím ngoài trận và bản lưu.
import { COURTS } from "../courts.js";
import { QUALITY } from "../quality.js";
import { LOOKS } from "../anime.js";
import { SAVE_KEY, fresh, parse } from "../save.js";
import { rankOf, singlePoints } from "../progress.js";
import { el, head, hintBar, Menu, place, px } from "./parts.js";
import { lobbyActor, walkerPose } from "./walker.js";
import { build14, paint14, key14, focus14, build15, paint15 } from "./dot2.js";

export const DOORS = [
  { go: "05", name: "Sân đấu", x: 0, z: 0 },
  { go: "14", name: "Phòng tập", x: -6, z: -5.9 },
  { go: "16", name: "Nhật ký của tôi", x: -5.9, z: -2.2 },
  { go: "18", name: "Học và Thi", x: -3.6, z: 7 },
  { go: "22", name: "Phòng thay đồ", x: 6.9, z: -1.8 },
  { go: "24", name: "Khán đài", x: 3.6, z: 7 },
  { go: "26", name: "Câu lạc bộ", x: 7, z: 6 },
  { go: "27", name: "Bảng tên của tôi", x: -4.1, z: -7.1 },
];
const ROOM_NAMES = {
  "14": ["Phòng tập", "稽古"], "16": ["Nhật ký của tôi", "日誌"], "18": ["Học và Thi", "学"],
  "19": ["Phòng thi", "審査"],
  "22": ["Phòng thay đồ", "更衣室"], "24": ["Khán đài", "観客席"], "26": ["Câu lạc bộ", "同好会"],
  "27": ["Bảng tên của tôi", "道場名札"], "29": ["Cài đặt", "設定"],
};
// Đối thủ: cùng tên thì cùng hạng gốc, lối đánh, shinai và đòn hay ghi.
const OPPONENTS = [
  { name: "Lá Đỏ", base: 2, style: "Thế chudan, hay đánh men thẳng", shinai: "tre thường", best: "men" },
  { name: "Sói Lặng", base: 4, style: "Thế chudan, hay đợi rồi phản", shinai: "carbon", best: "kote" },
  { name: "Hổ Sắt", base: 6, style: "Thế jodan, ép từ trên xuống", shinai: "dobari", best: "men" },
  { name: "Rồng Đen", base: 9, style: "Thế chudan, seme rất nặng", shinai: "koto", best: "tsuki" },
  { name: "Diệc Xanh", base: 3, style: "Thế chudan, hay lách rồi dou", shinai: "tre thường", best: "dou" },
  { name: "Cáo Xám", base: 5, style: "Thế chudan, hay đòn giả", shinai: "tre hun khói", best: "kote-men" },
  { name: "Ưng Đêm", base: 7, style: "Thế chudan, debana nhanh", shinai: "carbon", best: "debana-men" },
  { name: "Trâu Đá", base: 1, style: "Thế chudan, đứng chắc chờ", shinai: "dobari", best: "dou" },
  { name: "Hạc Trắng", base: 8, style: "Thế chudan, hay đợi rồi phản", shinai: "carbon", best: "men-kaeshi-dou" },
];
const SHINAI_NAMES = { bamboo: "tre thường", carbon: "carbon", dobari: "dobari", koto: "koto", smoked: "tre hun khói" };

export class UI {
  constructor(ctx) {
    this.ctx = ctx;
    this.screen = "01";
    this.data = fresh();
    this.blocked = false;
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      this.data = raw ? parse(raw) : fresh();
    } catch { this.blocked = true; }
    this.menus = {};
    this.sections = {};
    this.lobbyState = { x: 0, z: 4.2, yaw: 0, camYaw: 0, camPitch: 0.12, near: null, dist: 0, idle: 0, speed: 0, vx: 0, vz: 0 };
    this.keys = new Set();
    this.tab = false;
    this.back = { "29": "01", "13": null };
    this.vs = { mode: "hang", court: "san1", rank: 4, minutes: 3, opponent: OPPONENTS[0] };
    this.courtPick = { from: "san1", dwell: 0, shown: null };
    this.build();
  }

  // ---------- Bản lưu
  persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); }
    catch { this.blocked = true; }
    return this.data;
  }
  save(patch) {
    if (patch) {
      for (const [k, v] of Object.entries(patch)) {
        this.data[k] = v && typeof v === "object" && !Array.isArray(v) && this.data[k] && typeof this.data[k] === "object"
          ? { ...this.data[k], ...v } : v;
      }
      this.persist();
    }
    return this.data;
  }
  get rank() { return rankOf(this.data.points.total); }

  section(id, cls = "") {
    const s = el("section", "man " + cls);
    s.dataset.man = id;
    s.hidden = true;
    document.body.append(s);
    this.sections[id] = s;
    return s;
  }

  build() {
    this.build01();
    this.buildLobby();
    this.build05();
    this.build06();
    this.build13();
    this.build31();
    for (const id of ["18", "19", "22", "24", "26", "27"]) this.buildRoom(id);
    build14(this);
    build15(this);
    this.build16();
    this.build29();
  }

  qualityRows() {
    const { quality, look, setLook } = this.ctx;
    return [
      { key: "goc", name: "Góc nhìn", value: () => this.ctx.first() ? "Thứ nhất" : "Sau vai",
        change: () => this.ctx.setFirst(!this.ctx.first()) },
      { key: "goc-mo", name: "Góc mở thứ nhất", value: () => `${this.ctx.fovFirst()}°`,
        change: (d) => this.ctx.setFovFirst(this.ctx.fovFirst() + d * 5) },
      { key: "look", name: "Kiểu hình", value: () => LOOKS.find((l) => l.id === look.id)?.name ?? look.id,
        change: (d) => { const i = LOOKS.findIndex((l) => l.id === look.id); setLook(LOOKS[(i + d + LOOKS.length) % LOOKS.length].id); } },
      { key: "quality", name: "Chất lượng hình", value: () => QUALITY.find((q) => q.id === quality.choice)?.name ?? quality.choice,
        subFn: () => quality.label(),
        change: (d) => { const i = QUALITY.findIndex((q) => q.id === quality.choice); quality.set(QUALITY[(i + d + QUALITY.length) % QUALITY.length].id); } },
    ];
  }

  build01() {
    const s = this.section("01", "right");
    const title = place(el("div"), 1090, 238, 700);
    title.append(el("h1", "man-title", "Nhật ký Kendo"), el("p", "man-english", "Kendo Diary"));
    s.append(title);
    const menu = new Menu([
      { key: "enter", name: "Vào võ đường", subFn: () => this.data.fighter.name
          ? `${this.data.fighter.name}, ${this.rank.name}. Lần trước dừng ở trang ${this.data.book.page}`
          : "Bắt đầu từ 9 Kyu",
        action: () => this.go(this.data.fighter.name ? "03" : "03") },
      { key: "new", name: "Tạo kiếm sĩ khác", sub: "Làm ở đợt sau", locked: true },
      { key: "settings", name: "Cài đặt", action: () => { this.back["29"] = "01"; this.go("29"); } },
      { key: "quit", name: "Thoát", sub: window.opener ? "" : "Làm ở đợt sau", locked: !window.opener,
        action: () => window.close() },
    ], { x: 1090, y: 470, w: 600, gap: 70, size: 38 });
    // Dòng phụ của mục đang chọn nằm trong hàng; hàng đầu cao hơn nên các hàng sau lùi xuống như bản vẽ.
    this.menus["01"] = menu;
    s.append(menu.box);
    if (this.blocked) s.append(place(el("p", "man-note", "Trình duyệt đang chặn lưu, tiến độ sẽ mất khi đóng trang."), 1090, 860, 600));
    const q = new Menu(this.qualityRows(), { x: 96, y: 820, w: 520, gap: 56, size: 26 });
    this.menus["01q"] = q;
    s.append(q.box);
    s.append(hintBar([["↑↓", "Chọn"], ["F", "Vào"]]));
  }

  buildLobby() {
    for (const id of ["03", "04"]) {
      const s = this.section(id, "man-plain");
      const name = el("div", "lobby-name");
      name.append(el("b", "", ""), el("span", "", ""));
      s.append(name);
      s.append(hintBar(id === "03"
        ? [["Tab", "Nhìn quanh"], ["N", "Nhật ký"], ["Esc", "Tạm dừng"]]
        : [["Tab", "Thả ra để đi tiếp"]]));
    }
    const near = el("div", "lobby-near");
    near.append(el("div", "big", ""), el("div", "small", ""));
    this.sections["03"].append(near);
    this.nearBox = near;
    // Nhãn tên chỗ đứng gần, ghim đúng vị trí của chỗ đó trong cảnh.
    this.nearLabel = el("div", "door-label near");
    this.nearLabel.hidden = true;
    this.sections["03"].append(this.nearLabel);
    this.doorLabels = DOORS.map((d, i) => {
      const e = el("div", "door-label");
      e.append(el("b", "", String(i + 1)), el("span", "", d.name));
      this.sections["04"].append(e);
      return e;
    });
  }

  build05() {
    const s = this.section("05");
    s.append(head("Sân đấu", "試合場"));
    const menu = new Menu([
      { key: "hang", name: "Đấu hạng", rightFn: () => `${this.rank.name}, ${this.rank.inTier}/100`,
        sub: "Đối thủ ngang hạng. Thắng thua tính vào hạng 9 Kyu tới 3 Dan",
        action: () => this.toVs("hang") },
      { key: "musashi", name: "Đấu Musashi hai kiếm", locked: true,
        rightFn: () => this.rank.index < 6 ? "Mở ở 3 Kyu" : "Chưa có hình hai kiếm",
        sub: "Mở ở 3 Kyu" },
      { key: "team", name: "Đấu đội", locked: true, right: "3v3, 5v5", sub: "Làm ở đợt sau" },
      { key: "two", name: "Hai người chung máy", locked: true, sub: "Chưa chốt phím" },
      { key: "giaohuu", name: "Giao hữu với máy", sub: "Chọn sân, chọn hạng đối thủ, không tính điểm",
        action: () => this.go("31") },
      { key: "online", name: "Đấu qua mạng", locked: true, right: "Làm sau cùng", sub: "Làm sau cùng" },
    ], { x: 96, y: 218, w: 640, gap: 74, size: 38 });
    this.menus["05"] = menu;
    s.append(menu.box);
    const law = place(el("div"), 96, 800, 760);
    law.append(el("p", "man-note", "Hai ippon thắng trận. Không có thanh máu."));
    const l2 = el("p", "man-note", "3 phút, hòa thì vào encho, ai ghi trước thắng. Hai lỗi hansoku thì đối thủ được một ippon.");
    l2.style.fontSize = px(22);
    law.append(l2);
    s.append(law);
    s.append(hintBar([["↑↓", "Chọn"], ["F", "Tiếp"], ["Esc", "Về sảnh"]]));
  }

  toVs(mode, court) {
    const ranked = COURTS.filter((c) => c.ready && c.ranked);
    this.vs.mode = mode;
    this.vs.court = court ?? (ranked.length ? ranked[Math.floor(Math.random() * ranked.length)].id : "san1");
    this.vs.minutes = 3;
    const mine = this.rank.index;
    this.vs.rank = mode === "hang"
      ? Math.min(11, Math.max(0, mine + [-1, 0, 1][Math.floor(Math.random() * 3)]))
      : (this.data.settings.oppRank ?? mine);
    this.vs.opponent = OPPONENTS.reduce((a, b) => Math.abs(b.base - this.vs.rank) < Math.abs(a.base - this.vs.rank) ? b : a);
    this.go("06");
  }

  build06() {
    const s = this.section("06", "man-plain");
    this.vsBox = el("div");
    this.vsBox.style.inset = "0";
    s.append(this.vsBox);
    const menu = new Menu([
      { key: "minutes", plainValue: true, name: "Thời gian", value: () => `${this.vs.minutes} phút`,
        change: (d) => { if (this.vs.mode !== "hang") this.vs.minutes = this.vs.minutes === 3 ? 5 : 3; } },
      { key: "scoring", plainValue: true, name: "Cách tính", value: () => "hai ippon" },
      { key: "camera", plainValue: true, name: "Góc máy", value: () => this.ctx.cameraSide() < 0 ? "chếch bên phải" : "chếch bên trái",
        change: () => this.ctx.flipCamera() },
      { key: "win", plainValue: true, name: "Nếu thắng", value: () => this.vs.mode === "hang"
          ? `+${singlePoints({ won: true, shutout: false, mine: this.rank.index, opp: this.vs.rank })} điểm`
          : "không tính điểm" },
    ], { x: 519, y: 800, w: 860, gap: 0, size: 22 });
    // Hàng dưới nằm ngang bốn cột như bản vẽ: nhãn nhỏ trên, giá trị lớn dưới, cả hàng căn giữa.
    menu.box.style.flexDirection = "row";
    menu.box.style.gap = px(70);
    menu.box.style.left = px(541);
    menu.box.style.top = px(813);
    menu.box.style.width = "auto";
    menu.box.style.transform = "none";
    menu.els.forEach((e, i) => {
      // Cột cuối bản vẽ cách cột trước rộng hơn ba cột đầu 28: "Nếu thắng" ở 1229, không phải 1201.
      if (i === menu.els.length - 1) e.style.marginLeft = px(28);
      e.style.height = "auto"; e.style.padding = "0"; e.style.flex = "none"; e.style.width = px(150);
      const line = e.querySelector(".man-line");
      line.style.flexDirection = "column";
      line.style.alignItems = "flex-start";
      line.style.justifyContent = "flex-start";
      line.style.gap = px(3);
      line.style.paddingRight = "0";
      const name = e.querySelector(".man-name");
      name.style.fontSize = px(22);
      name.style.color = "var(--faint)";
      const value = e.querySelector(".man-value");
      if (value) { value.style.fontSize = px(32); value.style.lineHeight = "1.25"; value.style.color = "var(--paper)"; }
    });
    this.menus["06"] = menu;
    s.append(menu.box);
    s.append(hintBar([["A D", "Đổi thời gian"], ["T", "Đổi trang bị"], ["F", "Vào vạch"]]));
  }

  paint06() {
    const d = this.data, r = this.rank, opp = this.vs.opponent;
    const best = Object.entries(d.style.ippon).sort((a, b) => b[1] - a[1])[0];
    const met = d.matches.filter((m) => m.opp?.name === opp.name);
    const metText = met.length
      ? `${met.filter((m) => m.score[0] > m.score[1]).length} thắng, ${met.filter((m) => m.score[0] < m.score[1]).length} thua`
      : "chưa có";
    const side = (x, name, rankName, style, rows, right) => {
      const box = place(el("div"), x, 160, 520);
      box.style.position = "absolute";
      if (right) box.style.textAlign = "right";
      box.append(el("div", "vs-name", name), el("div", "vs-rank", rankName), el("div", "vs-style", style));
      const list = el("div");
      list.style.marginTop = px(34);
      list.style.display = "grid";
      list.style.gap = px(12);
      for (const [k, v] of rows) {
        const row = el("div", "vs-row");
        if (right) row.style.justifyContent = "flex-end";
        row.append(el("span", "", k), el("span", "", v));
        list.append(row);
      }
      box.append(list);
      return box;
    };
    this.vsBox.replaceChildren(
      side(96, d.fighter.name || "Kiếm sĩ", r.name, "Thế chudan", [
        ["Shinai", SHINAI_NAMES[d.shinai] ?? d.shinai],
        ["Hay ghi bằng", best && best[1] > 0 ? best[0] : "chưa có"],
        ["Chuỗi", d.streak.current > 0 ? `thắng ${d.streak.current}` : "chưa có"],
      ], false),
      side(1304, opp.name, this.ctx.core.rankName(this.vs.rank), opp.style, [
        ["Shinai", opp.shinai],
        ["Hay ghi bằng", opp.best],
        ["Gặp bạn", metText],
      ], true),
    );
    this.menus["06"].paint();
  }

  build13() {
    const s = this.section("13", "center");
    const title = place(el("div"), 730, 250, 700);
    title.append(el("h2", "vs-name", "Tạm dừng"), el("p", "man-sub", ""));
    this.pauseSub = title.querySelector(".man-sub");
    s.append(title);
    this.pauseFrom = "tran";
    const menu = new Menu([
      { key: "resume", name: "Tiếp tục", action: () => this.ctx.resume() },
      { key: "keys", name: "Xem lại cách bấm", action: () => this.showKeys() },
      { key: "settings", name: "Cài đặt", action: () => { this.back["29"] = "13"; this.go("29"); } },
      { key: "again", name: "Đánh lại từ đầu", subFn: () => this.ctx.matchInfo().mode === "hang" ? "Đấu hạng không đánh lại được" : "",
        action: () => { if (this.ctx.matchInfo().mode !== "hang") this.ctx.restart(); } },
      { key: "quit", name: "Bỏ trận", subFn: () => this.pauseFrom !== "tran" ? "" : this.ctx.matchInfo().mode === "hang"
          ? `Tính là thua, trừ ${Math.abs(singlePoints({ won: false, shutout: false, mine: this.rank.index, opp: this.vs.rank }))} điểm${this.quitArmed ? ". Bấm F lần nữa để bỏ" : ""}`
          : "Về màn chọn kiểu đấu",
        action: () => {
          if (this.pauseFrom === "practice") { this.ctx.abandonPractice(); return; }
          if (this.pauseFrom === "lobby") { this.go("01"); return; }
          if (this.ctx.matchInfo().mode === "hang" && !this.quitArmed) { this.quitArmed = true; menu.paint(); return; }
          this.quitArmed = false;
          this.ctx.abandon();
        } },
      ...this.qualityRows(),
    ], { x: 730, y: 390, w: 620, gap: 72, size: 36 });
    this.menus["13"] = menu;
    s.append(menu.box);
    this.keysBox = place(el("div", "man-note"), 730, 390, 700);
    this.keysBox.hidden = true;
    s.append(this.keysBox);
    s.append(hintBar([["Esc", "Tiếp tục"]]));
  }

  showKeys() {
    const src = document.querySelector("#menu .keys");
    this.keysBox.replaceChildren(el("p", "", "Cách bấm"), src ? src.cloneNode(true) : el("p", "", "chưa có"));
    this.keysBox.hidden = false;
    this.menus["13"].box.hidden = true;
  }

  build31() {
    const s = this.section("31");
    s.append(head("Chọn sân", "試合場"));
    const rows = [];
    let y = 190;
    for (const group of ["trong", "ngoai"]) {
      const g = place(el("p", "man-group", group === "trong" ? "Trong nhà" : "Ngoài trời"), 96, y + 8);
      s.append(g);
      y += 44;
      for (const c of COURTS.filter((x) => x.group === group)) {
        rows.push({ key: c.id, name: c.name, locked: !c.ready, court: c,
          rightFn: () => !c.ready ? "đang dựng" : this.courtPick.shown === c.id && this.ctx.courts.loading ? "Đang mở" : c.ranked ? c.floor : "chỉ đấu tự do",
          y });
        y += 56;
      }
      y += 18;
    }
    const menu = new Menu(rows, { x: 96, y: 0, w: 640, gap: 56, size: 31 });
    menu.els.forEach((e, i) => { e.style.position = "absolute"; e.style.top = px(rows[i].y); e.style.left = "0"; e.style.right = "0"; });
    menu.box.style.top = "0";
    menu.box.style.height = px(900);
    const confirm = menu.confirm.bind(menu);
    menu.confirm = () => {
      const c = menu.row?.court;
      if (!c?.ready) return;
      this.save({ settings: { ...this.data.settings, court: c.id } });
      this.toVs("giaohuu", c.id);
    };
    this.menus["31"] = menu;
    s.append(menu.box);
    const floor = place(el("div", "court-floor"), 1266, 750, 560);
    // Căn phải như bản vẽ: chữ Nền/sàn gỗ nằm sát mép phải, nhân vật đứng giữa-phải không che mất.
    floor.style.textAlign = "right";
    this.courtFloor = el("p", "man-note", "");
    floor.append(el("p", "man-group", "Nền"), this.courtFloor,
      el("p", "man-note", "Mọi sân cùng cỡ, cùng luật. Chỉ khác cảnh, ánh sáng và tiếng."));
    s.append(floor);
    s.append(hintBar([["W S", "Chọn"], ["R", "Ngẫu nhiên"], ["F", "Lấy sân này"], ["Esc", "Lùi"]]));
  }

  buildRoom(id) {
    const s = this.section(id);
    const [name, jp] = ROOM_NAMES[id];
    s.append(head(name, jp));
    s.append(place(el("p", "man-note", "Phòng này làm ở đợt sau."), 96, 240, 700));
    s.querySelector(".man-note").style.fontSize = px(26);
    s.append(hintBar([["Esc", "Về sảnh"]]));
  }

  build16() {
    const s = this.section("16");
    s.append(head("Nhật ký của tôi", "日誌"));
    s.append(place(el("p", "man-note", "Phòng này làm ở đợt sau."), 96, 240, 700));
    this.movesBox = place(el("div"), 96, 320, 760);
    s.append(this.movesBox);
    s.append(hintBar([["F", "Mở đòn"], ["Esc", "Về sảnh"]]));
    this.moveIndex = 0;
    this.deleteArmed = null;
  }

  paint16() {
    const moves = this.data.moves ?? [];
    this.movesBox.replaceChildren(el("p", "man-group", moves.length ? "Đòn đã lưu" : "Chưa lưu đòn nào"));
    moves.forEach((m, i) => {
      const row = el("p", "man-note", m.title || "Đòn đã lưu");
      row.style.color = i === this.moveIndex ? "var(--paper)" : "var(--paper-dim)";
      row.style.fontSize = px(i === this.moveIndex ? 30 : 26);
      row.onclick = () => { this.moveIndex = i; this.go("don", { id: m.id }); };
      this.movesBox.append(row);
    });
    if (this.deleteArmed) this.movesBox.append(el("p", "man-note", "Bấm Delete lần nữa để xóa đòn này."));
  }

  build29() {
    const s = this.section("29");
    s.append(head("Cài đặt", "設定"));
    s.append(place(el("p", "man-note", "Phòng này làm ở đợt sau."), 96, 240, 700));
    const menu = new Menu(this.qualityRows(), { x: 96, y: 340, w: 640, gap: 72, size: 32 });
    this.menus["29"] = menu;
    s.append(menu.box);
    s.append(hintBar([["A D", "Đổi"], ["Esc", "Lùi"]]));
  }

  // ---------- Chuyển màn
  go(id, data = {}) {
    const prev = this.screen;
    if (id === "03" && prev !== "03" && prev !== "04") {
      const door = DOORS.find((d) => d.go === prev);
      if (door && prev !== "01") {
        const len = Math.hypot(door.x, door.z) || 1;
        this.lobbyState.x = door.x - (door.x / len) * 1.2;
        this.lobbyState.z = door.z - (door.z / len) * 1.2;
        this.lobbyState.camYaw = Math.atan2(-door.x, -door.z) + Math.PI;
        this.lobbyState.yaw = this.lobbyState.camYaw;
      }
      this.ctx.enterLobby();
    }
    if (prev === "03" || prev === "04") {
      if (id !== "03" && id !== "04") this.ctx.leaveLobby();
    }
    if (prev === "15" && id !== "15") this.ctx.exitPractice();
    this.screen = id;
    document.body.dataset.man = id;
    for (const [k, s] of Object.entries(this.sections)) s.hidden = k !== id;
    if (id !== "12" && id !== "don") document.querySelector("#review").hidden = true;
    document.querySelector("#menu").hidden = true;
    if (id === "01") { this.ctx.backgroundDemo(); this.menus["01"].paint(); }
    if (id === "05") { this.ctx.backgroundCourt(this.data.settings.court ?? "san1"); this.menus["05"].paint(); }
    if (id === "06") {
      if (data.mode) { this.vs.mode = data.mode; }
      if (data.court) this.vs.court = data.court;
      this.paint06();
      this.ctx.backgroundCourt(this.vs.court);
    }
    if (id === "13") {
      this.quitArmed = false;
      this.keysBox.hidden = true;
      this.menus["13"].box.hidden = false;
      const info = this.ctx.matchInfo();
      this.pauseSub.textContent = this.pauseFrom === "practice" ? this.ctx.practiceInfo()
        : info.inMatch
        ? `${info.score[0]}:${info.score[1]}, còn ${Math.floor(info.clock / 60)}:${String(Math.floor(info.clock % 60)).padStart(2, "0")}`
        : "";
      const menu13 = this.menus["13"];
      menu13.els.forEach((e, k) => {
        const key = menu13.rows[k].key;
        e.hidden = this.pauseFrom === "practice" ? !["resume", "settings", "quit"].includes(key)
          : this.pauseFrom === "lobby" ? !["resume", "settings", "quit"].includes(key) : false;
        if (key === "quit") e.querySelector(".man-name").textContent =
          this.pauseFrom === "practice" ? "Thôi tập" : this.pauseFrom === "lobby" ? "Về màn mở đầu" : "Bỏ trận";
      });
      menu13.i = 0;
      menu13.paint();
    }
    if (id === "14") { this.ctx.enterRoom("tap"); paint14(this); }
    if (id === "15") this.ctx.enterPractice(data);
    if (id === "16") this.paint16();
    if (id === "31") {
      this.courtPick.from = this.ctx.courts.id ?? this.data.settings.court ?? "san1";
      this.courtPick.dwell = 0;
      this.courtPick.shown = null;
      const cur = this.data.settings.court;
      if (cur) this.menus["31"].focus(cur);
      this.ctx.courtScreen(true);
    } else if (prev === "31") this.ctx.courtScreen(false);
    if (id === "tran") this.ctx.enterMatch({ ...this.vs, ...data });
    if (id === "don") this.ctx.openDon(data.id);
    const fade = document.querySelector("#fade");
    if (fade && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fade.style.opacity = "0.55";
      setTimeout(() => { fade.style.opacity = "0"; }, 60);
    }
  }

  focus(key) {
    if (this.screen === "14") return focus14(this, key);
    const menu = this.menus[this.screen] ?? this.menus[this.screen + "q"];
    return menu?.focus(key) ?? false;
  }
  paintPractice(st) { paint15(this, st); }

  get lobby() {
    const l = this.lobbyState;
    return { x: l.x, z: l.z, yaw: l.yaw, near: l.near };
  }
  get doors() { return DOORS.map(({ go, name, x, z }) => ({ go, name, x, z })); }
  get courts() { return COURTS; }
  warp(x, z) { this.lobbyState.x = x; this.lobbyState.z = z; }

  // ---------- Phím ngoài trận. Q và E không dùng ở đây.
  keyDown(e) {
    const id = this.screen;
    if (id === "tran" || id === "12" || id === "don") return false;
    if (["KeyQ", "KeyE"].includes(e.code)) return false;
    if (id === "03" || id === "04") return this.lobbyKey(e, true);
    if (e.code === "Escape" && !e.repeat) {
      if (id === "13") { if (!this.keysBox.hidden) { this.keysBox.hidden = true; this.menus["13"].box.hidden = false; } else this.ctx.resume(); return true; }
      if (id === "29") { this.go(this.back["29"] ?? "01"); return true; }
      if (id === "31") { this.ctx.backgroundCourt(this.courtPick.from); this.go("05"); return true; }
      if (id === "06") { this.go("05"); return true; }
      if (id === "05" || ROOM_NAMES[id] || id === "16") { this.go("03"); return true; }
      return false;
    }
    if (id === "06") {
      if (e.code === "KeyT" && !e.repeat) { this.go("22"); return true; }
      if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) { this.go("tran"); return true; }
      if (this.vs.mode === "giaohuu" && (e.code === "KeyA" || e.code === "KeyD") && this.menus["06"].row?.key === "scoring") {
        this.vs.rank = Math.min(11, Math.max(0, this.vs.rank + (e.code === "KeyD" ? 1 : -1)));
        this.save({ settings: { ...this.data.settings, oppRank: this.vs.rank } });
        this.paint06();
        return true;
      }
    }
    if (id === "31" && e.code === "KeyR" && !e.repeat) {
      const ready = COURTS.filter((c) => c.ready);
      const c = ready[Math.floor(Math.random() * ready.length)];
      if (c) this.menus["31"].focus(c.id);
      return true;
    }
    if (id === "16") {
      const moves = this.data.moves ?? [];
      if (e.code === "KeyW" || e.code === "ArrowUp") { this.moveIndex = Math.max(0, this.moveIndex - 1); this.paint16(); return true; }
      if (e.code === "KeyS" || e.code === "ArrowDown") { this.moveIndex = Math.min(Math.max(0, moves.length - 1), this.moveIndex + 1); this.paint16(); return true; }
      if ((e.code === "KeyF" || e.code === "Enter") && moves[this.moveIndex]) { this.go("don", { id: moves[this.moveIndex].id }); return true; }
      if (e.code === "Delete" && moves[this.moveIndex]) {
        const m = moves[this.moveIndex];
        if (this.deleteArmed === m.id) {
          this.data.moves = moves.filter((x) => x.id !== m.id);
          this.deleteArmed = null;
          this.persist();
        } else this.deleteArmed = m.id;
        this.paint16();
        return true;
      }
    }
    if (id === "14") return key14(this, e);
    const menu = this.menus[id];
    if (menu?.key(e)) return true;
    if (id === "01" && this.menus["01q"].key(e)) return true;
    return false;
  }

  lobbyKey(e, down) {
    const l = this.lobbyState;
    if (e.code === "Tab") {
      e.preventDefault();
      if (down && !this.tab) { this.tab = true; this.go("04"); }
      return true;
    }
    if (down) this.keys.add(e.code); else this.keys.delete(e.code);
    if (!down) return true;
    if (e.code.startsWith("Digit")) {
      const door = DOORS[Number(e.code.slice(5)) - 1];
      if (door) { this.tab = false; this.go(door.go); return true; }
    }
    if (e.code === "KeyN") { this.go("16"); return true; }
    if (e.code === "Escape" && !e.repeat) { this.pauseFrom = "lobby"; this.ctx.pauseLobby(); return true; }
    if (e.code === "KeyF" && !e.repeat && l.near) { this.go(l.near); return true; }
    return ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code);
  }
  keyUp(e) {
    if (e.code === "Tab" && this.tab) { this.tab = false; if (this.screen === "04") this.go("03"); return true; }
    this.keys.delete(e.code);
    return false;
  }

  // ---------- Mỗi khung hình
  step(dt) {
    if (this.screen === "31") {
      const c = this.menus["31"].row?.court;
      this.courtFloor.textContent = c ? c.floor : "";
      if (c?.ready && this.courtPick.shown !== c.id) {
        this.courtPick.dwell += dt;
        if (this.courtPick.dwell >= 0.35) {
          this.courtPick.shown = c.id;
          this.ctx.backgroundCourt(c.id);
          this.menus["31"].paint();
        }
      } else if (c?.ready) this.menus["31"].paint();
      else this.courtPick.dwell = 0;
      return;
    }
    if (this.screen !== "03" && this.screen !== "04") return;
    const l = this.lobbyState;
    const fwd = (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) - (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0);
    const side = (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) - (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0);
    const sin = Math.sin(l.camYaw), cos = Math.cos(l.camYaw);
    let mx = -sin * fwd + cos * side, mz = -cos * fwd - sin * side;
    const len = Math.hypot(mx, mz);
    if (len > 0) { mx /= len; mz /= len; }
    const target = len > 0 ? 1.6 : 0;
    l.speed += Math.min(1, dt / 0.15) * (target - l.speed);
    if (len > 0) {
      const want = Math.atan2(-mx, -mz);
      let d = want - l.yaw;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      l.yaw += Math.max(-540 * Math.PI / 180 * dt, Math.min(540 * Math.PI / 180 * dt, d));
      l.idle = 0;
    } else l.idle += dt;
    let nx = Math.max(-6.7, Math.min(6.7, l.x + mx * l.speed * dt));
    let nz = Math.max(-6.7, Math.min(6.7, l.z + mz * l.speed * dt));
    // Đồ vật: vòng tròn và hộp, bị chặn thì trượt dọc mép.
    const circles = [[0, 0, 0.6], [-6, -5.9, 0.7]];
    const boxes = [[-6.4, -3.0, -5.4, -1.4], [6.5, -3.6, 7.2, 0], [2.9, -7.2, 5.5, -6.7]];
    for (const [cx, cz, r] of circles) {
      const dx = nx - cx, dz = nz - cz, d = Math.hypot(dx, dz);
      if (d > 0.001 && d < r) { nx = cx + dx / d * r; nz = cz + dz / d * r; }
    }
    for (const [x0, z0, x1, z1] of boxes) {
      if (nx > x0 && nx < x1 && nz > z0 && nz < z1) {
        const pushes = [[nx - x0, x0, nz], [x1 - nx, x1, nz], [nz - z0, nx, z0], [z1 - nz, nx, z1]].sort((a, b) => a[0] - b[0]);
        nx = pushes[0][1]; nz = pushes[0][2];
      }
    }
    l.dist += Math.hypot(nx - l.x, nz - l.z);
    l.x = nx; l.z = nz;
    // Cửa gần nhất trong tầm, ưu tiên gần giữa màn hình.
    let near = null, best = 1e9;
    for (const door of DOORS) {
      const d = Math.hypot(door.x - l.x, door.z - l.z);
      const range = door.go === "05" ? 3 : 1.9;
      if (d <= range && d < best) { best = d; near = door; }
    }
    l.near = near?.go ?? null;
    for (const id of ["03", "04"]) {
      const name = this.sections[id].querySelector(".lobby-name");
      name.children[0].textContent = this.data.fighter.name || "Kiếm sĩ";
      name.children[1].textContent = this.rank.name;
      name.style.opacity = l.idle > 3 ? "0.25" : "1";
    }
    this.nearBox.children[0].textContent = near ? `F Vào ${near.name}` : "";
    this.nearLabel.textContent = near ? near.name : "";
    this.nearLabel.hidden = !near;
    this.nearBox.children[1].textContent = near?.go === "05" ? "Hai kiếm sĩ đang chờ bạn" : "";
    this.ctx.lobbyFrame(this);
  }

  walkerJoints() {
    const l = this.lobbyState;
    if (lobbyActor.play && l.speed < 0.05) {
      const pose = lobbyActor.play({ dt: 0, player: { x: l.x, z: l.z, yaw: l.yaw }, idle: l.idle, near: l.near });
      if (pose) return pose;
    }
    return walkerPose(l.x, l.z, l.yaw, l.speed > 0.05 ? l.dist : 0, l.idle);
  }

  paintNear(project) {
    const door = DOORS.find((d) => d.go === this.lobbyState.near);
    if (!door) { this.nearLabel.hidden = true; return; }
    const p = project(door.x, 1.6, door.z);
    this.nearLabel.style.left = `${p.x}px`;
    this.nearLabel.style.top = `${p.y}px`;
    this.nearLabel.hidden = false;
  }

  paintDoors(project) {
    const placed = DOORS.map((d, i) => {
      const e = this.doorLabels[i];
      const p = project(d.x, 1.6, d.z);
      const half = e.offsetWidth / 2 + 8;
      p.x = Math.max(half, Math.min(innerWidth - half, p.x));
      e.classList.toggle("near", this.lobbyState.near === d.go);
      return { e, x: p.x, y: p.y };
    });
    // Nhãn chiếu từ cảnh có thể rơi đúng ô tên người chơi góc trái trên (màn 04):
    // đẩy nhãn xuống dưới ô tên trước, rồi mới gỡ đè giữa các nhãn với nhau.
    const name = this.sections["04"].querySelector(".lobby-name");
    const nameRight = name.offsetLeft + name.offsetWidth + 16;
    const nameBottom = name.offsetTop + name.offsetHeight + 22;
    for (const p of placed)
      if (p.x - p.e.offsetWidth / 2 < nameRight && p.y < nameBottom) p.y = nameBottom;
    // Hai nhãn đè nhau thì đẩy nhãn dưới xuống cho khỏi che chữ.
    placed.sort((a, b) => a.y - b.y);
    for (let i = 0; i < placed.length; i++) {
      for (let j = 0; j < i; j++) {
        if (Math.abs(placed[i].x - placed[j].x) < 280 && placed[i].y - placed[j].y < 38)
          placed[i].y = placed[j].y + 38;
      }
      placed[i].y = Math.min(innerHeight - 60, placed[i].y);
      placed[i].e.style.left = `${placed[i].x}px`;
      placed[i].e.style.top = `${placed[i].y}px`;
    }
  }
}
