# Nalaganje datoteke: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Vnosna polja« `3604:6668`.
- **Komponenta:** `FINAL / Form / File upload`, component set `3604:9158`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge v `.web-ref/` (`get_document`, `get_styles`, `save_screenshots` 2×, `clip: true`); Figma orodij pri izdelavi gradnika nisem uporabljal.
- **Referenca za primerjavo:** `.web-ref/file-upload/ref.json`, `state-*.png`, `state-hover.outer.png` (Hover z obrobo zunaj okvira), `example-desktop-672.png`, `example-mobile-342.png`, `icon-upload.svg` (ni v gitu).

V kodi (`file-upload.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne
more izrisati neposredno, je to zapisano v razdelku »Prilagoditve«.

## Variante (lastnost State)

| State | Node | Mera | Polnilo | Obroba | Vsebina na | Posebnost |
|---|---|---|---|---|---|---|
| Empty | `3604:9159` | 560 × 147 | `#ffffff` | 1 px `#d9dde5` INSIDE, črtkana 8, 6 | 25, 25 | – |
| Hover | `3604:9165` | 560 × 145 | `#f7f8fa` | 2 px `#3c7b94` OUTSIDE, črtkana 8, 6 | 24, 24 | okvir je 2 px nižji |
| Uploading | `3604:9171` | 560 × 167 | `#ffffff` | 1 px `#d9dde5` INSIDE, polna | 25, 25 | vrstica napredka |
| Uploaded | `3604:9179` | 560 × 147 | `#ffffff` | 1 px `#2e7d32` INSIDE, polna | 25, 25 | naslov `#2e7d32` |
| Error | `3604:9185` | 560 × 149 | `#ffffff` | 2 px `#c5221f` INSIDE, polna | 26, 26 | naslov `#c5221f` |
| Disabled | `3604:9191` | 560 × 147 | `#ffffff` | 1 px `#d9dde5` INSIDE, polna | 25, 25 | opacity 0,45 |

Slogi barv: `#ffffff` Color/Surface/Base, `#f7f8fa` Color/Components/Neutral/F7F8FA / Variant 2,
`#d9dde5` Color/Components/Neutral/D9DDE5, `#3c7b94` Color/Border/Primary (obroba Hover) in
Color/Action/Primary (ikona, napredek), `#2e7d32` Color/Status/Success, `#c5221f`
Color/Components/Red/C5221F.

Vse variante imajo enaki besedili (naslov in sporočilo praznega stanja).

## Postavitev

| Plast | Vrednosti |
|---|---|
| Varianta (koren) | Auto Layout navpično, gap 12, poravnava MIN / MIN, širina fiksna 560, višina po vsebini; padding 24 / 24 / 24 / 24; radij 12; `clipsContent` false |
| Upload icon | 32 × 32, primerek `FINAL / Icon / Upload` (`5268:2470`) |
| Heading | širina zapolni (510; Hover 512; Error 508), višina po vsebini (23) |
| Message | širina zapolni, višina po vsebini (18) |
| Progress track (samo Uploading) | 510 × 8, radij 4, polnilo `#f7f8fa`, `clipsContent` true |
| Progress 60% | 307 × 8 na 0, 0 v tiru, radij 4, polnilo `#3c7b94` |

Obroba INSIDE je del postavitve: vsebina je pri obrobi 1 na 25, 25 (1 + 24), pri obrobi 2 na 26, 26;
pri Hover (obroba OUTSIDE, v okviru je ni) na 24, 24. Padding ostane 24. Višine: 2 × obroba + 48 +
32 + 12 + 23 + 12 + 18 = 147 (Empty), 145 (Hover), 149 (Error); Uploading še 12 + 8 = 167.

Položaji v varianti Empty (x, y): ikona 25, 25; naslov 25, 69; sporočilo 25, 104; Uploading: tir
25, 134.

Senc ni: piksli zunaj okvirjev variant so v izvozih prozorni (razen obrobe Hover).

## Črtkana obroba (izmerjeno v PNG-jih, 2×)

Figma vzorca 8, 6 ne vodi neprekinjeno po obodu. **Vsako ravno stranico in vsak lok vogala črtka
posebej**: vzorec raztegne ali skrči tako, da gre v odsek celo število period (`round(dolžina / 14)`,
najmanj 1), odsek pa se začne in konča s polovico črtice. Na stiku loka in stranice se polovici
združita v eno črtico; sredi loka je presledek.

| Odsek | Dolžina | Period | Perioda | Črtica izračunana | Črtica izmerjena |
|---|---|---|---|---|---|
| Empty, zgoraj / spodaj (560) | 536 | 38 | 14,105 | 8,06 | 8,06–8,07 |
| Empty, levo / desno (147) | 123 | 9 | 13,667 | 7,81 | 7,75–7,82 |
| primer 672, zgoraj | 648 | 46 | 14,087 | 8,05 | 8,00–8,07 |
| primer 672 × 140, levo | 116 | 8 | 14,5 | 8,29 | 8,25 |
| primer 342, zgoraj | 318 | 23 | 13,826 | 7,90 | 7,88–7,94 |
| primer 342 × 156, levo | 132 | 9 | 14,667 | 8,38 | 8,37–8,38 |
| lok vogala (radij 12) | 18,85 | 1 | – | 2 × pol črtice | 26,04°–26,12° vsak kos (Hover) |

- Prva črtica zgornje stranice Empty se konča pri x 16,0 (12 + pol črtice 4,03), naslednja se začne
  pri 22,06; zadnja se začne pri 544.
- Lok: kos črtice z vsake strani meri 26,04°–26,12° (Hover, 8 kosov; pri 1 px obrobi Empty je
  meritev manj zanesljiva: 25,3°–25,9°), vmes je presledek ≈ 37,8°. 26,08° je 2 / 7 parametra
  Bézierjeve četrtine kroga (4 / 14 periode); po dolžini loka bi bilo 25,71°.
- Konci črtic na loku so radialni (pravokotni na obris), na stranicah navpični oziroma vodoravni.
- Obroba INSIDE in OUTSIDE imata enako razporeditev črtic (merjeno po obrisu okvirja, radij 12);
  razlikuje se samo, na kateri strani obrisa je obroba.

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Figma slog |
|---|---|---|---|---|---|---|
| Heading | Republika Bold (700) | 16 | AUTO (okvir visok 23) | 0 % | `#000000` (Color/Text/Primary); Uploaded `#2e7d32`; Error `#c5221f` | Components/Label/16–Auto/Bold |
| Message | Republika Regular (400) | 13 | 18 px | 0 % | `#57585a` (Color/Brand/Gray/700) | Components/Body/13–18/Regular |

Obe besedili: poravnava levo, zgoraj; širina zapolni, višina po vsebini (pri 342 px je naslov v
dveh vrsticah: »Povlecite dokument sem ali izberite / datoteko«).

## Ikona

`FINAL / Icon / Upload` (`5268:2470`), 32 × 32: dve poti z obrobo 2,4 px `#3c7b94`
(Color/Action/Primary), zaobljeni konci in stik. Izvirni izvoz je `assets/icon-upload.svg`
(nespremenjen); barva je v datoteki. V vseh variantah enaka (Disabled: opacity variante).

## Odzivnost

Dokumentacijski okvir strani: obrazec je širok največ 720 px, na mobilnih zaslonih polja zapolnijo
širino. Primera: Desktop 720 (cona 672, `3604:8970`), Mobile 390 (cona 342, `3604:8976`). Cona nima
svojih prelomnih točk; zapolni stolpec, naslov se prelomi.

## Česar bridge ni vrnil

- **Definicij lastnosti komponente:** znana je le varianta State iz imen. Naslov, sporočilo in
  napredek so v gradniku lastnosti po vsebini plasti.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Učinkov** izpis plasti nima; odsotnost senc potrjuje primerjava pikslov.
- **Spremenljivk:** tokeni nosijo imena slogov barv.

## Neskladja v Figmi

1. **Hover premakne vsebino.** Obroba Hover je zunaj okvirja, zato je okvir 145 namesto 147 visok
   in vsebina na 24, 24 namesto 25, 25. Geometrija je prenesena točno: ob pravem lebdenju se vsebina
   premakne za 1 px gor in levo, vse pod cono pa za 2 px gor. (Vprašanje za oblikovalca: obroba
   INSIDE 2 px bi ohranila mero.)
2. **Error je 2 px višji** (obroba 2 px INSIDE: 149, vsebina na 26, 26): ob prehodu v napako se
   vsebina premakne za 1 px.
3. **Napredek »60%« je širok 307 px**, kar je 60 % od 512 (širina vsebine brez obrobe); tir je
   širok 510 in 60 % je 306 px.
4. **Primera v obrazcih (672, 342) sta primerka starejše komponente** »Form / File upload«: naslov
   Medium 16 (okvir 16; cona 140 oziroma 156 visoka). Po FINAL (Bold 16, okvir 23) je cona 147
   oziroma 170 visoka. Velja FINAL; primera sta uporabljena za širino, prelom in črtkano obrobo.
5. **Vse variante imajo besedili praznega stanja** (tudi Uploaded in Error). Besedili sta lastnosti;
   klicatelj ju ob spremembi stanja zamenja (ime datoteke, besedilo napake).
6. **Disabled ima polno obrobo**, ne črtkane kot Empty.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Črtkana obroba ni `border-style: dashed`** (CSS ne določa ne dolžine črtice ne začetka):
   - ravne stranice so SVG črte (`<line>`) z `stroke-dasharray: 8 6`, `stroke-dashoffset: 4`
     (začetek s polovico črtice) in atributom `pathLength = 14 × število period`; brskalnik s tem
     vzorec raztegne na dolžino stranice, kot Figma. Število period, `max(1, round((stranica − 24)
     / 14))`, izračuna gradnik iz mere cone (`ResizeObserver`), ker CSS tega še ne zna za vse
     brskalnike. Brez skripta (samo HTML in CSS) velja atribut iz oznak; brez atributa so črtice
     8 / 6 px, neprilagojene dolžini.
   - loki so obroč (`border` + `border-radius`, enak izris kot polne obrobe drugih stanj),
     obrezan s `clip-path: polygon()` na dva izseka vsakega vogala.
   - Črta leži na obrisu okvirja in je s `transform` premaknjena v sredino obrobe: 0,5 px navznoter
     (1 px INSIDE) oziroma 1 px navzven (2 px OUTSIDE). Empty ohrani 1 px prozorne obrobe, da
     ostane postavitev enaka (vsebina na 25, 25).
2. **Izsek loka je širok 25,85°, ne 26,08°.** Chromium (Edge 158, izris z grafično kartico) rob
   `clip-path` gladi s 4 vzorci na piksel (koraki po 25 %) in izsek nariše ≈ 0,2° širše od poligona (izmerjeno z isto metodo kot Figma:
   25,80° / 26,30°, povprečje 26,05°). Pri 25,8°–25,9° se od Figme ne razlikuje noben piksel, pri
   26,08° jih je 12 (razlika pokritosti 26 %), pri 25,71° 4 (39 %). 0,23° je 0,05 px na loku.
3. **Line-height AUTO naslova je v tokenu 23 px** (višina Figma okvira). Izmerjeno: okvir 510 × 23,
   robovi črnila zgoraj 0,0 in spodaj 0,0 px od Figme.
4. **Vrstica napredka** je širina v odstotkih tira (`width: 60%` → 306 px); glej Neskladja 3.
5. **Ikona je `<img>`** z izvirnim SVG. Chromium (Edge 158) poti gladi s 4 vzorci na piksel
   (koraki po 25 %; pravokotnike in zaobljene pravokotnike analitično), zato se zaobljeni konci
   2,4 px črte razlikujejo: 11 pikslov se od Figme razlikuje nad pragom primerjave (7 s pokritostjo
   50 % namesto 87–88 %).
6. **Lebdenje velja samo, kjer kazalec lahko lebdi** (`@media (hover: hover)`): na zaslonu na
   dotik bi `:hover` po dotiku ostal.
7. **Širina:** v component setu 560 fiksno, v obrazcih zapolni stolpec. Gradnik zapolni stolpec;
   širino določi nadrejena postavitev.
8. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.

## Predpostavke (Figma jih ne določa)

- **Datoteka, povlečena nad cono:** videz Hover (polnilo `#f7f8fa`, črtkana obroba 2 px zunaj), v
  vsakem stanju razen Onemogočeno; naslov ohrani barvo stanja. Samo za povlečene datoteke, ne za
  besedilo ali povezave.
- **Lebdenje** spremeni videz samo prazne cone (Figmin Hover je različica prazne cone); Nalaganje,
  Naloženo in Napaka ob lebdenju ostanejo enaki.
- **Fokus s tipkovnico** (Figma ga nima): `outline` 2 px `#3c7b94` (Color/Action/Primary), polna
  črta, 2 px od okvirja (zunaj mesta obrobe Hover, zato je viden tudi ob lebdenju in ob napaki).
  Samo ob fokusu s tipkovnico (`:focus-visible` na vnosu, cona ga pokaže s `:has()`).
- **Cona je `<label>` skritega `<input type="file">`:** klik kjerkoli odpre izbiro datoteke;
  dostopno ime vnosa je naslov (`aria-labelledby`), opis sporočilo (`aria-describedby`). Ob napaki
  ima vnos `aria-invalid="true"`.
- **Naslov in sporočilo sta živo območje** (`aria-live="polite"`, `aria-atomic`): sprememba besedil
  ob spremembi stanja se prebere.
- **Vrstica napredka** je `role="progressbar"` z `aria-valuemin="0"`, `aria-valuemax="100"`,
  `aria-valuenow` (zaokrožen odstotek) in imenom iz lastnosti `progressLabel` (privzeto »Napredek
  nalaganja«).
- **Med nalaganjem, po njem in ob napaki cona ostane delujoča** (nova izbira ali spust); zaklene jo
  lastnost `disabled`. Onemogočena cona ima videz Disabled ne glede na `state`; spust nanjo je
  zavrnjen (`dropEffect: none`), da brskalnik datoteke ne odpre.
- **Spuščene datoteke** gredo skozi `accept` kot izbrane; neustrezne in (brez `multiple`) odvečne
  dobi klicatelj kot drugi argument `onFiles(sprejete, zavrnjene)`. Sprejete so vpisane tudi v
  `<input>` (obrazec jih pošlje).
- **Kazalec** je `pointer` nad delujočo cono.

## Preverjanje

Storybook na :6102, Edge, 2×.

- `node tools/web-figma/compare.mjs --map tools/web-figma/maps/file-upload.json`: 14 primerov (6
  variant v zgodbi Privzeto in v Vse različice, pravo lebdenje, Nalaganje z vrstico 307 px).
  Mere, polnila, obrobe, radiji, barve in slogi besedil enaki; robovi črnila besedil do 0,5 px
  (naslov levo 0,5, sicer 0,0). Znana odstopanja (`accept`):
  - ikona: 11 pikslov v vsakem primeru (Onemogočeno 7), glej Prilagoditve 5;
  - Nalaganje: vrstica 306 namesto 307 px in 44 pikslov na njenem koncu (Neskladja 3); z vrstico
    307 px (`progress: 60.2`) je razlika 0;
  - Napaka: 2 piksla z razliko 61 (prag 60) na notranjem loku obrobe v levih vogalih (Figma 19 %
    pokritosti, zrcalna piksla desno 25 %, splet 31 %).
  Črtkana obroba: 0 različnih pikslov.
- Lastna primerjava z `state-hover.outer.png` (obroba Hover zunaj okvirja; vsiljeno, pravo
  lebdenje, Vse različice): 0 različnih pikslov zunaj besedil in ikone.
- Širini 672 in 342: cona 672 × 147 oziroma 342 × 170 (naslov v dveh vrsticah), brez vodoravnega
  drsenja. Črtkana obroba pri meri primerov (672 × 140, 342 × 156): 0 različnih pikslov.
- `node tools/web-figma/standalone.mjs --map …`: HTML in CSS iz zavihka Koda dasta enak izris kot
  zgodba (14 primerov, 0 pikslov).
- Delovanje (Playwright): izbira prek vnosa, klik na cono, spust, `accept` ob spustu, Tab + preslednica
  / Enter, onemogočena cona.

Ni preverjeno: Firefox in Safari (WebKit); drugi načini izrisa v Chromiumu (primerjava je tekla v
Edge 158, `chrome://gpu`: Rasterization hardware accelerated, Skia Graphite); bralniki zaslona.
