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
