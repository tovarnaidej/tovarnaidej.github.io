// usage: node tools/web-figma/figref.mjs <page dump> <styles dump> <component set id> <out ref.json> <widget> [png prefix]
// Converts one Figma component set into the reference data of compare.mjs. Input: the figma-bridge
// dumps (get_document of the page, get_styles). Output: every variant with its nodes in
// coordinates of the variant (the dump has them relative to the parent), the names of the paint
// styles, and the name of the PNG exported for it (<prefix><variant name as a slug>.png).
import fs from 'fs';
const [pageFile, stylesFile, setId, outFile, widget, prefix = ''] = process.argv.slice(2);
const page = JSON.parse(fs.readFileSync(pageFile, 'utf8'));
const styles = JSON.parse(fs.readFileSync(stylesFile, 'utf8'));
const paintName = Object.fromEntries(styles.paints.map((p) => [p.id, p.name]));
const find = (n, id) => { if (n.id === id) return n; for (const c of n.children ?? []) { const f = find(c, id); if (f) return f; } return null; };
// a component set, one component, or several components joined with "+" (a "set" a page has as
// separate components, e.g. FINAL / Alert / Responsive/Light/…): each component is a variant
const nodes = setId.split('+').map((id) => find(page, id));
if (nodes.some((n) => !n)) throw new Error(`no node ${setId}`);
const set = nodes.length === 1 && nodes[0].type === 'COMPONENT_SET'
  ? nodes[0]
  : { id: setId, name: nodes.map((n) => n.name).join(' + '), children: nodes };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const r = (v) => Math.round(v * 1000) / 1000;
const paints = (list) => (list ?? []).map((p) => ({ type: p.type, color: p.color, opacity: p.opacity }));
function flat(node, path, ox, oy, out) {
  for (const c of node.children ?? []) {
    const s = c.styles ?? {};
    const x = ox + c.bounds.x, y = oy + c.bounds.y;
    const p = path ? `${path}/${c.name}` : c.name;
    const n = {
      id: c.id, path: p, name: c.name, type: c.type,
      x: r(x), y: r(y), w: r(c.bounds.width), h: r(c.bounds.height),
      visible: s.visible, opacity: s.opacity,
      fills: paints(s.fills), fillStyle: paintName[s.fillStyleId] ?? null,
      strokes: paints(s.strokes), strokeStyle: paintName[s.strokeStyleId] ?? null,
      strokeWeight: s.strokeWeight, strokeAlign: s.strokeAlign,
    };
    if (s.cornerRadius !== undefined) n.radius = s.cornerRadius;
    if (s.clipsContent !== undefined) n.clipsContent = s.clipsContent;
    if (s.autoLayout) n.autoLayout = s.autoLayout;
    if (s.padding) n.padding = s.padding;
    if (s.rotation !== undefined) n.rotation = r(s.rotation);
    if (s.dashPattern) n.dashPattern = s.dashPattern;
    if (c.type === 'TEXT') {
      n.text = {
        characters: c.characters, family: s.fontFamily, style: s.fontStyle, weight: s.fontWeight, size: s.fontSize,
        lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, decoration: s.textDecoration,
        alignHorizontal: s.textAlignHorizontal, alignVertical: s.textAlignVertical, autoResize: s.textAutoResize,
      };
    }
    out.push(n);
    // a group has no coordinate space of its own: the dump gives its children in the group's parent
    const own = c.type !== 'GROUP' && c.type !== 'BOOLEAN_OPERATION';
    flat(c, p, own ? x : ox, own ? y : oy, out);
  }
  return out;
}
const variants = set.children.filter((c) => c.type === 'COMPONENT').map((v) => ({
  id: v.id, name: v.name, png: `${prefix}${slug(v.name)}.png`,
  width: v.bounds.width, height: v.bounds.height,
  opacity: v.styles.opacity, autoLayout: v.styles.autoLayout ?? null, padding: v.styles.padding ?? null,
  fills: paints(v.styles.fills), strokes: paints(v.styles.strokes), clipsContent: v.styles.clipsContent,
  nodes: flat(v, '', 0, 0, []),
}));
const ref = { widget, source: { set: set.id, name: set.name, dump: 'figma-bridge get_document' }, scale: 2, variants };
fs.writeFileSync(outFile, JSON.stringify(ref, null, 1));
console.log(`${outFile}: ${variants.length} variants, ${variants.reduce((a, v) => a + v.nodes.length, 0)} nodes`);
for (const v of variants) console.log(' ', v.name, `${v.width}x${v.height}`, v.png, fs.existsSync(`${outFile.replace(/[^/\\]+$/, '')}${v.png}`) ? '' : '(png missing)');
