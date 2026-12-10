# Koračnik: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Koračnik« (`5054:2101`).
- **Komponenta:** `FINAL / Process navigation / Stepper / Blue`, component set `5210:281` (24 variant).
  Oznaka koraka: `FINAL / Process / Step marker` (`5272:268`, 6 variant), ikona
  `FINAL / Icon / Check / Stepper` (`5268:2747`, 13 × 20, `assets/check-stepper.svg`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/koracnik.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`).
- **Referenca za primerjavo:** `.web-ref/koracnik/stepper/ref.json` in `orientation-*-state-*-active-step-*.png`
  (ni v gitu).
- Stran nima dokumentacijskega okvira (le »Primeri / Stepper / controls« z oznakami koraka in
  »Primeri / Stepper / icons« z ikono): kdaj katera postavitev, Figma ne pove (glej Predpostavke).

V kodi (`stepper.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali je Figma nedosledna, je to zapisano v razdelkih »Nedoslednosti Figme«,
»Prilagoditve« in »Predpostavke«.

## Variante (Orientation × State × Active step)

| Orientation | State | Active step 1 | 2 | 3 | 4 | Mera |
|---|---|---|---|---|---|---|
| Horizontal | In progress | `5218:205` | `5210:233` | `5218:226` | `5218:247` | 1280 × 132 |
| Horizontal | Completed | `5218:355` | `5218:376` | `5218:397` | `5210:256` | 1280 × 132 |
| Horizontal | Error | `5218:502` | `5210:279` | `5218:523` | `5218:544` | 1280 × 132 |
| Vertical | In progress | `5218:268` | `5210:234` | `5218:297` | `5218:326` | 375 × 348 |
| Vertical | Completed | `5218:418` | `5218:446` | `5218:474` | `5210:257` | 375 × 348 |
| Vertical | Error | `5218:565` | `5210:280` | `5218:594` | `5218:623` | 375 × 348 |

Stanje koraka glede na State in Active step (k):
- **In progress:** koraki pred k Complete, korak k Current, za njim Upcoming.
- **Error:** koraki pred k Complete, korak k Error, za njim Upcoming.
- **Completed:** vsi koraki Complete; Active step ne spremeni ničesar (vse štiri variante so enake).

Povezava (connector) za korakom je Complete, če je ta korak Complete, sicer Upcoming.

## Gradnik (varianta)

Polnilo `#ffffff` (Color/Surface/Base); brez obrobe, radija in sence (piksli tik ob variantah v
`set.png` so prozorni).

### Horizontal (1280 × 132)

| Plast | Vrednosti |
|---|---|
| Varianta | Auto Layout navpično, gap 16, padding 16 / 24 / 16 / 24, višina fiksna 132. Vsebina je visoka 24 + 16 + 65 = 105 > 132 − 32 = 100: pri In progress je poravnava CENTER (vsebina od y 13,5, spodaj 13,5), pri Completed in Error MIN (od y 16, spodaj 132 − 121 = 11) |
| Progress summary | 1232 × 24, vodoravno, SPACE_BETWEEN, poravnava MIN (besedili zgoraj), gap 0, `clipsContent` |
| Frame 2 / Frame 3 (koraki) | 1232 × 65 pri x 24, y 56 (In progress 53,5), brez Auto Layouta |
| Frame 1 (vrsta oznak) | x 16, y −0,5 v Frame 2, 1216 × 40, vodoravno, gap 117, MIN / CENTER |
| Oznake | 40 × 40 pri x 0 / 386 / 772 / 1158 v Frame 1 (v varianti 40 / 426 / 812 / 1198; zadnja se konča pri 1238, 18 pred desnim robom Frame 2) |
| Povezava | 112 × 2, radij 99, x 157 / 543 / 929 v Frame 1 (117 za oznako, sredina med oznakama), y 19 (sredina oznake) |
| Naziv koraka | besedilo po vsebini, poravnava CENTER, pod oznako; y v Frame 2 po slogu: Complete 47 (Regular 13 / 18), Upcoming 45 (Regular 13 / 20), Current in Error 44 (Bold 13 / 20) |

### Vertical (375 × 348)

| Plast | Vrednosti |
|---|---|
| Varianta | padding 20 / 16 / 20 / 16, gap 12 (In progress brez Auto Layouta, enaki položaji). Vsebina 48 + 12 + 244 = 304 + 20 zgoraj; višina fiksna 348, zato je spodaj 24 |
| Progress summary | navpično, gap 4, po vsebini (48): naslov 24 + opis 20 |
| Steps list | y 80; vrstice 52 visoke, razmik 12 (4 × 52 + 3 × 12 = 244) |
| Vrstica koraka (Step k / …) | vodoravno, gap 12, CENTER, višina 52, radij 8, padding desno 8, `clipsContent`; trenutna vrstica / vrstica z napako ima polnilo in padding levo 8 |
| In progress, Completed | oznake pri x 16 (poravnane z naslovom), naziv pri 68; trenutna vrstica 8 … 359 (351 široka, 8 v levi padding), polnilo `#529dba` 8 % (Color/Stepper/Light / 8%) |
| Error | oznake pri x 24, naziv pri 76; vrstica z napako 16 … 359 (343), polnilo `#1b495a` 8 % (Color/Stepper/Dark / 8%) |
| Step label | navpično, gap 0: naziv (20) in pri trenutnem koraku / napaki opis (20) pod njim; vrstica ga centrira (y 16 za eno vrstico, 6 za dve) |
| Povezava | 2 × 12, radij 99, x = sredina oznake − 1 (35, pri Error 43), v razmiku 12 med vrsticama (Completed: y 132 / 196 / 260) |

## Oznaka koraka (Step marker, 40 × 40, radij 20, vsebina centrirana)

| Stanje | Polnilo | Obroba (INSIDE) | Vsebina |
|---|---|---|---|
| Complete | `#3e7c94` (Stepper/Primary) | 2 px `#3e7c94` | ✓ `#ffffff` (Surface/Base); Variant 1 (Vertical): ikona 13 × 20 centrirana (13,5; 10), vektor pri 14,90; 16,60; Variant 5 (Horizontal): vektor 10 × 7,58 centriran (15,00; 16,21) |
| Current | `#ffffff` | 2 px `#3e7c94` | številka Bold 14 / 20 `#3e7c94` |
| Upcoming | `#ffffff` | 1 px `#529dba` 65 % (Stepper/Light / 65%) | številka `#1b495a` (Stepper/Dark): Vertical Bold 14 / 20 (Variant 3), Horizontal Medium 14 / 20 (Variant 6) |
| Error | `#ffffff` | 2 px `#1b495a` (Stepper/Dark) | »!« Bold 14 / 20 `#1b495a` |

Številka: besedilo po vsebini (6–8 široko), centrirano, y 10.

## Tipografija

| Plast | Pisava | Velikost / line-height | Barva | Token |
|---|---|---|---|---|
| Naslov, Horizontal (»Korak 2 od 4«, »Postopek zaključen«) | Bold | 14 / 20 | `#3e7c94` (Stepper/Primary); Error `#1b495a` (Stepper/Dark) | `--ms-type-label-14-20-bold` |
| Naslov, Vertical | Bold | 16 / 24 | kot zgoraj | `--ms-type-label-16-24-bold` |
| Povzetek (»50 % postopka«, »Naslednji korak: …«) | Regular | 13 / 20 | `#57585a` (Text/Secondary) | `--ms-type-body-13-20-regular` |
| Naziv, Horizontal, Complete | Regular | 13 / 18 | `#000000` (Text/Primary) | `--ms-type-body-13-18-regular` |
| Naziv, Horizontal, Current / Error | Bold | 13 / 20 | `#1b495a` (Stepper/Dark) | `--ms-type-label-13-20-bold` |
| Naziv, Horizontal, Upcoming | Regular | 13 / 20 | `#57585a` (Text/Secondary) | `--ms-type-body-13-20-regular` |
| Naziv, Vertical, Complete | Regular | 14 / 20 | `#162033` (Components/Blue/162033) | `--ms-type-body-14-20-regular` |
| Naziv, Vertical, Current / Error | Bold | 14 / 20 | `#1b495a` | `--ms-type-label-14-20-bold` |
| Naziv, Vertical, Upcoming | Regular | 14 / 20 | `#57585a` | `--ms-type-body-14-20-regular` |
| Opis (»Trenutni korak«, »Potrebna je dopolnitev«) | Regular | 12 / 20 | `#1b495a` | `--ms-type-body-12-20-regular` |
| Številka oznake | Bold / Medium | 14 / 20 | glej Oznaka koraka | `--ms-type-label-14-20-bold` / `--ms-type-label-14-20-medium` |

Vsa besedila: letter-spacing 0, dekoracija NONE, širina po vsebini (WIDTH_AND_HEIGHT); nazivi v
Horizontal poravnava CENTER, ostalo levo.

## Besedila (Figma)

| | In progress (k od n) | Completed | Error (k) |
|---|---|---|---|
| Naslov | Korak k od n | Postopek zaključen | Napaka v k. koraku |
| Horizontal, desno | (k / n · 100) % postopka (25 / 50 / 75 / 100) | n od n opravljenih | Potrebna je dopolnitev |
| Vertical, pod naslovom | Naslednji korak: ‹naziv koraka k + 1›; pri zadnjem »Zadnji korak« | Vsi koraki so opravljeni. | Odpravite napako in nadaljujte. |
| Opis vrstice (Vertical) | Trenutni korak | – | Potrebna je dopolnitev |

Nazivi: Horizontal »Naziv koraka« ×4; Vertical »Osnovni podatki«, »Podatki vlagatelja«,
»Priloge«, »Pregled in oddaja«.

## Nedoslednosti Figme (kaj gradnik naredi)

1. **Horizontal Completed** ima pri vseh štirih Active step nazive iz In progress / Active step 2
   (naziv 2 Bold, 3 in 4 Upcoming, naziv 3 pri x 784 namesto pod oznako). Gradnik nariše vse
   nazive kot Complete, kot Vertical Completed. V primerjavi `accept` (naziv 4: barva, line-height,
   y; piksli nazivov 2 in 3).
2. **Nazivi v Horizontal niso pod sredino oznake:** naziv 2 ima sredino pri 452,5 (In progress,
   Completed) ali 445,5 (Error), oznaka 446; zadnji naziv 1220, oznaka 1218. Gradnik naziv
   centrira pod oznako (prvi in tretji se ujemata s Figmo). `accept` z izmerjenimi odmiki.
3. **Navpične povezave** so v In progress in Error ročno premaknjene (y 129 / 199 / 260, 130,9 …
   262,8); v Completed so točno v razmiku med vrsticama (132 / 196 / 260). Gradnik jih postavi v
   razmik. `accept` s številom pikslov.
4. **Error v Vertical je zamaknjen za 8 px desno** (oznake 24, nazivi 76, poudarjena vrstica od 16),
   In progress in Completed pa imata oznake pri 16 in poudarek 8 px v levem paddingu. Gradnik
   kopira oboje (vrstice v Error brez negativnega roba).
5. **Vsebina Horizontal je višja od variante** (105 v 100): In progress je zato 2,5 px višje kot
   Completed in Error. Gradnik kopira (padding 13,5 / 13,5 oziroma 16 / 11).
6. Prva navpična povezava ima ponekod radij 999, druge 99: oba se na širini 2 skrčita na 1 px.
7. Ikona ✓ je v Vertical primerek ikone 13 × 20 (Variant 1), v Horizontal vektor (Variant 5):
   razlika 0,097 / −0,389 px. Gradnik nariše isto ikono in jo v Horizontal premakne za razliko.
8. Besedilo »Naslednji korak: Pregled in oddaja« Figma meri nekaj stotink nad 190 px (okvir 191),
   brskalnik 189,94; rob črnila je enak.

## Prilagoditve brskalnika

- **Pol pike:** Frame 1 je v Frame 2 pri y −0,5 (oznake pri 55,5). Chromium škatlo, postavljeno na
  pol pike, nariše na naslednji celi piki (izmerjeno: povezava pri 75 namesto 74,5), zato je zamik
  `transform: translateY(-0.5px)`, spodnji rob seznama pa 0,5 manjši (11 − 0,5 = 10,5). In progress
  je 2,5 px višje: seznam se začne pri 53 (13,5 + 24 + 15,5, oznake na celi piki), spodaj 13,5.
- **Zadnja oznaka v Horizontal** se v Figmi konča 18 pred desnim robom (Auto Layout s fiksnimi
  razmiki), prva je 16 od levega: vrsta oznak ima padding 16 / 18, oznake so razporejene enakomerno
  (pri 1280: 40 / 426 / 812 / 1198, kot v Figmi).
- **Ikona ✓:** SVG je cela notranjost oznake (36 × 36 znotraj obrobe 2, `viewBox="-11.5 -8 36 36"`,
  ikona 13 × 20 centrirana). SVG škatla pri 13,5 (pol pike) je narisana 0,5 px desno (izmerjeno:
  65 različnih pikslov proti 1). V Horizontal pot `translate(0.097px, -0.389px)` = vektor Variant 5
  (14,999; 16,209) − vektor Variant 1 (14,902; 16,598); izmerjeno 0 različnih pikslov.
- **Premik črk (izmerjeno s črnilom):** Regular 14 / 20 brskalnik nariše 1,25 px višje kot Figma
  (kot Regular 14 v vrstici 16), Medium 14 / 20 1 px višje: notranji `span` s `top` (okvir ostane).
  Tokena `--ms-type-body-14-20-regular-top` in `--ms-type-label-14-20-medium-top` še ne obstajata
  (vrednost je v CSS z opombo `TOKEN:`). Ostali slogi so v 0,5 px brez premika.
- **Širina po vsebini:** povzetek v Horizontal (desno poravnan) in Step label v Vertical imata
  širino, zaokroženo navzgor na celo piko (`calc-size(max-content, round(up, size + 0.01px, 1px))`),
  kot Figmin hug okvir.

## Primerjava (`tools/web-figma/maps/stepper.json`)

Primeri: vseh 24 variant v »Privzeto« (`orientation: auto`, širina 1280 / 375) in v »Vse
različice«. Plasti z enako potjo (štirje »Naziv koraka«, več oznak in povezav istega stanja)
compare.mjs primerja le zadnjo; ostale nazive je preveril `inkall` (robovi črnila vseh besedilnih
plasti), piksli zunaj besedil pokrijejo vse oznake in povezave. Brez preverjanja okvirja
(`box: false`): Frame 1 (ni svojega elementa), vrstice brez polnila v Vertical (nevidne; Figma jih
postavlja pri x 8, 16 ali 24), Steps list v In progress (v Figmi 8 širši za poudarek), Icon / ✓
(SVG je 36 × 36, glej zgoraj).

Sprejeta odstopanja (`accept`, vsa iz Nedoslednosti): zadnji naziv v Horizontal 1,5–2 px levo;
naziv 2 v In progress 6,5 px levo (77–103 pikslov); Completed v Horizontal: nazivi kot Complete
(225 pikslov, naziv 4 barva / line-height / y); navpične povezave do 3 px (76–179 pikslov) in radij
999; oznaka ✓ v Vertical 1 piksel na oznako; širina povzetka v In progress 3 (1,06 px).

## Predpostavke (Figma ne določa)

- **Postavitev po širini:** privzeto `orientation="auto"`: vodoravna, ko je gradnik širok vsaj
  768 px, ožji navpičen (container query na gradniku). Figma ima le 1280 in 375; 768 je širina
  tablice v datoteki (Glava, Noga).
- Daljši nazivi v Horizontal se prelomijo, širina največ 120 px (= 2 × (24 + 16 + 20): prvi naziv
  ne seže čez levi rob gradnika); povezava je največ za 2 × 16 px ožja od prostora med oznakama.
- Opis (»Trenutni korak«, »Potrebna je dopolnitev«) je le pri trenutnem koraku in koraku z napako
  v navpični postavitvi, kot v Figmi; `steps[i].description` ga zamenja.
- Za bralnike zaslona: seznam `<ol>` z imenom iz naslova, trenutni korak `aria-current="step"`,
  stanje koraka kot vizualno skrito besedilo (»zaključeno«, »napaka«, »ni še opravljeno«), oznaka
  (številka, ✓) je `aria-hidden`.
- Vrstni red vrednosti State v kontrolah sledi platnu Figme (In progress, Completed, Error).
