// usage: node tools/web-figma/standalone.mjs --map tools/web-figma/maps/<widget>.json [--case <name> ...] [--out <dir>]
// What a user copies from the Koda tab must render outside Storybook as the story does. Per case
// of the map: the story's markup (the content of its [data-code-root], as the HTML tab shows it)
// and the CSS tab's text (font note, the tokens the widget uses, the untouched widget CSS: the
// same builder as the panel) go on an otherwise empty page of the same width; the screenshot of
// the widget there must equal the one in the story. On that page the case's "standalone" steps
// run instead of its "steps" (the copied markup already has what the steps typed): they put the
// widget in the same state for real. For a state the story forces (Storybook only: data-force,
// see .storybook-web/vite-web-css.js) that is hover: / focus: ..., so this also checks that the
// forced twin of a selector looks as the real pseudo-class does. See README.md.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('D:/projekti_tovarna/mslovenija_web/package.json');
const { chromium } = require('playwright');
const { PNG } = require('pngjs');

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { buildCss } = await import(pathToFileURL(path.join(REPO, '.storybook-web/addons/web-code/code.js')).href);
const PIX = 60;           // channel-sum difference that counts as a differing pixel (as compare.mjs)
const BASE = `http://localhost:${process.env.PORT || 6007}`;
const argv = process.argv.slice(2);
const opts = (n) => argv.flatMap((a, i) => (a === n ? [argv[i + 1]] : []));
const mapFile = path.resolve(opts('--map')[0] ?? '');
if (!opts('--map')[0] || !fs.existsSync(mapFile)) { console.error('usage: standalone.mjs --map <map.json> [--case <name> ...] [--out <dir>]'); process.exit(2); }
const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
if (!map.css?.length) { console.error('the map needs "css": the widget CSS files of the Koda tab, in its order'); process.exit(2); }
const outDir = path.resolve(opts('--out')[0] ?? path.join(path.dirname(path.resolve(REPO, map.ref)), 'out'));
fs.mkdirSync(outDir, { recursive: true });
const wanted = opts('--case');
const cases = map.cases.filter((c) => !wanted.length || wanted.includes(c.name));
const read = (file) => fs.readFileSync(path.resolve(REPO, file), 'utf8');
const css = buildCss(map.css.map(read), read(map.tokens ?? 'web/tokens.css'), map.cssHeader ?? '');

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
const shot = async (p, selector) => PNG.sync.read(await p.locator(selector).first().screenshot({ animations: 'disabled', caret: 'hide' }));

const browser = await chromium.launch({ channel: 'msedge', args: ['--disable-lcd-text'] });
let diffs = 0;
try {
  for (const cs of cases) {
    const rootSel = cs.root ?? map.root;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
    const p = await ctx.newPage();
    await p.goto(`${BASE}/iframe.html?id=${cs.story ?? map.story}&viewMode=story${cs.args ? `&args=${cs.args}` : ''}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForSelector(rootSel);
    await runSteps(p, cs.steps);
    await p.waitForTimeout(50);
    const story = await shot(p, rootSel);
    // the markup of the code root this widget is in, cleaned as the HTML tab does, and its width
    const got = await p.evaluate((sel) => {
      const el = document.querySelector(sel);
      const code = el.closest('[data-code-root]');
      if (!code) return null;
      const html = code.innerHTML
        .replace(/\s+data-[a-zA-Z0-9_-]+="[^"]*"/g, '')
        .replace(/\s+data-[a-zA-Z0-9_-]+='[^']*'/g, '')
        .replace(/\s+style=""/g, '')
        .replace(/<!--\s*-->/g, '');
      return { html, width: code.parentElement.getBoundingClientRect().width };
    }, rootSel);
    await p.close();
    if (!got) { console.log(`DIFF ${cs.name}: ${rootSel} is not inside a [data-code-root]`); diffs++; await ctx.close(); continue; }

    // an empty page on the Storybook origin (the font files come from there)
    const page = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><link rel="stylesheet" href="${BASE}/fonts/republika-web.css">
<style>body { margin: 0; padding: 24px; background: ${cs.surface ?? map.surface ?? '#fff'}; } #host { width: ${got.width}px; }</style>
<style>${css}</style></head><body><div id="host">${got.html}</div></body></html>`;
    const q = await ctx.newPage();
    const url = `${BASE}/__standalone__/${cs.name}.html`;
    await q.route(url, (route) => route.fulfill({ contentType: 'text/html; charset=utf-8', body: page }));
    await q.goto(url, { waitUntil: 'networkidle' });
    await q.evaluate(() => document.fonts.ready);
    // the state of the story, reached for real ("standalone"), or the story's own steps
    await runSteps(q, cs.standalone ?? cs.steps);
    await q.waitForTimeout(50);
    // the case's own root, without the showcase wrappers around it ("Vse različice":
    // [data-set=…] [data-variant=…]; the copied code has no data-* attributes)
    const aloneRoot = (cs.root ?? map.root).replace(/^(?:\[data-[a-z-]+=(?:"[^"]*"|'[^']*'|[^\]]*)\]\s+)+/, '');
    const alone = await shot(q, `#host ${aloneRoot}`);
    await ctx.close();

    fs.writeFileSync(path.join(outDir, `${cs.name}.standalone.html`), page);
    fs.writeFileSync(path.join(outDir, `${cs.name}.standalone.png`), PNG.sync.write(alone));
    if (alone.width !== story.width || alone.height !== story.height) { console.log(`DIFF ${cs.name}: size standalone ${alone.width}x${alone.height} story ${story.width}x${story.height}`); diffs++; continue; }
    let n = 0;
    for (let i = 0; i < story.data.length; i += 4) if (Math.abs(story.data[i] - alone.data[i]) + Math.abs(story.data[i + 1] - alone.data[i + 1]) + Math.abs(story.data[i + 2] - alone.data[i + 2]) > PIX) n++;
    if (n) { console.log(`DIFF ${cs.name}: ${n} px differ between the story and the copied code`); diffs++; }
    else console.log(`OK ${cs.name}: the copied code renders as the story (${story.width}x${story.height}, 0 px differ)`);
  }
} finally { await browser.close(); }
console.log(diffs ? `${diffs} DIFFERENCES` : `ALL EQUAL (${cases.length} cases)`);
process.exit(diffs ? 1 : 0);
