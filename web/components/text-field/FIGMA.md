# Vnosno polje: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Vnosna polja« `3604:6668`.
- **Komponenta:** `FINAL / Form / Text field`, component set `3604:8978`.
- **Prebrano:** 10. 12. 2026 s figma-bridge (`get_document`, `get_styles`, `save_screenshots` 2×, `clip: true`).
- **Referenca za primerjavo:** `.web-ref/vnosno-polje/ref.json` in `state-*.png` (ni v gitu; naredi jo `tools/web-figma/figref.mjs`).

V kodi (`text-field.css`, `web/tokens.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik
Figma vrednosti ne more izrisati neposredno, je to zapisano v razdelku »Prilagoditve«.

## Variante (lastnost State)

| State | Node | Mera | Vsebina polja | Sporočilo |
|---|---|---|---|---|
| Default | `3604:8979` | 480 × 74 | namig »Vnesite podatek« | brez |
| Hover | `3604:8987` | 480 × 74 | namig | brez |
| Focus | `3604:8995` | 480 × 74 | vrednost »V« in kazalec | brez |
| Filled | `3604:9005` | 480 × 74 | vrednost »Vnešen podatek« | brez |
| Valid | `3604:9013` | 480 × 98 | namig | zeleno |
| Error | `3604:9021` | 480 × 98 | namig | rdeče |
| Disabled | `3604:9029` | 480 × 98 | namig | sivo |

Hover je v Figmi enak Default: izvoza obeh variant sta enaka do bajta.

## Postavitev

| Plast | Vrednosti |
|---|---|
| Varianta (koren) | Auto Layout navpično, gap 6, poravnava MIN / MIN, širina fiksna 480, višina po vsebini; brez polnila in obrobe; `clipsContent` false; Disabled: opacity 0,45 |
| Label row | Auto Layout vodoravno, gap 4, MIN / MIN, po vsebini (81 × 20); `clipsContent` true |
| Control | 480 × 48; Auto Layout vodoravno, gap 0, glavna os MIN, prečna CENTER; padding 0 / 12 / 0 / 16 (zgoraj / desno / spodaj / levo); radij 8; polnilo `#ffffff`; obroba INSIDE; `clipsContent` true |
| Message | pod Control (y 80), po vsebini (217 × 18) |

Obroba je vključena v postavitev: besedilo je pri obrobi 1 na x 17 (1 + 16), pri obrobi 2 na x 18,
širina besedila 450 oziroma 448. Padding ostane 16 / 12.

### Obroba in barve po stanjih

| State | Obroba Control | Sporočilo |
|---|---|---|
| Default, Hover, Filled, Disabled | 1 px `#d9dde5` (Color/Components/Neutral/D9DDE5) | `#57585a` (Color/Brand/Gray/700; vidno pri Disabled) |
| Focus | 2 px `#3c7b94` (Color/Action/Primary) | – |
| Valid | 1 px `#2e7d32` (Color/Status/Success) | `#2e7d32` |
| Error | 2 px `#c5221f` (Color/Components/Red/C5221F) | `#c5221f` |

Senc ni: slog učinkov (`Effects/Elevation/1`) na teh plasteh ni uporabljen; primerjava pikslov
zunaj besedil je 0 v vseh variantah.

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Figma slog |
|---|---|---|---|---|---|---|
| Label »Naziv polja« | Republika Bold (700) | 14 | AUTO (okvir 70 × 20) | 0 % | `#000000` (Color/Text/Primary) | Components/Label/14–Auto/Bold |
| Required »*« | Republika Bold (700) | 14 | AUTO (7 × 20) | 0 % | `#c5221f` | Components/Label/14–Auto/Bold |
| Value, namig | Republika Regular (400) | 16 | AUTO (okvir visok 19) | 0 % | `#57585a` | Components/Body/16–Auto/Regular |
| Value, vrednost | Republika Medium (500) | 16 | AUTO (okvir visok 16) | 0 % | `#000000` | Components/Label/16–Auto/Medium |
| Message | Republika Regular (400) | 13 | 18 px | 0 % | po stanju | Components/Body/13–18/Regular |

Vsa besedila: poravnava levo, zgoraj. Label, Required, Message: okvir po vsebini; Value: širina
zapolni Control, višina po vsebini.

Položaji v varianti (x, y): Label 0, 0; Required 74, 0; Control 0, 26; namig 17, 40,5; vrednost
17, 42 (Focus 18, 42); Message 0, 80.

## Kazalec (Focus)

Okvir »Typo« 4 × 40 takoj za besedilom (x 28), v njem navpična črta 20 px, debelina 2,
`#3c7b94` (Color/Action/Primary).

## Odzivnost

Dokumentacijski okvir strani (»Obrazci za splet«, `3604:8950`): obrazec je širok največ 720 px, na
mobilnih zaslonih polja zapolnijo širino. Primera: Desktop 720 (polje 672), Mobile 390 (polje 342).
Polje nima svojih prelomnih točk.

## Česar bridge ni vrnil

- **Definicij lastnosti komponente** (boolean / text / instance swap): znana je le varianta State iz
  imen. Oznaka, zvezdica, namig, vrednost in sporočilo so v gradniku lastnosti po vsebini plasti.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Spremenljivk** (`get_variable_defs` je dvakrat padel na časovni omejitvi): tokeni nosijo imena
  slogov barv, ne spremenljivk.
- **Učinkov** izpis plasti nima; odsotnost senc potrjuje primerjava pikslov.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Metrike Republike Medium** (`public/fonts/republika-web.css`). Datoteka pisave ima dve
   različni meri (hhea 750 / 250, win 1000 / 0). Figma uporablja prvo; brskalniki na Windows
   drugo in besedilo narišejo 0,25 em nižje. `<input>` poleg tega obreže besedilo na vzpon in
   spust pisave ne glede na `line-height`: z win metrikami odreže spodnje zanke (g, j, p), s hhea
   strešice (Š, Č, Ž segajo do 0,93 em). `ascent-override: 108%` (najvišji znak datoteke, 1078),
   `descent-override: 58%` (vzpon − 50 %, enaka razlika kot 750 − 250, zato je osnovnica pri
   izrecni višini vrstice tam kot v Figmi). Izmerjeno: vrednost 0,0 px na vseh robovih.
2. **Line-height AUTO je v tokenih zapisan v px** (višina Figma okvira): Bold 14 → 20,
   Regular 16 → 19, Medium 16 → 16. Brskalnikov `normal` zaokroži vzpon in spust posebej
   (Bold 14: 16 + 5 = 21, Figma 20,05 → 20).
3. **Namig je 1,5 px nižje od vrednosti** (`transform: translateY(1.5px)` na `::placeholder`).
   Figma okvir namiga (19, vzpon 15) in okvir vrednosti (16, vzpon 12) centrira vsakega zase:
   (48 − 19) / 2 + 15 = 29,5 in (48 − 16) / 2 + 12 = 28. Brskalnik namig postavi na osnovnico
   vrednosti. `top` Chromium pri namigu zaokroži na celo piko (1,5 → 2), `transform` ohrani pol
   pike na zaslonih 2× in je 2 px na 1×. Izmerjeno pri 2×: osnovnica 55,50 = Figma 55,50.
4. **Širina oznake in zvezdice je zaokrožena navzgor na celo piko** (`calc-size(max-content,
   round(up, size + 0.01px, 1px))`). Figma okvir besedila po vsebini meri v celih pikah
   (»Naziv polja« 69,0015 → 70, »*« 6,3 → 7), zvezdica je 4 px za okvirjem oznake (x 74).
   0,01 px: brskalnik meri v 1/64 px in ima 69,0015 za 69. Brez `calc-size()` (Firefox, Safari)
   je zvezdica do 1 px bližje oznaki.
5. **Kazalec je brskalnikov** (`caret-color: #3c7b94`): 1 px širok in visok kot vzpon + spust
   pisave, ne 2 × 20 kot v Figmi. V primerjavah je območje kazalca izpuščeno.
6. **`clipsContent` vrstice z oznako ni prenesen:** okvir je po vsebini, zato rez ni viden;
   `overflow: hidden` bi pri dolgi oznaki v več vrsticah lahko odrezal črke.
7. **`clipsContent` polja:** `<input>` svojo vsebino reže sam.
8. **Širina:** v component setu 480 fiksno, v obrazcih zapolni stolpec. Gradnik zapolni stolpec;
   širino določi nadrejena postavitev.
9. **Fokus:** obroba je Figmin prikaz fokusa, zato `outline: 0`.
10. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži (Figma ima samo
    Republiko).

## Predpostavke (Figma jih ne določa)

- **Fokus na polju z rezultatom preverjanja** (Valid ali Error): polje dobi obrobo fokusa
  (2 px `#3c7b94`), sporočilo ohrani barvo. Figma ima fokus samo za polje brez preverjanja.
- **Sporočilo brez preverjanja** (pojasnilo pod poljem) je `#57585a`, kot pri Disabled.

## Preverjanje

`node tools/web-figma/compare.mjs --map tools/web-figma/maps/vnosno-polje.json` (Storybook na
:6007, Edge, 2×, širina 480): 16 primerov (7 variant v zgodbi Privzeto in v Vse različice, pravi
`hover` in pravi fokus z vnosom). Mere, obrobe, radiji, barve in slogi besedil enaki; robovi
črnila besedil do ±0,5 px; zunaj besedil 0 različnih pikslov. Razlike znotraj besedil (0,5–1,7 %
pikslov) so glajenje robov in hinting: Chromium na Windows črke Regular 16 nariše pol pike višje.

Ni preverjeno: Firefox in Safari (WebKit).
