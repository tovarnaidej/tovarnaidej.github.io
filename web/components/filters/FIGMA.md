# Filtri in sortiranje: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Filtri in
  sortiranje« (`5054:2803`).
- **Komponente:**
  - `FINAL / Filters and sorting / Responsive`, component set `5054:2807` (Viewport × State, 14 variant);
  - deli (v gradniku zasebni elementi, glej »Deli in obstoječi gradniki«): `FINAL / Form / Sort select`
    (`5272:799`), `FINAL / Form / Checkbox / Filters` (`5272:800`), `FINAL / Form / Filter option`
    (`5272:2608`), `FINAL / Button / Filters` (`5272:801`), `FINAL / Icon / chevron-up / Filters`
    (`5268:2933`), `FINAL / Icon / Check / Filters` (`5268:2930`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/filtri.page.raw.txt`,
  `.web-ref/styles.raw.txt`, PNG 2×, `clip: true`, `set.png`). Brez Figma orodij (most ima glavna seja).
- **Referenca za primerjavo:** `.web-ref/filtri/{filters,sort-select,checkbox,filter-option,filters-button}/ref.json`
  in PNG-ji variant (ni v gitu).
- **Ikone:** izvirna SVG-ja v `assets/` (`check-filters.svg`, `chevron-up-filters.svg`). Gradnik vzame pot
  (`?raw`), barva je `currentColor`.
- **Strani s primeri** (`5272:898` controls, `5272:2805` rows, `5268:3002` icons): samo seznam variant
  delov, brez pravil o odzivnosti in vsebini.

V kodi (`filters.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali Figma česa ne določa, je to v razdelkih »Prilagoditve«, »Neskladja v Figmi« in
»Predpostavke«.

## Variante (`5054:2807`)

| Viewport | State | Node | Mera | Vsebina |
|---|---|---|---|---|
| Desktop | Default | `5054:2808` | 360 × 617 | Področje odprto (5 možnosti), Vir podatkov in Vrsta vsebine zaprta |
| Desktop | Open | `5054:2856` | 360 × 753 | vse tri skupine odprte (5 + 2 + 2) |
| Desktop | Applied | `5054:2920` | 360 × 668 | »Počisti vse«, izbrana filtra (Gospodarstvo, Občinski podatki), Gospodarstvo označeno |
| Desktop | Loading | `5054:2977` | 360 × 93 | »Nalaganje filtrov …« / »Pripravljamo možnosti filtriranja.« |
| Desktop | Empty | `5054:2980` | 360 × 93 | »Filtri niso na voljo« / »Za trenutni nabor rezultatov ni dodatnih možnosti.« |
| Desktop | Error | `5054:2983` | 360 × 154 | »Filtrov ni bilo mogoče naložiti« / »Preverite povezavo in poskusite znova.« + »Poskusi znova« |
| Desktop | Disabled | `5054:2988` | 360 × 617 | kot Default, sivo, prosojnost 0,72 |
| Mobile | Default | `5054:3036` | 343 × 680 | kot Desktop + gumb »Uporabi filtre« |
| Mobile | Open | `5054:3086` | 343 × 816 | kot Desktop + »Uporabi filtre« |
| Mobile | Applied | `5054:3151` | 343 × 731 | naslov »Filtri (2)«, gumb »Prikaži 128 rezultatov« |
| Mobile | Loading | `5054:3210` | 343 × 93 | kot Desktop |
| Mobile | Empty | `5054:3213` | 343 × 93 | kot Desktop |
| Mobile | Error | `5054:3216` | 343 × 154 | kot Desktop |
| Mobile | Disabled | `5054:3221` | 343 × 680 | kot Mobile Default, sivo, 0,72; gumb onemogočen |

Vsebina skupin: Področje — Gospodarstvo 28, Prebivalstvo in družba 21, Finance in davki 14, Sociala in
zaposlovanje 6, Okolje in prostor 5; Vir podatkov — Državni organi 46, Občine 74; Vrsta vsebine —
Podatki velike vrednosti 18, Odprti podatki 63. Razvrščanje: »Najbolj relevantno«. »128 rezultatov«.

## Postavitev

**Okvir (Default, Open, Applied, Disabled):** Auto Layout navpično, gap 16, MIN / MIN, širina FIXED (360 /
343), višina po vsebini; padding Desktop 20 / 20 / 20 / 20, Mobile 20 / 16 / 20 / 16; obroba 1 INSIDE
**vključena v postavitev** (vsebina pri 21, 21 / 17, 21; širina vsebine 318 / 309); radij 8; polnilo
`Color/Surface/Base` #ffffff; obroba `Color/Border/Default` #d1d2d4; senca DROP_SHADOW #000000 6 %,
x 0, y 2, blur 8, spread 0 (vrne jo izpis strani); `clipsContent` false.

| Plast | Desktop | Mobile | Opomba |
|---|---|---|---|
| Header | 21, 21; Auto Layout vodoravno, gap 8, MIN / CENTER | 17, 21 | Default: po vsebini 43 × 29; Open: FIXED 318; Applied: FIXED **319** (glej Neskladja) |
| Header / Filtri | 0, 0; po vsebini 43 × 29 | enako | Applied: zapolni (245 / 236), Open: 318 (Mobile Open: »Filtri« brez okvira Header, 309) |
| Header / Počisti vse | 253, 4,5; po vsebini 66 × 20 (sredina vrstice 29) | 244, 4,5 | samo Applied |
| 128 rezultatov | 21, 66; po vsebini 83 × 20 | 17, 66 | |
| Sorting | 21, 102; navpično, gap 6, MIN / MIN; 318 (309) × 72 | 17, 102 | |
| Sorting / Razvrsti po | 0, 0; po vsebini 68 × 20 | enako | |
| Sorting / Sort select | 0, 26; 182 × 46 (Disabled 172 × 46) | enako | širina po vsebini, ne zapolni |
| Aktivni filtri | 21, 190; vodoravno, **WRAP**, gap 8, razmik vrstic (`counterAxisSpacing`) 0; po vsebini 262 × 35 | 17, 190 | samo Applied |
| Filter group / … | 21, 190 (Applied 241); navpično, gap 12, MIN / MIN; padding 16 / 0 / 16 / 0; širina FIXED 318 (309) | 17, … | odprta: 238 (5 možnosti) / 136 (2); zaprta: 68 |
| Group header | 0, 16; vodoravno, gap 8, MIN / CENTER, po vsebini | enako | besedilo 23 visoko, ikona 20 × 20 pri y 1,5 |
| Filter option | 0, 51 + n × 34 (22 visoka, gap 12) | enako | |
| Divider | RECTANGLE 318 (309) × 1, za zadnjo možnostjo (gap 12) oz. za glavo (51) | enako | |
| Button / Uporabi filtre | — | 17, 612 (Open 748, Applied 663); 309 × 47 (FIXED, zapolni) | samo Mobile |

Višina Default: 21 + 29 + 16 + 20 + 16 + 72 + 16 + 238 + 16 + 68 + 16 + 68 + 20 + 1 = 617; Mobile + 16 +
47 = 680. Applied: + aktivni filtri 35 + 16.

**Okvir stanj Loading, Empty, Error:** navpično, gap 12, MIN / MIN, padding 18 / 16 / 18 / 16, obroba 1
INSIDE vključena (besedilo pri 17, 19); radij 8; polnilo #ffffff; obroba #d1d2d4 (Error `Color/Status/Error`
#d32f2f); **brez sence**. Naslov 17, 19 (23 visok), opis 17, 54 (20), gumb 17, 86 (135 × 49). Višina 93 /
154. Desktop in Mobile se razlikujeta samo v širini.

### Sort select (`5272:799`)
Auto Layout vodoravno, gap 8, MIN / CENTER, po vsebini; padding 11 / 12 / 11 / 12 + obroba 1 INSIDE
vključena (besedilo 13, 12); radij 4; polnilo #ffffff; obroba `Color/Border/Default` #d1d2d4 (tudi
Disabled).
- Default (`5272:786`): besedilo **FIXED 128** × 22 (HEIGHT), ikona 149, 13 → 182 × 46.
- Disabled (`5272:793`): besedilo po vsebini 118 × 22, ikona 139, 13 → 172 × 46.
- Ikona `fluent:chevron-up-16-regular` 20 × 20, vektor 12,5 × 6,88 pri 3,75, 6,25 (puščica **navzgor**,
  tudi zaprt izbirnik), barva besedila: #000000 / Disabled #979ea2.

### Checkbox / Filters (`5272:800`)
20 × 20, radij 3, Auto Layout navpično.
| State | Node | Polnilo | Obroba (INSIDE) | Ikona |
|---|---|---|---|---|
| Unchecked primary | `5272:790` | #ffffff `Surface/Base` | 1,5 #3c7b94 `Border/Primary` | — |
| Checked | `5272:791` | #3c7b94 `Action/Primary` | **2** #3c7b94 `Border/Primary` | `Icon / ✓` 13 × 20 pri 3,5, 0 (CENTER / CENTER); vektor 10 × 7,58 pri 1,40, 6,60; #ffffff `Surface/Base` |
| Unchecked neutral | `5272:794` | #ffffff | 1,5 #979ea2 `Components/Neutral/979EA2` | — |

### Filter option (`5272:2608`)
Auto Layout vodoravno, gap 10, MIN / CENTER, po vsebini, 22 visoka: potrditveno polje 0, 1 (20 × 20),
oznaka 30, 0 (po vsebini, 22), število za oznako + 10, y 1 (po vsebini, 20).
| State | Polje | Oznaka | Število |
|---|---|---|---|
| Default (1–4) | Unchecked primary | #000000 `Text/Primary` | #57585a `Text/Secondary` |
| Applied (5) | Checked | #000000 | #57585a |
| Disabled (6–10) | Unchecked neutral | #979ea2 | #979ea2 |

### Button / Filters (`5272:801`)
Auto Layout vodoravno, gap 8, CENTER / CENTER, padding 12 / 16 / 12 / 16, radij 4; besedilo po vsebini.
| Varianta | Node | Mera | Polnilo | Obroba | Besedilo |
|---|---|---|---|---|---|
| State=Error, Light, 49px, Desktop | `5272:792` | po vsebini 135 × 49 | #ffffff | 1 INSIDE #3c7b94 `Border/Primary`, vključena (besedilo 17, 13) | #3c7b94 `Text/Action` |
| State=Default, Filled, 47px, Mobile | `5272:795` | FIXED 309 × 47 | #3c7b94 `Action/Primary` | — | #ffffff `Text/On primary`, sredina |
| State=Disabled, Light, 47px, Mobile | `5272:796` | FIXED 309 × 47 | #e8ebed `Components/Neutral/E8EBED` | — | #b1b6b9 `Components/Neutral/B1B6B9` |

### Aktivni filter (chip, `5054:2932`)
Auto Layout vodoravno, gap 6, MIN / CENTER, padding 6 / 8 / 6 / 10, po vsebini (118 × 35, 136 × 35);
radij 16; polnilo `Color/Surface/Input` #edf5f8; brez obrobe. Besedilo 10, 7,5 (sredina); »×« za besedilom
+ 6, y 6, 10 × 23.

## Tipografija (Republika; Figma ne vrne vezave na besedilni slog: žeton po vrednostih)

| Plast | Rez / velikost / vrstica | Barva | Žeton |
|---|---|---|---|
| Filtri (naslov) | Bold 20 / 29 px | #000000 `Text/Primary`; Disabled #979ea2 | `--ms-type-title-20-29-bold` |
| Počisti vse | Bold 14 / 20 px | #3c7b94 `Text/Action` | `--ms-type-label-14-20-bold` |
| 128 rezultatov | Regular 14 / 20 px | #57585a `Text/Secondary`; Disabled #979ea2 | `--ms-type-body-14-20-regular` (+ `-top`) |
| Razvrsti po | Medium 14 / 20 px | #000000; Disabled #979ea2 | `--ms-type-label-14-20-medium` (+ `-top`) |
| Izbirnik: Najbolj relevantno | Regular 15 / 22 px | #000000; Disabled #979ea2 | `--ms-type-body-15-22-regular` |
| Aktivni filter: besedilo | Medium 14 / 20 px | #3c7b94 `Text/Action` | `--ms-type-label-14-20-medium` (+ `-top`) |
| Aktivni filter: × | Bold 16 / 23 px | #3c7b94 | `--ms-type-label-16-23-bold` |
| Glava skupine | Medium 16 / 23 px | #000000; Disabled #979ea2 | `--ms-type-label-16-23-medium` |
| Možnost: oznaka | Regular 15 / 22 px | #000000; Disabled #979ea2 | `--ms-type-body-15-22-regular` |
| Možnost: število | Regular 14 / 20 px | #57585a; Disabled #979ea2 | `--ms-type-body-14-20-regular` (+ `-top`) |
| Gumb (Uporabi filtre, Poskusi znova) | Bold 16 / 23 px | glej Button / Filters | `--ms-type-label-16-23-bold` |
| Loading / Error: naslov | Bold 16 / 23 px | #000000 / Error #d32f2f `Status/Error` | `--ms-type-label-16-23-bold` |
| Empty: naslov | Bold 16 / 23 px | **#192226** `Components/Neutral/192226` | `--ms-type-label-16-23-bold` |
| Loading / Error: opis | Regular 14 / 20 px | #57585a `Text/Secondary` | `--ms-type-body-14-20-regular` (+ `-top`) |
| Empty: opis | Regular 14 / 20 px | **#5b666b** `Components/Neutral/5B666B` | `--ms-type-body-14-20-regular` (+ `-top`) |

Razmik med črkami povsod 0. Ikone v Disabled: puščica izbirnika in zaprtih skupin #979ea2 (`chevron-up`
Variant 2), puščica odprte skupine Področje **#b1b6b9** (Variant 3). Divider ostane #d1d2d4
`Brand/Gray/200`, obroba okvira in izbirnika #d1d2d4.

## Prilagoditve brskalnika

- **Kljukica na pol pike:** Figma ima `Icon / ✓` (13 × 20) na sredini polja 20 × 20, pri x 3,5. Chromium
  `<svg>` nariše na celo CSS piko (pri 3,5 je bila kljukica 0,47 px desno od Figmine, izmerjeno s
  težiščem črnila). Zato je `<svg>` širok 14 (x 3), polovica pike pa je v `viewBox` (`-0.5 0 14 20`);
  težišče je zdaj v 0,03 px.
- **Obroba v postavitvi:** Figma ima obrobe vključene v Auto Layout; v CSS je to `box-sizing: border-box`
  z obrobo in paddingom Figme (okvir 1 + 20, izbirnik 1 + 12 / 1 + 11, gumb Light 1 + 12 → 49).
- **Izbirnik je nativen `<select>`** (`appearance: none`): obroba, padding in pisava so na njem, puščica je
  SVG ob njem (`pointer-events: none`) pri desno 13 (182 − 149 − 20), zgoraj 13. Desni padding
  12 + 20 + 8 = 40 drži prostor za ikono. Širina: Default `min-width` 182 (FIXED 128 besedila:
  1 + 12 + 128 + 8 + 20 + 12 + 1), Disabled po vsebini (najširša možnost, kot nativen select): 172 za
  »Najbolj relevantno«. Odprt seznam je brskalnikov (Figma ga ne riše).
- **Potrditveno polje:** pravi `<input type="checkbox">` čez narisan okvir (prosojen, enake mere), da
  klik na oznako, preslednica in bralniki zaslona delujejo; okvir sledi `:checked` / `:disabled`
  (`input + span`).
- **Besedila po vsebini** so v Figmi cele pike, zaokrožene navzgor: oznaka možnosti, glava skupine,
  besedilo aktivnega filtra, »Počisti vse« in besedila gumbov imajo širino
  `calc-size(max-content, round(up, size + 0.01px, 1px))` (število, puščica, × so za njimi).
- **Premik črk:** Regular 14 / 20 in Medium 14 / 20 brskalnik nariše 1,25 px višje (žetona `-top`);
  notranji `span` s `position: relative; top: …`. **Medium 16 / 23** (glave skupin) brskalnik nariše
  **1 px višje** kot Figma (izmerjeno: zgornji in spodnji rob črnila vseh treh glav −1 px); žetona ni,
  v CSS je `top: 1px` z `/* TOKEN: --ms-type-label-16-23-medium-top */`.
- **Obroba potrditvenega polja 1,5 px** je senca `inset 0 0 0 1.5px` (Checked 2 px): Chromium obrobo
  1,5 px nariše 1 px široko (izračunana vrednost 1px). V mapi primerjave `"skip": ["border"]`, piksli
  jo preverijo.
- **Puščica glave skupine:** ikona 20 × 20 je v Figmi pri y 1,5 (sredina vrstice 23). Chromium SVG na
  pol pike premakne na celo piko (izmerjeno: težišče puščice 1 napravno piko nižje), vsebine pa ne:
  SVG je visok kot vrstica (23), `viewBox="0 -1.5 20 23"`, pot je na Figminem mestu (težišče v 0,05
  napravne pike). V mapi ima plast ikone `box: false`, plast Vector (pot) je preverjena.
- **Zaobljeni robovi:** Chromium pot puščic in kljukice gladi v stopnjah po 1/4 pokritosti, Figma
  finejše (do 49 napravnih pik na puščico, težišče enako); zunanji lok vogalov potrditvenega polja 2
  piki na vogal. V mapi `accept` s številom pik.
- **Postavitev po širini:** container query na gradniku (`container: ms-filters / inline-size`): od
  360 px (širina Desktop variante) Desktop, ožje Mobile.
- **Puščica:** izvoz `chevron-up` Variant 1 in 2 iz mosta ima obrnjeno pot (puščica navzdol, meje y 6,87 …
  13,75), Figma pa riše puščico navzgor z mejami vektorja 3,75, 6,25, 12,5 × 6,88 (PNG). Uporabljena je pot
  Variant 3 (navzgor, meje se ujemajo), barva iz CSS.
- **Senca** nima sloga v Figmi in žetona v `web/tokens.css`: v CSS je dobesedno (`/* TOKEN: --ms-shadow-filters */`).

## Neskladja v Figmi (prepisano dobesedno, razen kjer je navedeno)

1. **Puščica navzgor tudi pri zaprti skupini** in zaprtem izbirniku (vse variante, tudi `Icon /
   chevron-up` nima variante navzdol): prepisano; stanje skupine sporoča `aria-expanded`.
2. **Širina besedila glave skupine:** Default / Disabled / Mobile Default po vsebini (Področje 61, Vir
   podatkov 87 → puščica pri 69 / 95), Open in Applied pa FIXED (Področje 69 → puščica pri 77; Open Vir
   podatkov 99 → 107). Iz podatkov se tega ne da izpeljati (ista skupina, isto stanje odprtosti): gradnik
   riše po vsebini (Default), Open in Applied imata v mapi primerjave `accept` (8 / 12 px).
3. **Glava v Applied 319 (310) široka**, vsebina okvira 318 (309): »Počisti vse« sega 1 px v desni padding.
   Prepisano (`margin-right: -1px` na gumbu).
4. **Naslov »Filtri (2)« samo v Mobile Applied**, Desktop Applied ima »Filtri«: prepisano (število izbranih
   filtrov je vidno le v mobilni postavitvi).
5. **Izbirnik Disabled je 10 px ožji** (besedilo po vsebini 118 namesto FIXED 128): prepisano.
6. **Puščica odprte skupine v Disabled #b1b6b9**, zaprtih skupin in izbirnika #979ea2: prepisano.
7. **Aktivni filter »Občinski podatki«** nima enake možnosti (v Viru podatkov je »Občine«): možnost ima
   lahko `chipLabel` (besedilo izbranega filtra), v zgodbi ima Občine `chipLabel: 'Občinski podatki'`.
8. **Barve stanja Empty** (#192226 / #5b666b) se razlikujejo od Loading in Error (#000000 / #57585a):
   prepisano.
9. **Gumb »Uporabi filtre« v Disabled** je varianta »Appearance=Light« s polnilom #e8ebed (ime ne ustreza
   videzu): prepisano po vrednostih.
10. Plasti besedil v gumbih se imenujejo »Poskusi znova«, v filtrih »Gospodarstvo« / »28« (ime izvirne
    komponente); besedila so prava (`characters`).
11. **Razmik vrstic aktivnih filtrov 0** (WRAP, `counterAxisSpacing` 0): v drugi vrsti se čipi dotikajo
    prvih. Prepisano.

## Primerjava s Figmo (`tools/web-figma/maps/filters*.json`)

- `filters.json`: 14 variant v Privzeto in v Vse različice + 4 primeri s pravimi kliki (Default → Open:
  klik na zaprti skupini; Default → Applied: Gospodarstvo, odpri Vir podatkov, Občine, zapri).
  Preslikava plasti je narejena po plasteh refa (orodje pri ponovljeni poti preveri zadnjo plast:
  izbirnik zadnje možnosti z `:nth-child(k of …)`).
- Deli (`filters-sort-select`, `-checkbox`, `-option`, `-button`) so primerjani v gradniku (koren je del).
- `accept` (z razlogom v mapi):
  - Open / Applied: glava skupine Področje +8, Vir podatkov +12 (box w besedila in glave, box x puščice;
    Vir podatkov tudi »ink right« do 14,5, ker spletna puščica leži v Figminem širšem okvirju) —
    Neskladja 2;
  - Error: naslov »Filtrov ni bilo mogoče naložiti« box w 208,98 proti 210 (Figma zaokroži > 209 navzgor);
  - piksli zunaj besedil: puščice in kljukica (glajenje poti po 1/4, do 49 / 77 pik), loki vogalov
    potrditvenih polj (do 8 pik na polje, med izrisi se spreminjajo), 1 pika vogala gumba, v Open /
    Applied še premaknjene puščice (Neskladja 2). Meja je vsota po delih (Default 236 / 237, Open 613 /
    614, Applied 482 / 483);
  - deli v stanju Disabled: v gradniku obstajajo le v okvirju s prosojnostjo 0,72 (do 420 pik);
  - gumb »Uporabi filtre« proti delu »Poskusi znova« (besedilo, box w / x oznake).

## Predpostavke

- **Fokus s tipkovnico** (Figma ga ne določa): obroba 2 px `Color/Border/Focus` #246bfd, odmik 2 px, na
  izbirniku, potrditvenem polju (okvir), glavi skupine, »Počisti vse«, aktivnem filtru in gumbih (kot
  Pas za piškotke).
- **Lebdenje in pritisk** nista v Figmi: brez spremembe videza (samo kazalec roke).
- **Dolge oznake** se prelomijo v širini okvira (možnost je po vsebini, največ širina skupine); polje in
  število ostaneta na sredini vrstice (Figma CENTER). Preverjeno pri širinah gradnika od ~180 do 420 px.
- **Število izbranih v naslovu** in **gumb** sta samo v mobilni postavitvi; na namizju se filtri
  uporabijo takoj (`onSelectedChange`), na mobilnem gumb pokliče `onApply`. Besedilo gumba: brez izbire
  »Uporabi filtre«, z izbiro »Prikaži {n rezultatov}« (Figma Mobile Applied).
- **Množina** števila rezultatov po slovenščini (1 rezultat, 2 rezultata, 3–4 rezultati, 5+ rezultatov,
  101 rezultat …); Figma kaže le 128.
- **Meja Desktop / Mobile 360 px** je širina Desktop variante; okvir na telefonu, širšem od 392 px
  (360 + 2 × 16), dobi namizno postavitev (brez gumba). Če naj bo gumb vezan na napravo, ne na širino,
  je to odločitev za glavno sejo.
- Loading in Empty sta `role="status"`, Error `role="alert"`; v stanju Disabled so vsa polja `disabled`.

## Deli in obstoječi gradniki

- **Gumb (`web/components/button/`)** ni uporabljen: Button / Filters ima radij 4 (Gumb 8), višino 47 / 49
  (Gumb 40 / 48 / 56), padding 12 / 16 (Gumb medium 0 / 20), obrobo INSIDE 1 px v postavitvi (Gumb OUTSIDE
  kot `outline`), besedilo Bold 16 / 23 (Gumb Bold 16 AUTO = 23: enako) in barve Disabled #e8ebed /
  #b1b6b9. Zasebna elementa `ms-filters__retry` (Light) in `ms-filters__apply` (Filled).
- **Potrditveno polje** je zasebni del (`ms-filters__control`, `__input`, `__checkbox`, `__check`); skupnega
  gradnika še ni. Lahko postane skupen gradnik (Potrditveno polje): ima vse tri variante in pravi input.
- **Izbirnik** (`ms-filters__select`) je zasebni del; Vnosno polje (`text-field`) ima drugo višino in
  obrobo.
