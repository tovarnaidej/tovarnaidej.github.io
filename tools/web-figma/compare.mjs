// usage: node tools/web-figma/compare.mjs --map tools/web-figma/maps/<widget>.json [--case <name> ...] [--out <dir>] [--verbose]
// Compares a rendered web component with its Figma reference (ref.json from figref.mjs + the PNGs
// exported from Figma at ref.scale): per mapped node the box, fill, border, radius, opacity and
// text style, the ink box of every text, and the pixels of the whole root. See README.md.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('D:/projekti_tovarna/mslovenija_web/package.json');
const { chromium } = require('playwright');
const { PNG } = require('pngjs');

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const GEO = 0.5;          // CSS px, geometry and ink edges
const PIX = 60;           // channel-sum difference that counts as a differing pixel
const argv = process.argv.slice(2);
const flag = (n) => argv.includes(n);
const opts = (n) => argv.flatMap((a, i) => (a === n ? [argv[i + 1]] : []));
const mapFile = path.resolve(opts('--map')[0] ?? '');
if (!opts('--map')[0] || !fs.existsSync(mapFile)) { console.error('usage: compare.mjs --map <map.json> [--case <name> ...] [--out <dir>] [--verbose]'); process.exit(2); }
const verbose = flag('--verbose');
const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
const refFile = path.resolve(REPO, map.ref);
const ref = JSON.parse(fs.readFileSync(refFile, 'utf8'));
const S = ref.scale ?? 2;
const outDir = path.resolve(opts('--out')[0] ?? path.join(path.dirname(refFile), 'out'));
fs.mkdirSync(outDir, { recursive: true });
const wanted = opts('--case');
const cases = map.cases.filter((c) => !wanted.length || wanted.includes(c.name));
if (!cases.length) { console.error('no such case'); process.exit(2); }

let diffs = 0, known = 0;
let accept = [];          // the current case's known deviations: [{ node, prop (prefix), max?, reason }]
const r2 = (v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v);
function check(cs, node, prop, figma, web, ok) {
  // a known deviation: this node and check, and (for numbers) no further off than its "max"
  const why = ok ? null : accept.find((a) => a.node === node && prop.startsWith(a.prop)
    && (a.max === undefined || (typeof figma === 'number' && typeof web === 'number' && Math.abs(web - figma) <= a.max)))?.reason;
  if (why) known++;
  else if (!ok) diffs++;
  if (!ok || verbose) console.log(`${ok ? 'ok  ' : why ? 'KNOWN' : 'DIFF'} ${cs} ${node} ${prop}: figma ${r2(figma)} web ${r2(web)}${why ? `  (${why})` : ''}`);
}
const near = (a, b, t = GEO) => typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) <= t;

// ---- colours
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => v.toString(16).padStart(2, '0')).join('');
function parseCss(s) {
  const m = /^rgba?\(([^)]+)\)/.exec(s);
  if (!m) return { hex: s, a: 1 };
  const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  return { hex: hex({ r: p[0], g: p[1], b: p[2] }), a: p[3] ?? 1 };
}
const paint = (list) => (list?.[0] ? { hex: list[0].color, a: list[0].opacity ?? 1 } : { hex: '#000000', a: 0 });
const showPaint = (p) => (p.a === 0 ? 'transparent' : p.a === 1 ? p.hex : `${p.hex}/${r2(p.a)}`);
const samePaint = (f, w) => (f.a === 0 && w.a === 0) || (f.hex === w.hex && Math.abs(f.a - w.a) < 0.01);

// ---- images
const flat = (png) => {
  const out = Buffer.alloc(png.width * png.height * 3);
  for (let i = 0; i < png.width * png.height; i++) {
    const a = png.data[i * 4 + 3] / 255;
    for (let k = 0; k < 3; k++) out[i * 3 + k] = Math.round(png.data[i * 4 + k] * a + 255 * (1 - a));
  }
  return { w: png.width, h: png.height, d: out };
};
const dist = (d, i, bg) => Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]);
// Bounding box of the ink in a region (device px, [x0,x1) x [y0,y1)): pixels at least half way from
// the most frequent colour of the region to its most distant colour. Edges returned in CSS px.
function inkBox(img, [x0, y0, x1, y1]) {
  x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(img.w, x1); y1 = Math.min(img.h, y1);
  if (x1 <= x0 || y1 <= y0) return null;
  const count = new Map();
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const i = (y * img.w + x) * 3, k = (img.d[i] << 16) | (img.d[i + 1] << 8) | img.d[i + 2];
    count.set(k, (count.get(k) ?? 0) + 1);
  }
  const top = [...count.entries()].sort((a, b) => b[1] - a[1])[0][0];
  const bg = [top >> 16, (top >> 8) & 255, top & 255];
  let max = 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) max = Math.max(max, dist(img.d, (y * img.w + x) * 3, bg));
  if (!max) return null;
  let l = 1e9, t = 1e9, r = -1, b = -1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    if (dist(img.d, (y * img.w + x) * 3, bg) * 2 >= max) { l = Math.min(l, x); r = Math.max(r, x + 1); t = Math.min(t, y); b = Math.max(b, y + 1); }
  }
  return { l: l / S, t: t / S, r: r / S, b: b / S };
}
const growRegion = (n, v) => {
  const g = 0.4 * n.text.size;
  return [Math.floor(Math.max(0, n.x - 2) * S), Math.floor(Math.max(0, n.y - g) * S),
    Math.ceil(Math.min(v.width, n.x + n.w + 2) * S), Math.ceil(Math.min(v.height, n.y + n.h + g) * S)];
};

// ---- page
const resolveUrl = (cs) => {
  const u = cs.url ?? map.url;
  if (u) return /^[a-z][a-z0-9+.-]+:/i.test(u) && !/^[a-z]:[\\/]/i.test(u) ? u : pathToFileURL(path.resolve(path.dirname(mapFile), u.split('?')[0])).href + (u.includes('?') ? '?' + u.split('?').slice(1).join('?') : '');
  return `http://localhost:${process.env.PORT || 6007}/iframe.html?id=${cs.story ?? map.story}&viewMode=story${cs.args ? `&args=${cs.args}` : ''}`;
};
async function runSteps(p, steps) {
  for (const raw of steps ?? []) {
    const i = raw.indexOf(':'), kind = raw.slice(0, i), arg = raw.slice(i + 1);
    if (kind === 'click') await p.click(arg);
    else if (kind === 'down') { await p.hover(arg); await p.mouse.down(); }
    else if (kind === 'hover') await p.hover(arg);
    else if (kind === 'focus') await p.focus(arg);
    else if (kind === 'type') { const j = arg.indexOf('='); await p.click(arg.slice(0, j)); await p.keyboard.type(arg.slice(j + 1)); }
    else if (kind === 'key') await p.keyboard.press(arg);
    else if (kind === 'wait') await p.waitForTimeout(Number(arg));
    else throw new Error(`unknown step ${raw}`);
  }
}
// Runs in the page: everything the checks need about the root and each mapped element.
function probe({ root, list }) {
  const rootEl = document.querySelector(root);
  if (!rootEl) return { error: `root ${root} not found` };
  const rr = rootEl.getBoundingClientRect();
  const px = (s) => (s === 'normal' ? 0 : parseFloat(s));
  const res = { root: { w: rr.width, h: rr.height }, nodes: {} };
  for (const { path: p, selector } of list) {
    const el = rootEl.matches(selector) ? rootEl : rootEl.querySelector(selector);
    if (!el) { res.nodes[p] = null; continue; }
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    let op = 1;
    for (let e = el; e; e = e.parentElement) { op *= parseFloat(getComputedStyle(e).opacity); if (e === rootEl) break; }
    const input = el.tagName === 'INPUT' || el.tagName === 'TEXTAREA';
    const usePh = input && !el.value && !!el.placeholder;
    const ts = usePh ? getComputedStyle(el, '::placeholder') : cs;
    const text = input ? (el.value || el.placeholder || '') : el.textContent.replace(/\s+/g, ' ').trim();
    res.nodes[p] = {
      box: { x: r.left - rr.left, y: r.top - rr.top, w: r.width, h: r.height },
      bg: cs.backgroundColor, opacity: op,
      border: ['top', 'right', 'bottom', 'left'].map((s) => ({ w: parseFloat(cs[`border-${s}-width`]), c: cs[`border-${s}-color`], s: s })),
      radius: ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map((c) => cs[`border-${c}-radius`]),
      text, placeholder: usePh,
      family: ts.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, ''), weight: ts.fontWeight, size: px(ts.fontSize),
      color: ts.color, ls: ts.letterSpacing === 'normal' ? 0 : px(ts.letterSpacing), lh: ts.lineHeight, lhPx: px(ts.lineHeight),
    };
  }
  return res;
}

const browser = await chromium.launch({ channel: 'msedge', args: ['--disable-lcd-text'] });
let unmapped = 0;
try {
  for (const cs of cases) {
    const v = ref.variants.find((x) => x.name === cs.variant);
    if (!v) { console.log(`DIFF ${cs.name} variant ${cs.variant} not in ref.json`); diffs++; continue; }
    const nodesMap = { ...map.nodes, ...cs.nodes };
    const ignore = new Set([...(map.ignore ?? []), ...(cs.ignore ?? [])]);
    accept = [...(map.accept ?? []), ...(cs.accept ?? [])];
    const rootSel = cs.root ?? map.root;
    const before = diffs;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: S });
    const p = await ctx.newPage();
    const url = resolveUrl(cs);
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForSelector(rootSel);
    await runSteps(p, cs.steps);
    await p.waitForTimeout(50);

    // pixels first (animations fast-forwarded), then the styles in the same final state.
    // "frame": the Figma variant is a frame of fixed size with the widget at its top left (empty
    // below or beside it): the screenshot is that frame's area from the root's origin, and the
    // root's own size is information, not a check.
    const frame = cs.frame ?? map.frame ?? false;
    const shotOpts = { animations: 'disabled', caret: 'hide' };
    let webPng;
    if (frame) {
      // page coordinates (the root may be below the window: "Vse različice")
      const b = await p.locator(rootSel).first().evaluate((el) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY }; });
      webPng = PNG.sync.read(await p.screenshot({ ...shotOpts, fullPage: true, clip: { x: b.x, y: b.y, width: v.width, height: v.height } }));
    } else webPng = PNG.sync.read(await p.locator(rootSel).first().screenshot(shotOpts));
    const fig = PNG.sync.read(fs.readFileSync(path.join(path.dirname(refFile), v.png)));
    const web = flat(webPng), figF = flat(fig);
    const list = Object.entries(nodesMap).map(([np, m]) => ({ path: np, selector: typeof m === 'string' ? m : m.selector }));
    const got = await p.evaluate(probe, { root: rootSel, list });
    await ctx.close();
    if (got.error) { console.log(`DIFF ${cs.name} ${got.error}`); diffs++; continue; }

    const byPath = Object.fromEntries(v.nodes.map((n) => [n.path, n]));
    if (frame) console.log(`info ${cs.name} (root) ${r2(got.root.w)}x${r2(got.root.h)} in the Figma frame ${v.width}x${v.height}`);
    else {
      check(cs.name, '(root)', 'width', v.width, got.root.w, near(v.width, got.root.w));
      check(cs.name, '(root)', 'height', v.height, got.root.h, near(v.height, got.root.h));
    }
    for (const n of v.nodes) if (!(n.path in nodesMap) && !ignore.has(n.path)) { console.log(`UNMAPPED ${cs.name} ${n.path}`); unmapped++; }
    const inks = [];
    for (const [np, m] of Object.entries(nodesMap)) {
      const n = byPath[np];
      if (!n) { if (verbose) console.log(`info ${cs.name} ${np} is not a layer of ${v.name} (skipped)`); continue; }
      const w = got.nodes[np];
      if (!w) { console.log(`DIFF ${cs.name} ${np} selector ${list.find((l) => l.path === np).selector} matches nothing`); diffs++; continue; }
      const hug = n.type === 'TEXT' && n.text.autoResize === 'WIDTH_AND_HEIGHT';
      if (m.box !== false) for (const k of ['x', 'y', 'w', 'h']) {
        // a hug text box is a whole number of px in Figma, rounded up from the text's width
        const ok = k === 'w' && hug ? w.box.w > n.w - 1 && w.box.w <= n.w + GEO : near(n[k], w.box[k]);
        check(cs.name, np, `box ${k}`, n[k], w.box[k], ok);
      }
      // effective opacity: this node and its ancestors in the Figma tree, and the variant
      let fo = v.opacity ?? 1;
      for (let q = np; ; q = q.slice(0, q.lastIndexOf('/'))) { fo *= byPath[q]?.opacity ?? 1; if (!q.includes('/')) break; }
      check(cs.name, np, 'opacity', fo, w.opacity, Math.abs(fo - w.opacity) < 0.01);
      if (n.type === 'TEXT') {
        const t = n.text;
        // another text than Figma's: reported (a map can accept it with a reason: a live character
        // count against Figma's static one), and its style and ink are not compared
        const ft = t.characters.replace(/\s+/g, ' ').trim();
        if (w.text !== ft) { check(cs.name, np, 'text', `"${ft}"`, `"${w.text}"`, false); continue; }
        check(cs.name, np, 'font-family', t.family, w.family, t.family === w.family);
        check(cs.name, np, 'font-weight', t.weight, Number(w.weight), t.weight === Number(w.weight));
        check(cs.name, np, 'font-size', t.size, w.size, near(t.size, w.size, 0.01));
        const fc = paint(n.fills), wc = parseCss(w.color);
        check(cs.name, np, 'color', showPaint(fc), showPaint(wc), samePaint(fc, wc));
        const ls = t.letterSpacing?.unit === 'PERCENT' ? (t.letterSpacing.value / 100) * t.size : (t.letterSpacing?.value ?? 0);
        check(cs.name, np, 'letter-spacing', ls, w.ls, near(ls, w.ls, 0.01));
        if (t.lineHeight?.unit === 'PIXELS') check(cs.name, np, 'line-height', t.lineHeight.value, w.lh === 'normal' ? 'normal' : w.lhPx, w.lh !== 'normal' && near(t.lineHeight.value, w.lhPx, 0.01));
        else if (verbose) console.log(`info ${cs.name} ${np} line-height: figma AUTO web ${w.lh}`);
        const reg = growRegion(n, v);
        const a = inkBox(figF, reg), b = inkBox(web, reg);
        if (!a || !b) { check(cs.name, np, 'ink', a ? 'ink' : 'none', b ? 'ink' : 'none', !!a === !!b && !a); continue; }
        const d = { l: b.l - a.l, t: b.t - a.t, r: b.r - a.r, b: b.b - a.b };
        inks.push(`${np.split('/').pop()} L${r2(d.l)} T${r2(d.t)} R${r2(d.r)} B${r2(d.b)}`);
        for (const e of ['l', 't', 'r', 'b']) check(cs.name, np, `ink ${{ l: 'left', t: 'top', r: 'right', b: 'bottom' }[e]}`, a[e], b[e], near(a[e], b[e]));
      } else if (n.type !== 'LINE') {
        // "skip": ["background", "border", "radius"]: a style the element does not carry itself (a
        // dashed stroke drawn with SVG, a fill on a child); the pixels outside the texts still cover it
        const skip = new Set(m.skip ?? []);
        const fb = paint(n.fills), wb = parseCss(w.bg);
        if (!skip.has('background')) check(cs.name, np, 'background-color', showPaint(fb), showPaint(wb), samePaint(fb, wb));
        const stroke = n.strokes?.[0];
        for (const bd of skip.has('border') ? [] : w.border) {
          if (stroke && n.strokeAlign === 'INSIDE') {
            check(cs.name, np, `border-${bd.s}-width`, n.strokeWeight, bd.w, bd.w === n.strokeWeight);
            const sc = paint(n.strokes), bc = parseCss(bd.c);
            if (bd.w) check(cs.name, np, `border-${bd.s}-color`, showPaint(sc), showPaint(bc), samePaint(sc, bc));
          } else if (!stroke) check(cs.name, np, `border-${bd.s}-width`, 0, bd.w, bd.w === 0);
        }
        const fr = n.radius ?? 0;
        if (!skip.has('radius')) ['top-left', 'top-right', 'bottom-right', 'bottom-left'].forEach((c, i) => check(cs.name, np, `border-${c}-radius`, fr, parseFloat(w.radius[i]), near(fr, parseFloat(w.radius[i]), 0.01)));
      }
    }
    // pixels
    const W = Math.max(web.w, figF.w), H = Math.max(web.h, figF.h);
    check(cs.name, '(png)', 'size', `${figF.w}x${figF.h}`, `${web.w}x${web.h}`, web.w === figF.w && web.h === figF.h);
    const mask = new Uint8Array(W * H);
    for (const n of v.nodes.filter((q) => q.type === 'TEXT')) {
      const [x0, y0, x1, y1] = growRegion(n, v);
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) mask[y * W + x] = 1;
    }
    // ignored layers (a caret ...) are not part of the count outside the texts either
    for (const n of v.nodes.filter((q) => ignore.has(q.path))) {
      const x0 = Math.max(0, Math.floor((n.x - 1) * S)), y0 = Math.max(0, Math.floor((n.y - 1) * S));
      const x1 = Math.min(W, Math.ceil((n.x + n.w + 1) * S)), y1 = Math.min(H, Math.ceil((n.y + n.h + 1) * S));
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) mask[y * W + x] = 1;
    }
    const diff = new PNG({ width: W, height: H });
    let total = 0, outside = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4, inW = x < web.w && y < web.h, inF = x < figF.w && y < figF.h;
      const wi = (y * web.w + x) * 3, fi = (y * figF.w + x) * 3;
      let bad = !(inW && inF);
      if (!bad) bad = Math.abs(web.d[wi] - figF.d[fi]) + Math.abs(web.d[wi + 1] - figF.d[fi + 1]) + Math.abs(web.d[wi + 2] - figF.d[fi + 2]) > PIX;
      for (let k = 0; k < 3; k++) diff.data[o + k] = inW ? Math.round(web.d[wi + k] * 0.35 + 255 * 0.65) : 255;
      diff.data[o + 3] = 255;
      if (bad) {
        total++;
        if (!mask[y * W + x]) outside++;
        diff.data[o] = mask[y * W + x] ? 255 : 220; diff.data[o + 1] = mask[y * W + x] ? 140 : 0; diff.data[o + 2] = 0;
      }
    }
    const share = (total / (W * H)) * 100;
    check(cs.name, '(png)', `pixels outside text (of ${total} differing = ${r2(share)}% of ${W * H}, threshold ${PIX})`, 0, outside, outside === 0);
    fs.writeFileSync(path.join(outDir, `${cs.name}.figma.png`), PNG.sync.write(fig));
    fs.writeFileSync(path.join(outDir, `${cs.name}.web.png`), PNG.sync.write(webPng));
    fs.writeFileSync(path.join(outDir, `${cs.name}.diff.png`), PNG.sync.write(diff));
    if (diffs === before) console.log(`OK ${cs.name} (${v.name}, ${Object.keys(nodesMap).length} nodes; differing pixels ${total} = ${r2(share)}%, outside text ${outside}${inks.length ? '; ink diffs web-figma: ' + inks.join(', ') : ''})`);
    else if (!verbose && inks.length) console.log(`info ${cs.name} ink diffs web-figma (CSS px): ${inks.join(', ')}`);
  }
} finally { await browser.close(); }
const tail = `${known ? `, ${known} KNOWN` : ''}${unmapped ? `, ${unmapped} UNMAPPED` : ''}`;
console.log(diffs ? `${diffs} DIFFERENCES${tail}` : `ALL MATCH (${cases.length} cases${tail})`);
process.exit(diffs ? 1 : 0);
