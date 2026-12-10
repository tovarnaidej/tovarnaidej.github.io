# web-figma

Checks of the web widgets (web/components, the web Storybook on :6007) against Figma:
- `compare.mjs`: a rendered widget against its Figma reference, numerically and by pixels;
- `standalone.mjs`: the code of the Koda tab, outside Storybook, against the story;
- `figref.mjs`: the reference (`ref.json`) from the figma-bridge dumps;
- `instref.mjs`: the reference of a look Figma has only as an overridden instance inside another
  component (see below);
- `outline.mjs`: a compact outline of a node of the page dump with the values that matter
  (`node tools/web-figma/outline.mjs <page dump> <styles dump> <node id> [depth]`).

## compare.mjs

```
node tools/web-figma/compare.mjs --map tools/web-figma/maps/<widget>.json [--case <name> ...] [--out <dir>] [--verbose]
```

Exit code 1 when anything differs. Output: one `DIFF <case> <layer> <property>: figma X web Y` line per
failed check, `UNMAPPED <case> <layer>` for Figma layers with neither a mapping nor an `ignore`, an
`OK` line per clean case, and a final `ALL MATCH (n cases)` or `<k> DIFFERENCES`. `--verbose` prints
every check with its numbers (and the computed line-height of AUTO texts). Node, Windows, Edge via
Playwright (`channel: 'msedge'`, `--disable-lcd-text`, `deviceScaleFactor = ref.scale`); no other dependency.

## Map file
```json
{
  "ref": ".web-ref/vnosno-polje/ref.json",          // relative to the repo root
  "story": "gradniki-vnosno-polje--default",         // URL = http://localhost:${PORT||6007}/iframe.html?id=<story>&viewMode=story&args=<args>
  "url": null,                                       // OR a URL (http, file:///, or a path relative to the map file); `args` is then ignored
  "root": ".text-field",                             // element = the variant frame, origin of all coordinates
  "nodes": { "Control/Value": ".text-field__input",  // Figma layer path -> CSS selector, or
             "Label": { "selector": ".x", "box": false },     // box:false skips the x/y/w/h check
             "Zone": { "selector": ".y", "skip": ["border"] } },   // skip: background | border | radius (drawn another way; pixels still cover it)
  "ignore": ["Control/Typo"],                        // layers knowingly not compared (also left out of the pixel count)
  "accept": [ { "node": "Control/Value", "prop": "ink bottom", "max": 1, "reason": "…" } ],   // known deviations
  "css": ["web/components/text-field/text-field.css"],   // standalone.mjs: the widget CSS of the Koda tab
  "cases": [ { "name": "focus", "variant": "State=Focus", "args": "state:focus",
               "steps": [], "standalone": ["focus:.text-field__input"] } ]
}
```
A case may override `story`, `url`, `root`, `nodes` (merged over the top-level ones), `ignore`,
`accept` and `frame`. `"frame": true` (map or case): the Figma variant is a frame of fixed size with
the widget at its top left and nothing below it (Drobtinice: 48 / 80 high for 22 px of content); the
screenshot is the frame's area from the root's origin and the root's size is only printed. Node selectors are looked up inside the root, so a case can point at one variant of a
page that shows several (`"root": "[data-variant='State=Error'] .ms-text-field"` in "Vse
različice"); `standalone.mjs` drops the leading `[data-…=…]` wrappers of such a root, since the
Koda tab has the widget alone. A mapped layer that the case's variant does not have is skipped. `accept`: a failing
check of that layer whose name starts with `prop` (and, with `max`, is no further off than that)
is printed as `KNOWN` with its reason and not counted; keep the list short and say each entry in
the widget's FIGMA.md. Steps: `click:<sel>`, `hover:<sel>`, `down:<sel>` (hover and
hold the mouse button: `:active`), `focus:<sel>`, `type:<sel>=<text>`, `key:<Key>`, `wait:<ms>`. The page is opened at 1280x900, then the tool waits
for network idle, `document.fonts.ready` and the root, runs the steps, and measures.

## Checks
- Root width/height vs the variant (0.5 CSS px). Every mapped layer: box x/y/w/h relative to the
  root (0.5 px; the width of a hug text box, `autoResize: WIDTH_AND_HEIGHT`, matches when the web
  width is within 1 px below Figma's: Figma sizes such a box in whole px, rounded up); effective opacity (product from the element up to the root vs the Figma opacities up
  to the variant, 0.01).
- Non-text layers (not LINE): `background-color` vs `fills[0]` (none = transparent), exact. Stroke
  with `strokeAlign: INSIDE`: all four border widths = `strokeWeight`, colour exact; no stroke: all
  border widths must be 0. `border-radius` of all four corners vs `radius` (default 0).
- Text layers: text equals `characters` (`<input>`: value, else placeholder; otherwise reported and
  the ink check skipped); font-family (first), weight, size, colour (exact), letter-spacing
  (PERCENT of size or PIXELS; `normal` = 0), line-height for `PIXELS` (AUTO is information only).
  Placeholder text is read from `::placeholder`.
- Ink box of each text: region = the Figma text box grown 0.4 x font size above and below and 2 px
  left and right, clipped to the variant. In both PNGs (flattened on white, at `ref.scale`) the ink is
  the set of pixels at least half way from the region's most frequent colour to its most distant
  colour. The four edges are compared in CSS px (0.5).
- Pixels: screenshot of the root vs the Figma PNG flattened on white. Reported: size, number and share
  of pixels with a channel-sum difference above 60. Failing: size differs, or any differing pixel
  OUTSIDE the grown text regions (shapes must match; text is rasterised differently).

## standalone.mjs
```
node tools/web-figma/standalone.mjs --map tools/web-figma/maps/<widget>.json [--case <name> ...] [--out <dir>]
```
What a user copies from the Koda tab must render outside Storybook as the story does. Per case: the
markup of the story's `[data-code-root]` (as the HTML tab shows it) and the CSS tab's text (built
by the panel's own builder from the map's `css` files and `web/tokens.css`) go on an otherwise
empty page of the same width, with `fonts/republika-web.css`; the screenshot of the widget there
must equal the story's (0 px above the same threshold). On that page the case's `standalone` steps
run instead of its `steps` (the copied markup already has what the steps typed). For a state the
story forces (`StoryFrame force`, Storybook only) they reach it for real (`hover:`, `focus:`), so
the check also covers the forced twins the Storybook CSS plugin adds. Output: `OK` / `DIFF` per
case, `ALL EQUAL (n cases)`, and `<out>/<case>.standalone.html|png`.

## Outputs
`<out>/<case>.figma.png`, `.web.png`, `.diff.png` (differing pixels on a faded copy of the web
image: red outside the text regions, orange inside). Default `<dir of ref.json>/out/`.

## Where ref.json comes from
`figref.mjs` converts one component set from the figma-bridge dumps:
```
node tools/web-figma/figref.mjs <page.json> <styles.json> <component set id> <ref.json> <widget> [png prefix]
```
`page.json` = `get_document` of the Figma page, `styles.json` = `get_styles`. The variant PNGs are
exported with `save_screenshots` at 2x with `clip: true` (transparent background) into the folder of
`ref.json`, named `<prefix><variant name as a slug>.png` (`State=Default` -> `state-default.png`).

A look that Figma has only as an overridden instance inside another component (Gumb and Iskalnik on
the blue header) gets its reference from the parent's `ref.json` and export:
```
node tools/web-figma/instref.mjs <parent ref.json> "<variant>" "<path of the instance>" <out ref.json> <widget> "<new variant name>"
```
The instance's layers come out in its own coordinates and its picture is cut out of the parent's
export, with the parent's fill behind it. The map then names that fill as `"surface": "#3c7b94"`
(map or case): `standalone.mjs` puts it behind the copied code, design QA behind the screen
(`flows_from_map.mjs` writes it as `bg`); the story shows the widget on the same colour
(`StoryFrame surface`).

## Test
`test/fixture.html` reproduces `State=Default` and `State=Error` of the text field from the numbers
of `ref.json` (no Storybook): `node tools/web-figma/compare.mjs --map tools/web-figma/test/fixture.map.json`.
It ends with `ALL MATCH (2 cases, 2 KNOWN)`: the fixture's one known deviation (`accept`) is the
bottom edge of the Regular 16 text. `fixture.broken.*` has a deliberate 1 px and a colour error the
tool must report (8 differences).
