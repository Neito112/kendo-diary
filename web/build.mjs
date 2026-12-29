// Biên dịch lõi C++ sang WebAssembly rồi gói trang chơi thử vào thư mục /choi.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync } from "node:fs";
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
cpSync(join(here, "src/index.html"), join(out, "index.html"));
