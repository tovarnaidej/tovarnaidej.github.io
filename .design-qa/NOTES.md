# Design QA notes

What the design-qa skill learned about this project. Read before every run; add to it after.

## Decisions

Answers to questions asked during setup and runs, with the date, so they are not asked again.

- 2026-12-02: reference = the Flutter catalog renders (`.flutter-ref`), not Figma. The user: "vizualno more
  biti kot na Flutterju"; Figma MCP declined for the mobile twins. Asked which images are the design:
  "Flutter izrisi" (not the design_data PNGs, not live Figma).
- 2026-12-02: scope = Privzeto of every Gradniki - mobile twin (Android) + the states from the designer's
  notes of 1. 12. (Vanesa). Web, Chrome only, 2x.

## Gotchas

Things that made screens hard to match, and what fixed them.

- Storybook must run from `D:\` (capital letter), see CLAUDE.md; a server started from `d:\` renders
  "importers[path] is not a function" for every story.
- 2026-12-08: the run of 2. 12. compared against a components clone left at 11. 11.: Koledar iOS
  Zapolnjeno (#036) matched 0.0 % with both sides missing the arrows the library had again since
  13. 11. setup.sh now stops unless components is at origin/main; fullpass.sh prints the reference
  revision. Check `.flutter-ref/components-rev.txt` before a run.
- 2026-12-08: no `uv` on this machine. The system Python has Playwright 1.52; with the
  auto-updated Chrome every second `page.screenshot` hung (Timeout 30000ms, same screens each
  time). Run qa.py / capture.py with a venv that has a current Playwright (1.65 worked):
  `python -m venv <scratch>/qa-venv && <scratch>/qa-venv/Scripts/python -m pip install playwright pyyaml pillow numpy`.
  Set `PYTHONUTF8=1` (cp1252 cannot read the Slovenian flows.yaml).
- Render the Flutter references before a run (tools/flutter-reference/README.md: setup.sh, all / man /
  interact / var tests, `IOS=1` for Koledar iOS) - the design images are crops of them.
- A centred story moves when the viewport changes: capture_steps.py sets the frame size first, then
  moves the widget to (16, 16).
