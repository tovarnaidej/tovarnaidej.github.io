"""How to reach each screen's state in the web Storybook, for the design-qa skill's scripts/capture.py.

Every screen is one web widget in one Figma variant (flows.yaml). All screens use one recipe:
load the story's iframe with the screen's args, run its steps (hover:, click:, keys:, wait:),
then show only that widget, at (pad, pad) of a viewport of the frame's size (widget + 2 x pad) on
the screen's background, which is what the design image is (state/figma_designs.py).

"Only that widget": everything that is not the screen's element or inside it is hidden
(visibility, so nothing moves). A part of a bigger widget (a checkbox of Filtri, the button of
Iskalnik) otherwise shows its neighbours in the pad around it, and the diff counts them.
A screen's `css` (flows.yaml) is added to the page: a state the window gives in a real page
(Glava: the mobile menu fills the window; Figma's phone frame is 602 px below the bar).
"""

PAD = 16


async def _steps(page, steps):
    for step in [s for s in (steps or '').split(' ;; ') if s]:
        kind, _, rest = step.partition(':')
        if kind == 'hover':
            await page.locator(rest).first.hover()
        elif kind == 'click':
            await page.locator(rest).first.click()
        elif kind == 'focus':
            # keyboard-like focus (focus-visible), not a click
            await page.locator(rest).first.focus()
        elif kind == 'key':
            await page.keyboard.press(rest)
        elif kind == 'down':
            # hover and hold the mouse button: :active
            await page.locator(rest).first.hover()
            await page.mouse.down()
        elif kind == 'keys':
            await page.keyboard.type(rest, delay=20)
        elif kind == 'wait':
            await page.wait_for_timeout(int(rest))
            continue
        else:
            raise ValueError(f'step not supported here: {step}')
        await page.wait_for_timeout(300)


async def _shot(page, ctx):
    s = ctx.screen
    url = f"/iframe.html?id={s['story']}&viewMode=story" + (f"&args={s['args']}" if s.get('args') else '')
    # a wide viewport while the story lays out, the frame's size only for the shot
    await page.set_viewport_size({'width': 1280, 'height': 1400})
    await page.goto(ctx.url(url), wait_until='networkidle')
    # the page's background, no caret (it blinks), and none of the showcase's own texts
    await page.add_style_tag(content=(
        f"html,body{{background:{s['bg']} !important}} input,textarea{{caret-color:transparent !important}}"
        " .sb-showcase__caption{visibility:hidden !important}"))
    if s.get('css'):
        await page.add_style_tag(content=s['css'])
    await page.evaluate('document.fonts.ready')
    el = page.locator(s['selector']).first
    await el.wait_for(timeout=10000)
    await page.wait_for_timeout(300)
    await _steps(page, s.get('steps'))
    # the frame's size, then the widget to (pad, pad); a hovered widget stays under the pointer
    r = await el.bounding_box()
    await page.evaluate(
        """([x, y, pad]) => {
          const root = document.getElementById('storybook-root');
          root.style.translate = `${pad - x}px ${pad - y}px`;
          document.documentElement.style.overflow = 'hidden';
          window.scrollTo(0, 0);
        }""",
        [r['x'], r['y'], PAD],
    )
    await page.set_viewport_size({'width': int(s['frameWidth']), 'height': int(s['frameHeight'])})
    await page.wait_for_timeout(100)
    # the smaller viewport can move the widget (captions of "Vse različice" wrap): measure again
    r2 = await el.bounding_box()
    await page.evaluate(
        """([dx, dy]) => {
          const root = document.getElementById('storybook-root');
          const [tx, ty] = (root.style.translate || '0px 0px').split(' ').map(parseFloat);
          root.style.translate = `${(tx || 0) + dx}px ${(ty || 0) + dy}px`;
        }""",
        [PAD - r2['x'], PAD - r2['y']],
    )
    steps = s.get('steps') or ''
    await el.evaluate("(e) => e.setAttribute('data-qa-root', '')")
    if 'hover:' in steps or 'down:' in steps:
        # inside the widget (a widget lower than 48 px: its middle)
        x, y = PAD + r['width'] / 2, PAD + max(r['height'] - 24, r['height'] / 2)
        await page.mouse.move(x, y)
        # the pointer must stay over the hovered element itself (Glava: a link of an open submenu)
        last = [t.partition(':')[2] for t in steps.split(' ;; ') if t.startswith(('hover:', 'down:'))][-1]
        target = page.locator(last).first
        if not await target.evaluate('(el, [x, y]) => el.contains(document.elementFromPoint(x, y))', [x, y]):
            await target.hover()
        # a hovered element beside the widget stays on the page (hidden, it would lose the pointer)
        await target.evaluate(
            """(t) => {
              const root = document.querySelector('[data-qa-root]');
              if (!root.contains(t) && !t.contains(root)) t.setAttribute('data-qa-keep', '');
            }""")
    # only the widget: the rest of the page is hidden (its own outline, shadow and children stay)
    await page.add_style_tag(content=(
        'body *:not([data-qa-root]):not([data-qa-root] *):not([data-qa-keep]):not([data-qa-keep] *)'
        '{visibility:hidden !important}'
        ' [data-qa-root],[data-qa-keep]{visibility:visible !important}'))
    await page.wait_for_timeout(200)


def _make(n):
    async def step(page, ctx):
        await _shot(page, ctx)
    step.__name__ = f's{n:03d}'
    return step


# one sNNN per screen in flows.yaml (all the same recipe); numbers are never reused
for _n in range(1, 2000):
    globals()[f's{_n:03d}'] = _make(_n)
