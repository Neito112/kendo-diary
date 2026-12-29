// Gói trang xem: node vat-pham/nguon/dong-goi.mjs (cần chạy npm ci trong web/ trước)
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const o = (p) => fileURLToPath(new URL(p, import.meta.url));
await build({ entryPoints: [o("xem.js")], outfile: o("../xem.js"), bundle: true, minify: true, format: "esm", target: "es2022", nodePaths: [process.env.NODE_MODULES ?? o("../../web/node_modules")], legalComments: "eof", logLevel: "info" });
