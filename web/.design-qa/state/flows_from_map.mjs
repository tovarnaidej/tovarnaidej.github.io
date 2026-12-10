// usage: node web/.design-qa/state/flows_from_map.mjs <tools/web-figma/maps/widget.json> "<widget title>" [extra.json]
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

const [mapFile, widgetTitle, extraFile] = process.argv.slice(2);
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const flowsFile = path.join(REPO, 'web/.design-qa/flows.yaml');
const map = JSON.parse(fs.readFileSync(path.resolve(mapFile), 'utf8'));
const ref = JSON.parse(fs.readFileSync(path.resolve(REPO, map.ref), 'utf8'));
const widget = path.basename(path.dirname(map.ref));
const extra = extraFile ? JSON.parse(fs.readFileSync(path.resolve(extraFile), 'utf8')) : [];
let text = fs.readFileSync(flowsFile, 'utf8');
let n = Math.max(0, ...[...text.matchAll(/^\s*- n: (\d+)/gm)].map((m) => Number(m[1])));
let flowNo = Math.max(0, ...[...text.matchAll(/^\s*title: "(\d+)\. /gm)].map((m) => Number(m[1])));
const q = (v) => JSON.stringify(v);
// compare.mjs steps -> capture_steps.py steps
const steps = (list) => (list ?? []).map((s) => {
  const i = s.indexOf(':'), kind = s.slice(0, i), arg = s.slice(i + 1);
  if (kind === 'type') { const j = arg.indexOf('='); return `click:${arg.slice(0, j)} ;; keys:${arg.slice(j + 1)}`; }
  if (kind === 'focus') return `click:${arg}`;
  return s;
}).join(' ;; ');
const screen = (o) => {
  n += 1;
  return [
    `  - n: ${n}`, `    title: ${q(o.title)}`, `    node: ${q(o.node)}`, `    source: figma`, `    ref: ${o.ref}`,
    `    story: ${o.story}`, `    selector: ${q(o.selector)}`, `    args: ${q(o.args ?? '')}`, `    steps: ${q(o.steps ?? '')}`,
    `    bg: '#ffffff'`, `    frameWidth: ${o.w + 32}`, `    frameHeight: ${o.h + 32}`, `    state: ${q(o.state)}`, `    reach: ${q(o.reach)}`,
  ].join('\n');
};
const fromCase = (c, kind) => {
  const v = ref.variants.find((x) => x.name === c.variant);
  if (!v) throw new Error(`${c.name}: variant ${c.variant} not in ${map.ref}`);
  const st = steps(c.steps);
  return screen({
    title: `${widgetTitle} · ${kind ? `${kind} · ` : ''}${c.variant}`, node: v.id, ref: `${widget}/${v.png}`,
    story: c.story ?? map.story, selector: c.root ?? map.root, args: c.args, steps: st, w: v.width, h: v.height,
    state: `${c.variant}${st ? `, dosežen s koraki: ${st}` : ''}.`,
    reach: `${(c.story ?? map.story).endsWith('--variants') ? 'Zgodba Vse različice' : 'Zgodba Privzeto'}${c.args ? ` z args ${c.args}` : ''}${st ? `; koraki ${st}` : ''}.`,
  });
};
const isAll = (c) => (c.story ?? map.story).endsWith('--variants');
const plain = map.cases.filter((c) => !isAll(c) && !(c.steps ?? []).length);
const all = map.cases.filter(isAll);
const real = map.cases.filter((c) => !isAll(c) && (c.steps ?? []).length);
const slug = widget;
const out = [];
const flow = (id, title, screens) => { if (!screens.length) return; flowNo += 1; out.push(`- id: ${id}\n  title: "${flowNo}. ${title}"\n  screens:`, ...screens); };
flow(`${slug}-privzeto`, `${widgetTitle}: Privzeto (kontrole)`, plain.map((c) => fromCase(c, '')));
flow(`${slug}-vse-razlicice`, `${widgetTitle}: Vse različice`, all.map((c) => fromCase(c, 'Vse različice')));
flow(`${slug}-interakcija`, `${widgetTitle}: prava interakcija in širine iz Figme`, [
  ...real.map((c) => fromCase(c, 'prava interakcija')),
  ...extra.map((e) => screen({ ...e, story: e.story ?? map.story, selector: e.selector ?? map.root })),
]);
fs.writeFileSync(flowsFile, text.replace(/\n*$/, '\n') + out.join('\n') + '\n');
console.log(`${widgetTitle}: screens up to ${n}, flows up to ${flowNo}`);
