// Chuyển sách và đề thi từ ban-cu sang JSON, giữ nguyên chữ.
// Chạy: node web/tools/chuyen-du-lieu.mjs [book|questions]
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../../", import.meta.url);
const oldData = (f, key) => {
  const window = {};
  vm.runInNewContext(readFileSync(new URL("ban-cu/" + f, root), "utf8"), { window });
  return JSON.parse(JSON.stringify(window[key]));
};
const write = (f, data) => {
  mkdirSync(new URL("web/src/data/", root), { recursive: true });
  writeFileSync(new URL("web/src/data/" + f, root), JSON.stringify(data, null, 1) + "\n");
  console.log("đã ghi web/src/data/" + f);
};

const what = process.argv[2];
if (!what || what === "book") {
  const book = oldData("book-data.js", "KF_BOOK");
  write("book.json", book);
  // Ảnh sách: html trỏ assets/book/... tính từ choi/, chép nguyên từ ban-cu.
  cpSync(new URL("ban-cu/assets/book/", root), new URL("choi/assets/book/", root), { recursive: true });
  console.log("đã chép ảnh sang choi/assets/book/");
}
if (!what || what === "questions") write("questions.json", oldData("study-questions.js", "KF_QUESTIONS"));
