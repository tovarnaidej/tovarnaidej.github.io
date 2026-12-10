"""Design images for a design-qa run of the web widgets, from the Figma exports in .web-ref.

usage: python web/.design-qa/state/figma_designs.py RUN_DIR

For every screen in web/.design-qa/flows.yaml: the export named by `ref` (.web-ref/<ref>, made
with figma-bridge save_screenshots at 2x, clip: true, transparent background) flattened on the
screen's background (`bg`) with `pad` px around it, written to RUN_DIR/design/NNN.png. The capture
(capture_steps.py) shows the widget with the same pad on the same background. `refOutset`: the
export has that many px around the widget's box (a crop of the set for a stroke outside the box);
the pad is then that much smaller, so the widget is at (pad, pad) all the same.
"""
import json
import sys
from pathlib import Path

import yaml
from PIL import Image

QA = Path(__file__).resolve().parents[1]
REPO = QA.parents[1]
PAD = 16
SCALE = 2
run = Path(sys.argv[1])
(run / 'design').mkdir(parents=True, exist_ok=True)
flows = yaml.safe_load((QA / 'flows.yaml').read_text(encoding='utf8'))
missing, wrong = [], []
for flow in flows['flows']:
    for s in flow['screens']:
        png = REPO / '.web-ref' / s['ref']
        if not png.exists():
            missing.append(s['ref'])
            continue
        im = Image.open(png).convert('RGBA')
        outset = int(s.get('refOutset', 0))
        w, h = im.width // SCALE + 2 * (PAD - outset), im.height // SCALE + 2 * (PAD - outset)
        if (w, h) != (int(s['frameWidth']), int(s['frameHeight'])):
            wrong.append(f"{s['n']}: flows.yaml {s['frameWidth']}x{s['frameHeight']}, export + pad {w}x{h}")
        bg = tuple(int(s['bg'][i:i + 2], 16) for i in (1, 3, 5)) + (255,)
        tile = Image.new('RGBA', (w * SCALE, h * SCALE), bg)
        tile.alpha_composite(im, ((PAD - outset) * SCALE, (PAD - outset) * SCALE))
        tile.convert('RGB').save(run / 'design' / f"{s['n']:03d}.png")
total = sum(len(f['screens']) for f in flows['flows'])
print(json.dumps({'written': total - len(missing), 'missing': missing, 'sizeMismatch': wrong}, ensure_ascii=False))
