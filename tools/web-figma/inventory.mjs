// usage: node tools/web-figma/inventory.mjs <page dump> [...]
// The components of a Figma page (figma-bridge get_node on the page): every COMPONENT_SET and
// top-level COMPONENT with its variant properties (from the variant names), the size of each
// variant, and the instances it contains (by name: which other widgets it is built from).
import fs from 'fs';
for (const file of process.argv.slice(2)) {
  const page = JSON.parse(fs.readFileSync(file, 'utf8'));
  console.log(`\n### ${page.name} (${page.id})`);
  const top = page.children ?? [];
  for (const n of top) {
    if (n.type !== 'COMPONENT_SET' && n.type !== 'COMPONENT') {
      if (n.type === 'FRAME' || n.type === 'SECTION') console.log(`  ${n.type} ${n.id} [${n.name}] ${Math.round(n.bounds?.width)}x${Math.round(n.bounds?.height)}`);
      continue;
    }
    const variants = n.type === 'COMPONENT_SET' ? n.children.filter((c) => c.type === 'COMPONENT') : [n];
    const props = {};
    for (const v of variants) for (const part of v.name.split(',')) {
      const [k, val] = part.split('=').map((x) => x?.trim());
      if (val !== undefined) (props[k] ??= new Set()).add(val);
    }
    const sizes = [...new Set(variants.map((v) => `${Math.round(v.bounds.width)}x${Math.round(v.bounds.height)}`))];
    const inst = new Map();
    const walk = (x) => { for (const c of x.children ?? []) { if (c.type === 'INSTANCE') inst.set(c.name, (inst.get(c.name) ?? 0) + 1); walk(c); } };
    walk(n);
    console.log(`  ${n.type === 'COMPONENT_SET' ? 'SET' : 'COMP'} ${n.id} [${n.name}] ${variants.length} variants, sizes ${sizes.slice(0, 6).join(' ')}${sizes.length > 6 ? ' …' : ''}`);
    for (const [k, vals] of Object.entries(props)) console.log(`      ${k}: ${[...vals].join(' | ')}`);
    if (inst.size) console.log(`      instances: ${[...inst.entries()].map(([k, c]) => `${k}${c > 1 ? ` ×${c}` : ''}`).join(', ')}`);
  }
}
