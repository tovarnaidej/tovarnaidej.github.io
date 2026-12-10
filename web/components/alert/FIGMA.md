# Obvestilo: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Obvestila« (`5054:1824`).
- **Komponente:**
  - `FINAL / Alert / Responsive`, component set `5054:1955` (Theme=Primary × Type × Viewport);
  - osem ločenih komponent `FINAL / Alert / Responsive/Light/<Type>/<Viewport>` (`5054:2028` … `5054:2090`): Theme Light;
  - deli: `FINAL / Status / Icon / Alerts` (`5271:41`), `FINAL / Link / With arrow / Alerts` (`5271:40`),
    `FINAL / Icon / Check / Alerts` (`5268:2506`), `FINAL / Icon / Arrow right / Alerts` (`5268:2505`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/obvestila.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`, in `set.png` seta Primary).
- **Referenca za primerjavo:** `.web-ref/obvestila/alert-primary/ref.json`, `.web-ref/obvestila/alert-light/ref.json`
  in PNG-ji variant (ni v gitu). Statusna ikona in povezava s puščico sta preverjeni v obvestilih.
- **Ikone:** izvirni SVG-ji iz Figme so v `assets/` (kljukica Primary / Default imata isto pot, razlikujeta
  se le v barvi; puščica). Gradnik vzame pot (`?raw`), barva je barva besedila.
- **Dokumentacija na strani** (`5054:1841`): »Komponenta uporabniku sporoča pomemben izid, opozorilo,
  napako ali nevtralno informacijo. Barva vedno dopolnjuje ikono in besedilo, nikoli ju ne nadomešča.
  Anatomija: statusna ikona · jasen naslov · razlaga · neobvezna akcija · neobvezno zapiranje.« Uporaba:
  eno obvestilo eno sporočilo; kratek naslov; napaka z naslednjim korakom; obvestil s pomembno
  odločitvijo ali napako ne zapiramo samodejno. Primerov uporabe na strani ni.

V kodi (`alert.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali Figma česa ne določa, je to zapisano v razdelkih »Prilagoditve«,
»Neskladja v Figmi« in »Predpostavke«.

## Variante

| Theme | Type | Viewport | Node | Mera | Close | Povezava |
|---|---|---|---|---|---|---|
| Primary | Success | Desktop | `5054:1956` | 720 × 114 | da | »Poglej podrobnosti« |
| Primary | Success | Mobile | `5054:1966` | 380 × 131 | ne | »Poglej podrobnosti« (okvir 137, glej Neskladja) |
| Primary | Warning | Desktop | `5054:1974` | **724** × 114 (širina po vsebini) | da | »Poglej podrobnosti« |
| Primary | Warning | Mobile | `5054:1984` | 380 × 131 | ne | »Poglej podrobnosti« |
| Primary | Error | Desktop | `5054:1992` | 720 × 114 | da | »Poskusi znova« |
| Primary | Error | Mobile | `5054:2002` | 380 × 131 | ne | »Poskusi znova« |
| Primary | Information | Desktop | `5054:2010` | 720 × 135 | da | »Poglej podrobnosti« |
| Primary | Information | Mobile | `5054:2020` | 380 × 152 | ne | »Poglej podrobnosti« |
| Light | Success | Desktop | `5054:2090` | 720 × 114 | da | »Poglej podrobnosti« |
| Light | Success | Mobile | `5054:2028` | 380 × 131 | ne | »Poglej podrobnosti« |
| Light | Warning | Desktop | `5054:2080` | 720 × 114 | da | »Poglej podrobnosti« (okvir 137) |
| Light | Warning | Mobile | `5054:2036` | 380 × 131 | ne | »Poglej podrobnosti« |
| Light | Error | Desktop | `5054:2060` | 720 × 114 | da | »Poskusi znova« |
| Light | Error | Mobile | `5054:2044` | 380 × 131 | ne | »Poskusi znova« |
| Light | Information | Desktop | `5054:2070` | 720 × 135 | da | »Poglej podrobnosti« |
| Light | Information | Mobile | `5054:2052` | 380 × 152 | ne | `Link / Text and arrow` (s puščico) |

Vsebina: Success »Sprememba je bila uspešno shranjena«, Warning »Pred nadaljevanjem preverite
podatke«, Error »Dejanja ni bilo mogoče dokončati«, Information »Pomembno obvestilo«. Sporočilo:
»Kratko pojasnilo sporočila z jasnim naslednjim korakom za uporabnika.« (Information: »Spremljajte
pomembne informacije in pravočasno preverite podrobnosti, ki vplivajo na izvedbo postopka.«). V Figmi
ima besedilo povezave na koncu dva presledka (»Poglej podrobnosti  «); podčrtaj jih ne zajame (izvoz:
podčrtaj od x 75 do 191,5), okvir jih ne šteje (117): v spletu jih ni.

## Postavitev

| Plast | Desktop | Mobile |
|---|---|---|
| Varianta | Auto Layout vodoravno, MIN / MIN, gap 16; padding 18 / 18 / 18 / 0; širina fiksna, višina po vsebini; radij 6; `clipsContent` false | gap 12; padding 16 / 14 / 16 / 0 |
| Obroba | samo levo (`strokeWeight` mixed, INSIDE, vključena v postavitev): Primary 6 px, Light 4 px (izmerjeno v izvozu: 12 / 8 napravnih pik, zgoraj, desno in spodaj 0) | enako |
| Status accent | RECTANGLE 5 × višina vsebine, radij 3, **brez vidnega polnila** (slog »… / Hidden«, `fills` prazen; v izvozu ga ni): le prostor. x = debelina obrobe (6 / 4) | enako |
| Status icon | 32 × 32, radij 16, Auto Layout CENTER / CENTER; x = obroba + 5 + gap (Primary 27, Light 25), y 18 | Primary 23, Light 21, y 16 |
| Content | navpično, gap 6, MIN / MIN, širina FIXED = preostanek vrstice (567 / Light 569 / Warning Primary 571), višina po vsebini | 299 / Light 301 |
| Naslov | po vsebini (WIDTH_AND_HEIGHT), 24 visok | enako |
| Sporočilo | **stalna širina 590** (HEIGHT), širše od Content | **stalna širina 235** (HEIGHT), ožje od Content |
| Povezava | po vsebini (117 × 21; »Poskusi znova« 88 × 21) | enako |
| Close | 44 × 44, Auto Layout MAX / MIN (»×« zgoraj desno: x 30, 14 × 33); x 658 (= 720 − 18 − 44), y 18 | ni ga |

Višina: 18 + Content + 18 (Desktop: 24 + 6 + 21 + 6 + 21 = 78 → 114; Information 99 → 135);
16 + Content + 16 (Mobile: sporočilo v dveh vrsticah, 99 → 131; Information v treh, 120 → 152).

Statusna ikona (`5271:41`): »!« 6 × 27 pri 13, 2,5; »×« 11 × 27 pri 10,5, 2,5; »i« 5 × 27 pri 13,5,
2,5 (sredina, okvir po vsebini v celih pikah); kljukica `Icon / Check` 16 × 27 pri 8, 2,5, pot
12,86 × 9,75 pri 1,80, 9,20.

Povezava s puščico (`5271:40`): Auto Layout vodoravno, gap 8, MIN / CENTER, po vsebini 139 × 21;
besedilo 117 × 21; `Icon / Arrow` 14 × 21 pri 125, 0 (pot 10,23 × 8,91 pri 1,75, 7,09).

## Barve

| Plast | Primary (vse vrste) | Light Success | Light Warning | Light Error | Light Information |
|---|---|---|---|---|---|
| Polnilo | `#3c7b94` Color/Action/Primary | `#ffffff` Color/Surface/Base | `#ffffff` | `#ffffff` | `#ffffff` |
| Leva obroba | `#ffffff` Color/Surface/Base, 6 px | `#447972` Color/Action/Secondary, 4 px | `#b57000` Color/Components/Amber/B57000 | `#d32f2f` Color/Status/Error | `#3c7b94` Color/Border/Primary |
| Krog ikone | `#225669` Color/Components/Blue/225669 | `#ebf7f0` Components/Neutral/EBF7F0 | `#fff8e1` Components/Amber/FFF8E1 | `#fdefef` Components/Neutral/FDEFEF | `#ebf4f8` Components/Neutral/EBF4F8 |
| Znak ikone | `#ffffff` (kljukica Color/Surface/Base, »!« »×« »i« Color/Text/On primary) | `#268650` Components/Green/268650 / Variant 2 | `#b57000` Amber/B57000 | `#d32f2f` Status/Error | `#3c7b94` Color/Text/Action |
| Naslov | `#ffffff` Color/Text/On primary | `#000000` Color/Text/Primary | enako | enako | enako |
| Sporočilo | `#f0f7fa` Components/Neutral/F0F7FA | `#000000` Color/Text/Primary | enako | enako | enako |
| Povezava | `#ffffff` Color/Text/On primary | `#3c7b94` Color/Text/Action | `#3c7b94` | `#d32f2f` Color/Status/Error | `#3c7b94` (puščica `#3c7b94` Color/Action/Primary) |
| »×« zapiranja | `#ffffff` Color/Text/On primary | `#268650` Green/268650 / Variant 2 | `#b57000` | `#d32f2f` | `#3c7b94` Color/Text/Action |

Senc ni (piksli zunaj variant so v izvozu prozorni; primerjava zunaj besedil 0 razen spodaj naštetega).

## Tipografija

| Plast | Pisava | Velikost / višina vrstice | Letter-spacing | Dekoracija | Figma slog (po ujemanju) | Token |
|---|---|---|---|---|---|---|
| Naslov | Republika Bold (700) | 16 / 24 | 0 % | – | Components/Label/16–24/Bold | `--ms-type-label-16-24-bold` |
| Sporočilo | Republika Regular (400) | 14 / 21 | 0 % | – | Components/Body/14–21/Regular | `--ms-type-body-14-21-regular` |
| Povezava | Republika Bold (700) | 14 / 21 | 0 % | podčrtano | Components/Link/14–21/Bold · underline | `--ms-type-link-14-21-bold-underline` |
| Znak ikone »!« »×« »i« | Republika Bold (700) | 18 / 27 | 0 % | – | Components/Title/18–27/Bold | `--ms-type-title-18-27-bold` (+ `-top` 1 px) |
| »×« zapiranja | Republika Regular (400) | 22 / 33 | 0 % | – | Components/Title/22–33/Regular | `--ms-type-title-22-33-regular` |

Vsa besedila: poravnava levo, zgoraj. Podčrtaj: položaj in debelina iz pisave (Republika Bold, tabela
post: underlinePosition −562, underlineThickness 102 od 2048 enot), v izvozu vrstici 190–191 (2×).

## Česar bridge ni vrnil

- Debelin obrobe po straneh (`strokeWeight: "mixed"`): izmerjene v izvozih (zgoraj).
- Definicij lastnosti komponent in vezav besedilnih slogov (slogi so po ujemanju lastnosti).
- Učinkov: odsotnost senc potrjuje primerjava pikslov.

## Postavitev po širini (kje se preklopi)

Figma ima dve postavitvi (720 in 380), prelomne točke pa ne. Obvestilo zapolni širino stolpca in
postavitev izbere po svoji širini (container query na `.ms-alert`, ne `@media`): **namizna od 480 px**,
ožja mobilna. Zakaj 480: namizna postavitev porabi 153 px za obrobo, ikono, razmike, »×« in padding
(6 + 5 + 16 + 32 + 16 + 16 + 44 + 18), pri 480 ostane stolpcu besedila 327 px, kar je več kot
mobilni stolpec pri Figmini širini 380 (299): ob preklopu nobeno besedilo ne postane ožje kot v
Figmini mobilni različici. Enaka meja kot pri Harmoniki.

## Prilagoditve brskalniku

1. **Dva elementa:** `.ms-alert` meri širino (`container: ms-alert / inline-size`), `.ms-alert__body`
   je Figmina varianta. Element ne more poizvedovati sam po sebi, padding in gap pa se po postavitvi
   razlikujeta.
2. **Status accent** nima vidnega polnila: v spletu ni elementa, njegova širina je v levem paddingu
   (Desktop 5 + 16 = 21, Mobile 5 + 12 = 17). V mapi primerjave je pod `ignore`.
3. **Obroba** je `border-left` (6 / 4 px) z radijem 6: notranji rob je raven kot v izvozu.
4. **Sporočilo:** Figma širina 590 / 235 je `width` z `max-width: 100%`. Na namizju je 590 širše od
   stolpca (567): sporočilo je omejeno na stolpec, prelomi so enaki (»… na izvedbo« / »postopka.«).
5. **Kljukica:** Chromium `<svg>` nariše na celi CSS piki (2,5 → 3, kljukica 0,5 px prenizko,
   izmerjeno proti točni geometriji poti). Postavljena je na 2 in premaknjena s `transform:
   translateY(0.5px)` (transformacija se ne zaokroži): 2 + 0,5 = 2,5 kot v Figmi.
6. **Premik črk:** Bold 18 / 27 brskalnik nariše 1 px višje (token `--ms-type-title-18-27-bold-top`);
   Regular 22 / 33 (»×« zapiranja) prav tako 1 px višje (izmerjeno z robom črnila, zgoraj in spodaj
   −1,0 px): `top: 1px` na notranjem elementu, tokena še ni (`/* TOKEN: --ms-type-title-22-33-regular-top */`).
7. **Okvirji po vsebini** (znak ikone, »×«, besedilo povezave pred puščico) so cele pike, zaokrožene
   navzgor (`calc-size(max-content, round(up, size + 0.01px, 1px))`).
8. **Podčrtaj:** `text-underline-offset: 0.2744em` (562 / 2048) in `text-decoration-thickness:
   from-font`, kot pri Povezavi z dejanjem.
9. **Vrsta za bralnik zaslona** je vizualno skrit `span` v ikoni (»Napaka: « …), zunaj okvira naslova.

## Neskladja v Figmi (kopirano, kot je narisano)

1. **Light / Information / Mobile** (`5054:2052`) edina ima gap **4** (drugje 12), desni padding **11**
   (drugje 14) in širino po vsebini; zato je ikona pri x 13 (drugje 21) in Content 320 širok. Edina ima
   tudi povezavo s puščico (`Link / Text and arrow`). Gradnik razmike kopira (pravilo za Light
   Information v mobilni postavitvi); puščica je lastnost `linkArrow` (v zgodbah vklopljena le tam).
2. **Primary / Warning / Desktop** (`5054:1974`) je 724 široka (širina po vsebini, Content 571): v
   zgodbah je okvir 724.
3. **Sporočilo stalne širine** 590 (Desktop, širše od Content 567) in 235 (Mobile, ožje od Content 299):
   glej Prilagoditve 4. V mobilni postavitvi se sporočilo prelomi pri 235 tudi, ko je stolpec širši.
4. **Besedilo povezave stalne širine 137** v Primary Success Mobile in Light Warning Desktop (drugod
   117 po vsebini): v spletu po vsebini (117), črnilo je enako (`accept`).
5. **Light Success**: obroba `#447972` (Color/Action/Secondary, zelenomodra), ikona in »×« pa
   `#268650` (zelena). Kopirano.
6. **Mobile nima gumba za zapiranje** (Desktop ga ima). Glej Predpostavke.
7. Status accent (vse variante) ima slog »… / Hidden« brez polnila: neviden.

## Predpostavke (Figma jih ne določa)

- **Zapiranje v mobilni postavitvi:** z `onClose` je gumb × tudi v mobilni postavitvi, enak kot na
  namizju (44 × 44, »×« zgoraj desno), za stolpcem besedila z gapom postavitve (12). Figma ga v
  Mobile nima; brez njega obvestila na telefonu ne bi bilo mogoče zapreti.
- **Puščica na temi Primary** (Figma je nima): v barvi povezave (bela).
- **Fokus s tipkovnico** (povezava, »×«): `outline` 2 px, odmik 2 px; Light `#246bfd`
  (Color/Border/Focus), Primary bel (Color/Text/On primary; modra obroba na modri podlagi ni vidna).
- **Lebdenje, pritisk:** Figma jih ne riše; povezava in »×« ostaneta enaka (kazalec roka).
- **Vloge:** Success in Information `role="status"` (vljudno), Warning in Error `role="alert"`
  (nujno); `role` se da preglasiti. Živa regija prebere vsebino, ko se obvestilo pojavi ali spremeni;
  obvestilo, ki je na strani že ob nalaganju, bralniki večinoma ne preberejo samodejno.
- **Naslov** je odstavek (`<p>`), ne naslov dokumenta: obvestilo ni razdelek strani.
- **Dolga besedila** se prelomijo (`overflow-wrap: anywhere`); naslov se prelomi v širini stolpca.
- **Vrsta za bralnik:** Uspešno, Opozorilo, Napaka, Obvestilo (`typeLabel` jo zamenja).
- **Po zaprtju** gumb izgine skupaj z obvestilom: starš (`onClose`) naj fokus premakne na smiselno
  mesto (npr. na element, ki je obvestilo sprožil).

## Preverjanje (10. 12. 2026, Edge, 2×)

- `compare.mjs`, mapi `alert-primary.json` in `alert-light.json`: vsaka od 16 variant v Privzeto in v
  Vse različice (32 primerov): **ALL MATCH (16 cases, 18 KNOWN)** za vsako mapo. Robovi črnila vseh
  besedil do 0,5 px. Znana odstopanja (`accept`):
  - sporočilo na namizju: okvir 567 / 569 / 571 namesto Figmine stalne širine 590 (Neskladja 3);
  - naslov »Sprememba je bila uspešno shranjena«: okvir 269,88 namesto 271 (Figma besedilo, širše od
    270, zaokroži navzgor; brskalnik ga izmeri 0,12 px ožje), črnilo do 0,5 px;
  - besedilo povezave 117 namesto 137 v Primary Success Mobile in Light Warning Desktop (Neskladja 4);
  - piksli zunaj besedil: Primary Success 31 (robovi kljukice: Chromium gladi poti v SVG v korakih
    po 1/4 pokritosti; proti točni geometriji poti Figma 1, splet 21 pik nad pragom), Light 2
    (notranji rob 4 px leve obrobe v zgornjem in spodnjem zaobljenem vogalu, po 1 pika), Light
    Success 3 (vogala + 1 pika kljukice).
  - `Status accent` je pod `ignore` (neviden); brez `ignore` je število različnih pik enako (obroba
    pod njim je preverjena).
- `standalone.mjs`: ALL EQUAL (16 cases) za vsako mapo.
- `webcontrols.mjs` (zgodbe in z `DOCS=1`): 10 sprememb, brez STALE in NO EFFECT.
- Pogledano: širine 300, 479, 480, 600, 1000; dolg naslov, dolga beseda v sporočilu, dolgo
  besedilo povezave s puščico (720 in 360); fokus s tipkovnico (povezava, »×«); zapiranje.

Ni preverjeno: Firefox in Safari (WebKit).
