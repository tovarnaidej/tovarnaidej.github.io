# Modalno okno: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Modalna okna« (`5055:3419`).
- **Komponente:**
  - `FINAL / Modal / Responsive`, component set `5055:3421` (Viewport × Type, 8 variant);
  - deli: `FINAL / Status / Icon / Modal` (`5272:1054`), `FINAL / Button / Close / Modal` (`5272:1055`),
    `FINAL / Button / Modal` (`5272:1056`), `FINAL / Icon / Check / Modal` (`5268:3130`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/modalna-okna.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`, `set.png`).
- **Referenca za primerjavo:** `.web-ref/modalna-okna/modal/ref.json` in PNG-ji variant (ni v gitu);
  senca iz `set.png`.
- **Ikona:** izvirni SVG `assets/check-modal.svg` (20 × 33, pot `#2E7D32`); gradnik vzame pot (`?raw`),
  barva je barva besedila.
- **Okvirja strani:** `FINAL / Primeri / Modal / controls` (`5272:1113`) in `… / icons` (`5268:3135`)
  kažeta le dele (ikone, ×, gumbe). Dokumentacije, primerov uporabe in zatemnitve ozadja na strani ni.

V kodi (`modal.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali Figma česa ne določa, je to zapisano v razdelkih »Prilagoditve«,
»Neskladja v Figmi« in »Predpostavke«.

## Variante (vrstni red v setu)

| Viewport | Type | Node | Mera | Ikona | Gumbi |
|---|---|---|---|---|---|
| Desktop | Info | `5055:3422` | 560 × 259 | Info 44 | Razumem (Filled 48) |
| Desktop | Success | `5055:3434` | 560 × 259 | Success 44 | Zapri (Filled 48) |
| Desktop | Error | `5055:3446` | 560 × 314 | Error 44 | Prekliči (Light 50, rdeč), Poskusi znova (Filled 50, rdeč) |
| Mobile | Info | `5055:3463` | 343 × 263 | Info 36 | Razumem (Filled 48, 301 širok) |
| Mobile | Confirm | `5055:3475` | 343 × 241 | **Info 36** | Nazaj (Light 50, 142), Oddaj vlogo (Filled 50, 143) |
| Mobile | Success | `5055:3490` | 343 × 263 | Success 36 | Zapri (Filled 48, 301) |
| Mobile | Error | `5055:3503` | 343 × 338 | **Error 44** | Prekliči (142), Poskusi znova (143), 50 |
| Desktop | Confirm | `5055:3520` | 560 × 261 | **brez** | Nazaj (Light 50), Oddaj vlogo (Filled 50) |

Besedila: Info »Pomembna informacija« / »Pred nadaljevanjem preverite vnesene podatke. Po zaprtju okna
boste ostali na trenutnem koraku.«; Success »Vloga je bila uspešno oddana« / »Potrdilo o oddaji je
shranjeno v vašem uporabniškem profilu. Kopijo smo poslali tudi na vaš e-naslov.«; Error »Oddaje ni
bilo mogoče dokončati« / »Prišlo je do napake. Vaši podatki so ohranjeni, zato lahko varno poskusite
znova.« + opomba »Koda napake: E-104«; Confirm »Potrdite oddajo vloge« / »Po oddaji vloge podatkov ne
boste mogli več spreminjati. Ali želite nadaljevati?«.

## Postavitev

| Plast | Desktop | Mobile |
|---|---|---|
| Okno (varianta) | Auto Layout navpično, gap 0, MIN / MIN, širina fiksna 560, višina po vsebini; padding 20; obroba 1 px INSIDE **v postavitvi** (otroci pri 21, 21); radij 12; `clipsContent` false | enako, širina 343 |
| Polnilo, obroba | `#ffffff` Color/Surface/Base; `#d1d2d4` Color/Border/Default | enako |
| Senca | DROP_SHADOW `#000000` 18 %, x 0, y 8, blur 28, spread 0 (vseh 8 variant) | enako |
| Modal header | vodoravno, gap 16, MIN / CENTER, širina FIXED, višina po vsebini; padding 20 / 0 / 16 / 0 → 80 visok | padding 0 / 0 / 16 / 0 → 60 visok (Error: 20 / 0 / 16 / 0, 80) |
| Širina headerja | Info, Confirm **519**; Success, Error 518 | Info, Confirm 301; Success, Error **302** |
| Status icon | 44 × 44 pri 0, 20 | 36 × 36 pri 0, 4 (Error: 44 × 44 pri 0, 20) |
| Naslov | zapolni (HEIGHT): x 60, y 25,5, 399 / 398 (Confirm brez ikone: x 0, 459) × 33 | x 52, y 7, 189 × 30 (Success 220, Error x 60, y 21, 182 × 42) |
| Close button | 44 × 44, radij 22, brez polnila; x 475 / 474, y 20 | x 257, y 0 (Success: v Frame 4 pri 222; Error x 258, y 20) |
| Rectangle (ločilo) | 518 × 1 pri 21, 101, `#d1d2d4` Color/Brand/Gray/200 | 301 × 1 pri 21, 81 (Error 101) |
| Modal content | navpično, gap 12, MIN / MIN; padding 20 / 0 / 20 / 0; širina 518, višina po vsebini | 301 |
| Besedilo | stalna širina **512** (HEIGHT), pri 0, 20 | stalna širina **303** (Info, Success) / 301 (Confirm, Error) |
| Error note | po vsebini (144 × 41), navpično, gap 4, padding 10 / 12, radij 6, `#fdefef` Color/Components/Neutral/FDEFEF; pri 0, 80 | 145 × 41 pri 0, 104 |
| Gumbi | en gumb: neposredno v oknu, po vsebini, 48; dva: Frame 1 / 2 vodoravno, gap 16, po vsebini (215 / 245 × 50), Frame 1 CENTER | en gumb FIXED 301 × 48; dva: Frame 3 (FIXED **211**) / Frame 5 (FIXED **302**), gap 16, gumba FIXED **142** in **143** × 50 |

Višine: 1 + 20 + header + 1 + content + gumbi + 20 + 1 (Desktop Info 1 + 20 + 80 + 1 + 88 + 48 + 20 + 1 = 259;
Desktop Error … + 141 + 50 … = 314; Mobile Info … 60 + 1 + 112 + 48 … = 263; Mobile Error … 80 + 1 + 165 + 50 … = 338).

### Status icon (`5272:1054`)

| Type | Size | Polnilo | Znak |
|---|---|---|---|
| Info | 44 / 36 | `#f1f7f9` Color/Components/Neutral/F1F7F9 | »i« Bold 22 / 33 `#3c7b94` Color/Text/Action, 6 × 33 pri 19, 5,5 / 15, 1,5 |
| Success | 44 / 36 | `#5a9b91` 10 % Color/Components/Teal/5A9B91 / 10% | Icon / Check / Modal 20 × 33 pri 12, 5,5 / 8, 1,5 (izrez); pot 15,72 × 11,91 pri 2,2, 11,8, `#2e7d32` Color/Status/Success |
| Error | 44 | `#fdefef` Color/Components/Neutral/FDEFEF | »!« Bold 22 / 33 `#d32f2f` Color/Status/Error, 7 × 33 pri 18,5, 5,5 |

Vse: radij 22, Auto Layout vodoravno CENTER / CENTER, FIXED. Varianti Error 36 v setu ni.

### Close button (`5272:1055`)

44 × 44, radij 22, brez polnila in obrobe. »×« Regular 24 / 36, 15 × 36, y 4. Desktop (Variant 1, 2):
CENTER (x 14,5); Mobile (Variant 3, 4): MAX (x 29). Barva: Variant 1, 3 `#000000` Color/Text/Primary;
Variant 2, 4 `#182125` Color/Components/Neutral/182125.

### Button / Modal (`5272:1056`)

| Appearance | Polnilo | Obroba (INSIDE, v postavitvi) | Besedilo |
|---|---|---|---|
| Filled (modra) | `#3c7b94` Color/Action/Primary | brez | `#ffffff` Color/Text/On primary |
| Filled (rdeča, Variant 3, 8) | `#d32f2f` Color/Status/Error | brez | `#ffffff` |
| Light (modra, Variant 4, 9) | `#ffffff` Color/Surface/Base | 1 px `#3c7b94` Color/Border/Primary | `#3c7b94` Color/Text/Action |
| Light (rdeča, Variant 2, 7) | `#ffffff` | 1 px `#d32f2f` Color/Status/Error | `#d32f2f` Color/Status/Error |

Vsi: Auto Layout vodoravno, gap 8, CENTER / CENTER, padding 12 / 18 / 12 / 18, radij 4; besedilo Bold 16 / 24
po vsebini (»Razumem« 73 × 24) pri 18, 12 (Filled 48), 18, 13 (Filled 50, višina FIXED) oziroma 19, 13
(Light: 1 + 18, 1 + 12; 1 + 12 + 24 + 12 + 1 = 50). Širina po vsebini (Desktop) ali FIXED (Mobile).
Stanj (Hover, Focus, Pressed, Disabled) Figma nima.

#### Razlika od Gumba (`web/components/button/`)

| | Gumb | Button / Modal |
|---|---|---|
| Višina | 40 / 48 / 56 (min-height) | 48 (sam) / 50 (v paru) |
| Padding | 0 16 / 0 20 / 0 24 | 12 / 18 |
| Radij | 8 | 4 |
| Obroba | OUTSIDE (outline, zunaj mere) | INSIDE, v postavitvi (1 px, +1 k odmiku besedila) |
| Besedilo | Bold 16 AUTO (`label-16-auto-bold`) | Bold 16 / 24 (`label-16-24-bold`) |
| Barve | Primary / Outline modri | tudi rdeč poln in rdeč z obrobo (Status/Error) |
| Stanja | Hover, Focus, Pressed, Disabled | jih ni |

Zato je gumb zasebni del gradnika (`.ms-modal__button`), ne Gumb.

#### Statusna ikona proti ikoni Obvestila (`web/components/alert/`)

Nista enaki: Obvestilo 32 × 32, radij 16, znak Bold 18 / 27, Napaka »×«, kljukica 16 × 27 `#268650`
(Light) ali bela, polnila `#ebf4f8` / `#ebf7f0` / `#fdefef` / `#225669`; Modalno okno 44 / 36, radij 22,
znak Bold 22 / 33, Napaka »!«, kljukica 20 × 33 `#2e7d32`, polnila `#f1f7f9` / Teal 10 % / `#fdefef`.
Skupno je le polnilo Napake (`#fdefef`). Gumb × se razlikuje tudi (Obvestilo Regular 22 / 33 v kotu
MAX / MIN; tu Regular 24 / 36, CENTER ali MAX / CENTER).

## Tipografija

| Plast | Pisava | Velikost / višina vrstice | Letter-spacing | Barva | Token |
|---|---|---|---|---|---|
| Naslov, Desktop | Republika Bold (700) | 22 / 33 | 0 | `#000000` Color/Text/Primary | `--ms-type-title-22-33-bold` |
| Naslov, Mobile | Republika Bold | 17 / 30 | 0 | Info `#000000`; Confirm, Success, Error `#182125` Color/Components/Neutral/182125 | `--ms-type-label-17-30-bold` |
| Naslov, Mobile Error | Republika Bold | 17 / 21 | 0 | `#182125` | `--ms-type-label-17-21-bold` |
| Besedilo | Republika Regular (400) | 16 / 24 | 0 | `#000000` | `--ms-type-body-16-24-regular` |
| Opomba, Desktop | Republika Medium (500) | 14 / 21 | 0 | `#d32f2f` | `--ms-type-label-14-21-medium` |
| Opomba, Mobile | Republika Bold | 14 / 21 | 0 | `#d32f2f` | `--ms-type-label-14-21-bold` |
| Znak ikone »i« »!« | Republika Bold | 22 / 33 | 0 | glej Status icon | `--ms-type-title-22-33-bold` |
| »×« | Republika Regular | 24 / 36 | 0 | glej Close button | `--ms-type-heading-24-36-regular` |
| Gumb | Republika Bold | 16 / 24 | 0 | glej Button / Modal | `--ms-type-label-16-24-bold` |

Vsa besedila: levo, zgoraj. Bridge vezave besedilnih slogov ne vrne: token je izbran po družini, rezu,
velikosti in višini vrstice.

## Česar bridge ni vrnil

- Senca je v izpisu strani (`effects`); v izvozih variant (`clip: true`) je ni. Primerjana z izrezom iz
  `set.png` (24 px roba, Desktop Info in Mobile Error): največja razlika vsote kanalov 12, 0 pik nad 60.
  Tokena ni (`/* TOKEN: --ms-shadow-modal */`).
- Definicij lastnosti komponent in vezav besedilnih slogov.

## Postavitev po širini

Figma ima dve postavitvi (560 in 343), prelomne točke in pravila za širino okna pa ne.
- **Širina okna:** modalno (`showModal`) je `min(560 px, okno − 2 × 16 px)` in sredi okna (Figma Mobile:
  343 = 375 − 32). Odprto na mestu (`modal={false}`) je široko kot stolpec, največ 560.
- **Postavitev** izbere okno po svoji širini (container query na `<dialog>`): **namizna od 480 px**
  širokega okna, ožja mobilna (enaka meja kot pri Obvestilu in Harmoniki). Poizvedba meri vsebinski
  okvir: 480 − 2 × 1 − 2 × 20 = 438. Pri 480 ostane naslovu z ikono 318 px.

## Prilagoditve brskalniku

1. **Okno meri samo sebe:** `<dialog>` je vsebnik (`container: ms-modal / inline-size`); vrednosti, ki se
   po postavitvi razlikujejo (barva naslova, ×, previs headerja), so v namizni postavitvi nastavljene na
   headerju (element ne more poizvedovati sam po sebi).
2. **Obroba v postavitvi:** `border: 1px` + `padding: 20px` + `box-sizing: border-box` (otroci pri 21).
3. **Znak ikone (»i«, »!«):** brskalnik ga v ikoni nariše 0,5 px niže kot Figma (izmerjeno po steblu »i«:
   vrstice 20–42 v Figmi, 21–43 v spletu pri 2×): notranji `span` s `top: -0.5px`. Naslov v istem slogu
   se ujema brez premika, zato ni token sloga. Regular 24 / 36 (»×«) brez premika.
4. **Kljukica:** Chromium `<svg>` nariše na celi CSS piki: položena 0,5 px više (1 / 5) in premaknjena s
   `transform: translateY(0.5px)` → 1,5 / 5,5 kot v Figmi.
5. **Okvirji po vsebini** (znak ikone, ×, oznaka gumba, opomba) so cele pike, zaokrožene navzgor
   (`calc-size(max-content, round(up, size + 0.01px, 1px))`).
6. **Dva gumba v mobilni postavitvi:** stolpca `round(down, (širina − 16) / 2, 1px)` in ostanek
   (301 → 142 in 143 kot v Figmi). Daljša oznaka se prelomi (gumb sme biti ožji od oznake).
7. **Gumb sam v mobilni postavitvi** zapolni stolpec (Figma FIXED 301).

## Neskladja v Figmi (kopirano, kot je narisano, razen kjer je napisano drugače)

1. **Desktop Confirm nima statusne ikone, Mobile Confirm ima ikono Info.** Kopirano (ikona Potrditve je v
   namizni postavitvi skrita).
2. **Mobile Error ima namizni header** (padding zgoraj 20, ikona 44, 80 visok) in naslov Bold 17 / **21**
   (drugod Mobile 17 / 30). Kopirano.
3. **Mobile Success:** naslov (po vsebini, 220) in namizni × (CENTER) sta v okvirju »Frame 4« z gap 2, ki
   sega 16 px čez header (do 318 v 302). Kopirano kot pravilo: × ima levi odmik 2 in sega 16 px v desni
   padding; naslov zapolni preostanek (302 − 52 − 2 − 44 + 16 = 220). Daljši naslov se prelomi pri 220.
4. **Širina headerja** 519 (Desktop Info, Confirm) in 302 (Mobile Success, Error) namesto 518 / 301:
   header sega 1 px čez stolpec (× 1 px desneje). Kopirano (`margin-right: -1px`).
5. **Barva naslova in ×:** Desktop `#000000` (× Desktop Success `#182125`), Mobile Info `#000000`, Mobile
   Confirm, Success, Error `#182125`. Kopirano.
6. **Opomba** je na namizju Medium 14 / 21, v mobilni postavitvi Bold 14 / 21. Kopirano.
7. **Besedilo stalne širine 303 v stolpcu 301** (Mobile Info, Success). **Ni kopirano:** v spletu je
   besedilo široko kot stolpec (prelomi so enaki); `accept` za širino okvira.
8. **Vrstici gumbov Frame 3 (FIXED 211) in Frame 5 (FIXED 302)**: gumba (301) segata čez Frame 3 oziroma
   ga ne zapolnita. Gumba sta na enakem mestu; vrstica je v spletu široka kot stolpec (`accept`).
9. **Velikost gumba:** sam gumb 48, gumba v paru 50 (Light 1 + 12 + 24 + 12 + 1, Filled FIXED 50).
   Kopirano kot pravilo para.

## Predpostavke (Figma jih ne določa)

- **Zatemnitev ozadja** (`::backdrop`): Figma je nima (ne v setu ne na okvirjih strani). Predpostavka
  `rgb(24 33 37 / 0.6)` (Color/Components/Neutral/182125 pri 60 %); tokena ni
  (`/* TOKEN: --ms-color-modal-backdrop */`).
- **Odmik od roba okna** 16 px (Figma Mobile 343 v 375); okno, višje od zaslona, se pomika znotraj.
- **Vedenje:** nativni `<dialog>` s `showModal()`: preostanek strani je nedosegljiv (inert), Tab kroži
  po kontrolah okna (in brskalnikovi vrstici, kot pri vsakem nativnem modalnem oknu), Escape pokliče
  `onClose`, fokus gre ob odprtju na prvo kontrolo (×) in se ob zaprtju vrne na element, ki je okno
  odprl. Klik na zatemnitev okna ne zapre (da se ne izgubi odločitev).
- **Vloge:** Napaka in Potrditev `role="alertdialog"` (zahtevata odgovor), Informacija in Uspeh `dialog`.
  Naslov (`<h2>`) je dostopno ime (`aria-labelledby`), besedilo opis (`aria-describedby`). Ikona je
  okrasna (`aria-hidden`).
- **Gumbi brez lastnega klica** (`onPrimary`, `onSecondary`) okno zaprejo (`onClose`).
- **Opomba** (`note`) je v Figmi le pri Napaki; v gradniku se pokaže pri vsaki vrsti, z enakim videzom.
- **Fokus s tipkovnico** (×, gumbi): obroba 2 px `#246bfd` (Color/Border/Focus), odmik 2 px. Lebdenja in
  pritiska Figma nima: ni ju (le kazalec roke).
- **Dolga besedila** se prelomijo (`overflow-wrap: anywhere`), tudi oznake gumbov.

## Preverjanje (10. 12. 2026, Edge, 2×)

- `compare.mjs`, mapa `tools/web-figma/maps/modal.json`: 8 variant v Privzeto in v Vse različice
  (16 primerov): **ALL MATCH (16 cases, 18 KNOWN)**. Znana odstopanja (`accept`):
  - oznaka »Razumem« (Desktop, Mobile Info): rob črnila desno 1 (izmerjeno po stolpcih: 0,5 px, ena
    napravna pika; okvir oznake enak);
  - Desktop Error, besedilo: rob črnila desno −1 (izmerjeno: prva vrstica 499 px je 0,5 px krajša,
    prelomi enaki);
  - Mobile Info, Success: okvir besedila 301 namesto 303 (Neskladja 7);
  - Frame 3 (211 → 301) in Frame 5 (302 → 301) (Neskladja 8);
  - Success (obe postavitvi): 41 pik zunaj besedil, vse na robu kljukice (glajenje poti v SVG;
    vrstični profil enak).
- `standalone.mjs`: ALL EQUAL (16 cases).
- `webcontrols.mjs` in z `DOCS=1`: 9 sprememb, brez STALE in NO EFFECT.
- Vedenje (Playwright, zgodba »Odpri modalno okno«, okna 1280, 375, 320): `:modal`, širina 560 / 343 /
  288, sredina okna, fokus na ×, Tab ostane v oknu, Escape zapre, fokus nazaj na gumb, ki je okno odprl;
  klik na × in na »Nazaj« zapre.
- Pogledano: okna 511 (mobilna, okno 479) in 512 (namizna, 480), 420; dolg naslov in dolga oznaka gumba
  (Desktop Error, Mobile Info / Success / Confirm); stran Dokumentacija s pravim modalnim oknom.

Ni preverjeno: Firefox in Safari (WebKit).
