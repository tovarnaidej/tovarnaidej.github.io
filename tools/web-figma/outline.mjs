// usage: node tools/web-figma/outline.mjs <page dump> <styles dump> <node id> [maxDepth]
// A compact outline of one node of a figma-bridge page dump (get_document): per layer its box, fill,
// stroke (weight, align, dash), radius, Auto Layout, padding, clipping, and for texts the font, size /
// line-height, colour (with the paint style name), resizing and the text.
import fs from 'fs';
const [pageFile, stylesFile, id, depthArg] = process.argv.slice(2);
const page = JSON.parse(fs.readFileSync(pageFile, 'utf8'));
const styles = JSON.parse(fs.readFileSync(stylesFile, 'utf8'));
const paintName = Object.fromEntries(styles.paints.map((p) => [p.id, p.name.replace('Color/', '')]));
const maxDepth = Number(depthArg ?? 9);
const find = (n) => { if (n.id === id) return n; for (const c of n.children ?? []) { const f = find(c); if (f) return f; } return null; };
const r = (v) => Math.round(v * 100) / 100;
const paint = (list, sid) => (list?.length ? list.map((p) => (p.color ?? p.type) + (p.opacity !== 1 && p.opacity !== undefined ? `@${r(p.opacity)}` : '')).join('+') + (paintName[sid] ? ` (${paintName[sid]})` : '') : '');
const walk = (n, d) => {
  if (d > maxDepth) return;
  const s = n.styles ?? {}, b = n.bounds ?? {};
  const bits = [`${r(b.x)},${r(b.y)} ${r(b.width)}x${r(b.height)}`];
  if (s.opacity !== undefined && s.opacity !== 1) bits.push(`op ${r(s.opacity)}`);
  if (s.visible === false) bits.push('HIDDEN');
  if (n.type === 'TEXT') {
    const lh = s.lineHeight?.unit === 'AUTO' ? 'AUTO' : r(s.lineHeight?.value);
    const ls = s.letterSpacing?.value ? ` ls ${r(s.letterSpacing.value)}${s.letterSpacing.unit === 'PERCENT' ? '%' : 'px'}` : '';
    bits.push(`${s.fontStyle} ${r(s.fontSize)}/${lh}${ls} ${paint(s.fills, s.fillStyleId)} ${s.textAlignHorizontal !== 'LEFT' ? s.textAlignHorizontal : ''} ${s.textAutoResize} ${s.textDecoration !== 'NONE' ? s.textDecoration : ''} "${String(n.characters).replace(/\n/g, '\\n').slice(0, 70)}"`);
  } else {
    const f = paint(s.fills, s.fillStyleId); if (f) bits.push(`fill ${f}`);
    const st = paint(s.strokes, s.strokeStyleId); if (st) bits.push(`stroke ${st} ${s.strokeWeight} ${s.strokeAlign}${s.dashPattern?.length ? ` dash ${s.dashPattern.join(',')}` : ''}`);
    if (s.cornerRadius) bits.push(`r${typeof s.cornerRadius === 'object' ? JSON.stringify(s.cornerRadius) : s.cornerRadius}`);
    if (s.autoLayout) { const a = s.autoLayout; bits.push(`AL ${a.direction[0]} gap ${a.gap} ${a.primaryAxisAlign}/${a.counterAxisAlign} ${a.primaryAxisSizing}/${a.counterAxisSizing}${a.wrap !== 'NO_WRAP' ? ' WRAP' : ''}`); }
    if (s.padding) bits.push(`pad ${s.padding.top}/${s.padding.right}/${s.padding.bottom}/${s.padding.left}`);
    if (s.clipsContent) bits.push('clips');
    if (s.rotation) bits.push(`rot ${r(s.rotation)}`);
  }
  console.log(`${'  '.repeat(d)}${n.type} ${n.id} [${n.name}] ${bits.join(' | ')}`);
  for (const c of n.children ?? []) walk(c, d + 1);
};
walk(find(page), 0);
