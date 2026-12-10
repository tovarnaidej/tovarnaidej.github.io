# Glava: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Glava«
  (`3604:6666`).
- **Komponente:** `FINAL / Header / Desktop / Inline` (`5189:175`, 2 varianti), `… / Desktop / Dropdown`
  (`5190:1835`, 6), `… / Desktop / Compact` (`5190:1848`, 4), `… / Mobile` (`5190:1863`, 6),
  `… / Desktop / Two rows` (`5190:1866`, 2), `FINAL / Header / Menu item / A bela` (`5169:49`) in
  `… / B modri pas` (`5169:52`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/glava.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`, grafike `.web-ref/glava/graphics/*.svg`);
  okvirji strani `Header_web_1440px_*` (`5054:187` … `5054:1006`) kažejo ista stanja pri 1440 px.
- **Referenca za primerjavo:** `.web-ref/glava/<set>/ref.header.json` (izpeljana iz izvoza z
  `.web-ref/glava/header-ref.mjs`, glej »Izpeljana referenca«), slike variant, `set.png` (ni v gitu).

V kodi (`header.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali Figma česa ne določa, je to v razdelkih »Prilagoditve« in »Predpostavke«;
nedoslednosti Figme so v razdelku »Nedoslednosti Figme«.

## Variante

| Set | Varianta | Node | Mera |
|---|---|---|---|
| Inline | Theme=Light / Blue | `5188:168`, `5189:172` | 1440 × 111 |
| Dropdown | Theme=Light / Blue, State=Closed | `5190:1817`, `5190:1820` | 1440 × 111 (Light: 1445, glej Nedoslednosti) |
| Dropdown | State=Open, State=Active | `5190:1823`, `5190:1826`, `5190:1829`, `5190:1832` | 1440 × 273 |
| Compact | State=Closed | `5190:1836`, `5190:1839` | 1440 × 72 |
| Compact | State=Open | `5190:1842`, `5190:1845` | 1440 × 426 |
| Mobile | State=Closed / Open / Submenu | `5190:1849` … `5190:1860` | 375 × 700 (s statusno vrstico telefona, 42 px) |
| Two rows | Navigation=White / Blue | `5190:1864`, `5190:1865` | 1440 × 168 |
| Menu item | A bela / B modri pas | `5169:49`, `5169:52` | 77 × 57 |

Polnilo variante: Light `#ffffff` (Color/Surface/Base), Blue `#3c7b94` (Color/Action/Primary). Two
rows: zgornja vrstica vedno bela, spodnji pas White `#ffffff` ali Blue `#3c7b94`.

## Skupni deli

| Del | Vrednosti |
|---|---|
| Logotip RS (`RS_gov_si-logo`) | 85 × 25; Light grb `#529dba` (Color/Stepper/Light), napis `#000000`; Blue vse `#ffffff` |
| Logotip strani (`SPOT_logo`) | 200 × 44 (Mobile 127 × 28); Light `#3c7b94`, Blue `#ffffff` |
| Postavka navigacije | Regular 16 / 25, razmik črk 0,1 px, okvir po vsebini (poravnava RIGHT); Light `#000000` (Color/Text/Primary), Blue `#ffffff` (Color/Text/On primary) |
| Puščica (`Down_Arrow_3_`) | 7 × 4, polnilo in obroba 0,3 px (CENTER) v barvi besedila; 12 px za besedilom postavke, 6 px za »SI« (Inline 5) |
| Orodja (»Iskanje«, »Pomoč«, »SI«) | Regular 16 / 17, razmik črk 0,1 px; lupa 16 × 16 je 6 px za besedilom, pri y 1 okvira besedila; med orodji 30 px |
| Gumb (`Button / Primary`) | 141 × 48, radij 8, padding 0 / 20, oznaka Bold 16 / Auto (101 × 23). Light: `#3c7b94`, oznaka `#ffffff`. Blue: `#ffffff`, oznaka `#162033` (Color/Components/Blue/162033) |
| Prijava SI-PASS | 158 × 48, radij 5, polnilo `#ffffff`; Light obroba 1 px `#000000` (INSIDE); grafika (`Layer 1`) 127 × 26: odtis `#f26627`, napis `#252525` (vektorja) |
| Lupa (Inline) | 18 × 18 |

Položaj grafike v gumbu SI-PASS in obroba na Blue:

| Set | Tema | Obroba | Grafika (x, y v gumbu) |
|---|---|---|---|
| Inline, Compact, Mobile (`Rectangle 20` + `Layer 1`) | Light | 1 px `#000000` | 15, 11 |
| Inline, Compact, Mobile | Blue | brez | 15, 11 |
| Dropdown, Two rows (`Frame 6`, Auto Layout, obroba v postavitvi, padding 11 / 16 / 11 / 15) | Light | 1 px `#000000` | 16, 12 |
| Dropdown | Blue, Closed | 1 px `#ffffff` | 16, 12 |
| Dropdown | Blue, Open / Active | brez | 15, 11 |

## Inline (1440 × 111)

- Logotipa: RS pri 100, 12; stran pri 100, 51 (Light) oziroma 100, 52 (Blue: `Frame 10`, navpično,
  gap 15).
- Vrstica (`Frame 5`): 468, 49, 872 × 48; Auto Layout vodoravno, gap 29, navpično na sredini. Vsebina:
  5 postavk (58 / 59 / 60 / 60 / 60 × 25), Gumb 141 × 48, SI-PASS 158 × 48, lupa 18 × 18, »SI« +
  puščica (26 × 17: »SI« 14, puščica pri x 19, y 7). Desni rob 1340.

## Dropdown (1440 × 111 / 273)

- Vsebina (`Frame 8`): 100, 12, 1240 × 85. Logotipa kot Inline (Light 0 / 39, Blue 0 / 40).
- Orodja (`Group 31`): 1133, 16, 207 × 17: »Iskanje« + lupa (72), »Pomoč« (48) pri 1235, »SI« + puščica
  (27) pri 1313.
- Vrstica (`Frame 7`): 481, 49, 859 × 48; gap 28. Postavka: besedilo + puščica (gap 12; puščica pri y 11
  okvira besedila), 77 / 78 / 79 / 79 / 79 × 25; Gumb; SI-PASS.
- **State=Open:** odprta postavka Bold 16 / 25, razmik črk 0,1 px, Light `#3c7b94` (Color/Text/Action),
  Blue `#ffffff`; njena puščica obrnjena navzgor. Podmeni (`Rectangle 4`): 327, 99, 229 × 162, radij 8,
  obroba 1 px (INSIDE) Light `#3c7b94` 31 % (Color/Border/Primary / 31%), Blue `#ffffff` 31 %; polnilo
  Light `#ffffff`, Blue brez (0 %). Postavke podmenija (`Content`): 207 × 42 pri x 338, y 111 / 159 /
  207 (korak 48); besedilo Regular 17 / 25, razmik črk 0,1 px, na sredini, Light `#000000`, Blue
  `#ffffff`. Varianta je 273 visoka: 12 px pod podmenijem.
- **State=Active:** kot Open, druga postavka podmenija ima pas (`Rectangle 16` / `17`): y 153 … 207 (6 px
  nad in pod postavko), x 328 … 556 (Light, čez desno obrobo) oziroma 328 … 555 (Blue); Light
  `#3c7b94` z besedilom `#ffffff`, Blue `#ffffff` z besedilom `#3c7b94` (Color/Text/Action).

## Compact (1440 × 72 / 426)

- Logotipa (`Frame 9`): 100, 14, 365 × 44; vodoravno, gap 80, navpično na sredini (RS pri y 23,5).
- Desno, med deli 30 px: »Iskanje« + lupa 975, 27; SI-PASS 1077, 12; »SI« + puščica 1265, 28; ikona menija
  (`menu 1`) 1322, 27, 18 × 18 (tri črte 18 × 1,5).
- **State=Open:** ikona zapiranja 16 × 16 pri 1324, 29, obroba 0,5 px INSIDE `#ffffff`. Meni
  (`Rectangle 17`): 0, 72, 1440 × 354, polnilo teme, zgornja obroba 1 px `#3c7b94` (Color/Border/Primary,
  INSIDE). Stolpci pri x 100, 310, 520, 730, 940, 1150 (190 široki, 20 narazen). Naslov stolpca: Bold
  18 / 25, razmik črk 0,1 px, y 112. Povezave: Regular 16 / 24, razmik črk 0,1 px, y 157, 193 … 337
  (korak 36). Pod zadnjo povezavo 65 px.
- Compact nima Gumba in »Pomoči«.

## Two rows (1440 × 168)

- Zgornja vrstica: 1440 × 111, `#ffffff`, Auto Layout vodoravno, SPACE_BETWEEN, navpično na sredini,
  padding 0 / 100. Logotipa (`Izvorna logotipa RS in SPOT`, 200 × 84) pri y 13,5: RS 0, 0; stran 0, 39.
  Desno (`Iskanje, pomoč, jezik in prijava`, 327 × 81, navpično, gap 16, desno): orodja (207 × 17) in
  gumba (`Obstoječa gumba`, vodoravno, gap 28: Gumb 141, SI-PASS 158).
- Spodnji pas: 1440 × 57, Auto Layout vodoravno, gap 49, WRAP, padding 0 / 100; White `#ffffff`, Blue
  `#3c7b94`. Postavka (`Menu item`): Auto Layout vodoravno, gap 12, na sredini, padding 16 / 0;
  besedilo Regular 16 / 25, razmik črk 0,1 px; puščica pri y 26,5 (na sredini). A bela: `#000000`,
  B modri pas: `#ffffff`.
- Odprtega podmenija Figma za Two rows ne riše.

## Mobile (375 × 700, brez statusne vrstice 375 × 658)

Vrednosti y so brez statusne vrstice telefona (Figma y − 42).

- Vrstica: 56 visoka. Logotipa in ikona (`Frame 3` / `Frame 4`, 340 × 28 pri 20, 7; vodoravno, na
  sredini): RS 85 × 25 pri 20, 8,5; stran 127 × 28; ikona menija 20 × 14,44 (tri črte 20 × 1,67) pri
  340, 13,78 oziroma ikona zapiranja 16 × 16 pri 344, 13. Presledka med deli sta enaka (Closed 54,
  Open 56): desni rob 360.
- **State=Open:** meni (`Rectangle 18`): 0, 56, 375 × 602, polnilo teme, zgornja obroba 1 px Light
  `#3c7b94`, Blue `#ffffff`. Postavke: Regular 16 / 25, razmik črk 0,1 px, x 20, y 89, 130, 171, 212, 253
  (korak 41); puščica 5 × 10 (ista puščica, raztegnjena na 10 × 5 in zasukana za 90°) pri x 350, y + 8.
  Ločilo (`Divider - Full width`): 20, 308, 335 × 7, črta 1 px `#e6e7e9` (Color/Surface/Subtle) pri
  y 311 … 312. »Pomoč« 20, 345; »Slovenščina« + puščica (95 × 17) z desnim robom 355. Gumb 20, 392,
  157 × 48; SI-PASS 197, 392. Iskalnik (`Search / Compact`): 20, 456, 335 × 56 (polje 263 × 48 pri y 4,
  gumb 60 × 48, gap 12). Blue: polje brez polnila, besedilo in lupa `#ffffff`, gumb `#ffffff` s puščico
  `#3c7b94`.
- **State=Submenu:** puščica nazaj 5 × 10 pri 20, 97; naslov Bold 16 / 25, razmik črk 0,1 px, pri 45, 89;
  podstrani Regular 14 / 25, razmik črk 0,1 px, x 45, y 134, 171 … 319 (korak 37). Drugega v meniju ni.

## Tokeni

Barve: `--ms-color-surface-base`, `--ms-color-action-primary`, `--ms-color-text-primary`,
`--ms-color-text-on-primary`, `--ms-color-text-action`, `--ms-color-border-primary`,
`--ms-color-border-primary-31`, `--ms-color-surface-base-31`, `--ms-color-surface-base-0`,
`--ms-color-surface-subtle`, `--ms-color-components-blue-162033`, `--ms-color-border-focus`.
Besedilni slogi: `--ms-type-body-16-25-regular-tracking-0_1px`, `--ms-type-label-16-25-bold-tracking-0_1px`,
`--ms-type-body-16-17-regular-tracking-0_1px`, `--ms-type-title-medium-regular` (17 / 25),
`--ms-type-title-18-25-bold-tracking-0_1px`, `--ms-type-body-16-24-regular-tracking-0_1px`,
`--ms-type-body-14-25-regular-tracking-0_1px` (vsak s svojim `-letter-spacing`).

Manjka: premik črk za Bold 18 / 25 (naslov stolpca v meniju Compact): brskalnik ga nariše 1 px više
kot Figma; v CSS je `top: 1px` z opombo `/* TOKEN: --ms-type-title-18-25-bold-tracking-0_1px-top */`.

## Obstoječi gradniki

- **Gumb** (`web/components/button/`): primerek `Button / Primary` je na Light enak Gumbu (Primary,
  Medium): 141 × 48, radij 8, padding 20, polnilo `#3c7b94`, oznaka Bold 16 / Auto `#ffffff`. Na Blue
  ima primerek preglasitvi: polnilo `#ffffff`, oznaka `#162033`. Gumb take različice nima; glava jo
  nastavi v svojem CSS (`.ms-header--blue … .ms-header__action`). Stanj (Hover, Pressed) Figma zanjo
  ne riše: ostane privzeti videz.
- **Iskalnik** (`web/components/search/`, `variant="compact"`): primerek `Search / Compact` v mobilnem
  meniju je na Light enak (vrstica 56, polje 263 × 48, radij 8, obroba 1 px `#d9dde5`, lupa 20 pri 17,
  14, namig Regular 16 `#57585a`, gumb 60 × 48), le puščica je v primerku besedilo »→« (Bold 15),
  v setu FINAL ikona; velja FINAL. Na Blue ima primerek preglasitve (polje brez polnila, bela
  besedilo in lupa, bel gumb z modro puščico); Iskalnik take različice nima, glava jih nastavi v
  svojem CSS (`.ms-header--blue .ms-header__search …`).

## Grafike (`assets/`)

| Datoteka | Izvor |
|---|---|
| `gov-si-logo-light.svg`, `spot-logo-light.svg` | izvoz `RS_gov_si-logo--white 1` (`5188:95`) in `SPOT_logo 1` (`5188:115`) |
| `gov-si-logo-blue.svg`, `spot-logo-blue.svg` | skupini izvoza `Frame 10` (`5189:98`), vsaka v svoji datoteki (poti nespremenjene, `viewBox` okvira logotipa) |
| `si-pass.svg` | izvoz `Layer 1` (`5188:164`) |
| `search-18.svg`, `search-16.svg` | izvoz `Group 8` (`5188:156`) in `Group` (`5190:184`) |
| `menu.svg` | izvoz `menu 1` (`5190:736`); Mobile ga riše pri 20 × 20 (tri črte 20 × 14,44, kot v Figmi) |
| `close.svg` | pot ikone zapiranja iz izvoza `Frame 4` (`5190:1298`), `viewBox` ikone |
| `down-arrow.svg` | `Down_Arrow_3_`: v izvozih strani je ni; vzeta iz `stories/assets/web-header/chevron-down.svg` (isti Figma vektor 7 × 4 z obrobo 0,3; ujemanje preverjeno s slikami variant) |

## Prilagoditve

- **Rob vektorjev:** Chromium riše robove vektorskih grafik s 4 stopnjami prekrivanja, Figma s 16.
  Razlike so samo na robovih logotipov, ikon in zaobljenih vogalov (v mapah primerjave pod `accept`
  s številom pik; drugje 0).
- **Pol pike:** Figma ima več grafik na pol pike (RS logotip pri y 23,5 v Compact, 13,5 v Two rows,
  8,5 v Mobile; puščica pri y 71,5). Chromium sliko in `<svg>` nariše na celo piko, zato je okvir na
  celi piki, pol pike pa v `transform: translateY(0.5px)` (slike) ali v `viewBox` (puščica, ki je
  zato 7 × 5).
- **Širina besedila po vsebini:** Figmin okvir je cela pika, zaokrožena navzgor; Chromium sešteje širine
  črk v 1 / 64 px in je do 0,03 px pod Figmo (»Naslov 3«: 58,98, Figma nad 59 → 60), zato
  `round(up, size + 0.05px, 1px)`.
- **Compact:** »Iskanje« je pri y 27, »SI« pri y 28 (okvir 17 px nima sredine na celi piki v 72 px):
  1 px roba na vsakem.
- **Podmeni v postavitvi:** odprt podmeni je del višine glave (Figma: 273 = 111 + 162). Vrstica
  navigacije je mreža z drugo vrstico za podmeni (`subgrid`), podmeni v širini vrstice ne zavzame
  prostora.
- **Ikona zapiranja:** obroba 0,5 px INSIDE v barvi vrstice je narisana kot obroba 1 px po sredini
  obrisa (zunanja polovica je na vrstici enake barve).
- **Prijava SI-PASS** je povezava ali gumb s sliko; besedilo slike je `alt`.

## Nedoslednosti Figme

| Kje | Figma | Gradnik |
|---|---|---|
| Logotipa, Inline in Dropdown | Light: stran pri y 51 (14 px pod RS), Blue: y 52 (15 px) | kot Figma (po temi) |
| SI-PASS, grafika | 15, 11 (Inline, Compact, Mobile) ali 16, 12 (Dropdown, Two rows) | kot Figma (po postavitvi) |
| SI-PASS, Dropdown Blue | Closed: bela obroba, grafika 16, 12; Open / Active: brez obrobe, 15, 11 | kot Closed v vseh stanjih (ob odprtju se nič ne premakne) |
| Dropdown Open / Active | vrstica ostane pri x 481 in se s krepko postavko podaljša za 2 px čez rob vsebine (do 1342); podmeni z njo | desni rob vrstice ostane pri 1340: vrstica in podmeni sta 2 px bolj levo |
| Dropdown Light Closed | varianta je 1445 široka (`Frame 8` 1345) | 1440 |
| Dropdown Active, pas | Light sega čez desno obrobo (228), Blue do nje (227) | kot Figma (po temi) |
| Inline, »SI« | puščica 5 px za besedilom (drugje 6) | kot Figma |
| Compact Open | prva povezava vsakega stolpca je 1 px bolj desno (x 101, 311 …) | poravnana s stolpcem |
| Compact Light Open | starejša vrstica logotipov: RS kot slika 80,5 × 24,3, stran 4,5 px bolj levo | logotipa kot Closed |
| Compact Blue Open | ikona zapiranja ima belo obrobo (ne tanjša ikone), Light in Mobile jo imata v barvi vrstice | kot Figma |
| Mobile Light Closed | vrstica logotipov pri x 17,09 (drugje 20) | 20 |
| Mobile Closed / Open | logotip strani pri x 159 (ikona menija 20 px) oziroma 161 (ikona zapiranja 16 px) | kot Figma (presledka ostaneta enaka) |
| Mobile Blue Open / Submenu | logotip strani 127,27 širok, ikona zapiranja pri x 344,27 | 127 in 344 |
| Mobile Light Submenu | meni je 567 visok (drugje 602) | zapolni okno |
| Mobile, iskalnik | primerek ima puščico kot besedilo »→« | Iskalnik (FINAL) z ikono |

## Predpostavke

- **Preklop postavitve:** Figma ima 1440 in 375. Namizna postavitev se pokaže od širine glave, ki jo
  njena vsebina iz Figme potrebuje ob stranskih robovih 100 px: Inline 200 + 872 + 200 = 1272 in
  Dropdown 200 + 859 + 200 = 1259 → 1280; Compact 365 + 365 + 200 = 930 → 960; Two rows (navigacija se
  prelomi) 200 + 327 + 200 = 727 → 768. Pod to širino je glava mobilna (container query).
- **Širše od 1440:** vsebina ostane 1240 široka na sredini (stranski rob vsaj 100 px).
- **Mobilna glava sledi temi** (`theme`), tudi pri Two rows.
- **Odprt meni je del glave** (stran se pomakne navzdol, nič ni prekrito); mobilni meni zapolni okno
  pod vrstico (`100dvh − 56px`, nastavljivo z `--ms-header-menu-min-height`), spodaj 32 px.
- **Two rows, podmeni:** Figma ga ne riše; odpre se podmeni iz Dropdown, pod postavko, čez stran pod
  pasom, s polnilom pasu.
- **Inline:** postavka z otroki dobi puščico in podmeni kot v Dropdown.
- **State=Active** je trenutna stran v podmeniju (`aria-current="page"`); isti pas dobi postavka pod
  kazalcem.
- **Trenutna postavka prve ravni** (`active`) je krepka kot odprta (Light `#3c7b94`); v meniju Compact in
  v mobilnem meniju je trenutna povezava krepka.
- **Hover in fokus:** Figma ju ne riše. Besedilne povezave so pod kazalcem podčrtane; fokus s
  tipkovnico je obroč 2 px `#246bfd` (Color/Border/Focus), na modri temi bel.
- **Gumb in Iskalnik na modri temi:** stanj Figma ne riše. Gumb ostane bel tudi pod kazalcem in ob
  pritisku (obroč fokusa `#162033`); gumb Iskalnika ostane bel pod kazalcem, obroba polja je ob
  fokusu bela (2 px, kot v Iskalniku).
- **Compact:** Gumba in »Pomoči« ni (kot v Figmi); stran, ki ju potrebuje, izbere drugo postavitev.
- **Jezik:** gumb ali povezava brez lastnega menija (Figma odprtega ne riše).
- **Mobilno, Gumb in SI-PASS:** kjer oznaka Gumba ob SI-PASS nima prostora (ožje od 359 px), gre
  SI-PASS v novo vrstico.

## Sprejeta odstopanja (`accept` v mapah primerjave)

Meje (`max`) so izmerjene vrednosti; pri pikah + 6 (toliko se dve nalaganji iste strani razlikujeta
v robovih).

| Mapa, primeri | Kaj | Izmerjeno |
|---|---|---|
| vse | piksli zunaj besedil: robovi vektorskih grafik in zaobljenih vogalov (4 proti 16 stopnjam prekrivanja); pri primerih brez drugega odstopanja so vse te pike znotraj grafik in vogalov, drugje 0 | Inline 1875 / 1305 (Light / Blue), Dropdown Closed 2046 / 1346, Compact Closed 1874 / 1303, Compact Blue Open 1313, Two rows 2205 / 1935, Menu item A 31, Mobile Blue Closed 458, Light Open 1742, Light Submenu 941 |
| `header-dropdown`, Open / Active (tudi s klikom in kazalcem) | vrstica (`Frame 7`) in podmeni 2 px bolj levo: `box x` do 2, robovi črnila do 2,5; piksli | 9469 … 10593 pik; z zamikom 2 px se vrstica in podmeni ujemata do robov (Light 852 pik od 172 276) |
| `header-dropdown`, Open / Active | `Frame 7` višina 210 namesto 48 (druga vrstica mreže je podmeni) | 48 + 2 + 162 − 2 |
| `header-dropdown`, Blue Open / Active | SI-PASS: obroba 1 px (Figma brez), grafika 1 px niže in bolj desno | 1 px |
| `header-compact`, Open | »Podstran 1« vsakega stolpca: `box x` in črnilo 1 px | 1 px |
| `header-compact`, Light Open | starejša vrstica logotipov (`Frame 9`, `Frame 1`, `SPOT_logo 1`): mere do 4,5 px; plasti sta izvzeti iz štetja pik (`ignore`) | 904 pik (desni konec logotipa zunaj izvzetega območja in robovi) |
| `header-mobile`, Light Closed | vrstica logotipov 2,91 px bolj desno | 7244 pik |
| `header-mobile`, Open / Submenu | meni zapolni okno (844 px v oknu preverjanja), Figma 602 / 567 | `box h` |
| `header-mobile`, Blue Open / Submenu | logotip strani 127,27 in ikona zapiranja pri 344,27 v Figmi | 2040 / 1356 pik |
| `header-mobile`, Open | plast »→« iskalnika je izvzeta (`ignore`): Iskalnik (FINAL) ima ikono | |
| `header-menu-item`, B modri pas | izvoz komponente je belo besedilo na prozorni podlagi (brez črnila na beli); gradnik ga riše na modrem pasu | 8414 pik; pas je primerjan v `header-two-rows`, Navigation=Blue |

## Izpeljana referenca

`ref.json` iz `figref.mjs` za to stran ni uporaben: odmik skupine (GROUP) prišteje njenim otrokom,
čeprav jih izpis podaja v okviru nad skupino, zato so vse plasti v skupinah zamaknjene.
`.web-ref/glava/header-ref.mjs` iz istega izpisa naredi `ref.header.json`: brez tega odmika; z
narisanim okvirjem zasukanih in obrnjenih puščic; Mobile brez statusne vrstice (slike obrezane,
Closed na 56 px vrstice); Dropdown Light Closed obrezan na 1440; brez vektorjev znotraj logotipov in
ikon (logotip ali ikona je na spletu en element, piksli se še vedno primerjajo), brez pasu Active
(`::before`) in brez plasti, skritih pod menijem; ponovljena imena sorodnih plasti dobijo `#2`, `#3`.

## Preverjeno

- `compare.mjs` za mape `header-inline`, `header-dropdown`, `header-compact`, `header-two-rows`,
  `header-menu-item`, `header-mobile`: vsaka varianta v Privzeto in v Vse različice, odpiranje s
  pravim klikom in pas Active s kazalcem; `standalone.mjs` za iste mape.
- Edge (Chromium) pri 2×. Firefox in Safari nista preverjena.
