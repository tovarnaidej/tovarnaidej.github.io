// usage: node tools/web-figma/styles-used.mjs <styles dump> <page dump> [...]
// Paint styles and text styles used by the FINAL components of the given pages (figma-bridge
// dumps), with the token name web/tokens.css gives them; marks the ones tokens.css does not have.
// Text styles are matched by their properties (family, style, size, line-height, letter-spacing),
// as the dump has no text style ids.
import fs from 'fs';
const [stylesFile, ...pages] = process.argv.slice(2);
const styles = JSON.parse(fs.readFileSync(stylesFile, 'utf8'));
const tokens = fs.existsSync('web/tokens.css') ? fs.readFileSync('web/tokens.css', 'utf8') : '';
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const paintById = Object.fromEntries(styles.paints.map((p) => [p.id, p]));
const slug = (s) => s.toLowerCase().replace(/^color\//, '').replace(/^republika\/components\//, '').replace(/[–·]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const lh = (l) => (l?.unit === 'AUTO' ? 'AUTO' : `${Math.round(l.value * 100) / 100}`);
const ls = (l) => (l?.unit === 'PERCENT' ? (l.value ? `${l.value}%` : '0') : `${Math.round(l.value * 100) / 100}px`);
const textKey = (t) => `${t.fontName?.family ?? t.fontFamily}|${t.fontName?.style ?? t.fontStyle}|${Math.round((t.fontSize) * 1000) / 1000}|${lh(t.lineHeight)}|${ls(t.letterSpacing)}`;
const textStyles = new Map();
for (const t of styles.text) { const k = textKey(t); if (!textStyles.has(k)) textStyles.set(k, []); textStyles.get(k).push(t.name); }
const usedPaint = new Map(), usedText = new Map(), rawColours = new Map();
const where = (m, k, w) => { if (!m.has(k)) m.set(k, new Set()); m.get(k).add(w); };
for (const file of pages) {
  const page = JSON.parse(fs.readFileSync(file, 'utf8'));
  const walk = (n, inFinal) => {
    const fin = inFinal || /^FINAL \//.test(n.name ?? '');
    if (fin && n.styles) {
      const s = n.styles;
      for (const id of [s.fillStyleId, s.strokeStyleId]) for (const one of String(id || '').split(',').filter(Boolean)) {
        const sid = `${one},`; if (paintById[sid]) where(usedPaint, sid, page.name);
      }
      for (const [list, sid] of [[s.fills, s.fillStyleId], [s.strokes, s.strokeStyleId]]) if (!sid) for (const p of list ?? []) if (p.type === 'SOLID') where(rawColours, `${p.color}${p.opacity !== 1 ? '@' + p.opacity : ''}`, `${page.name}: ${n.name}`);
      if (n.type === 'TEXT') where(usedText, textKey({ fontFamily: s.fontFamily, fontStyle: s.fontStyle, fontSize: s.fontSize, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing }), page.name);
    }
    for (const c of n.children ?? []) walk(c, fin);
  };
  walk(page, false);
}
console.log('## Paint styles');
for (const [id, w] of [...usedPaint.entries()].sort((a, b) => paintById[a[0]].name.localeCompare(paintById[b[0]].name))) {
  const p = paintById[id]; const tok = `--ms-color-${slug(p.name)}`;
  const val = p.paints.map((x) => (x.color ? hex(x.color) + (x.opacity !== 1 ? `@${Math.round(x.opacity * 100) / 100}` : '') : x.type)).join(' + ');
  console.log(`${tokens.includes(tok + ':') ? '   ' : 'NEW'} ${tok.padEnd(52)} ${val.padEnd(24)} ${p.name}   [${[...w].join(', ')}]`);
}
console.log('\n## Text styles (by properties)');
for (const [k, w] of [...usedText.entries()].sort()) {
  const names = textStyles.get(k) ?? [];
  const [fam, style, size, l, sp] = k.split('|');
  console.log(`${names.length ? '   ' : 'NONE'} ${style.padEnd(8)} ${size.padStart(5)} / ${l.padEnd(5)} ls ${sp.padEnd(6)} -> ${names.length ? names.join(' | ') : '(no text style with these properties)'}   [${[...w].join(', ')}]`);
}
if (rawColours.size) {
  console.log('\n## Colours without a paint style');
  for (const [c, w] of rawColours) console.log(`   ${c.padEnd(14)} ${[...w].slice(0, 4).join('; ')}${w.size > 4 ? ` … (${w.size})` : ''}`);
}
