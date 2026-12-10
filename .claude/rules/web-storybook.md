---
description: Gradniki (splet) v ločenem Storybooku — Figma je vir resnice, struktura, Koda, primerjava s Figmo
paths:
  - "web/**"
  - ".storybook-web/**"
  - "tools/web-figma/**"
  - "public/fonts/republika-web.css"
---

# Gradniki (splet): ločen Storybook, Figma je vir resnice

## Kaj je kje
- **Ločen Storybook**, nikoli pomešan z mobilnim: nastavitev `.storybook-web/`, lokalno
  `npm run storybook:web` (:6007), objava `https://tovarnaidej.github.io/web/` (isti repo in
  workflow; mobilni ostane v korenu). Vsaka pot v njem je relativna (podmapa `/web/`).
- **Gradniki se delajo na novo.** Stari spletni gradniki v `stories/` (WebButton, WebAction,
  WebHeader, Search, Obvestilo, Primeri, Configure.mdx) niso izhodišče in jih noben Storybook ne
  naloži.
- `web/components/<ime>/`: `<Ime>.jsx`, `<ime>.css`, `<Ime>.stories.js`, `FIGMA.md`, `assets/`.
- `web/tokens.css`: tokeni (`--ms-…`) z imeni Figma slogov; `web/storybook/`: ovoj zgodbe in
  prikaz »Vse različice« (samo Storybook).
- `public/fonts/republika-web.css`: Republika za spletne gradnike (Medium ima pripete metrike).
- `tools/web-figma/`: primerjava s Figmo (README); `.web-ref/`: Figma izvozi (ni v gitu).
- Skupno z mobilnim: `.storybook/docs-page.jsx` (stran Dokumentacija), `.storybook/story-fill.css`,
  `.storybook/manager-head.html` (prevodi, stranska vrstica), `.storybook/addons/code-panel-view.jsx`.
  Sprememba teh datotek velja za oba Storybooka: preveri oba.

## Figma
- Datoteka: `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy). Uporabnik
  pošlje povezavo do strani gradnika; stran ima lahko več component setov (Vnosna polja: Text
  field, Textarea, File upload, Review), vsak je svoj gradnik v Storybooku.
- Beri s **figma-bridge** (datoteka odprta v Figma desktopu, vtičnik zagnan; `list_files` jo mora
  pokazati). Uradni Figma MCP samo izjemoma (omejitev klicev). Če bridge datoteke ne vidi, se
  ustavi in povej; vrednosti ne ugibaj.
- Bridge ima enega lastnika (glavna seja); agenti berejo izvoze v `.web-ref/`.
- `get_document` vrne stran (shrani izpis v `.web-ref/<gradnik>/page.raw.txt`), `get_styles` sloge
  (`.web-ref/styles.raw.txt`), `save_screenshots` (2×, `clip: true`) slike variant.
  `node tools/web-figma/figref.mjs` iz tega naredi `ref.json`. `get_node` vrne enak povzetek kot
  `get_document`; `get_variable_defs` pada na časovni omejitvi.
- Bridge ne vrne učinkov (senc), definicij lastnosti komponent, vezav besedilnih slogov in
  skritih plasti. Sence preveri s primerjavo pikslov; kar manjka, zapiši v `FIGMA.md`.

## Pred kodo: `FIGMA.md`
Kontrolni seznam točnih vrednosti (`figma-implementation.md`): variante z node ID-ji, postavitev,
obrobe in barve po stanjih, tipografija vsake besedilne plasti, položaji, kar bridge ni vrnil,
prilagodljivosti brskalnika z izračunom, predpostavke. V CSS ni vrednosti, ki je ni na seznamu.

## CSS in tokeni
- BEM s predpono `ms-` (`.ms-text-field__control`); samo pravi `:hover` / `:focus` / `:active` in
  pravi `@media`. Nobenih pravil za prikaz v Storybooku, nobenih razredov za vsiljena stanja.
- Barve in pisave prek `var(--ms-…)` iz `web/tokens.css`. Token nosi ime Figma sloga
  (`Color/Text/Primary` → `--ms-color-text-primary`; besedilni slog → okrajšava `font`).
- **Line-height AUTO je v tokenu zapisan v px** (višina Figma okvira: Bold 14 → 20, Regular 16 → 19,
  Medium 16 → 16). Brskalnikov `normal` zaokroži vzpon in spust posebej (Bold 14: 21).
- **Republika Medium vedno z izrecno višino vrstice.** Datoteka pisave ima dve različni meri
  (hhea 750 / 250, win 1000 / 0): Windows besedilo nariše 0,25 em nižje kot Figma, `<input>` pa
  besedilo obreže na vzpon in spust pisave (spodnje zanke ali strešice). `republika-web.css` jo
  pripne na 108 % / 58 % (nič ni odrezano, osnovnica kot v Figmi). Regular in Bold tega ne rabita.
- **Nativni `<input>`** (Vnosno polje), ne prozoren input čez `span`:
  - polje je sam `<input>` z obrobo, radijem in paddingom; obroba je del mere (`border-box`), ob
    2 px obrobi se besedilo premakne za 1 px kot v Figmi;
  - brskalnik namig postavi na osnovnico vrednosti, Figma oba okvira centrira posebej: namig
    premakni s `transform: translateY(…)` na `::placeholder` (izračun v `text-field.css`). `top`
    Chromium tam zaokroži na celo piko, `padding` in `line-height` namiga ne premakneta;
  - kazalec je brskalnikov (`caret-color`), 1 px.
- **Okvir besedila po vsebini je v Figmi cela pika, zaokrožena navzgor** (69,0015 → 70). Kjer za
  takim besedilom stoji drug element, širino zaokroži s `calc-size(max-content, round(up, size +
  0.01px, 1px))`.
- Stanje, ki ga Figma ne določa (fokus na polju z napako), je predpostavka: zapiši jo v `FIGMA.md`
  in v zaključku.

## Zgodbe
- Naslov `Gradniki/<Ime>`; brez `component` v meta (kontrole so v vrstnem redu `argTypes`); vsak
  arg ima `type` (Storybook arg brez tipa izpusti iz URL-ja).
- **Vse različice** je prva: vse variante component seta v Figma vrstnem redu, `controls: { disable:
  true }`, `Showcase` / `ShowcaseItem` (`data-variant` = ime Figma variante).
- **Privzeto:** kontrole s slovenskimi oznakami; Figma lastnost je v `description`.
  - **Stanje** = Figma lastnost State, vse vrednosti v Figma vrstnem redu. Izbira pokaže vsebino te
    variante (vrednost, sporočilo): ob prvem izrisu in ob menjavi stanja se besedilo, ki je
    besedilo ene od variant, zamenja z besedilom nove; ročno vpisano besedilo ostane (`useArgs`).
    URL ne prenese šumnikov in pik, zato mora sveže nalaganje `state:filled` dati enako kot izbira.
  - Psevdo-stanja (Lebdenje, Fokus) vsili `StoryFrame force="hover|focus|active"`: Vite vtičnik
    (`.storybook-web/vite-web-css.js`) vsakemu selektorju s psevdo-razredom doda dvojčka
    `:is([data-force~="…"] *)`. Stanja, ki so lastnosti (Napaka, Onemogočeno), so props.
  - Vrednost izbire naj bo beseda, ne število (`width: 'mobile'`): število iz URL-ja ni več ena od
    možnosti.
  - Kontrola, ki v trenutnem stanju ne spremeni ničesar, je skrita z `if`; Storybook tak arg
    izpusti, zato zgodba zadnjo vrednost hrani sama (Namig ob vneseni vrednosti).
  - Tipkanje v gradnik zapiše v kontrolo (`useControlled` iz `stories/use-controlled.js` + `useArgs`).
- Vsaka zgodba riše v `StoryFrame` (`width` = širina iz Figme, `props` = lastnosti gradnika za
  zavihek React). Širinski `@media` v CSS gradnika v Storybooku postane `@container sb-view`
  (velja samo znotraj `StoryFrame`).
- Pravila za kontrole in stran Dokumentacija: `component-library.md`.

## Zavihek Koda (HTML | CSS | React)
- Vklopi ga `parameters.webCode = { component, css, defaults }` (`css` = `?raw` CSS gradnika,
  pri sestavljenem gradniku polje z odvisnostmi).
- HTML je izrisan DOM znotraj `[data-code-root]` (brez `data-*`); CSS je opomba o pisavi, `:root` s
  tokeni, ki jih gradnik uporablja, in neobdelan CSS; React je klic z lastnostmi, ki se razlikujejo
  od `defaults`.
- Po spremembi `.storybook-web/**` znova zaženi `npm run storybook:web`.

## Preverjanje (Storybook na :6007, zagnan iz `D:\`)
1. `node tools/web-figma/compare.mjs --map tools/web-figma/maps/<ime>.json`: vsaka varianta v
   Privzeto in v Vse različice, psevdo-stanja tudi s pravim `hover` / fokusom. Merilo: mere, obrobe,
   radiji, barve, slogi besedil enaki; robovi črnila besedil do 0,5 px; zunaj besedil 0 različnih
   pikslov. Odstopanje, ki ostane, gre v mapo pod `accept` z razlogom in v zaključek.
2. `node tools/web-figma/standalone.mjs --map …`: HTML in CSS iz zavihka Koda na prazni strani
   morata dati enak izris kot zgodba.
3. `PORT=6007 node tools/flutter-reference/webcontrols.mjs` in z `DOCS=1`: brez STALE / NO EFFECT;
   namerno prazna sprememba gre v `BY_DESIGN` z razlogom.
4. Robove besedil meri, ne ocenjuj: okvir črnila pove premalo (hinting podaljša črke za pol pike),
   osnovnico pokaže rob navpičnega stebla (`n`, `i`) na delček pike.
5. Po **vsakem na novo dodanem gradniku** zaženi `/design-qa`; ob popravkih obstoječega samo na
   izrecno zahtevo. Spletna nastavitev je ločena od mobilne (`.design-qa/` je mobilna).
6. Firefox in Safari: Playwrightova brskalnika nista nameščena; v zaključku povej, da nista
   preverjena.

## Commit in objava
- Commit na gradnik: `Add Gradniki/<Ime> (web) from Figma`. Brez `node_modules/`, `.web-ref/`,
  `.sb-cache-web/`, `storybook-static/`.
- Push objavi `/web/` javno: samo po potrditvi uporabnika.
