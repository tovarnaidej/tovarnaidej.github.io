// usage: node tools/web-figma/instref.mjs <parent ref.json> "<variant>" "<path of the instance>" <out ref.json> <widget> "<name of the new variant>"
// A reference for a look that Figma has only as an overridden instance inside another component
// (Gumb and Iskalnik on the blue header): the instance's layers out of the parent's ref.json, in
// the instance's own coordinates, and its picture cut out of the parent variant's export (with
// what is behind it: the parent's fill shows in the corners). The variant is added to the out
// file (or replaced, by name), so one file can hold several such instances.
import fs from 'fs';
import path from 'path';
import { PNG } from 'pngjs';
const [parentFile, variantName, instPath, outFile, widget, name] = process.argv.slice(2);
const parent = JSON.parse(fs.readFileSync(parentFile, 'utf8'));
const v = parent.variants.find((x) => x.name === variantName);
if (!v) throw new Error(`no variant ${variantName} in ${parentFile}`);
const inst = v.nodes.find((n) => n.path === instPath);
if (!inst) throw new Error(`no node ${instPath} in ${variantName}`);
const S = parent.scale ?? 2;
const r = (x) => Math.round(x * 1000) / 1000;
const nodes = v.nodes
  .filter((n) => n.path.startsWith(`${instPath}/`))
  .map((n) => ({ ...n, path: n.path.slice(instPath.length + 1), x: r(n.x - inst.x), y: r(n.y - inst.y) }));
const box = [inst.x, inst.y, inst.w, inst.h].map((n) => n * S);
if (box.some((n) => Math.abs(n - Math.round(n)) > 1e-6)) throw new Error(`the instance is not on whole pixels at ${S}x: ${box.join(', ')}`);
const src = PNG.sync.read(fs.readFileSync(path.join(path.dirname(parentFile), v.png)));
const [x, y, w, h] = box.map(Math.round);
if (x < 0 || y < 0 || x + w > src.width || y + h > src.height) throw new Error(`the instance ${x},${y} ${w}x${h} is outside the export ${src.width}x${src.height}`);
const out = new PNG({ width: w, height: h });
PNG.bitblt(src, out, x, y, w, h, 0, 0);
const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(path.join(path.dirname(outFile), `${slug}.png`), PNG.sync.write(out));
const variant = {
  id: inst.id, name, png: `${slug}.png`, width: inst.w, height: inst.h,
  opacity: inst.opacity, autoLayout: inst.autoLayout ?? null, padding: inst.padding ?? null,
  fills: inst.fills, strokes: inst.strokes, clipsContent: inst.clipsContent,
  from: { ref: parentFile.replace(/\\/g, '/'), variant: variantName, path: instPath, x: inst.x, y: inst.y },
  nodes,
};
const ref = fs.existsSync(outFile)
  ? JSON.parse(fs.readFileSync(outFile, 'utf8'))
  : { widget, source: { set: parent.source.set, name: `instances in ${parent.source.name}`, dump: parent.source.dump, derived: 'tools/web-figma/instref.mjs' }, scale: S, variants: [] };
ref.variants = [...ref.variants.filter((x) => x.name !== name), variant];
fs.writeFileSync(outFile, JSON.stringify(ref, null, 1));
console.log(`${outFile}: ${name} ${inst.w}x${inst.h} (${nodes.length} nodes), ${slug}.png`);
