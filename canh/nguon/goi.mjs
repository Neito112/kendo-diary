// Gọn tệp glb: bỏ trùng, lượng tử hoá. Không cần bộ giải nén riêng.
import { NodeIO } from "@gltf-transform/core"; import { ALL_EXTENSIONS } from "@gltf-transform/extensions"; import { dedup, prune, quantize, weld, join, instance } from "@gltf-transform/functions";
const [,, a, b] = process.argv; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS); const d = await io.read(a);
await d.transform(dedup({ propertyTypes: ["Accessor", "Mesh", "Texture", "Skin"] }), weld(), ...(process.argv[4] ? [instance({ min: 3 })] : [join({ keepNamed: false })]), quantize({ pattern: /^(POSITION|NORMAL|COLOR_.*)$/,  quantizePosition: 16, quantizeTexcoord: 14, quantizeColor: 8, quantizeNormal: 8 }), prune({ keepAttributes: true })); await io.write(b, d);
let v = 0, p = 0; for (const m of d.getRoot().listMeshes()) for (const q of m.listPrimitives()) { v += q.getIndices().getCount() / 3; p++; } console.log(b, "tam giác", v, "lưới", p, "nút", d.getRoot().listNodes().length);
