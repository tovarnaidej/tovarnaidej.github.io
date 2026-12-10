// usage: node web/.design-qa/state/flows_from_map.mjs <tools/web-figma/maps/widget.json> "<widget title>" [extra.json] [--no-privzeto] [--outer <px>]
// --outer <px>: the design of each screen is the crop of the set with <px> around the variant
// (tools/web-figma/outer-crops.mjs), for strokes and focus rings outside the variant's box.
// Appends the design-qa screens of one widget to web/.design-qa/flows.yaml, from the cases of its
// comparison map (tools/web-figma): one screen per case, against the Figma export of the case's
// variant (.web-ref/<widget>/<png of ref.json>), frame = variant + 2 x 16 pad. Three flows: the
// cases of the story "Privzeto" without steps, the cases of "Vse različice", and the cases with
// steps (a real hover, a real focus) together with the screens of extra.json (other widths:
// [{ title, node, ref, args, w, h, state, reach }]). Screen numbers continue after the last one in
// the file and are never reused; run it once per new widget.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const argv = process.argv.slice(2);
// --no-privzeto: leave out the cases of the story "Privzeto" (compare.mjs covers them; the
// variants are screens through "Vse različice" all the same)
const noPrivzeto = argv.includes('--no-privzeto');
const outerAt = argv.indexOf('--outer');
const outer = outerAt >= 0 ? Number(argv[outerAt + 1]) : 0;
const [mapFile, widgetTitle, extraFile] = argv.filter((a, i) => !a.startsWith('--') && !(outerAt >= 0 && i === outerAt + 1));
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const flowsFile = path.join(REPO, 'web/.design-qa/flows.yaml');
const map = JSON.parse(fs.readFileSync(path.resolve(mapFile), 'utf8'));
const ref = JSON.parse(fs.readFileSync(path.resolve(REPO, map.ref), 'utf8'));
// the reference folder under .web-ref (vnosno-polje, or gumbi/primary for a page with several sets)
const widget = path.relative('.web-ref', path.dirname(map.ref)).replace(/\\/g, '/');
const extra = extraFile ? JSON.parse(fs.readFileSync(path.resolve(extraFile), 'utf8')) : [];
let text = fs.readFileSync(flowsFile, 'utf8');
let n = Math.max(0, ...[...text.matchAll(/^\s*- n: (\d+)/gm)].map((m) => Number(m[1])));
let flowNo = Math.max(0, ...[...text.matchAll(/^\s*title: "(\d+)\. /gm)].map((m) => Number(m[1])));
const q = (v) => JSON.stringify(v);
// compare.mjs steps -> capture_steps.py steps
const steps = (list) => (list ?? []).map((s) => {
  const i = s.indexOf(':'), kind = s.slice(0, i), arg = s.slice(i + 1);
  if (kind === 'type') { const j = arg.indexOf('='); return `click:${arg.slice(0, j)} ;; keys:${arg.slice(j + 1)}`; }
  return s;
}).join(' ;; ');
const screen = (o) => {
  n += 1;
  return [
    `  - n: ${n}`, `    title: ${q(o.title)}`, `    node: ${q(o.node)}`, `    source: figma`, `    ref: ${o.ref}`, ...(o.refOutset ? [`    refOutset: ${o.refOutset}`] : []),
    `    story: ${o.story}`, `    selector: ${q(o.selector)}`, `    args: ${q(o.args ?? '')}`, `    steps: ${q(o.steps ?? '')}`,
    `    bg: '${o.bg ?? '#ffffff'}'`, `    frameWidth: ${o.w + 32}`, `    frameHeight: ${o.h + 32}`, `    state: ${q(o.state)}`, `    reach: ${q(o.reach)}`,
  ].join('\n');
};
const fromCase = (c, kind) => {
  const v = ref.variants.find((x) => x.name === c.variant);
  if (!v) throw new Error(`${c.name}: variant ${c.variant} not in ${map.ref}`);
  const st = steps(c.steps);
  return screen({
    title: `${widgetTitle} · ${kind ? `${kind} · ` : ''}${c.variant}`, node: v.id,
    ref: `${widget}/${outer ? v.png.replace(/\.png$/, `.outer${outer}.png`) : v.png}`, refOutset: outer,
    story: c.story ?? map.story, selector: c.root ?? map.root, args: c.args, steps: st, w: v.width, h: v.height, bg: c.surface ?? map.surface,
    state: `${c.variant}${st ? `, dosežen s koraki: ${st}` : ''}.`,
    reach: `${(c.story ?? map.story).endsWith('--variants') ? 'Zgodba Vse različice' : 'Zgodba Privzeto'}${c.args ? ` z args ${c.args}` : ''}${st ? `; koraki ${st}` : ''}.`,
  });
};
const isAll = (c) => (c.story ?? map.story).endsWith('--variants');
const plain = map.cases.filter((c) => !isAll(c) && !(c.steps ?? []).length);
const all = map.cases.filter(isAll);
const real = map.cases.filter((c) => !isAll(c) && (c.steps ?? []).length);
const slug = widget.split('/').pop();
const out = [];
const flow = (id, title, screens) => { if (!screens.length) return; flowNo += 1; out.push(`- id: ${id}\n  title: "${flowNo}. ${title}"\n  screens:`, ...screens); };
if (!noPrivzeto) flow(`${slug}-privzeto`, `${widgetTitle}: Privzeto (kontrole)`, plain.map((c) => fromCase(c, '')));
flow(`${slug}-vse-razlicice`, `${widgetTitle}: Vse različice`, all.map((c) => fromCase(c, 'Vse različice')));
flow(`${slug}-interakcija`, `${widgetTitle}: prava interakcija in širine iz Figme`, [
  ...real.map((c) => fromCase(c, 'prava interakcija')),
  ...extra.map((e) => screen({ ...e, story: e.story ?? map.story, selector: e.selector ?? map.root })),
]);
fs.writeFileSync(flowsFile, text.replace(/\n*$/, '\n') + out.join('\n') + '\n');
console.log(`${widgetTitle}: screens up to ${n}, flows up to ${flowNo}`);
