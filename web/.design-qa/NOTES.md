# Design QA notes (web widgets)

What the design-qa skill learned about the web widgets. Read before every run; add to it after.
The mobile widgets have their own setup and notes in `.design-qa/` at the repo root.

## Decisions

Answers to questions asked during setup and runs, with the date, so they are not asked again.

- 2026-12-10: the user wants `/design-qa` after every newly added web widget; after a fix of an
  existing widget only when asked.
- 2026-12-10: reference = Figma (file `JHOKN1rfU3ABUXTEPYbAj0`), read through figma-bridge, not the
  official Figma MCP (the user's choice; Starter plan call limit). The design images are the
  exports kept in `.web-ref/<widget>/` (2x, `clip: true`, transparent background), not live calls.
- 2026-12-10: the setup lives in `web/.design-qa/` (project `web` for qa.py) so that the mobile
  setup in `.design-qa/` stays as it is (not asked: the user wants the two Storybooks apart).
- 2026-12-10: scope per widget = every variant of its component set, in the story "Privzeto" (args)
  and in "Vse različice", the pseudo-states also for real (hover, focus with typing), and the
  widths Figma shows it at (my reading of the scope, not asked). Web, Chrome only, 2x.
- 2026-12-10: every run captures all screens (fast) and the report is republished to the same
  artifact (report.artifactUrl), which the user has made public.
- 2026-12-10: the form examples of a page (widths 672 / 342) are screens too; where the example is an
  older component than the FINAL set (Textarea, File upload), the screen is a design issue with a note.

## Gotchas

Things that made screens hard to match, and what fixed them.

- The web Storybook must be started from PowerShell with `cmd /c "cd /d D:\… && npm run
  storybook:web"`. From Git Bash (`cmd //c "cd /d D:\…"`) the server starts but every story shows
  "importers[path] is not a function".
- No `uv` on this machine: run qa.py / capture.py with a venv (`python -m venv <scratch>/qa-venv`,
  `pip install playwright pyyaml pillow numpy`; Playwright 1.65 worked) and `PYTHONUTF8=1`.
- The Figma exports of a component have a transparent background: `state/figma_designs.py`
  flattens them on white and adds the 16 px pad the capture has.
- A screen in "Vse različice" shows one widget of seven: `capture_steps.py` hides the captions of
  the showcase and moves that widget to (16, 16).
- URL args cannot carry "š" or "."; the story shows a variant's texts from `state:<name>` alone.
- Screens of a new widget: `node web/.design-qa/state/flows_from_map.mjs <map> "<Ime>" [extra.json]`
  (one screen per case of its tools/web-figma map; extra.json for the widths of the examples).
- A stroke OUTSIDE the variant's box (File upload, Hover): the design is the set export cropped with
  2 px around the variant (`*.outer.png`) and the screen has `refOutset: 2`.
- 2026-12-10: the outer crop (`flows_from_map.mjs --outer <px>`) only for strokes OUTSIDE the box.
  Where the set export has a shadow or a neighbouring variant within those pixels (Obvestila, Pas
  za piškotke, gumb Iskalnika), the crop brings them in and the screen gets worse: keep the
  clipped export there.
- 2026-12-10: "Vse različice" (Pregled pred oddajo) moved by up to 6 px when the viewport shrank to
  the frame: captions wrap. capture_steps.py measures the widget again after the resize.
- 2026-12-10: a screen of a PART of a bigger widget (a checkbox or the sort select of Filtri, the
  button of Iskalnik) showed its neighbours in the 16 px around it (the label beside the checkbox,
  the row below) and scored 1–3 %; the notes first blamed anti-aliasing. capture_steps.py now hides
  everything that is not the screen's element or inside it (visibility). Look at the sprite before
  writing "anti-aliasing".
- 2026-12-10: per-screen `css` in flows.yaml is added to the page: a state the window gives on a
  real page. Glava, mobile: the menu fills the window, Figma's phone frame gives it 602 px
  (`.ms-header{--ms-header-menu-min-height:602px}`).
- 2026-12-10: a widget drawn for a coloured surface (Gumb and Iskalnik with theme blue, the menu item
  of the blue strip of Glava) has `bg` = that colour: the design (transparent or cut out of the
  parent's export) and the capture then stand on the same surface. `flows_from_map.mjs` takes it
  from the map's `"surface"`.
- 2026-12-10: Noga strani, State=Focused: Figma puts the focus frame into the layout (content moves
  6 px, the footer grows 12 px) and shows two links focused at once. No page can be in that state:
  the screens are filed as design issues.
