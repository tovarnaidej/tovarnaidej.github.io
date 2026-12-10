# Iskalnik: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Iskalnik« `3604:6667`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/iskalnik/`, `.web-ref/pages/iskalnik.page.raw.txt`; ni v gitu).
- **En gradnik** `Search` (`.ms-search`) za sete:

| Set | Node | Variante | V gradniku |
|---|---|---|---|
| FINAL / Search / Universal | `3604:8278` | State: Default, Hover, Focus, Filled, Error, Disabled, Results (760 × 56) | `variant="universal"` |
| FINAL / Search / Compact | `3604:8338` | enakih 7 stanj (420 × 56) | `variant="compact"` |
| FINAL / Search / Embedded action | `3604:8439` | Size Large 760 × 56 / Compact 560 × 48 × State (6) | `variant="embedded"`, `size` |
| FINAL / Search / Results | `3604:8512` | State: Loading 243, Results 455, Empty 191, Error 191 (širina 760) | `results` |
| FINAL / Search / Action | `5267:128` | gumb iskanja, 9 variant | zasebni del `__action` |
| FINAL / Search / Suggestion | `5267:129` | Active / Default | zasebni del `__suggestion` |
| FINAL / Search / Suggestions row, panel, Suggestions | `5272:2048`, `5272:2055`, `5272:3208` | polje s predlogi | `suggestions` |

V kodi (`search.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno, je to v razdelku »Prilagoditve«.

## Universal (`3604:8278`) in Compact (`3604:8338`)

Varianta: Auto Layout vodoravno, gap 12, poravnava MIN / CENTER, 760 × 56 (Compact 420 × 56),
brez polnila in obrobe. Disabled: opacity 0,45 na celi varianti.

| Plast | Vrednosti |
|---|---|
| Field | 640 × 48 (Compact 348 × 48) na y 4; zapolni prostor; Auto Layout vodoravno, gap 12, MIN / CENTER; padding 0 / 16 / 0 / 16; radij 8; polnilo `#ffffff` (Color/Surface/Base); obroba INSIDE, v postavitvi (ikona pri obrobi 0 / 1 / 2 na x 16 / 17 / 18); `clipsContent` |
| Field/Search icon | 20 × 20; izvirni SVG `search--state-default-size-20px.svg` (krog in ročaj, črta 1,8, zaobljen konec ročaja) |
| Field/Query | zapolni Field (Universal 576 / 574 / 572, Compact 282 / 280); višina po vsebini |
| Action | Universal 108 × 48, padding 0 / 22, besedilo na sredini; Compact 60 × 48, puščica; radij 8; na y 4 |

### Obroba Field, barva ikone in polnilo gumba po stanjih

| State | Universal Field | Compact Field | Ikona | Action |
|---|---|---|---|---|
| Default | **brez obrobe** (slog `…D9DDE5 / Variant 2 / Hidden`, `strokes: []`) | 1 `#d9dde5` | `#3c7b94` | `#3c7b94` |
| Hover | 1 `#174859` (Color/Brand/Blue/700) | 1 `#1b4741` (Color/Brand/Teal/700) | Universal `#306276` (Color/Action/Hover), Compact `#3c7b94` | `#174859` |
| Focus | 2 `#3c7b94` (Color/Action/Primary) | 2 `#3c7b94` | `#3c7b94` | `#3c7b94` |
| Filled | 1 `#d9dde5` | 1 `#d9dde5` | `#3c7b94` | `#3c7b94` |
| Error | 2 `#d32f2f` (Color/Status/Error) | 2 `#c5221f` (Color/Components/Red/C5221F) | `#3c7b94` | `#3c7b94` |
| Disabled | 1 `#d9dde5`, opacity 0,45 | 1 `#d9dde5`, opacity 0,45 | `#3c7b94` | `#3c7b94` |
| Results | 1 `#d9dde5` | 1 `#d9dde5` | `#3c7b94` | `#3c7b94` |

### Vsebina polja po stanjih

| State | Universal | Compact |
|---|---|---|
| Default, Hover, Error, Results | namig »Kaj iščete?« | namig »Kaj iščete?« |
| Focus | **brez namiga**, kazalec (Frame 1 / Typo 4 × 40 na x 50, črta 20 × 2 `#3c7b94`) | namig »Kaj iščete?« |
| Filled | »Digitalno potrdilo«, Medium, `#57585a` | »Digitalno potrdilo«, Medium, `#162033` (Color/Components/Blue/162033) |
| Disabled | namig »Kaj iščete?« | namig »Iskanje trenutno ni na voljo« |

Položaji besedila v varianti: namig y 18,5 (okvir 19), vrednost y 20 (okvir 16); x 48 / 49 / 50 pri
obrobi 0 / 1 / 2.

## Embedded action (`3604:8439`)

Varianta: polnilo `#ffffff`, radij 8, Auto Layout vodoravno, gap 0, MIN / CENTER, obroba v
postavitvi (Input area na x 1 pri obrobi 1, na x 2 pri obrobi 2), `clipsContent` false.

| Plast | Large (760 × 56) | Compact (560 × 48) |
|---|---|---|
| Input area | zapolni prostor, višina 54 (Compact 46) na y 1; padding 0 / 16; `clipsContent` | |
| Input area/Query | namig y 18,5 / vrednost y 20 (Compact 14,5 / 16) | |
| Embedded action | 120 wide, besedilo »Iskanje« | 52 × 48 na y 0, ikona iskanja 22 × 22 na 15, 13 (izvirni SVG `search--state-default-size-22px.svg`, črta 2 bela) |

| State | Obroba variante | Large: Embedded action | Compact: Embedded action |
|---|---|---|---|
| Default | 1 INSIDE `#d9dde5` | **120 × 54 na y 1**, radij 0 / 7 / 7 / 0, `#3c7b94` | 52 × 48, radij 0 / 8 / 8 / 0 |
| Hover | 1 INSIDE `#d9dde5` | 120 × 56 na y 0, radij 0 / 8 / 8 / 0, `#174859` | `#174859` |
| Focus | Large 2 INSIDE `#3c7b94`; **Compact 2 INSIDE `#246bfd`** (Color/Border/Focus) | 120 × 56 na y 0 (x 638), radij 0 / 7 / 7 / 0 | x 506 |
| Filled | 1 INSIDE `#d9dde5` | 120 × 56 na y 0, radij 7 | |
| Error | **2 OUTSIDE** `#c5221f` (Input area na x 0, 640 širok) | 120 × 56 na x 640 | x 508 |
| Disabled | 1 INSIDE `#d9dde5`, opacity 0,45 | 120 × 56 na y 0, radij 7 | |

Gumb je narisan nad obrobo variante (izvoz: na y 0 je barva gumba, ne obrobe); desno od gumba
obroba ostane vidna (1 oz. 2 px).

## Search / Action (`5267:128`)

| Varianta | Mera | Polnilo | Radij | Vsebina |
|---|---|---|---|---|
| 1 Default, 48, Text 17 Medium | 108 × 48, padding 0 / 22 | `#3c7b94` | 8 | »Iskanje« Medium 17 / AUTO (okvir 53 × 17 na 27,5, 15,5) bela |
| 2 Hover, 48, 17 Medium | 108 × 48 | `#174859` | 8 | enako |
| 3 Default, 48, None | 60 × 48 | `#3c7b94` | 8 | Icon / → 15 × 18 na 22,5, 15 (izvirni SVG `arrow-right-search.svg`, bel) |
| 4 Hover, 48, None | 60 × 48 | `#174859` | 8 | enako |
| 5 Default, 56, Text 15 Bold | 120 × 56 | `#3c7b94` | 0 / 7 / 7 / 0 | »Iskanje« Bold 15 / AUTO (49 × 21 na 35,5, 17,5) |
| 6 Hover, 56, 15 Bold | 120 × 56 | `#174859` | 0 / 8 / 8 / 0 | enako |
| 7 Default, 48, None | 52 × 48 | `#3c7b94` | 0 / 8 / 8 / 0 | ikona iskanja 22 |
| 8 Hover, 48, None | 52 × 48 | `#174859` | 0 / 8 / 8 / 0 | ikona iskanja 22 |
| 9 Loading, 48, Text 15 Bold | 108 × 48, padding 0 / 22 | `#3c7b94` (Color/Text/Action) | 8 | »Iskanje« Bold 15 / AUTO (49 × 21 na 29,5, 13,5) |

**Primerjava z Gumbom** (`web/components/button/`, Primary Medium): Gumb ima padding 0 / 20,
pisavo Bold 16 / 23 in širino po besedilu; Action ima padding 0 / 22, Medium 17 (ali Bold 15),
fiksno širino 108 / 60 / 120 / 52 in pri ugnezdeni različici radij samo na desni. Zato je Action
zasebni del gradnika (`.ms-search__action`), ne Gumb.

## Search / Results (`3604:8512`)

Varianta: Auto Layout navpično, gap 24, širina 760, višina po vsebini.

| Plast | Vrednosti |
|---|---|
| Search row | kot Universal, Field obroba 1 `#d9dde5`; Query »Digitalno potrdilo« Medium 16, **`#000000` (Color/Brand/Black)** na 49, 20; Action = **varianta 9** (Bold 15, `#3c7b94` Color/Text/Action), besedilo »Iskanje« (Loading, Results) oz. »Išči« (Empty, Error; okvir 23 × 21 na sredini) |
| Results content | širina 760, višina po vsebini; polnilo `#ffffff`; obroba 1 INSIDE `#d9dde5` (Error: `#d32f2f` Color/Status/Error), v postavitvi; radij 12; Auto Layout navpično, gap 12; padding 24 (vsebina na x 25); `clipsContent` |
| Status heading (Loading), Empty heading, Error heading | Bold 20 / 29, `#000000` (Error: `#d32f2f`), širina 712 |
| Results heading | Bold 22 / 32, `#000000` |
| Results count, Empty help, Error help | Regular 14 / 20, `#57585a` (Color/Brand/Gray/700) |
| Loading skeleton (3 ×) | 520 × 16, 640 × 16, 640 × 16; radij 8; `#e6e7e9` (Color/Brand/Gray/100) |
| Search result (3 ×) | 712 × 75; Auto Layout navpično, gap 4; padding 14 / 0 / 14 / 0 |
| Result title | Bold 16 / 23, `#3c7b94` (Color/Text/Action), brez podčrtaja |
| Result description | Regular 14 / 20, `#57585a` |

Besedila: »Iščem rezultate …«, »Rezultati za »digitalno potrdilo««, »12 zadetkov«, »Ni rezultatov
za »digitalno potrdilo««, »Preverite zapis, uporabite širši izraz ali odstranite filtre.«,
»Rezultatov ni mogoče naložiti«, »Poskusite znova. Če se težava ponavlja, se vrnite pozneje.«.

## Search / Suggestion (`5267:129`) in Suggestions (`5272:2048`, `5272:2055`, `5272:3208`)

| Plast | Vrednosti |
|---|---|
| Suggestion Active | 759 × 44 (fiksno), polnilo `#f7f8fa` (Color/Components/Neutral/F7F8FA); padding 12 / 16; besedilo Medium 14 / 20 `#000000` |
| Suggestion Default | po vsebini × 44 (137, 148, 207), brez polnila; besedilo Regular 14 / 20 `#000000` |
| Suggestions row | kot Universal Focus: Field obroba 2 `#3c7b94`; vpisano »Dig« **Regular 16 `#57585a`** na 50, 18,5 (okvir 19); kazalec Typo na x 72; Action varianta 1 |
| Suggestions panel | 760 × 150; polnilo `#ffffff`; obroba 1 INSIDE `#d9dee5` (Color/Components/Neutral/D9DEE5, ne D9DDE5); radij 8; Auto Layout navpično, gap 0; padding 8 / 0 / 8 / 0, obroba v postavitvi (vrstice na x 1, y 9); `clipsContent`; obroba je narisana nad vrsticami |
| Suggestions | Auto Layout navpično, gap 8: vrstica (56) + panel (150) = 214 |

Senca panela: bridge učinkov ne vrne; izvoz ima okoli panela senco (alfa do 7 / 255 nad panelom, do
15 / 255 v spodnjih vogalih). Prilagojena na izvoz (numerično, Gaussov model, 2×): `0 8px 20px`
`rgb(15 23 41 / 0.14)`, odstopanje 0,5 / 255 (barva kot `--ms-shadow-card-hover`).

## Tipografija (vse Republika, letter-spacing 0, poravnava levo)

| Besedilo | Rez | Velikost / višina vrstice | Token |
|---|---|---|---|
| Namig, vpisano ob fokusu | Regular 400 | 16 / AUTO (19) | `--ms-type-body-16-auto-regular` |
| Vrednost | Medium 500 | 16 / AUTO (16) | `--ms-type-label-16-auto-medium` |
| Action (1, 2) | Medium 500 | 17 / AUTO (17) | `--ms-type-label-17-auto-medium` |
| Action (5, 6, 9) | Bold 700 | 15 / AUTO (21) | `--ms-type-label-15-auto-bold` |
| Predlog Active | Medium 500 | 14 / 20 | `--ms-type-label-14-20-medium` |
| Predlog Default | Regular 400 | 14 / 20 | `--ms-type-body-14-20-regular` |
| Naslov rezultatov (Loading, Empty, Error) | Bold 700 | 20 / 29 | `--ms-type-title-20-29-bold` |
| Naslov rezultatov (Results) | Bold 700 | 22 / 32 | `--ms-type-title-22-32-bold` |
| Naslov zadetka | Bold 700 | 16 / 23 | `--ms-type-label-16-23-bold` |
| Število, opis, pomoč | Regular 400 | 14 / 20 | `--ms-type-body-14-20-regular` |

## Stran (dokumentacijski okvir `3604:8395`)

- Desktop: polje in gumb v eni vrstici, največja uporabna širina 760 px.
- Mobile: »En stolpec pod 480 px · gumb polne širine«.
- Accessibility: 44 px dotik, jasen fokus, napake niso označene samo z barvo.
- Mobilni primeri (390, gradnik 342): »Ista komponenta se skrči na širino ekrana; polje zapolni
  razpoložljiv prostor, akcija ostane najmanj 44 px široka.« Narisani so v **eni vrstici**: Universal
  polje 222 + gumb 108, Compact 270 + 60.

## Česar bridge ni vrnil

- **Učinkov:** senca panela predlogov je prilagojena izvozu (zgoraj); drugod je primerjava pikslov
  brez sence.
- **Definicij lastnosti komponent** in **vezav besedilnih slogov** (slog v tabeli je določen po
  ujemanju lastnosti).
- **Stanj, ki jih Figma ne riše** (glej »Predpostavke«).

## Neskladja v Figmi (prenesena dobesedno)

1. Universal Default **nima obrobe** polja (slog obrobe je skrit), Compact Default jo ima; Universal
   Filled, Disabled in Results jo imajo.
2. Hover: Universal obroba `#174859` in ikona `#306276`, Compact obroba `#1b4741` in ikona ostane
   `#3c7b94`.
3. Error: Universal `#d32f2f` (Color/Status/Error), Compact in Embedded `#c5221f`; Embedded obroba
   OUTSIDE (zunaj mere), drugod INSIDE.
4. Focus: Universal brez namiga, Compact in Embedded z namigom; Embedded Compact obroba `#246bfd`,
   drugi `#3c7b94`.
5. Vrednost: Universal in Embedded `#57585a`, Compact `#162033`, Results `#000000`; ob fokusu
   (Suggestions row) je vpisano Regular 16 `#57585a`, sicer Medium 16. Besedilo ob fokusu zato
   spremeni rez.
6. Embedded Large Default: gumb 54 visok znotraj obrobe, radij 7; v vseh drugih stanjih 56 (prek
   obrobe), Hover radij 8.
7. Results: gumb je varianta 9 (»Loading«, Bold 15) v vseh štirih stanjih; Universal State=Results
   ima gumb Medium 17. Gradnik sledi setu Results (glej Predpostavke).
8. Suggestion Active je 759 širok in v panelu sega 1 px pod desno obrobo; Default se prilagodi
   besedilu.
9. Stran: pravilo »En stolpec pod 480 px · gumb polne širine« in mobilni primeri (ena vrstica pri
   342) si nasprotujejo. Gradnik sledi narisanim primerom in besedilu »polje zapolni razpoložljiv
   prostor, akcija ostane najmanj 44 px široka«.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Nativni `<input type="search">`** brez lastne obrobe v polju z ikono (obroba je na `__field`,
   ker ikona leži v njem). Polje je `border-box`: ob obrobi 2 se ikona in besedilo premakneta za 1
   px kot v Figmi. Brskalnikov gumb za brisanje (`::-webkit-search-cancel-button`) je skrit (Figma
   ga nima).
2. **Namig je 1,5 px nižje od vrednosti** (`transform: translateY(1.5px)` na `::placeholder`), enak
   izračun kot Vnosno polje: (48 − 19) / 2 + 15 = 29,5 in (48 − 16) / 2 + 12 = 28. Ob fokusu je
   vpisano Regular 16 / 19 (Suggestions row), namig je na isti osnovnici: premik 0.
3. **Metrike Republike Medium** pripete v `public/fonts/republika-web.css` (kot Vnosno polje).
4. **Širina besedila gumba je zaokrožena navzgor na celo piko** (`calc-size(max-content, round(up,
   size + 0.01px, 1px))`): Figma okvir »Iskanje« 53 × 17, besedilo na sredini gumba.
5. **Gumb pri Embedded prek obrobe:** gumb ima višino 56 (48) in stoji na sredini vsebine (54 / 52 /
   46), zato sega čez zgornjo in spodnjo obrobo kot v Figmi. Polje (Input area) je vedno 54 (46)
   visoko na sredini. Obroba OUTSIDE (Error) je senca z razširitvijo 2 px (`box-shadow: 0 0 0 2px`):
   sledi radiju, mera ostane 760 × 56, in je pod gumbom, katerega vogali (radij 7) jo pokrijejo kot v
   Figmi (`outline` bi bil narisan nad gumbom).
6. **Lebdenje** je stanje cele vrstice (`.ms-search__form:hover`), kot Figma Hover, kjer se hkrati
   spremenita polje in gumb.
7. **Ikone:** izvirni SVG-ji. Povečevalni stekli (20 in 22) sta v datoteki črti (krog in ročaj z
   zaobljenim koncem); narisani sta kot natančen obris teh črt (obroč in kapsula, številke iz
   datoteke), ker Chromium na GPU črto zgladi v štirih stopnjah: črta 75 različnih pikslov ob robovih
   (2×), obris 5. Puščica je polnilo, kot v datoteki. Chromium (v primerjavi pri 2×) nariše `<svg>`
   na celo CSS piko: puščica, ki je v Figmi na x 22,5 (15 px na sredini 60 px gumba), bi bila na 23;
   zato je `<svg>` 16 širok (prostor med paddingoma) in pol pike je v `viewBox` (`-0.5 0 16 18`).
8. **Kazalec** je brskalnikov (`caret-color: #3c7b94`), 1 px; Typo je v primerjavah izpuščen.
9. **Senca panela** je izmerjena iz izvoza (zgoraj): literal v CSS z opombo `TOKEN`.
10. **Predlog** je vrstica polne širine panela (cela vrstica je tarča za kazalec): Default v Figmi se
   prilagodi besedilu (brez polnila, videz enak); Active je 758 namesto 759 (konča se ob obrobi, ki
   je v Figmi narisana nad njim).
11. **Širina:** gradnik zapolni stolpec do 760 px (»največja uporabna širina«); polje zapolni prostor,
    gumb ima Figmino širino (108 / 60 / 120 / 52; besedilo, daljše od 64 px, gumb razširi).
12. **Fokus** polja je Figmina obroba, zato `outline: 0` na `<input>`.
13. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.
14. **Premik črk** (brskalnik nariše slog v vrstici višje kot Figma; izmerjeno z navpičnim profilom
    črnila proti izvozu pri 2×): Regular 14 / 20 in Medium 14 / 20 za 1,19–1,25 px, Bold 22 / 32 za
    1,06 px. Notranji `span` (`.ms-search__glyphs`, `.ms-search__heading-text`) se premakne za
    1,25 px oz. 1 px, okvir ostane na Figminem mestu. Tokenov ni: literal z opombo `TOKEN`
    (`--ms-type-body-14-20-regular-top`, `--ms-type-label-14-20-medium-top`,
    `--ms-type-title-22-32-bold-top`). Bold 20 / 29, Bold 16 / 23 in Bold 15 so na mestu (≤ 0,13 px).
15. **Okvir »Iskanje« Bold 15** je 48 (Figma 49): brskalnik izmeri 47,97 px, Figma več kot 48.
    Besedilo je na sredini gumba; okvir in črnilo sta do 0,5 px od Figme.
16. **Vsebina rezultatov** je 710 široka (760 − 2 × 24 − 2 × 1); Figma ima besedila fiksno 712 na
    x 25, 2 px čez rob vsebine. Prelomi so enaki.

## Modra tema (`theme="blue"`): primerek v mobilni glavi, ne varianta setov

Seti Iskalnik nimajo iskalnika za modro podlago. Figma ga ima samo kot primerek `Search / Compact` v
mobilnem meniju glave (stran Glava, `FINAL / Header / Mobile`, Theme=Blue, State=Open, `5190:1863`),
335 × 56, s preglasitvami:

| | Compact, State=Default | Primerek v glavi, Theme=Blue |
|---|---|---|
| Polje, polnilo | `#ffffff` Color/Surface/Base | brez (Color/Surface/Base / 0%) |
| Polje, obroba | 1 px `#d9dde5` | enako |
| Lupa | `#3c7b94` | `#ffffff` (Color/Surface/Base) |
| Namig | Regular 16 `#57585a` | Regular 16 `#ffffff` Color/Text/On primary |
| Gumb, polnilo | `#3c7b94` Color/Action/Primary | `#ffffff` Color/Surface/Base |
| Gumb, puščica | `#ffffff` | `#3c7b94` Color/Text/Action |

- Podlaga pod iskalnikom je `#3c7b94` (polnilo glave).
- Primerek je starejši: puščica je besedilo »→« (Bold 15), v setu FINAL ikona. Velja FINAL (ikona);
  v primerjavi je plast `Action/→` izvzeta.
- Figma riše samo State=Default. **Predpostavke:** pod kazalcem vrstica ostane enaka (obroba
  `#d9dde5`, gumb bel); ob fokusu je obroba polja 2 px bela (kot Compact, v barvi besedila); vneseno
  besedilo in kazalec sta bela; Napaka (rdeča obroba) in Onemogočeno (prosojnost 45 %) ostaneta kot
  v Compact.
- Universal in Embedded action modre teme v Figmi nimata: `theme="blue"` ju ne spremeni.
- Referenca za primerjavo je izrez primerka iz izvoza glave (`tools/web-figma/instref.mjs`,
  `.web-ref/iskalnik/compact-blue/`), mapa `tools/web-figma/maps/search-compact-blue.json`.

## Predpostavke (Figma jih ne določa)

- **Stanje »Rezultati«:** ko so prikazani rezultati (`results`), ima Universal vrstica obrobo 1
  `#d9dde5` (State=Results), vrednost `#000000` in gumb Bold 15 (set Results). Universal State=Results
  z gumbom Medium 17 je zato v primerjavi sprejeto odstopanje.
- **Kombinacije stanj:** fokus ima prednost pred napako in lebdenjem (kot Vnosno polje), napaka pred
  lebdenjem; lebdenje ne velja za onemogočen iskalnik.
- **Fokus gumba** (tipkovnica): Figma ga ne riše; ostane privzeti obroč brskalnika.
- **Povezava zadetka:** ob lebdenju `#174859` s podčrtajem, fokus 2 px `#246bfd` (kot Povezava z
  akcijo).
- **Napaka polja** je označena z obrobo in `aria-invalid`; besedila napake Figma ne riše (stran
  zahteva »napake niso označene samo z barvo«): besedilo naj da stran (npr. stanje Error rezultatov).
- **Predlogi** so seznam `listbox` pod poljem v toku strani (Figma Auto Layout, gap 8), ne plavajoče
  okno. Aktivna vrstica je izbrana s tipkovnico (puščici) ali kazalcem.
- **Oznaka polja** je vizualno skrita (Figma je ne riše).

## Preverjanje

Storybook (Edge, 2×), mape `tools/web-figma/maps/search-*.json`:

| Mapa | Set | Primeri | `compare.mjs` |
|---|---|---|---|
| `search-universal.json` | Universal | 16 (7 stanj v Privzeto in Vse različice, pravi hover in fokus) | ALL MATCH (34 KNOWN) |
| `search-compact.json` | Compact | 16 | ALL MATCH (32 KNOWN) |
| `search-embedded-action.json` | Embedded action | 28 | ALL MATCH (28 KNOWN) |
| `search-results.json` | Results | 8 | ALL MATCH (32 KNOWN) |
| `search-action.json` | Action (gumb v zgodbah) | 10 | ALL MATCH (11 KNOWN) |
| `search-suggestion.json` | Suggestion | 2 | ALL MATCH (3 KNOWN) |
| `search-suggestions-row.json` | Suggestions row | 1 | ALL MATCH (3 KNOWN) |
| `search-suggestions-panel.json` | Suggestions panel | 1 | ALL MATCH (2 KNOWN) |
| `search-suggestions.json` | Suggestions (vrstica + panel) | 3 (tudi pravo tipkanje in puščica) | ALL MATCH (15 KNOWN) |

`standalone.mjs` (koda iz zavihka Koda na prazni strani): vseh 9 map ALL EQUAL. `webcontrols.mjs`
(zgodbe in `DOCS=1`): brez STALE; NO EFFECT samo »Oznaka« (vizualno skrita oznaka polja).

Sprejeta odstopanja (`accept`, vsa z razlogom v mapi):
- **Robovi ikon** (zunaj besedil): 1–6 pikslov (2×) v privzetih stanjih, 52–143 pri Hover (temnejše
  polnilo, več pikslov čez prag); pokritost se razlikuje za do 1/8 na posameznih robnih pikslih,
  težišče do 0,06 px, skupno črnilo enako.
- **Embedded Error, vogala:** Compact 55 (18 + 18 vogal + ikona), Large 3: senca obrobe OUTSIDE
  ob zglajenem robu vogala gumba nad belim poljem.
- **Gumb kot koren** (mapa Action, Embedded): za zaobljenimi vogali gumba je obroba polja, v Figmi
  prozorno.
- **Universal State=Results:** gumb Bold 15 namesto Medium 17 (Predpostavke).
- **Okvirji:** puščica (svg 16 na x 22 namesto 15 na 22,5), »Iskanje« Bold 15 (48 / 49), vsebina
  rezultatov (710 / 712), predlog Active (758 / 759), predlog Default (polna širina / po besedilu),
  kazalec Figme v območju »Dig«.

Ni preverjeno: Firefox in Safari (WebKit).
