# Gumb: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Gumbi« (`3604:6669`).
- **Komponente:** štirje component seti, en gradnik (lastnost `hierarchy`):
  `FINAL / Button / Primary` `3604:9241`, `FINAL / Button / Secondary` `3604:9341`,
  `FINAL / Button / Outline` `3604:9402`, `FINAL / Button / Text` `3604:9463`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/gumbi.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`).
- **Referenca za primerjavo:** `.web-ref/gumbi/<primary|secondary|outline|text>/ref.json` in
  `size-*-state-*.png` (ni v gitu).

V kodi (`button.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali Figma česa ne določa, je to v razdelkih »Prilagoditve« in »Predpostavke«.

## Variante

Vsak set ima Size (Small, Medium, Large) × State (Default, Hover, Focus, Pressed, Disabled), 15
variant. Node ID-ji (Small / Medium / Large, v vrstnem redu Default, Hover, Focus, Pressed,
Disabled):

| Set | Small | Medium | Large |
|---|---|---|---|
| Primary | `3604:9242`, `9246`, `9250`, `9254`, `9258` | `3604:9262`, `9266`, `9270`, `9274`, `9278` | `3604:9282`, `9286`, `9290`, `9294`, `9298` |
| Secondary | `3604:9342`, `9346`, `9350`, `9354`, `9358` | `3604:9362`, `9366`, `9370`, `9374`, `9378` | `3604:9382`, `9386`, `9390`, `9394`, `9398` |
| Outline | `3604:9403`, `9407`, `9411`, `9415`, `9419` | `3604:9423`, `9427`, `9431`, `9435`, `9439` | `3604:9443`, `9447`, `9451`, `9455`, `9459` |
| Text | `3604:9464`, `9468`, `9472`, `9476`, `9480` | `3604:9484`, `9488`, `9492`, `9496`, `9500` | `3604:9504`, `9508`, `9512`, `9516`, `9520` |

## Postavitev (vsi seti enako)

| Size | Mera (»Nadaljuj«) | Padding (T / R / B / L) | Label (x, y, w × h) |
|---|---|---|---|
| Small | 85 × 40 | 0 / 16 / 0 / 16 | 16, 10, 53 × 20 |
| Medium | 101 × 48 | 0 / 20 / 0 / 20 | 20, 12.5, 61 × 23 |
| Large | 116 × 56 | 0 / 24 / 0 / 24 | 24, 15, 68 × 26 |

- Auto Layout vodoravno, gap 8 (ena plast, brez učinka), poravnava CENTER / CENTER; širina AUTO
  (hug), višina FIXED; radij 8; `clipsContent` false.
- Edina plast je besedilo »Label« (WIDTH_AND_HEIGHT, poravnava LEFT / TOP). Ikone v teh setih ni.
- Učinkov (senc) izpis nima; primerjava pikslov zunaj besedila je 0.

## Barve po stanjih

Obroba je povsod OUTSIDE (izven mere). Disabled: celotna varianta opacity 0,45, sicer kot Default.

| Set | State | Polnilo | Obroba | Besedilo |
|---|---|---|---|---|
| Primary | Default | `#3c7b94` Color/Action/Primary | – | `#ffffff` Color/Text/On primary |
| | Hover | `#174859` Color/Brand/Blue/700 | – | `#ffffff` |
| | Focus | `#3c7b94` | 3 px `#5a9b91` Color/Brand/Teal/300 | `#ffffff` |
| | Pressed | `#174859` + `#000000` 20 % (Color/Components/Layered/174859-100+000000-20, sploščeno `#123a47`) | – | `#ffffff` |
| Secondary | Default | `#447972` Color/Action/Secondary (Small: Color/Brand/Teal/500, ista barva) | – | `#ffffff` |
| | Hover | `#1b4741` Color/Brand/Teal/700 | – | `#ffffff` |
| | Focus | `#447972` | 3 px `#174859` Color/Brand/Blue/700 | `#ffffff` |
| | Pressed | Color/Components/Layered/447972-100+000000-20 (`#36615b`) | – | `#ffffff` |
| Outline | Default | `#ffffff` Color/Surface/Base | 1 px `#3c7b94` Color/Border/Primary | `#3c7b94` Color/Text/Action |
| | Hover | `#f7f8fa` Color/Components/Neutral/F7F8FA / Variant 2 | 1 px `#174859` | `#174859` Color/Brand/Blue/700 |
| | Focus | `#ffffff` | 3 px `#174859` | `#3c7b94` |
| | Pressed | `#f7f8fa` | 1 px Color/Components/Layered/3C7B94-100+000000-20 (`#306276`) | `#3c7b94` |
| Text | Default | – | – | `#3c7b94` Color/Text/Action |
| | Hover | – | – | `#174859` |
| | Focus | – | 2 px `#246bfd` Color/Border/Focus | `#3c7b94` |
| | Pressed | – | – | `#3c7b94` (enako kot Default) |

## Tipografija (plast Label, »Nadaljuj«)

| Size | Pisava | Velikost | Line-height | Letter-spacing | Figma slog (po vrednostih) | Token |
|---|---|---|---|---|---|---|
| Small | Republika Bold (700) | 14 | AUTO (okvir 20) | 0 % | Components/Label/14–Auto/Bold | `--ms-type-label-14-auto-bold` |
| Medium | Republika Bold (700) | 16 | AUTO (okvir 23) | 0 % | Components/Label/16–Auto/Bold | `--ms-type-label-16-auto-bold` |
| Large | Republika Bold (700) | 18 | AUTO (okvir 26) | 0 % | Components/Title/18–Auto/Bold | `--ms-type-title-18-auto-bold` |

Dekoracija NONE. Izjema: Primary / Medium / Disabled (glej Nedoslednosti 1).

## Česar bridge ni vrnil

- **Definicij lastnosti komponente** (znani sta Size in State iz imen variant) in vezav besedilnih
  slogov: slog je določen po ujemanju vrednosti s slogi datoteke.
- **Učinkov:** odsotnost senc potrjuje primerjava pikslov.

## Nedoslednosti v Figmi

1. **Primary / Medium / Disabled** (`3604:9278`) ima besedilo Republika **Medium** 16 (okvir 59 × 16
   pri 20, 16), zato je gumb širok 99 namesto 101. Vse ostale Medium variante vseh štirih setov
   imajo Bold 16 (61 × 23). Gumb bi ob onemogočanju spremenil širino in debelino črk. Gradnik
   uporabi Bold 16 kot ostale variante; v mapah primerjave je ta razlika pod `accept`.
2. **Text / Pressed** je enak Default (brez polnila, besedilo `#3c7b94`); pritisk nima videza.
   Gradnik sledi Figmi (pritisnjen gumb je tudi pod kazalcem: barva se vrne na Default).
3. **Secondary / Small / Default** ima polnilo vezano na Color/Brand/Teal/500, ostale variante na
   Color/Action/Secondary (obe `#447972`). Gradnik povsod uporabi Color/Action/Secondary.
4. **Dokumentacija strani** (`3604:9302`, »Mobilna uporaba«) kaže gumbe s puščico in Secondary brez
   polnila (temno besedilo): starejši primerki. Velja set FINAL (brez ikone, Secondary s polnilom).

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Obroba OUTSIDE** je `outline` z `outline-offset: 0` (ne poveča mere, sledi radiju: zunanji
   radij 8 + debelina, kot v Figmi). Outline 1 px nosi stalno obrobo Outline seta, fokus jo zamenja
   s 3 px (Outline, Primary, Secondary) ali 2 px (Text).
2. **Šiv v vogalih:** Figma zgladi rob polnila v obrobo; brskalnik polnilo in outline zgladi vsakega
   posebej proti ozadju, zato je v zaobljenih vogalih med njima svetel šiv (izmerjeno: 48–68 pik
   zunaj besedila pri fokusu). Pod obrobo leži 1 px polnila (`box-shadow: 0 0 0 1px` v barvi
   polnila, nariše se pod outline): Outline vedno, ostali ob fokusu. Po popravku 0 pik.
3. **Barve stanj so lokalne spremenljivke** (`--ms-button-fill`, `--ms-button-stroke`, samo v tej
   datoteki), da senca iz 2 sledi polnilu stanja.
4. **Line-height AUTO v px** (tokeni): Bold 14 → 20, Bold 16 → 23, Bold 18 → 26. Premik črk ni
   potreben. Medium (Bold 16, y 12,5): Chromium besedilo postavi na celo piko (12,5 → 13), robovi
   stebla `N` so 0,44 px niže kot v Figmi (zgoraj 19,50 proti 19,06); premik −0,5 px da −0,56 px
   (črke skočijo za celo piko), zato ga ni. Small in Large: 0,00 / −0,12 px.
5. **Širina besedila:** okvir Label je v Figmi cela pika, zaokrožena navzgor; `width:
   calc-size(max-content, round(up, size + 0.01px, 1px))`. Besedilo je v okvirju levo (Figma LEFT):
   sredinsko bi stalo pol zaokrožitve bolj desno (izmerjeno +0,44 px pri Medium).
6. **Višina** je `min-height` (Figma FIXED 40 / 48 / 56): enovrstično besedilo da točno to višino,
   prelomljeno (Predpostavke) jo poveča.
7. **Barve Layered** (polnilo z 20 % črne) so v tokenih sploščene (`#123a47`, `#36615b`, `#306276`).
8. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.

## Modra tema (`theme="blue"`): primerek v glavi, ne varianta setov

Seti Gumbi nimajo gumba za modro podlago. Figma ga ima samo kot primerek `Button / Primary` v glavi
(stran Glava, `FINAL / Header / Desktop / Inline`, Theme=Blue, `5189:175`; enako v Dropdown in Mobile)
s preglasitvama:

| | Privzeti primarni gumb | Primerek v glavi, Theme=Blue |
|---|---|---|
| Polnilo | `#3c7b94` Color/Action/Primary | `#ffffff` Color/Surface/Base |
| Oznaka | `#ffffff` Color/Text/On primary | `#162033` Color/Components/Blue/162033 |
| Ostalo | 141 × 48, radij 8, padding 0 / 20, oznaka Bold 16 / Auto (»Primer gumba« 101 × 23) | enako |

- Podlaga pod gumbom je `#3c7b94` (polnilo glave, Color/Action/Primary).
- Figma riše samo Medium, State=Default. **Predpostavke:** pod kazalcem in ob pritisku gumb ostane
  enak (bel); obroč fokusa je 3 px kot pri Primary, v barvi oznake `#162033`; Onemogočeno je
  prosojnost 45 % kot drugod; velikosti Small in Large uporabita isti barvi.
- Hierarhije Secondary, Outline in Text modre teme v Figmi nimajo: `theme="blue"` jih ne spremeni.
- Referenca za primerjavo je izrez primerka iz izvoza glave (`tools/web-figma/instref.mjs`,
  `.web-ref/gumbi/primary-blue/`), mapa `tools/web-figma/maps/button-primary-blue.json`.

## Predpostavke (Figma jih ne določa)

- **Element:** `<button type="button">`; z `href` `<a>` z enakim videzom (onemogočena povezava nima
  `href`, ima `role="link"` in `aria-disabled="true"`).
- **Fokus** je fokus s tipkovnico (`:focus-visible`); klik z miško obroča ne pokaže.
- **Lebdenje in fokus hkrati:** barve Hover in obroč Focus.
- **Onemogočen gumb** nima Hover in Pressed; kazalec je puščica.
- **Polna širina** (`fullWidth`): dokumentacija strani (»Fill container na mobilnih obrazcih«);
  besedilo ostane na sredini.
- **Dolgo besedilo** se prelomi znotraj širine stolpca (vrstice levo poravnane kot Figma LEFT), gumb
  zraste v višino; brez prereza.
- **Stanje nalaganja** (dokumentacija: »loading ohrani širino«) v setu FINAL ni, zato ga gradnik
  nima.

## Preverjanje

`compare.mjs` (Edge, 2×), mape `tools/web-figma/maps/button-primary|secondary|outline|text.json`, po
39 primerov (15 variant v Privzeto in v Vse različice, Lebdenje / Fokus / Pritisnjen tudi zares:
`hover`, `Tab`, `down`): Primary ALL MATCH (39, 20 KNOWN: samo Medium / Disabled, Nedoslednosti 1),
Secondary, Outline, Text ALL MATCH (39) brez `accept`. Zunaj besedil 0 pik; robovi črnila do 0,5 px.
`standalone.mjs`: ALL EQUAL (4 × 39). `webcontrols.mjs` (zgodbe in Dokumentacija): brez STALE in
NO EFFECT. Koraki `down:<sel>` (pritisk miške, pravi `:active`) potrebujejo vrstico v `compare.mjs` in `standalone.mjs` (glej poročilo agenta, 10. 12.).

Ni preverjeno: Firefox in Safari (WebKit).
