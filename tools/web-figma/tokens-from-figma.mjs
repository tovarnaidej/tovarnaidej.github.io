// usage: node tools/web-figma/tokens-from-figma.mjs <styles dump> <page dump> [...] [--write]
// Adds to web/tokens.css the tokens of the paint and text styles that the FINAL components of the
// given pages use and that tokens.css does not have yet (existing tokens are kept as they are).
// - colour: --ms-color-<style name>, the style's colour; a layered style (a colour and a
//   translucent overlay on it) becomes the flattened solid colour (it is opaque);
// - text: --ms-type-<style name> as a `font` shorthand; line-height AUTO is Figma's text box height
//   for Republika (Regular 1.1758 em, Medium 1 em, Bold 1.4321 em, rounded to whole px); a letter
//   spacing that is not 0 gets --ms-type-<…>-letter-spacing (`font` cannot hold it); a text with
//   no matching style gets a name from its properties; a text with several fonts gets none. Without --write it prints what it would add.
import fs from 'fs';
const args = process.argv.slice(2);
const write = args.includes('--write');
const [stylesFile, ...pages] = args.filter((a) => a !== '--write');
const styles = JSON.parse(fs.readFileSync(stylesFile, 'utf8'));
const TOKENS = 'web/tokens.css';
let css = fs.readFileSync(TOKENS, 'utf8');
const has = (name) => new RegExp(`${name.replace(/[-]/g, '\\-')}\\s*:`).test(css);
const hex2 = (v) => Math.round(v).toString(16).padStart(2, '0');
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => hex2(v * 255)).join('');
const slug = (s) => s.toLowerCase().replace(/^color\//, '').replace(/^republika\/components\//, '').replace(/^republika\//, '')
  .replace(/[–]/g, '-').replace(/·/g, '').replace(/[^a-z0-9.]+/g, '-').replace(/\./g, '_').replace(/^-|-$/g, '');
const r2 = (v) => Math.round(v * 100) / 100;
const AUTO = { Regular: 2408 / 2048, Medium: 1, Bold: 2933 / 2048 };
const WEIGHT = { Regular: 400, Medium: 500, Bold: 700 };
const lhKey = (l) => (!l || l.unit === 'AUTO' ? 'AUTO' : `${r2(l.value)}`);
const lsPx = (l, size) => (!l ? 0 : l.unit === 'PERCENT' ? (l.value / 100) * size : l.value);
const key = (fam, style, size, lh, ls, deco) => `${fam}|${style}|${r2(size)}|${lh}|${r2(ls)}|${deco ?? 'NONE'}`;
const textStyles = new Map();
for (const t of styles.text) {
  const k = key(t.fontName.family, t.fontName.style, t.fontSize, lhKey(t.lineHeight), lsPx(t.letterSpacing, t.fontSize), t.textDecoration);
  if (!textStyles.has(k)) textStyles.set(k, t);
}
const paintById = Object.fromEntries(styles.paints.map((p) => [p.id, p]));
const usedPaints = new Map(), usedTexts = new Map();
for (const file of pages) {
  const page = JSON.parse(fs.readFileSync(file, 'utf8'));
  const walk = (n, fin) => {
    const inFinal = fin || /^FINAL \//.test(n.name ?? '');
    const s = n.styles;
    if (inFinal && s) {
      for (const id of [s.fillStyleId, s.strokeStyleId]) for (const one of String(id || '').split(',').filter(Boolean)) if (paintById[`${one},`]) usedPaints.set(`${one},`, paintById[`${one},`]);
      // a text with several fonts ("mixed") has no single style: the widget sets its runs itself
      if (n.type === 'TEXT' && s.fontFamily && WEIGHT[s.fontStyle]) {
        const ls = lsPx(s.letterSpacing, s.fontSize);
        const k = key(s.fontFamily, s.fontStyle, s.fontSize, lhKey(s.lineHeight), ls, s.textDecoration);
        if (!usedTexts.has(k)) usedTexts.set(k, { style: textStyles.get(k), family: s.fontFamily, fontStyle: s.fontStyle, size: s.fontSize, lh: s.lineHeight, ls, deco: s.textDecoration, page: page.name });
      }
    }
    for (const c of n.children ?? []) walk(c, inFinal);
  };
  walk(page, false);
}
const colourLines = [], typeLines = [];
for (const p of [...usedPaints.values()].sort((a, b) => a.name.localeCompare(b.name))) {
  const name = `--ms-color-${slug(p.name)}`;
  if (has(name)) continue;
  const solid = p.paints.filter((x) => x.type === 'SOLID' && x.visible !== false);
  if (!solid.length) continue;
  // flatten the layers over the first (opaque) one
  let c = { ...solid[0].color };
  for (const layer of solid.slice(1)) { const a = layer.opacity ?? 1; c = { r: c.r * (1 - a) + layer.color.r * a, g: c.g * (1 - a) + layer.color.g * a, b: c.b * (1 - a) + layer.color.b * a }; }
  const a0 = solid[0].opacity ?? 1;
  const value = a0 < 1 ? `rgb(${Math.round(c.r * 255)} ${Math.round(c.g * 255)} ${Math.round(c.b * 255)} / ${r2(a0)})` : hex(c);
  colourLines.push(`  ${name}: ${value}; /* ${p.name}${solid.length > 1 ? ' (layers flattened)' : ''} */`);
}
for (const t of [...usedTexts.values()].sort((a, b) => (a.style?.name ?? '~').localeCompare(b.style?.name ?? '~') || a.size - b.size)) {
  const base = t.style ? slug(t.style.name) : `${t.fontStyle.toLowerCase()}-${String(r2(t.size)).replace('.', '_')}-${lhKey(t.lh) === 'AUTO' ? 'auto' : String(lhKey(t.lh)).replace('.', '_')}`;
  const name = `--ms-type-${base}`;
  if (has(name)) continue;
  const lh = lhKey(t.lh) === 'AUTO' ? `${Math.round(t.size * (AUTO[t.fontStyle] ?? 1.2))}px` : `${r2(t.lh.value)}px`;
  typeLines.push(`  ${name}: ${WEIGHT[t.fontStyle] ?? 400} ${r2(t.size)}px/${lh} var(--ms-font-family); /* ${t.style ? t.style.name : `no text style (${t.page})`}${t.deco && t.deco !== 'NONE' ? `, ${t.deco.toLowerCase()}` : ''} */`);
  if (Math.abs(t.ls) > 0.001) typeLines.push(`  ${name}-letter-spacing: ${r2(t.ls)}px;`);
}
console.log(`${colourLines.length} colour tokens, ${typeLines.length} type token lines to add`);
if (!write) { console.log([...colourLines, '', ...typeLines].join('\n')); process.exit(0); }
const typoAt = css.indexOf('\n  /*\n   * Typography');
const end = css.lastIndexOf('\n}');
if (typoAt < 0 || end < 0) throw new Error('tokens.css: section markers not found');
css = css.slice(0, typoAt) + (colourLines.length ? '\n' + colourLines.join('\n') : '') + css.slice(typoAt, end) + (typeLines.length ? '\n' + typeLines.join('\n') : '') + css.slice(end);
fs.writeFileSync(TOKENS, css);
console.log('written');
