# Noga strani: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Noga
  strani« (`5055:3681`).
- **Komponente:** `FINAL / Footer / Responsive` (component set `5055:3682`, 15 variant), njena dela
  `FINAL / Link / With arrow / Footer` (`5272:1530`, 3 variante), `FINAL / Footer / Link group`
  (`5272:2937`, 10 variant) in ikona `FINAL / Icon / Arrow right / Footer` (`5268:3151`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/noga.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`); okvirji strani
  `FINAL / Primeri / Footer / controls | icons | rows` kažejo le dela (povezavo s puščico, ikono, skupino
  povezav), brez pravil o odzivnosti.
- **Referenca za primerjavo:** `.web-ref/noga/footer/ref.json` in PNG-ji variant (ni v gitu).
- **Ikona:** izvirni SVG puščice je v `assets/arrow-right-footer.svg` (vse tri različice imajo isto pot,
  razlikujejo se le v barvi); gradnik vzame pot (`?raw`), barva je barva besedila povezave.

V kodi (`footer.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati ali Figma česa ne določa, je to v razdelkih »Prilagoditve«, »Nedoslednosti Figme« in
»Predpostavke«.

## Variante (Theme × Viewport × Size × State)

| Theme | Viewport | Size | State | Node | Mera | Polnilo |
|---|---|---|---|---|---|---|
| Light | Desktop | Extended | Default | `5055:3683` | 1440 × 329 | `#ffffff` Color/Surface/Base |
| Light | Desktop | Standard | Default | `5055:3730` | 1440 × 262 | `#ffffff` |
| Light | Desktop | Compact | Default | `5055:3757` | 1440 × 180 | `#ffffff` |
| Light | Mobile | Extended | Default | `5055:3781` | 343 × 658 | `#ffffff` |
| Light | Mobile | Standard | Default | `5055:4062` | 343 × 523 | `#ffffff` |
| Light | Mobile | Compact | Default | `5055:3769` | 343 × 335 | `#ffffff` |
| Dark | Desktop | Extended | Default | `5055:3897` | 1440 × 329 | `#174859` Color/Brand/Blue/700 |
| Dark | Desktop | Extended | Focused | `5055:3944` | 1440 × 329 | `#174859` |
| Dark | Desktop | Standard | Default | `5055:3841` | 1440 × 262 | `#174859` |
| Dark | Desktop | Standard | Focused | `5055:3868` | 1440 × 274 | `#184252` Color/Components/Blue/184252 |
| Dark | Desktop | Compact | Default | `5055:3818` | 1440 × 180 | `#184252` |
| Dark | Desktop | Compact | Focused | `5055:3829` | 1440 × 180 | `#184252` |
| Dark | Mobile | Extended | Default | `5055:4025` | 343 × 658 | `#174859` |
| Dark | Mobile | Standard | Default | `5055:4004` | 343 × 489 | `#174859` |
| Dark | Mobile | Compact | Default | `5055:3993` | 343 × 301 | `#174859` |

Velikost določa vsebino: **Compact** ima le ime organizacije in ime spletnega mesta; **Standard** še
opis, povezavo »Pomoč uporabnikom« in dve skupini povezav (Storitve, O spletnem mestu), desno;
**Extended** štiri skupine (Vsebine, Storitve, Pomoč, O spletnem mestu) levo za blokom znamke in vrsto
partnerjev (EU, NextGenerationEU, NIO, I FEEL SLOVENIA; Mobile brez I FEEL SLOVENIA).

## Postavitev

Varianta: Auto Layout navpično, gap 0, širina fiksna, višina po vsebini; dva okvirja:

| Plast | Desktop (1440) | Mobile (343) |
|---|---|---|
| Footer main | navpično, gap 28, padding 36 / 48 / 32 / 48, brez polnila | navpično, gap 24, padding 28 / 20 / 28 / 20 |
| Footer columns (Extended, Standard; Light Compact) | vodoravno, MIN / MIN, širina 1344 (FIXED), višina po vsebini; gap: Extended Dark 70, Extended Light 72, Standard Dark 627, Standard Light 652 | – (Brand, skupine in partnerji so v Footer main) |
| Brand | navpično, gap 8, širina 260 (FIXED), višina po vsebini (136 / 54) | enako; Light Standard 303 (po vsebini: opis 303), Light Compact 186 (po vsebini) |
| Skupine, Extended | v Footer columns za Brand: 4 × 205 pri x 330 / 605 / 880 / 1155 (Dark, korak 275) oz. 332 / 609 / 886 / 1163 (Light, korak 277) | okvir »Frame 5«: navpično, gap 24, 303 široko |
| Skupine, Standard | okvir »Frame 3 / 4«: vodoravno, gap 72 (Dark) / 44 (Light), 482 / 454 široko, pri x 887 (Dark) / 912 (Light) | neposredno v Footer main (gap 24) |
| Partnerji (Extended) | vodoravno, gap 12, WRAP, po vsebini 385 × 39, pri y 200 | enako; Dark širina FIXED 323, Light po vsebini 249 |
| Legal bar | vodoravno, gap 20, MIN / MIN, padding 18 / 48 / 18 / 48, višina 58 | navpično, gap 12, padding 18 / 20 / 18 / 20 |
| © besedilo | zapolni širino (HEIGHT), 19 visoko, y 18 | po vsebini (WIDTH_AND_HEIGHT) |
| Pravne povezave | po vsebini, 22 visoke, v vrsti (gap 20) | vsaka v svoji vrstici (gap 12) |

Desni rob vsebine na namizju (Figma vsebino Footer columns pusti čez okvir, glej Nedoslednosti 1):
Extended Dark 1440 − 48 − 1360 = **32**, Extended Light 1440 − 48 − 1368 = **24**, Standard Dark
1440 − 48 − 887 − 482 = **23**, Standard Light 1440 − 48 − 912 − 454 = **26**.

### Brand

| Plast | Položaj (x, y) | Mera | Velikost okvira |
|---|---|---|---|
| Ime organizacije | 0, 0 | 132 × 26 | WIDTH_AND_HEIGHT |
| Ime spletnega mesta | 0, 34 | 127 × 20 | WIDTH_AND_HEIGHT |
| Opis | 0, 62 | 260 × 44 (2 vrstici) | HEIGHT (širina 260; Light Mobile Standard 303) |
| Link / Text and arrow | 0, 114 | 157 × 22 | po vsebini |

**Povezava s puščico** (`5272:1530`): Auto Layout vodoravno, gap 8, MIN / CENTER, po vsebini 157 × 22,
`clipsContent`; besedilo 134 × 22 pri 0, 0; `Icon / Arrow` 15 × 22 pri 142, 0, `clipsContent`;
puščica (vektor) 10,96 × 9,55 pri 1,875, 6,45 (pot iz SVG, viewBox 0 0 15 22).

### Skupina povezav (`5272:2937`)

- Desktop (Size 118px / 86px): navpično, gap 10, širina 205 (FIXED), višina po vsebini (3 povezave: 118,
  2: 86). »Group heading« vodoravno, gap 8, po vsebini (53 × 22); naslov Bold 15/22. Povezave so
  besedila »›  Novice« (znak ›, dva presledka, besedilo), po vsebini, 22 visoka, pri y 32 / 64 / 96.
- Mobile (Size 29px): 303 × 29, samo »Group heading«: vodoravno, gap 8, MIN / CENTER, širina 303
  (FIXED); naslov zapolni (283 × 22, HEIGHT, y 3,5); znak »+« 12 × 29 pri 291, 0 (Regular 20/29).
  Odprte skupine Figma ne riše (Predpostavke).
- Variant 1–3, 6, 8, 9 so med seboj enake (razlikujejo se le po imenu).

### Partner

Okvir z obrobo 1 px INSIDE (v postavitvi: besedilo pri 13, 10), radij 4, padding 9 / 12 / 9 / 12,
po vsebini (EU 43 × 39, NextGenerationEU 134, NIO 48, I FEEL SLOVENIA 124); besedilo Bold 13/19.

## Barve

| Plast | Dark (vse) | Light Desktop | Light Mobile Extended | Light Mobile Standard, Compact |
|---|---|---|---|---|
| Polnilo | `#174859` Brand/Blue/700; Desktop Compact `#184252` Components/Blue/184252 | `#ffffff` Surface/Base | `#ffffff` | `#ffffff` |
| Legal bar | `#1d4b5c` Components/Blue/1D4B5C | `#f2f7f9` Components/Neutral/F2F7F9 | `#edf5f8` Surface/Input | `#f2f7f9` |
| Ime organizacije | `#ffffff` Text/On primary | `#000000` Text/Primary | `#000000` | `#182125` Components/Neutral/182125 |
| Ime spletnega mesta, opis | `#ffffff` | `#174859` Brand/Blue/700 | `#174859` | `#535e63` Components/Neutral/535E63 |
| Pomoč uporabnikom (besedilo in puščica) | `#ffffff` (puščica Surface/Base) | `#174859` | `#174859` | `#1d4b5c` Components/Blue/1D4B5C |
| Naslov skupine, »+« | `#ffffff` | `#000000` | `#000000` | `#000000` |
| Povezave skupine | `#ffffff` | `#174859` | – (zaprte) | – |
| Partner: obroba / besedilo | `#8cb8c7` Components/Blue/8CB8C7 / `#ffffff` | `#d1d2d4` Border/Default / `#1d4b5c` | enako | – |
| © besedilo | `#ffffff` | `#57585a` Text/Secondary | `#000000` | `#535e63` |
| Pravne povezave | `#ffffff` | `#174859` | `#174859` | `#1d4b5c` |
| Obroč fokusa (Focused) | `#ffffff` Surface/Base, 2 px INSIDE, radij 2 | – | – | – |

Senc ni (piksli zunaj variant so v izvozu prozorni).

## Tipografija

| Plast | Pisava | Velikost / vrstica | Letter-spacing | Token |
|---|---|---|---|---|
| Ime organizacije | Republika Bold (700) | 18 / 26 | 0 | `--ms-type-title-18-26-bold` |
| Ime spletnega mesta | Republika Regular (400) | 14 / 20 | 0 | `--ms-type-body-14-20-regular` (+ `-top` 1,25 px) |
| Opis, Pomoč uporabnikom, povezave skupine | Republika Regular (400) | 15 / 22 | 0 | `--ms-type-body-15-22-regular` |
| Naslov skupine | Republika Bold (700) | 15 / 22 | 0 | `--ms-type-label-15-22-bold` |
| »+« (Mobile) | Republika Regular (400) | 20 / 29 | 0 | `--ms-type-title-20-29-regular` |
| Partner | Republika Bold (700) | 13 / 19 | 0 | `--ms-type-label-13-19-bold` |
| © besedilo | Republika Regular (400) | 13 / 19 | 0 | `--ms-type-body-13-19-regular` |
| Pravne povezave: Dark, Light Mobile Extended | Republika Regular (400) | 13 / 22 | 0 | `--ms-type-body-13-22-regular` |
| Pravne povezave: Light Desktop, Light Mobile Standard / Compact | Republika Regular (400) | 15 / 22 | 0 | `--ms-type-body-15-22-regular` |

Vsa besedila: poravnava levo, zgoraj. Bridge vezave besedilnega sloga ne vrne: token je izbran po
družini, rezu, velikosti in višini vrstice. Nobeno besedilo ni podčrtano.

Besedila variant: »Ime organizacije« / »Ime spletnega mesta« / »Kratek opis organizacije ali spletnega
mesta.« / »© 2026 Ime organizacije«; Light Mobile Standard in Compact: »REPUBLIKA SLOVENIJA« /
»Portal državne uprave« / »Informacije in storitve državne uprave na enem mestu.« / »© 2026
Ministrstvo za digitalno preobrazbo«. Pravne povezave: Desktop »Zasebnost, Piškotki, Izjava o
dostopnosti, Pogoji uporabe«; Mobile »Zasebnost, Piškotki, Dostopnost, Pogoji uporabe«, Light Mobile
Standard in Compact še »Upravljavec« na začetku.

## Odzivnost (kje se postavitev preklopi)

Figma ima dve postavitvi (1440 in 343), prelomnih točk pa ne. Noga izbere postavitev po svoji širini
(container query, ne `@media`):

- **Namizna od 890 px:** najožja širina, v kateri ob bloku znamke stojita dva stolpca povezav v
  Figminih merah: 48 + 260 + 70 + 205 + 70 + 205 + 32 = 890 (Extended Dark; Light 886, Standard Dark
  48 + 260 + 70 + 482 + 23 = 883). Ožje bi stolpci stali vsak v svoji vrsti, česar Figma ne kaže; tam je
  mobilna postavitev (narisana pri 343).
- **Stolpci povezav (Extended)** so mreža stolpcev širine 205 z gapom 70 / 72, kolikor jih gre v vrsto:
  4 od 1440 px (točno Figmina širina: 48 + 260 + 70 + 4 × 205 + 3 × 70 + 32 = 1440), 3 od 1165, 2 od
  890; preostali gredo v naslednjo vrsto. **Standard** stolpca poravna desno.
- Opis je širok 260 (Light Mobile Standard 303), v ožji nogi največ toliko, kolikor je prostora.

## Prilagoditve brskalnika

- **Okvirji besedila po vsebini** (Pomoč uporabnikom pred puščico, pravne povezave v vrsti, besedila
  partnerjev v okvirju) so cele pike, zaokrožene navzgor
  (`calc-size(max-content, round(up, size + 0.01px, 1px))`), da elementi za njimi stojijo kot v Figmi.
- **Znak »›  «** pred povezavo skupine je del besedila (dva presledka ohrani `white-space: pre`), za
  bralnik zaslona skrit (`aria-hidden`).
- **Regular 14/20** (ime spletnega mesta): brskalnik ga nariše 1,25 px višje kot Figma; premik je v
  tokenu `--ms-type-body-14-20-regular-top` na notranjem `span`, okvir ostane na Figminem mestu.
- **Obroč fokusa** je psevdo-element (`::after`, `inset: -6px`, obroba 2 px, radij 2), ne Figmin okvir v
  postavitvi (Nedoslednosti 4): okvir 4 + 2 px okoli povezave, kot v Figmi, vsebina se ne premakne.

## Rezultat primerjave (`tools/web-figma/maps/footer.json`)

32 primerov: vsaka varianta v Privzeto in v Vse različice, pri Extended in Standard Focused še pravi
fokus na »Zasebnost« (Privzeto). Vse enako, razen znanih odstopanj (`accept`):
- **Footer columns, širina okvira** (Desktop Extended, Standard): 1360 / 1368 / 1369 / 1366 proti 1344
  (Nedoslednosti 1; vsebina je na Figminem mestu).
- **»›  Objave«, »›  Obrazci in vloge«, »›  Varstvo osebnih podatkov«:** brskalnik izmeri 55,98 /
  113,98 / 175,98, Figma okvir 57 / 115 / 177 (1,02 px); robovi črnila do 0,5.
- **Puščica:** 44 pik nad pragom, vse znotraj okvira puščice (Chromium pot v SVG zgladi drugače;
  brez premika je razlika najmanjša, okvir poti do 0,5 px).
- **Mobile Dark Extended, Partnerji:** 249 proti FIXED 323 (Nedoslednosti 5).
- **Focused** (Nedoslednosti 4): premaknjena vsebina, druga višina in polnilo Standard, drugi obroč. Obroč
  sam je preverjen posebej: izrez okvira fokusa iz Figme in obroča iz spleta, poravnan za premik
  postavitve (6 px), ima 0 pik nad pragom (največja razlika vsote kanalov 54).

## Nedoslednosti Figme (kopirane dobesedno, razen kjer je napisano drugače)

1. **Footer columns presega svoj okvir:** 1344 širok (FIXED), vsebina pa je pri Extended Dark 1360,
   Extended Light 1368, Standard Dark 1369, Standard Light 1366 široka (fiksni gap 70 / 72 / 627 / 652).
   Kopirano: vsebina na namizju konča 32 / 24 / 23 / 26 px od desnega roba (desni padding Footer main).
2. **Različni razmiki med stolpci:** Extended Dark 70, Light 72; Standard Dark 72, Light 44. Kopirano.
3. **Različne barve po celicah** (tabela Barve): Dark Desktop Compact `#184252` (drugje `#174859`); Light
   Mobile Extended Legal bar `#edf5f8` (drugje `#f2f7f9`), © `#000000`, pravne povezave 13/22; Light
   Mobile Standard in Compact drug nabor barv (`#182125`, `#535e63`, `#1d4b5c`) in pravne povezave 15/22;
   Light Desktop pravne povezave 15/22, Dark 13/22. Kopirano po celicah (tema × velikost × postavitev).
4. **Focused:** Figma okvir fokusa (padding 4, obroba 2 INSIDE, radij 2) postavi v postavitev: povezava se
   premakne za 6 px desno in navzdol, Brand zraste za 12 (Standard 262 → 274), v Legal bar se © skrči za
   12 in centrira (y 19,5), Extended Focused ima gap stolpcev 44 (širina po vsebini 1256) in Partnerje
   pri y 212. Standard Focused ima polnilo `#184252`, Standard Default `#174859`. Hkrati sta v fokusu dve
   povezavi (Pomoč uporabnikom in Zasebnost). **Ni kopirano:** obroč ne premakne vsebine in ne spremeni
   polnila; v fokusu je en element (stran ima en fokus). Odstopanja so v primerjavi `accept`.
5. **Mobile Dark Extended:** Partnerji imajo širino FIXED 323 (sega 20 px v desni padding), Light po
   vsebini 249. Videz enak; v primerjavi `accept` za širino okvira.
6. **Mobile Light Standard / Compact** imata drugo vsebino (REPUBLIKA SLOVENIJA …) in Brand po vsebini
   (303 / 186), drugje 260 fiksno. Kopirano (vsebina je podatek, širina po celici).

## Predpostavke

- **Pomen:** `<footer>`; vsaka skupina je `<nav>` z imenom iz svojega naslova (`aria-labelledby`), naslov
  skupine je naslov ravni `headingLevel` (privzeto 2); pravne povezave so `<nav>` z imenom `legalLabel`
  (privzeto »Pravna obvestila«), partnerji seznam z imenom `partnersLabel` (»Partnerji«).
- **Mobilne skupine** so razkritja: naslov je gumb (`aria-expanded`, `aria-controls`), povezave so
  skrite, dokler skupina ni odprta. Odprta skupina (Figma je ne riše): povezave pod naslovom z razmikom
  10, kot na namizju, znak »+« postane »−«. Na namizju gumba ni (naslov je besedilo), povezave so vedno
  vidne.
- **Fokus** (`:focus-visible`) na vseh povezavah in gumbih noge: Dark bel obroč kot v Figmi; Light (Figma
  ga nima) `#246bfd` Color/Border/Focus. Lebdenja in pritiska Figma nima: povezave ob lebdenju dobijo
  podčrtaj (projektna navada), kazalec roke.
- **Vrstica stolpcev** (Extended, ko se stolpci prelomijo): razmik 28 (kot med stolpci in partnerji).
- **Pravne povezave** se v ozki namizni nogi prelomijo v več vrst (razmik med vrstami 12, kot na mobilni).
- **Zgodba »Fokus«** vsili fokus na prvo povezavo, ki jo ima Figma v fokusu (Pomoč uporabnikom; pri
  Compact Zasebnost), ne na obe hkrati.
