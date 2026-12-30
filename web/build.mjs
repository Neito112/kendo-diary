// Biên dịch lõi C++ sang WebAssembly rồi gói trang chơi thử vào thư mục /choi.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const core = join(root, "Source/KendoCore");
const out = join(root, "choi");
mkdirSync(out, { recursive: true });

const sources = readdirSync(join(core, "Private"))
  .filter((f) => f.endsWith(".cpp") && f !== "KendoCoreModule.cpp")
  .map((f) => join(core, "Private", f));

execFileSync(process.env.CLANG ?? "clang++", [
  "--target=wasm32", "-std=c++17", "-O3", "-flto", "-nostdlib", "-ffreestanding", "-fno-exceptions", "-fno-rtti",
  "-fno-builtin-memcpy", "-fno-builtin-memset", "-fno-threadsafe-statics", "-DKENDO_FREESTANDING", "-Wall", "-Wextra",
  "-I", join(core, "Public"), "-Wl,--no-entry", "-Wl,--strip-all", "-Wl,--allow-undefined", "-Wl,-z,stack-size=65536",
  "-Wl,--export=__wasm_call_ctors",
  "-o", join(out, "kendo.wasm"), join(here, "src/bind.cpp"), ...sources,
], { stdio: "inherit" });

await build({
  entryPoints: [join(here, "src/main.js")],
  bundle: true, minify: true, format: "esm", target: "es2022",
  outfile: join(out, "game.js"), legalComments: "eof", logLevel: "info",
});
// Chữ: EB Garamond và Shippori Mincho, giấy phép OFL, bản chép ở docs/giay-phep.
cpSync(join(here, "fonts"), join(out, "chu"), { recursive: true });
// Ảnh sách: chép nguyên từ ban-cu, book.json trỏ assets/book/... tính từ choi/.
cpSync(join(root, "ban-cu/assets/book"), join(out, "assets/book"), { recursive: true });
// Gắn dấu phiên bản vào địa chỉ tệp để trình duyệt không ghép trang mới với mã cũ còn trong bộ đệm.
const mark = createHash("sha256");
for (const f of ["game.js", "kendo.wasm"]) mark.update(readFileSync(join(out, f)));
const page = readFileSync(join(here, "src/index.html"), "utf8");
writeFileSync(join(out, "index.html"), page.replace("./game.js", "./game.js?v=" + mark.digest("hex").slice(0, 10)));
