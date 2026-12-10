// usage: node tools/web-figma/export-plan.mjs <page dump> <out dir under .web-ref> <id>[+<id>…][=<folder>] ... [--icons]
// An id is a component set, one component, or several components joined with "+" (figref.mjs).
// For figma-bridge save_screenshots: prints JSON batches of items (one PNG per variant of each
// given component set, named as figref.mjs names them) and, with --icons, an SVG per icon
// component of the page ("FINAL / Icon / …"). Writes ref.json of every set next to its PNGs.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
const args = process.argv.slice(2);
const icons = args.includes('--icons');
const [pageFile, outDir, ...sets] = args.filter((a) => a !== '--icons');
const page = JSON.parse(fs.readFileSync(pageFile, 'utf8'));
const find = (n, id) => { if (n.id === id) return n; for (const c of n.children ?? []) { const f = find(c, id); if (f) return f; } return null; };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ROOT = 'D:/projekti_tovarna/mslovenija_web';
const items = [];
for (const spec of sets) {
  const [id, folder] = spec.split('=');
  const nodes = id.split('+').map((x) => find(page, x));
  if (nodes.some((n) => !n)) throw new Error(`no node ${id}`);
  const set = nodes[0];
  const dir = path.join('.web-ref', outDir, folder ?? slug(set.name.replace(/^FINAL \/ /, '')));
  fs.mkdirSync(dir, { recursive: true });
  const variants = nodes.length === 1 && set.type === 'COMPONENT_SET' ? set.children.filter((c) => c.type === 'COMPONENT') : nodes;
  // the PNG of a variant is named as figref.mjs names it: the slug of its name
  for (const v of variants) items.push({ nodeId: v.id, outputPath: `${ROOT}/${dir.replace(/\\/g, '/')}/${slug(v.name)}.png` });
  if (nodes.length === 1 && set.type === 'COMPONENT_SET') items.push({ nodeId: set.id, outputPath: `${ROOT}/${dir.replace(/\\/g, '/')}/set.png` });
  execFileSync('node', ['tools/web-figma/figref.mjs', pageFile, '.web-ref/styles.raw.txt', id, path.join(dir, 'ref.json'), folder ?? slug(set.name)], { stdio: 'ignore' });
}
if (icons) {
  const walk = (n) => {
    if ((n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') && /^FINAL \/ Icon \//.test(n.name)) {
      const vs = n.type === 'COMPONENT_SET' ? n.children.filter((c) => c.type === 'COMPONENT') : [n];
      for (const v of vs) items.push({ nodeId: v.id, format: 'SVG', outputPath: `${ROOT}/.web-ref/${outDir}/icons/${slug(n.name.replace(/^FINAL \/ Icon \/ /, ''))}${vs.length > 1 ? '--' + slug(v.name) : ''}.svg` });
      return;
    }
    for (const c of n.children ?? []) walk(c);
  };
  walk(page);
}
// documentation and example frames of the page, 1x, for context
for (const n of page.children ?? []) if (n.type === 'FRAME') items.push({ nodeId: n.id, scale: 1, outputPath: `${ROOT}/.web-ref/${outDir}/page/${slug(n.name)}-${n.id.replace(':', '-')}.png` });
for (let i = 0; i < items.length; i += 40) console.log(JSON.stringify(items.slice(i, i + 40)));
