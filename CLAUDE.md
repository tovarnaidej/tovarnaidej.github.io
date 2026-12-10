# mslovenija_web — navodila za Claude Code

Dva ločena Storybooka (React 19 + Vite, Storybook 10) knjižnice gradnikov mSlovenija:
mobilni na https://tovarnaidej.github.io/ in spletni na https://tovarnaidej.github.io/web/.

- `Gradniki - mobile/…` — React dvojčki mobilnih gradnikov iz `d:\projekti_tovarna\components`
  (Flutter / Android / iOS), z zavihkom **Koda** za vse tri platforme. Vir resnice je mobilna knjižnica.
  Nastavitev `.storybook/`, zgodbe `stories/Mobile*.stories.js`.
- `Gradniki/…` — spletni gradniki, narejeni na novo iz Figme (vir resnice), z zavihkom **Koda**
  (HTML, CSS, React). Nastavitev `.storybook-web/`, gradniki `web/components/<ime>/`, tokeni
  `web/tokens.css`. Storybooka sta ločena: nobeden ne naloži zgodb drugega.
- Stari spletni gradniki v `stories/` (WebButton, WebAction, WebHeader, Search, Obvestilo, Header,
  Page, Configure.mdx, `*.figma.ts`) so neuporabljeni: niso izhodišče in jih noben Storybook ne naloži.

## Ukazi
- `npm run storybook` — mobilni Storybook na :6006; `npm run storybook:web` — spletni na :6007.
- `npm run build-storybook:all` — statični build obeh: mobilni v `storybook-static/`, spletni v
  `storybook-static/web/` (`build-storybook` in `build-storybook:web` posamezno; mobilni build
  izprazni mapo, zato je prvi). Tako ju objavi tudi workflow.
- Storybook (dev in build) lokalno zaženi iz mape z veliko črko pogona, iz PowerShella:
  `cmd /c "cd /d D:\projekti_tovarna\mslovenija_web && npm run storybook:web"`. Pri `d:\` (tudi iz
  Git Bash, kjer `cd /d` ne prime) `builder-vite` (pathe) zapiše absolutne poti zgodb in nobena
  zgodba se ne naloži (`importFn`: "… is not a function"). Objava (GitHub Actions, Linux) tega ne pozna.

## Pravila
Pravila so v `.claude/rules/` (prej `.cursor/rules/`):
- `component-library.md`, `figma-implementation.md` — veljajo vedno
- `react.md` — `**/*.{js,jsx,ts,tsx}`
- `silverstripe.md` — `**/*.{ss,php}`
- `mobile-storybook.md` — `stories/**`, `.storybook/**` (mobilni gradniki, SOT, Koda)
- `web-storybook.md` — `web/**`, `.storybook-web/**`, `tools/web-figma/**` (spletni gradniki, Figma, Koda)

Pri mobilnih gradnikih ima `mobile-storybook.md` prednost pred splošnim pravilom "Figma je vir resnice".
`.storybook/docs-page.jsx`, `story-fill.css`, `manager-head.html` in `addons/code-panel-view.jsx`
rabita oba Storybooka: po spremembi preveri oba.

## Opombe
- Figma: za spletne gradnike figma-bridge (datoteka odprta v Figma desktopu, vtičnik zagnan); sicer
  Figma MCP (`get_design_context`, `get_screenshot`). Če ni povezan, to povej in ne ugibaj vrednosti.
- Zgodovina Cursor chatov in planov je v `.ai-history/cursor/` (ni v gitu).
- `tools/flutter-reference/` — izris Flutter kataloga in številčna primerjava z mobilnimi dvojčki (glej README).
- `tools/web-figma/` — primerjava spletnih gradnikov s Figmo in preverjanje kopirane kode (glej README).
- Push na `main` objavi oba Storybooka; `/web/` je javen, zato push spletnih sprememb samo po potrditvi.
- `docs/mobile-rules-export/` — kopija pravil za mobilne projekte (ni pravilo tega projekta).
- `node_modules/` je (zgodovinsko) v gitu — teh sprememb ne commitaj.
