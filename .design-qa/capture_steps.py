"""How to reach each screen's state in Storybook, for the design-qa skill's scripts/capture.py.

Every screen is a Gradniki - mobile twin compared with the Flutter catalog render of the same case
(flows.yaml `ref`). All screens use one recipe, the one tools/flutter-reference/compare.mjs uses:
load the story's iframe with the case's args, give the page the catalog's background, run the
case's steps (compare.mjs syntax: click:, click?:, key:, keys:, wait:), then move the widget to
(pad, pad) so the viewport (frameWidth x frameHeight = widget + 2 x pad) shows the same crop as
the design image (.design-qa/state/flutter_designs.py).

The browser's clock is set to the day the reference was rendered: the catalog's calendars open on
today and mark it, so a capture after midnight showed 9 selected against the reference's 8.
"""
from datetime import datetime
from pathlib import Path

PAD = 16
REF = Path(__file__).resolve().parents[1] / '.flutter-ref'


def _ref_day(s):
    """Noon of the day the screen's Flutter reference was rendered (its file time)."""
    png = REF / s['refDir'] / 'test' / 'out' / f"{s['ref']}.full.png"
    return datetime.fromtimestamp(png.stat().st_mtime).replace(hour=12, minute=0, second=0, microsecond=0)


async def _click(page, spec):
    sel, _, frac = spec.partition('@')
    el = page.locator(sel).first
    await el.wait_for(timeout=10000)
    r = await el.bounding_box()
    fx, fy = (float(v) for v in frac.split(',')) if frac else (0.5, 0.5)
    await page.mouse.click(r['x'] + r['width'] * fx, r['y'] + r['height'] * fy)


async def _steps(page, steps):
    for step in [s for s in (steps or '').split(' ;; ') if s]:
        kind, _, rest = step.partition(':')
        if kind == 'click':
            await _click(page, rest)
        elif kind == 'click?':
            if await page.locator(rest.split('@')[0]).count():
                await _click(page, rest)
        elif kind == 'key':
            await page.keyboard.press(rest)
        elif kind == 'keys':
            await page.keyboard.type(rest, delay=20)
        elif kind == 'wait':
            await page.wait_for_timeout(int(rest))
            continue
        else:
            raise ValueError(f'step not supported here: {step}')
        await page.wait_for_timeout(400)


async def _shot(page, ctx):
    s = ctx.screen
    url = f"/iframe.html?id={s['story']}&viewMode=story" + (f"&args={s['args']}" if s.get('args') else '')
    # a wide viewport while the story lays out (Privzeto has the catalog's 361 width), the frame's
    # size only for the shot
    await page.set_viewport_size({'width': 1000, 'height': max(900, int(s['frameHeight']) + 100)})
    await page.clock.set_fixed_time(_ref_day(s))
    await page.goto(ctx.url(url), wait_until='networkidle')
    await page.add_style_tag(content=(
        f"#storybook-root{{margin:48px !important}} html,body{{background:{s['bg']} !important;overflow:hidden !important}}"
        " input,textarea{caret-color:transparent !important}"))
    await page.evaluate('document.fonts.ready')
    await page.wait_for_timeout(300)
    await _steps(page, s.get('steps'))
    el = page.locator(s['selector']).first
    await el.wait_for(timeout=10000)
    # Keep the widget's own size in the small viewport (a label would wrap: Preklopnik). A dialog
    # (fixed layer): its barrier gets the design's background, which already is the catalog's
    # barrier over the page, and the page behind it is hidden.
    await el.evaluate(
        """(root, bg) => {
          const r = root.getBoundingClientRect();
          Object.assign(root.style, { boxSizing: 'border-box', width: `${r.width}px`, minWidth: `${r.width}px`,
            maxWidth: 'none', flexShrink: '0' });
          for (let a = root; a; a = a.parentElement) {
            if (getComputedStyle(a).position === 'fixed') {
              a.style.setProperty('background', bg, 'important');
              a.style.setProperty('animation', 'none', 'important');
              document.getElementById('storybook-root').style.visibility = 'hidden';
              break;
            }
          }
        }""",
        s['bg'],
    )
    # the frame's size first (a centred story moves with the viewport), then the widget to (pad, pad)
    await page.set_viewport_size({'width': int(s['frameWidth']), 'height': int(s['frameHeight'])})
    await page.wait_for_timeout(200)
    await el.evaluate(
        """(root, pad) => {
          window.scrollTo(0, 0);
          let fixed = false;
          for (let a = root; a; a = a.parentElement) if (getComputedStyle(a).position === 'fixed') fixed = true;
          const target = fixed ? root : document.getElementById('storybook-root');
          const r = root.getBoundingClientRect();
          const [tx, ty] = (target.style.translate || '0px 0px').split(' ').map(parseFloat);
          target.style.translate = `${(tx || 0) + pad - r.x}px ${(ty || 0) + pad - r.y}px`;
        }""",
        PAD,
    )
    await page.wait_for_timeout(200)


def _make(n):
    async def step(page, ctx):
        await _shot(page, ctx)
    step.__name__ = f's{n:03d}'
    return step


# one sNNN per screen in flows.yaml (all the same recipe)
for _n in range(1, 61):
    globals()[f's{_n:03d}'] = _make(_n)
