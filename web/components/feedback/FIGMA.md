# Odziv uporabnika: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Odziv
  uporabnika« (`5055:4960`).
- **Komponente:** `FINAL / Feedback / Page` (component set `5272:3423`, State Prompt | Form) in njeni
  lokalni deli: `FINAL / Button / Feedback` (`5272:1860`, Appearance Light | Filled),
  `FINAL / Form / Feedback field` (`5272:3179`), `FINAL / Form / Feedback textarea` (`5272:1857`),
  `FINAL / Form / Optional reply` (`5272:3181`), `FINAL / Form / Checkbox / Feedback` (`5272:1858`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/odziv-uporabnika.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`); okvirji strani
  `FINAL / Primeri / Feedback / controls | rows | roots` (`5272:1872`, `5272:3189`, `5272:3451`)
  kažejo samo te komponente (ni stanja po oddaji, ni označenega polja, ni lebdenja ali fokusa).
- **Referenca za primerjavo:** `.web-ref/odziv-uporabnika/feedback/ref.json`, `state-prompt.png`,
  `state-form.png` (ni v gitu).

V kodi (`feedback.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne more
izrisati neposredno ali Figma česa ne določa, je to v razdelkih »Prilagoditve« in »Predpostavke«.

## Variante (State)

| State | Node | Mera | Vsebina |
|---|---|---|---|
| Prompt | `5272:3411` | 1440 × 87 | vprašanje »Je bila ta vsebina uporabna?«, pojasnilo, gumba »Da, bila je«, »Ne povsem« (Light) |
| Form | `5272:3421` | 920 × 434 | naslov »Kaj bi lahko izboljšali?«, opis, polje »Vaš odziv«, števec »0 / 1000 znakov«, »Želim odgovor po e-pošti«, »Prekliči« (Light), »Pošlji odziv« (Filled) |

Obe varianti: polnilo `#ffffff` (Color/Surface/Base), radij 8, brez obrobe in sence (izvoz: vogali
prozorni do 4 px, primerjava pikslov), Auto Layout navpično, gap 0, MIN / MIN, širina FIXED, višina
po vsebini, `clipsContent` false.

## Postavitev

### Prompt (`Feedback prompt` `5272:3394`)

| Plast | Vrednosti |
|---|---|
| Feedback prompt | 1440 × 87 pri 0, 0; Auto Layout vodoravno, gap 24, MIN / CENTER, širina FIXED, višina po vsebini; padding 18 / 24 / 18 / 24 |
| Question | **1110 fiksno** × 51 pri 24, 18; navpično, gap 3, MIN / MIN, višina po vsebini |
| Question / naslov | po vsebini 223 × 27 pri 0, 0 |
| Question / pojasnilo | po vsebini 309 × 21 pri 0, 30 |
| Answers | po vsebini 235 × 50 pri 1158, 18,5 (sredina vrstice: (87 − 50) / 2); vodoravno, gap 10, MIN / MIN |
| Button / Da, bila je | Light 108 × 50 pri 0, 0 (v Answers) |
| Button / Ne povsem | Light 117 × 50 pri 118, 0 |

Answers se končajo pri x 1393, 23 px pred desnim paddingom (1416): Question je fiksno 1110, ne
zapolni vrstice (»Nedoslednosti Figme« 1).

### Form (`Feedback form` `5272:3402`)

| Plast | Vrednosti |
|---|---|
| Feedback form | 920 × 434; navpično, gap 16, MIN / MIN, širina FIXED, višina po vsebini; padding 24 / 28 / 24 / 28 |
| Naslov | po vsebini 217 × 33 pri 28, 24 |
| Opis | **720 fiksno**, višina po vsebini (22), pri 28, 73 (`textAutoResize` HEIGHT) |
| Field / Vaš odziv (`FINAL / Form / Feedback field`) | 864 (zapolni: 920 − 2 × 28) × 160 pri 28, 111; navpično, gap 6, MIN / MIN, širina FIXED |
| Field / oznaka »Vaš odziv« | po vsebini 63 × 22 pri 0, 0 |
| Field / Textarea (`FINAL / Form / Feedback textarea`) | 864 × 132 fiksno pri 0, 28; navpično, gap 0, MIN / MIN; padding 12 / 12 / 12 / 12; polnilo `#ffffff` (Color/Surface/Base); obroba 1 px `#d1d2d4` (Color/Border/Default) INSIDE, v postavitvi; radij 4 |
| Textarea / namig »Vnesite komentar …« | po vsebini 128 × 22 pri 13, 13 (1 obroba + 12 padding) |
| Števec »0 / 1000 znakov« | po vsebini 89 × 19 pri 28, 287 (levo; poravnava besedila RIGHT v okvirju po vsebini) |
| Optional reply (`FINAL / Form / Optional reply`) | po vsebini 193 × 22 pri 28, 322; vodoravno, gap 10, MIN / CENTER |
| Optional reply / Checkbox (`FINAL / Form / Checkbox / Feedback`) | 22 × 22 fiksno pri 0, 0; polnilo `#ffffff` (Color/Surface/Base); obroba 2 px `#3c7b94` (Color/Border/Primary) INSIDE; radij 3; brez otrok |
| Optional reply / besedilo | po vsebini 161 × 22 pri 32, 0 |
| Actions | po vsebini 219 × 50 pri 28, 360; vodoravno, gap 10, poravnava MAX / MIN (po vsebini: brez učinka) |
| Button / Prekliči | Light 92 × 50 pri 0, 0 |
| Button / Pošlji odziv | Filled 117 × 50 pri 102, 0 |

Višina: 24 + 33 + 16 + 22 + 16 + 160 + 16 + 19 + 16 + 22 + 16 + 50 + 24 = 434.

### Button / Feedback (`5272:1860`)

| Appearance | Node | Polnilo | Obroba | Besedilo | Višina | Besedilo pri |
|---|---|---|---|---|---|---|
| Light | `5272:1856` | `#ffffff` Color/Surface/Base | 1 px `#3c7b94` Color/Border/Primary, INSIDE, v postavitvi | `#225669` Color/Components/Blue/225669 | po vsebini: 1 + 12 + 24 + 12 + 1 = 50 | 19, 13 |
| Filled | `5272:1859` | `#3c7b94` Color/Action/Primary | brez | `#ffffff` Color/Text/On primary | FIXED 50 | 18, 13 |

Oba: Auto Layout vodoravno, gap 8 (ena plast), CENTER / CENTER, padding 12 / 18 / 12 / 18, radij 4,
širina po vsebini (»Da, bila je« 70 → Light 108, Filled 106; »Ne povsem« 79 → 117; »Prekliči« 54 →
92; »Pošlji odziv« 81 → 117). Stanj (Hover, Focus, Pressed, Disabled) Figma nima.

## Tipografija

| Plast | Pisava | Velikost / višina vrstice | Letter-spacing | Barva | Figma slog (po vrednostih) | Token |
|---|---|---|---|---|---|---|
| Vprašanje »Je bila ta vsebina uporabna?« | Republika Bold (700) | 18 / 27 | 0 % | `#182125` Color/Components/Neutral/182125 | Components/Title/18–27/Bold | `--ms-type-title-18-27-bold` (+ `-top`) |
| Pojasnilo »Vaš odziv nam pomaga …« | Republika Regular (400) | 14 / 21 | 0 % | `#535e63` Color/Components/Neutral/535E63 | Components/Body/14–21/Regular | `--ms-type-body-14-21-regular` |
| Oznaka gumba (Light, Filled) | Republika Bold (700) | 16 / 24 | 0 % | po Appearance | Components/Label/16–24/Bold | `--ms-type-label-16-24-bold` |
| Naslov obrazca »Kaj bi lahko izboljšali?« | Republika Bold (700) | 22 / 33 | 0 % | `#000000` Color/Text/Primary | Components/Title/22–33/Bold | `--ms-type-title-22-33-bold` |
| Opis obrazca | Republika Regular (400) | 15 / 22 | 0 % | `#000000` Color/Text/Primary | Components/Body/15–22/Regular | `--ms-type-body-15-22-regular` |
| Oznaka polja »Vaš odziv« | Republika Bold (700) | 15 / 22 | 0 % | `#000000` Color/Text/Primary | Components/Label/15–22/Bold | `--ms-type-label-15-22-bold` |
| Namig »Vnesite komentar …« | Republika Regular (400) | 15 / 22 | 0 % | `#949598` Color/Brand/Gray/500 | Components/Body/15–22/Regular | `--ms-type-body-15-22-regular` |
| Števec »0 / 1000 znakov« | Republika Regular (400) | 13 / 19 | 0 % | `#535e63` Color/Components/Neutral/535E63 | Components/Body/13–19/Regular | `--ms-type-body-13-19-regular` |
| »Želim odgovor po e-pošti« | Republika Regular (400) | 15 / 22 | 0 % | `#182125` Color/Components/Neutral/182125 | Components/Body/15–22/Regular | `--ms-type-body-15-22-regular` |

Vsa besedila: poravnava LEFT / TOP (števec RIGHT v okvirju po vsebini), dekoracija NONE.

## Lokalni deli proti obstoječim gradnikom

### Button / Feedback proti Gumbu (`web/components/button/`): ni enak, zasebni del `.ms-feedback__button`

| | Gumb (Outline / Primary, Medium) | Button / Feedback |
|---|---|---|
| Višina | 48 (min-height) | 50 |
| Padding | 0 / 20 | 12 / 18 |
| Radij | 8 | 4 |
| Obroba | OUTSIDE (outline, zunaj mere) | INSIDE, v postavitvi (Light; besedilo +1) |
| Besedilo | Bold 16 AUTO (23) | Bold 16 / 24 |
| Barva besedila Light | `#3c7b94` Color/Text/Action | `#225669` Color/Components/Blue/225669 |
| Stanja | Hover, Focus, Pressed, Disabled | jih ni |

Proti »Button / Modal« (zasebni del Modalnega okna): Filled je enak (padding 12 / 18, radij 4,
Bold 16 / 24, `#3c7b94`, FIXED 50), Light se razlikuje samo v barvi besedila (Modal `#3c7b94`, tu
`#225669`). Proti »Button / Cookies« (Pas za piškotke, Light): enaka barva besedila in obroba,
drugačna mera (padding 11 / 16, Bold 15 / 22, 46 / 44 visok).

### Feedback field / textarea proti Večvrstičnemu vnosnemu polju (`web/components/textarea/`): ni enako, zasebni del

| | Večvrstično vnosno polje (Default) | Feedback field / textarea |
|---|---|---|
| Oznaka | Bold 14 AUTO (20), `#162033` | Bold 15 / 22, `#000000` |
| Gap oznaka – polje | 6 | 6 |
| Polje | 120 visoko, padding 12 / 16, radij 8 | 132 visoko, padding 12 / 12, radij 4 |
| Obroba | 1 px `#d9dde5` | 1 px `#d1d2d4` (Color/Border/Default) |
| Namig | Regular 16 AUTO (19), `#57585a` | Regular 15 / 22, `#949598` |
| Števec | v vrstici pod poljem, desno, Regular 13 AUTO (15), »0 / 500« | samostojna vrstica 16 pod poljem, levo, Regular 13 / 19, `#535e63`, »0 / 1000 znakov« |
| Sporočilo, Valid, Error, Disabled | da | jih ni |

### Checkbox / Feedback proti »Checkbox / Filters« (stran Filtri, gradi ga drug agent)

Filters: 20 × 20, neoznačen obroba 1,5 px (`#3c7b94` ali `#979ea2`), označen polnilo in obroba 2 px
`#3c7b94` z belo kljukico (`FINAL / Icon / Check / Filters`, 13 × 20); radij 3. Feedback: 22 × 22,
obroba 2 px, radij 3, samo neoznačen. Isti gradnik bi bil mogoč z velikostjo (20 / 22) in debelino
obrobe neoznačenega kot lastnostma; odloči glavna seja.

## Česar bridge ni vrnil

- Definicij lastnosti komponent (znani State in Appearance iz imen variant), vezav besedilnih slogov
  (slog v tabeli je določen po ujemanju vrednosti), učinkov (odsotnost senc potrjuje primerjava pikslov).

## Odzivnost

Figma ima samo Prompt pri 1440 in Form pri 920 (okvirji strani kažejo isti varianti). Gradnik
postavitev izbere po svoji širini (container query `ms-feedback`):
- **Prompt vodoravno od 616 px:** 24 + 309 (pojasnilo po vsebini) + 24 + 235 (Answers) + 24; ožje
  se Answers postavijo pod vprašanje (predpostavka, glej spodaj). Question ima osnovo 1110 in se
  krči (`flex: 0 1 1110px`): pri 1440 je kot v Figmi, ožje odda prostor gumboma.
- **Form** se ne preklaplja: polje zapolni širino, opis je največ 720 široko, gumbi se po potrebi
  prelomijo v novo vrstico.

## Prilagoditve brskalnika

0. **Kljukica na pol pike:** 13 × 20 na sredini polja 22 × 22 je pri x 4,5. Chromium `<svg>` nariše na
   celo CSS piko, zato je `<svg>` širok 14 (x 4), polovica pike pa je v `viewBox` (`-0.5 0 14 20`), kot
   v Filtrih. Figma označenega polja tu ne riše (predpostavka), zato primerjave s Figmo ni.
1. **Vprašanje Bold 18 / 27:** brskalnik ga nariše 1 px višje kot Figma; premik je v tokenu
   `--ms-type-title-18-27-bold-top` (notranji `span`, okvir ostane).
2. **Okvirji besedil po vsebini** so v Figmi cele pike, zaokrožene navzgor; kjer za besedilom stoji
   drug element (oznake gumbov, besedilo ob potrditvenem polju), je širina zaokrožena s
   `calc-size(max-content, round(up, size + 0.01px, 1px))`.
3. **Polje je nativni `<textarea>`** z obrobo, radijem in paddingom (`border-box`, obroba je del mere
   132): namig je pri 13, 13 kot v Figmi. Namig je v `<textarea>` svoj blok na vrhu vsebine in ne
   potrebuje popravka.
4. **Potrditveno polje je nativni `<input type="checkbox">`** (`appearance: none`) z obrobo, radijem
   in polnilom; obroba 2 px je del mere 22.
5. **Gumb Filled:** Figma višina FIXED 50 → `min-height: 50px` (daljša oznaka se prelomi in gumb
   zraste); Light je 50 iz paddinga in obrobe.

## Nedoslednosti Figme (kopirane dobesedno)

1. **Question je fiksno 1110**, zato je desno od gumbov 23 px več prostora kot levo od vprašanja
   (gumba se končata pri 1393, padding pri 1416). Kopirano: osnova 1110, ki se krči.
2. **Plasti besedila gumbov se imenujejo »Da, bila je«** tudi v »Ne povsem«, »Prekliči«, »Pošlji
   odziv« (izvoz kaže pravo besedilo plasti).
3. **Števec ima poravnavo RIGHT**, okvir pa je po vsebini in levo: poravnava nima učinka.
4. **Actions ima poravnavo MAX**, okvir pa je po vsebini: gumba sta levo.

## Predpostavke (Figma jih ne določa)

- **Stanje po oddaji (`sent`):** Figma ga nima. Gradnik po »Da, bila je« in po »Pošlji odziv«
  pokaže zahvalo v postavitvi vprašanja (padding 18 / 24, naslov Bold 18 / 27 `#182125`, besedilo
  Regular 14 / 21 `#535e63`, gap 3, brez gumbov; 87 visoko): »Hvala za vaš odziv.« / »Upoštevali ga
  bomo pri urejanju spletnih vsebin.« (besedili sta lastnosti). Zahvala je v elementu
  `role="status"`, ki je na strani ves čas, zato jo bralnik zaslona najavi.
- **Prehodi:** »Da, bila je« → sent, »Ne povsem« → form, »Prekliči« → prompt, »Pošlji odziv« → sent.
  Brez lastnosti `state` gradnik stanje vodi sam (`defaultState`); z njo stanje vodi stran
  (povratni klici).
- **Fokus:** ob menjavi stanja, ko je bil fokus v gradniku (ali se je izgubil z gumbom, ki ga ni
  več), gre na naslov novega stanja (`tabindex="-1"`); fokus s tipkovnico na gumbih in polju za
  potrditev: obroba 2 px `#246bfd` (Color/Border/Focus), odmik 2 px (kot Modalno okno in Pas za
  piškotke). Lebdenja in pritiska Figma nima: ni ju (le kazalec roke).
- **Fokus na polju:** obroba 2 px `#3c7b94` (Color/Action/Primary), padding ostane 12, zato se
  besedilo premakne za 1 px (kot Večvrstično vnosno polje). Kazalec `#3c7b94`.
- **Vneseno besedilo:** Regular 15 / 22 `#000000` (Color/Text/Primary), slog namiga v barvi oznake;
  daljše besedilo se v fiksni višini 132 pomika; brez ročice za velikost (`resize: none`).
- **Števec** šteje znake in je vezan na `maxLength` (privzeto 1000; atribut `maxlength`); polje je
  z njim in z opisom povezano (`aria-describedby`).
- **Označeno potrditveno polje:** polnilo `#3c7b94` (Color/Action/Primary), obroba 2 px `#3c7b94`,
  bela kljukica iz `FINAL / Icon / Check / Filters` (13 × 20, sredina polja), kot »Checkbox /
  Filters« Checked.
- **Odgovor po e-pošti:** gradnik javi samo izbiro (`reply`); e-naslov pozna stran (prijavljeni
  uporabnik) ali ga zbere sama.
- **Prazen odziv** se lahko pošlje (polje ni obvezno).
- **Ožji Prompt** (pod 616 px): vprašanje zgoraj, gumba pod njim (gap 24, padding ostane), gumba se
  po potrebi prelomita (gap 10 v obe smeri).
- **Dolga besedila** se prelomijo (`overflow-wrap: anywhere`), tudi oznake gumbov.

## Preverjanje (10. 12. 2026, Edge, 2×)

- `compare.mjs`, mapa `tools/web-figma/maps/feedback.json`: Prompt in Form v Privzeto in v Vse
  različice ter dva prava klika (»Ne povsem« → Form, »Prekliči« → Prompt): **ALL MATCH (6 cases,
  3 KNOWN)**. Mere, obrobe, radiji, barve in slogi besedil enaki; robovi črnila do 0,5 px; osnovnica
  naslova obrazca (Bold 22 / 33, steblo »K«) izmerjena enako kot v Figmi, zato ta slog premika ne
  potrebuje. Form: 0 pikslov razlike zunaj besedil.
- Znano odstopanje (`accept`), samo Prompt: Answers so postavljeni pri y 18,5 kot v Figmi ((87 − 50)
  / 2; `getBoundingClientRect` 18,5), Chromium z emuliranim merilom zaslona pa škatlo nariše na celo
  CSS piko: obrobi gumbov sta pri 19 namesto 18,5 (vrstice 2× 38–39 / 136–137 proti 37–38 / 135–136),
  1892 pikslov, samo zgornji in spodnji rob obeh gumbov. Popravek s fiksnim odmikom in transformacijo
  0,5 px bi moral poznati višino vprašanja, ki sledi besedilom (lastnosti).
- `standalone.mjs`: **ALL EQUAL (6 cases)**, 0 pikslov razlike.
- `webcontrols.mjs` (zgodbe in `DOCS=1`): brez STALE; NO EFFECT »Raven naslova« (namerno) ter »Gumb
  Da« / »Gumb Ne«: gumba sta pri širini 1440 desno od vidnega dela predogleda (x 1174–1409); učinek
  je preverjen s posnetkom pri 1500 px.
- Tipkovnica (Vse različice, nenadzorovan gradnik): Tab → »Ne povsem«, Enter → obrazec s fokusom na
  naslovu, vnos (števec »14 / 1000 znakov«), preslednica označi polje, Enter na »Pošlji odziv« →
  zahvala s fokusom na naslovu, besedilo zahvale v `role="status"`.
- Posnetki: 1440, 920, 600 (Prompt pod vprašanjem), 343 (Prompt, Form), dolga besedila (vprašanje,
  oznake gumbov in potrditve se prelomijo).

Ni preverjeno: Firefox in Safari (WebKit); brez `calc-size()` sta oznaki gumbov in besedilo ob
potrditvenem polju do 1 px ožja (okvir ni zaokrožen navzgor).
