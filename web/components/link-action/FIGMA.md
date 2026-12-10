# Povezava z dejanjem: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Gumbi« (`3604:6669`).
- **Komponenta:** `FINAL / Link / Action`, component set `3604:9524`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/gumbi.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`).
- **Referenca za primerjavo:** `.web-ref/gumbi/link-action/ref.json` in `type-link-state-*.png`
  (ni v gitu).

V kodi (`link-action.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne
more izrisati ali Figma česa ne določa, je to v razdelkih »Prilagoditve« in »Predpostavke«.

## Variante (Type=Link × State)

| State | Node | Besedilo (barva) | Podčrtano | Obroba | Opacity |
|---|---|---|---|---|---|
| Default | `3604:9525` | `#3c7b94` Color/Text/Action | ne | – | 1 |
| Hover | `3604:9528` | `#174859` Color/Brand/Blue/700 | da | – | 1 |
| Focus | `3604:9531` | `#3c7b94` | ne | 2 px `#246bfd` Color/Border/Focus, OUTSIDE | 1 |
| Pressed | `3604:9534` | Color/Components/Layered/174859-100+000000-20 (`#174859` + 20 % črne, sploščeno `#123a47`) | da | – | 1 |
| Visited | `3604:9537` | `#1b4741` Color/Brand/Teal/700 | da | – | 1 |
| Disabled | `3604:9540` | `#949598` Color/Brand/Gray/500 | ne | – | 0,45 |

Type ima eno vrednost (Link).

## Postavitev

- Okvir 87 × 40: Auto Layout vodoravno, gap 8 (ena plast), poravnava MIN (začetek) / CENTER;
  širina AUTO (hug), višina FIXED 40; padding 0 / 4 / 0 / 4; radij 8 (viden le z obročem fokusa);
  brez polnila; `clipsContent` false.
- Plast »Label«: 4, 8,5, 79 × 23, WIDTH_AND_HEIGHT, poravnava LEFT / TOP, »Preberi več«.
- Učinkov (senc) izpis nima; primerjava pikslov zunaj besedila je 0.

## Tipografija (Label)

Republika Bold (700), 16, line-height AUTO (okvir 23), letter-spacing 0 %. Slog po vrednostih:
Components/Label/16–Auto/Bold (`--ms-type-label-16-auto-bold`); s podčrtajem
Components/Link/16–Auto/Bold · underline (ista pisava). Podčrtaj: položaj in debelina iz pisave
(Republika Bold, tabela post: underlinePosition −562, underlineThickness 102 od 2048 enot; pri 16 px
4,39 px pod osnovnico, 0,8 px), v izvozu vrstici 31–32 (1 px).

## Česar bridge ni vrnil

- Definicij lastnosti komponente (Type in State sta iz imen variant) in vezav besedilnih slogov.
- Učinkov: odsotnost senc potrjuje primerjava pikslov.

## Nedoslednosti v Figmi

- Dokumentacija strani (`3604:9302`, »Povezave in prenosi«) kaže povezave z ikono (zunanja povezava,
  puščica, prenos) in brez okvirja 40 px; set FINAL ikone nima. Velja set FINAL.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Obroč fokusa** (2 px OUTSIDE) je `outline` z `outline-offset: 0`: ne poveča mere, sledi radiju 8.
2. **Podčrtaj:** Chromium pri `text-underline-offset: auto` za to pisavo podčrtaj nariše 3 px višje
   kot Figma (izmerjeno: vrstici 28–29 proti 31–32). `text-underline-offset: 0.2744em` (562 / 2048) in
   `text-decoration-thickness: from-font` ga postavita točno v Figmine vrstice.
3. **Visited:** Figma: barva `#1b4741` in podčrtaj. Brskalnik na `:visited` dovoli le barve in alfo
   barve vzame iz neobiskanega stanja (prozoren podčrtaj ostane prozoren); `text-decoration` tam ne
   velja. Zato je podčrtaj na povezavi ves čas, v barvi podlage (`--ms-link-action-surface`,
   privzeto Color/Surface/Base `#ffffff`: ni viden), `:visited` pa mu da barvo besedila
   (`text-decoration-color` je med dovoljenimi lastnostmi). Hover in Pressed ga obarvata s
   `currentColor`. Na drugi podlagi kot beli stran nastavi `--ms-link-action-surface`, sicer je pod
   neobiskano povezavo viden bel podčrtaj. Skripta barve `:visited` ne more prebrati
   (`getComputedStyle` vrne neobiskano barvo), zato je barva v mapi pod `accept`; barvo in
   podčrtaj potrjujejo piksli izvoza.
4. **Barva Layered** (Pressed) je v tokenu sploščena (`#123a47`). `compare.mjs` od Figma polnila
   besedila bere le prvo plast (`#174859`), zato je barva v mapi pod `accept`.
5. **Širina besedila:** okvir Label je cela pika, zaokrožena navzgor (`calc-size(max-content,
   round(up, size + 0.01px, 1px))`).
6. **Višina** je `min-height: 40px` (Figma FIXED): prelomljeno besedilo jo poveča.
7. **Line-height AUTO v px** (token: Bold 16 → 23). Pri y 8,5 Chromium besedilo postavi na celo
   piko; robovi črnila do 0,5 px.

## Predpostavke (Figma jih ne določa)

- **Element:** vedno `<a href>`. Onemogočena povezava nima `href` (ni je mogoče izbrati), ima
  `role="link"` in `aria-disabled="true"`.
- **Fokus** je fokus s tipkovnico (`:focus-visible`).
- **Obiskana povezava ob lebdenju / pritisku** pokaže Hover / Pressed (vrstni red LVHA).
- **Dolgo besedilo** se prelomi, okvir zraste.
- **Zgodba »Obiskana«:** povezava vodi na stran, na kateri je (`href=""`), ki jo brskalnik ima v
  zgodovini; vsiliti `:visited` ni mogoče.

## Preverjanje

`compare.mjs` (Edge, 2×), `tools/web-figma/maps/link-action.json`: ALL MATCH (15 primerov, 5 KNOWN:
barva Layered v Pressed, barva Visited, ki je skripta ne more prebrati; Prilagoditve 3, 4). Zunaj besedil 0 pik; robovi
črnila do 0,5 px; podčrtaj v istih vrsticah kot v Figmi. `standalone.mjs`: ALL EQUAL (15).
`webcontrols.mjs` (zgodbe in Dokumentacija): brez STALE in NO EFFECT. Koraki `down:<sel>` (pritisk miške, pravi `:active`) potrebujejo vrstico v `compare.mjs` in `standalone.mjs` (glej poročilo agenta, 10. 12.).

Ni preverjeno: Firefox in Safari (WebKit).
