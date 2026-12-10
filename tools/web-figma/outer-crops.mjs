// usage: node tools/web-figma/outer-crops.mjs <ref.json> <page dump> [margin px, default 6]
// Strokes OUTSIDE a variant's box (outline, focus rings) and shadows are not in the variant's PNG
// (figma-bridge save_screenshots with clip: true). The export of the whole set (set.png, next to
// ref.json) has them: this cuts every variant out of it with `margin` CSS px around its box and
// writes <variant png>.outer<margin>.png. design-qa screens use them with refOutset: <margin>
// (web/.design-qa/state/flows_from_map.mjs --outer <margin>).
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire('D:/projekti_tovarna/mslovenija_web/package.json');
const { PNG } = require('pngjs');
const [refFile, pageFile, marginArg] = process.argv.slice(2);
const M = Number(marginArg ?? 6);
const ref = JSON.parse(fs.readFileSync(refFile, 'utf8'));
const S = ref.scale ?? 2;
const dir = path.dirname(refFile);
const setPng = path.join(dir, 'set.png');
if (!fs.existsSync(setPng)) { console.error(`no ${setPng} (a joined "set" has none)`); process.exit(1); }
const page = JSON.parse(fs.readFileSync(pageFile, 'utf8'));
const find = (n, id) => { if (n.id === id) return n; for (const c of n.children ?? []) { const f = find(c, id); if (f) return f; } return null; };
const set = find(page, ref.source.set);
if (!set) throw new Error(`set ${ref.source.set} not in the page dump`);
const img = PNG.sync.read(fs.readFileSync(setPng));
let n = 0;
for (const v of ref.variants) {
  const node = set.children.find((c) => c.id === v.id);
  if (!node) { console.log(`skip ${v.name}: not a child of the set`); continue; }
  const x0 = Math.round((node.bounds.x - M) * S), y0 = Math.round((node.bounds.y - M) * S);
  const w = Math.round((v.width + 2 * M) * S), h = Math.round((v.height + 2 * M) * S);
  const out = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sx = x0 + x, sy = y0 + y, o = (y * w + x) * 4;
    if (sx < 0 || sy < 0 || sx >= img.width || sy >= img.height) continue; // transparent
    const i = (sy * img.width + sx) * 4;
    out.data[o] = img.data[i]; out.data[o + 1] = img.data[i + 1]; out.data[o + 2] = img.data[i + 2]; out.data[o + 3] = img.data[i + 3];
  }
  fs.writeFileSync(path.join(dir, v.png.replace(/\.png$/, `.outer${M}.png`)), PNG.sync.write(out));
  n++;
}
console.log(`${refFile}: ${n} crops with ${M} px around the variant`);
