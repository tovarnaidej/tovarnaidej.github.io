"""Design images for a design-qa run from the Flutter catalog renders (the reference of this project).

usage: python .design-qa/state/flutter_designs.py RUN_DIR

For every screen in .design-qa/flows.yaml: crop `<refDir>/test/out/<ref>.full.png` (2x) in
.flutter-ref to the widget plus its `pad` (the same crop compare.mjs / cropcmp.py use) and write
RUN_DIR/design/NNN.png. Where the pad reaches past the screen (a full-width widget) the strip gets
the screen's background (`bg`), as the twin's page. Render the references first
(tools/flutter-reference/README.md).
"""
import json
import sys
from pathlib import Path

import yaml
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
REF = ROOT / '.flutter-ref'
run = Path(sys.argv[1])
(run / 'design').mkdir(parents=True, exist_ok=True)
flows = yaml.safe_load((ROOT / '.design-qa' / 'flows.yaml').read_text(encoding='utf8'))
missing = []
for flow in flows['flows']:
    for s in flow['screens']:
        out = REF / s['refDir'] / 'test' / 'out'
        js, png = out / f"{s['ref']}.json", out / f"{s['ref']}.full.png"
        if not js.exists() or not png.exists():
            missing.append(s['ref'])
            continue
        j = json.loads(js.read_text(encoding='utf8'))
        p = j['pad']
        box = (int((j['x'] - p) * 2), int((j['y'] - p) * 2),
               int((j['x'] + j['w'] + p) * 2), int((j['y'] + j['h'] + p) * 2))
        im = Image.open(png).convert('RGB')
        # a full-width widget (x = 0) reaches past the screen edge with its pad: there is no screen
        # there, so that strip gets the catalog background the twin's page has too (flows.yaml `bg`)
        bg = tuple(int(s['bg'][i:i + 2], 16) for i in (1, 3, 5))
        tile = Image.new('RGB', (box[2] - box[0], box[3] - box[1]), bg)
        inner = (max(box[0], 0), max(box[1], 0), min(box[2], im.width), min(box[3], im.height))
        tile.paste(im.crop(inner), (inner[0] - box[0], inner[1] - box[1]))
        tile.save(run / 'design' / f"{s['n']:03d}.png")
print(json.dumps({'written': sum(len(f['screens']) for f in flows['flows']) - len(missing), 'missing': missing}))
