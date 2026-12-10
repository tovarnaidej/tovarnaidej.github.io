# Pregled pred oddajo: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Vnosna polja«.
- **Komponenta:** `FINAL / Form / Review`, component set `3604:9089`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/vnosna-polja.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`).
- **Referenca za primerjavo:** `.web-ref/review/ref.json` in `layout-*-state-*.png` (ni v gitu).

V kodi (`review.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali Figma česa ne določa, je to zapisano v razdelkih »Prilagoditve« in
»Predpostavke«.

## Variante (lastnosti Layout in State)

| Layout | State | Node | Mera | Obroba kartice | Vsebina (x, y) |
|---|---|---|---|---|---|
| Desktop | Complete | `3604:9090` | 640 × 334 | 1 px `#d9dde5` INSIDE | 25, 25 |
| Desktop | Missing | `3604:9107` | 640 × 332 | brez | 24, 24 |
| Mobile | Complete | `3604:9124` | 390 × 442 | 1 px `#d9dde5` INSIDE | 25, 25 |
| Mobile | Missing | `3604:9141` | 390 × 440 | brez | 24, 24 |

Missing se od Complete razlikuje v dveh stvareh: tretja vrednost je »Dokument manjka« v barvi
`#d32f2f` (Color/Status/Error) in kartica nima obrobe (zato je 2 px nižja in vsebina 1 px bolj
levo in višje). Obroba je vključena v postavitev (INSIDE, vsebina pri 25 = 1 + 24).

## Postavitev

| Plast | Vrednosti |
|---|---|
| Kartica (varianta) | Auto Layout navpično, gap 20, MIN / MIN; širina fiksna (640 / 390), višina po vsebini; padding 24 / 24 / 24 / 24; radij 12; polnilo `#ffffff` (Color/Surface/Base); obroba glej zgoraj; `clipsContent` false |
| Heading | Desktop: besedilo po vsebini (WIDTH_AND_HEIGHT) 170 × 32; Mobile: širina zapolni (342), višina po vsebini 32 |
| Vrstica (`Review / Osebni podatki`, `Review / Naslov`, `Review / Dokumenti`) | padding 12 / 0 / 12 / 0, MIN / MIN, `clipsContent` true. Desktop: vodoravno, gap 16, 592 × 64 (zapolni). Mobile: navpično, gap 16, 342 × 100 |
| Data | Auto Layout navpično, gap 4, MIN / MIN, višina po vsebini (40), `clipsContent` true. Desktop: širina fiksna 480. Mobile: zapolni (342) |
| Edit action | besedilo po vsebini (WIDTH_AND_HEIGHT) 34 × 20. Desktop: x 496 v vrstici (480 + 16), y 12. Mobile: pod Data (x 0, y 68 = 12 + 40 + 16) |

Položaji v varianti Desktop / Complete (x, y): Heading 25, 25; vrstice 25, 77 / 161 / 245; Data
25, 89; naslov vrstice 25, 89; vrednost 25, 113; Uredi 521, 89. Mobile / Complete: vrstice 25, 77 /
197 / 317; Uredi 25, 145. Pri Missing je vse 1 px levo in višje.

Senc ni: piksli zunaj kartic so v izvozih prozorni, primerjava pikslov zunaj besedil je 0.

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Figma slog |
|---|---|---|---|---|---|---|
| Heading »Pregled podatkov« | Republika Bold (700) | 22 | AUTO (okvir 32) | 0 % | `#000000` (Color/Text/Primary) | Components/Title/22–Auto/Bold |
| Naslov vrstice (»Osebni podatki« …) | Republika Bold (700) | 14 | AUTO (okvir 20) | 0 % | `#000000` (Color/Text/Primary) | Components/Label/14–Auto/Bold |
| Vrednost (»Ana Novak · ana@example.si« …) | Republika Regular (400) | 14 | AUTO (okvir 16) | 0 % | `#57585a` (Color/Brand/Gray/700) | Components/Body/14–Auto/Regular |
| Vrednost, ki manjka (»Dokument manjka«) | Republika Regular (400) | 14 | AUTO (okvir 16) | 0 % | `#d32f2f` (Color/Status/Error) | Components/Body/14–Auto/Regular |
| Edit action »Uredi« | Republika Bold (700) | 14 | AUTO (okvir 20) | 0 % | `#3c7b94` (Color/Text/Action) | Components/Label/14–Auto/Bold |

Vsa besedila: poravnava levo, zgoraj, dekoracija NONE. Naslov vrstice in vrednost: širina zapolni
Data, višina po vsebini.

Vsebina v Figmi: Osebni podatki / Ana Novak · ana@example.si; Naslov / Dunajska cesta 1, 1000
Ljubljana; Dokumenti / potrdilo.pdf · 1,8 MB (Missing: Dokument manjka).

## Odzivnost (kje se postavitev preklopi)

Figma ima dve postavitvi (640 in 390), prelomne točke pa ne. Gradnik zapolni širino stolpca in
postavitev izbere po **svoji širini** (poizvedba vsebnika na kartici, `container: ms-review /
inline-size`): **Desktop, ko je vsebina kartice široka vsaj 530 px (kartica 578 px)**, pod tem
Mobile.

- 530 = vrstica Desktop brez krčenja: Data 480 + gap 16 + Uredi 34. Vsebina kartice je v obeh
  stanjih širina − 48 (obroba 1 + padding 24 / 22 ali brez obrobe 24 / 24), torej kartica 578.
  Pri 640 je Desktop, pri 390 Mobile.
- Zakaj ne `@media` po širini okna: gradnik stoji v stolpcu obrazca, ne čez celo okno; isti CSS
  mora isto pokazati v Storybooku, na strani Dokumentacija, v kopiji iz zavihka Koda in na strani.
  `@media` bi v kopiji na oknu 1280 pokazal Desktop tudi v 390 px širokem stolpcu. Opisni seznam
  (`<dl>`, glej Semantika) pa preprečuje prelom brez poizvedbe (naslov in vrednost nista v skupnem
  elementu).
- Posledica: kartica širino dobi od starša (omejitev `inline-size`). V staršu, ki se prilagaja
  vsebini (`inline-block`, element vrstice `flex` brez `flex: 1`), ji določi širino.
- Izmerjeno na prazni strani s kopirano kodo (kartica čez celo okno): 320, 360, 390, 420, 480,
  529, 577 → Mobile; 578, 600, 640, 800 → Desktop. Brez prekrivanja in vodoravnega drsenja, tudi z
  dolgim e-naslovom in dolgim naslovom (prelom kjerkoli, `overflow-wrap: anywhere`).

## Semantika

- Naslov je `<h2>` … `<h6>` (lastnost `headingLevel`, privzeto 2).
- Vrstice so en opisni seznam `<dl>`: vsaka vrstica je `<div>` z `<dt>` (naslov), `<dd>` (vrednost)
  in `<dd>` z dejanjem (kot »summary list« GOV.UK). Figma okvir `Data` zato nima svojega elementa:
  naslov in vrednost sta v mreži vrstice (glej Prilagoditve 3).
- »Uredi« je povezava (`href`) ali gumb (`onEdit`); dostopno ime je »Uredi Osebni podatki«
  (`aria-labelledby` = dejanje + naslov vrstice), vidno besedilo je na začetku imena.

## Česar bridge ni vrnil

- **Definicij lastnosti komponente:** znani sta le Layout in State iz imen variant. Naslov,
  vrstice in oznaka dejanja so v gradniku lastnosti po vsebini plasti.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Učinkov** izpis plasti nima; odsotnost senc potrjuje primerjava pikslov.
- **Prelomne točke** med Desktop in Mobile (glej Odzivnost).

## Nedoslednosti v Figmi

1. **Missing nima obrobe kartice**, Complete jo ima (in zato drugačno višino in položaje). Verjetno
   spodrsljaj: stanje vsebine ne bi smelo spremeniti okvira. Gradnik Figmo kopira dobesedno
   (glej Predpostavke).
2. Mobile / Missing: besedilo naslova je »Pregled podatkov « (s presledkom na koncu), barva je vezana
   na Color/Brand/Black namesto Color/Text/Primary (obe `#000000`). `compare.mjs` besedila primerja
   brez obrezovanja in te razlike ne more sprejeti (`accept`), zato je naslov v primerih
   Mobile / Missing izpuščen; s kopijo orodja, ki obreže presledek, se ujema (robovi črnila
   T +0,5, B −0,5).
3. Complete: vrstice in naslov so fiksno široki in segajo 2 px v desni padding (Prilagoditve 2);
   verjetno bi morali zapolniti širino.
4. Mobile / Complete: »Uredi« ima barvo vezano na Color/Action/Primary, ostale variante na
   Color/Text/Action (obe `#3c7b94`). Gradnik povsod uporabi Color/Text/Action.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Line-height AUTO je v tokenih zapisan v px** (višina Figma okvira): Bold 22 → 32, Bold 14 →
   20, Regular 14 → 16. Bold 14 se ujema (težišče črnila −0,08 px). Regular 14 in Bold 22 Figma
   nariše niže: Chromium vzpon in spust zaokroži posebej (Regular 14: 12,82 + 3,64 → 13 + 4 = 17,
   v okvirju 16 osnovnica 12,5; Bold 22: 24,40 + 7,11 → 24 + 7 = 31, v 32 osnovnica 24,5), Figma
   ima 13,75 oziroma 25,5 (izmerjeno: težišče črnila −1,24 in −1,00 px). Črke premakne notranji
   `span` s `position: relative; top: 1.25px` (vrednost) in `top: 1px` (naslov); okvir elementa
   ostane na Figma mestu. Po popravku: težišče vrednosti −0,22 px (Chromium črke pri 2× postavi na
   celo napravno piko), naslova 0,00; robovi črnila do 0,5 px.
2. **Desna notranja razdalja 22 pri obrobi.** Pri Complete so vrstice, Data (Mobile) in naslov
   (Mobile) v Figmi fiksno široki 592 / 342 (= širina − 2 × 24) in se začnejo pri 25: obroba jih
   premakne, ne zoži, zato segajo 2 px v desni padding. `padding-right: 22px` (24 − 2 × 1) to
   kopira; pri Missing (brez obrobe) je 24. Vidno ni (vrstice nimajo polnila), vpliva le na prelom
   dolgega besedila.
3. **Širina kartice:** v component setu fiksna (640 / 390), gradnik zapolni stolpec; širino določi
   nadrejena postavitev.
4. **Data brez elementa:** `<dl>` dovoli v `<div>` vrstice le `<dt>` in `<dd>`, zato je vrstica
   mreža: Desktop stolpca `minmax(0, 480px)` in `max-content` z razmikom 16, vrstici z razmikom 4
   (naslov nad vrednostjo, Uredi v prvi vrstici desno); Mobile en stolpec, Uredi v tretji vrstici z
   `margin-top: 12px` (Figma gap 16 − razmik vrstic 4). V primerjavi so okvirji `Data` izpuščeni
   (`ignore`); njihova vsebina (naslov, vrednost) je preverjena.
5. **Heading:** Desktop po vsebini (`align-self: flex-start`), Mobile zapolni širino, kot v Figmi.
6. **`clipsContent` vrstice in Data ni prenesen:** višina je po vsebini, rez ni viden;
   `overflow: hidden` bi pri pomanjšanem stolpcu odrezal besedilo.
7. **Dolge vrednosti** (e-naslov, ime datoteke): `overflow-wrap: anywhere` na naslovu, naslovu
   vrstice in vrednosti; Figma tega ne prikaže.
8. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.

## Predpostavke (Figma jih ne določa)

- **Obroba pri Missing:** gradnik sledi Figmi dobesedno: kartica z vsaj eno vrstico, ki manjka
  (`missing`), nima obrobe (`.ms-review--missing`). Če oblikovalec potrdi, da je to spodrsljaj,
  zadošča odstraniti to eno pravilo v `review.css`.
- **Lebdenje nad »Uredi«:** podčrtano besedilo (barva ostane `#3c7b94`).
- **Fokus na »Uredi«** (s tipkovnico, `:focus-visible`): obroba 2 px `#3c7b94`
  (Color/Action/Primary, kot fokus vnosnega polja), 2 px od besedila.
- **Stanje je izpeljano iz podatkov:** Missing = vsaj ena vrstica z `missing: true`.

## Preverjanje

`PORT=… node tools/web-figma/compare.mjs --map tools/web-figma/maps/review.json` (Edge, 2×):
8 primerov (4 variante v Privzeto in v Vse različice), ALL MATCH brez `accept`. Mere, obrobe,
radiji, barve in slogi besedil enaki; robovi črnila do ±0,5 px; zunaj besedil 0 različnih pikslov
(znotraj 0,75–0,97 % pikslov: glajenje robov). `standalone.mjs`: ALL EQUAL (8).
`webcontrols.mjs` (zgodbe in Dokumentacija): »Raven naslova« namenoma ne spremeni videza.

Ni preverjeno: Firefox in Safari (WebKit).
