# Harmonika (pogosta vprašanja): kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Harmonika« (`5054:3274`).
- **Komponenta:** `FINAL / Accordion / FAQ`, component set `5054:3305`. Ikoni: `FINAL / Icon / Expand / FAQ`
  (State Collapsed, Hover, Disabled) in `FINAL / Icon / Collapse / FAQ`, 32 × 32.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/harmonika.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`, in izvoz celega seta `set.png`).
- **Referenca za primerjavo:** `.web-ref/harmonika/accordion/ref.json` in `viewport-*-state-*.png` (ni v gitu).
- **Ikone:** izvirni SVG-ji iz Figme so v `assets/`. Gradnik iz njih vzame pot puščice
  (`?raw`); krog nariše CSS (barva je odvisna od stanja, sicer so trije izvozi Expand enaki).

V kodi (`accordion.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne
more izrisati neposredno ali Figma česa ne določa, je to zapisano v razdelkih »Prilagoditve« in
»Predpostavke«.

## Variante (lastnosti Viewport in State)

| Viewport | State | Node | Mera | Polnilo | Obroba (INSIDE) | Prozornost |
|---|---|---|---|---|---|---|
| Desktop | Collapsed | `5054:3306` | 760 × 70 | `#ffffff` Color/Surface/Base | 1 px `#d1d2d4` Color/Border/Default | 1 |
| Desktop | Hover | `5054:3313` | 760 × 72 | `#edf5f8` Color/Surface/Input | 2 px `#3c7b94` Color/Border/Primary | 1 |
| Desktop | Focused | `5054:3319` | 760 × 72 | `#ffffff` | 2 px `#246bfd` Color/Border/Focus | 1 |
| Desktop | Expanded | `5054:3326` | 760 × 345 | `#ffffff` | 1 px `#d1d2d4` | 1 |
| Desktop | Disabled | `5054:3347` | 760 × 70 | `#ffffff` | 1 px `#d1d2d4` | 0,65 |
| Mobile | Collapsed | `5054:3353` | 357 × 70 | `#ffffff` | 1 px `#d1d2d4` | 1 |
| Mobile | Focused | `5054:3360` | 357 × 72 | `#ffffff` | 2 px `#3c7b94` Color/Border/Primary | 1 |
| Mobile | Expanded | `5054:3367` | 357 × 393 | `#ffffff` | 1 px `#d1d2d4` | 1 |
| Mobile | Disabled | `5054:3388` | 357 × 70 | `#ffffff` | 1 px `#d1d2d4` | 0,65 |

Mobile nima variante Hover. Vse variante: radij 8, Auto Layout navpično, gap 0, `clipsContent` false.

**Zakaj sta Hover in Focused 72 visoka:** obroba je INSIDE, a Auto Layout variante jo upošteva v
postavitvi (sprožilnik je pri x, y = 2, 2 namesto 1, 1). 2 + 68 + 2 = 72. Izmerjeno v `set.png`:
obroba je 4 napravne pike (2 px) znotraj okvira 72, zunaj okvira je ni. To je `border` v
`border-box`: debelejša obroba poveča višino in premakne vsebino za 1 px.

**Senca (samo Hover):** bridge učinkov ne vrne; v `set.png` je okoli variante Hover senca (pod
okvirjem 13 px, nad 5 px, ob straneh 9 px; drugje je ni, preverjeno ob vseh 9 variantah).
Prilagojena s primerjavo pikslov (`set.png`, 2×, rob 20 px okoli variante, mreža y 2–5, blur 6–14,
spread −2–1, alfa 0,08–0,16): **`0 4px 10px 0 rgb(0 0 0 / 0.125)`** (= `#00000020`), največje
odstopanje alfe 2 / 255. To je izračun iz pikslov, ne prebrana vrednost; tokena ni.

## Postavitev (Desktop / Mobile)

| Plast | Desktop | Mobile |
|---|---|---|
| Accordion trigger | Auto Layout vodoravno, gap 16, MIN / CENTER, padding 18 / 20 / 18 / 20, višina 68 | padding 18 / 16 / 18 / 16, višina 68 |
| Frame 1 / Frame 2 (Collapsed, Focused) | SPACE_BETWEEN / CENTER, gap 16, fiksno 717 × 32 | fiksno 324 × 32 |
| Vprašanje | Collapsed, Hover, Focused: fiksno 669 × 24 (NONE); Expanded, Disabled: zapolni, 671 × 27 (HEIGHT) | 276 × 26 (HEIGHT) |
| Ikona (instance) | 32 × 32, radij 16, Auto Layout CENTER / CENTER; »Chevron …« 20 × 20 pri 6, 6 | enako |
| Rectangle (ločilo, Expanded) | 1 px, `#d1d2d4` Color/Brand/Gray/200, pri 1, 69, širina 758 | širina 355 |
| Answer container | navpično, gap 0, padding 18 / 20 / 0 / 20, 758 × 274 pri 1, 70 | padding 18 / 16 / 0 / 16, 355 × 322 |
| Answer | navpično, gap 14, padding 0 / 0 / 20 / 0, 718 × 256 | 323 × 304 |
| List item | vodoravno, gap 10, MIN / MIN; »•« 8 × 24, besedilo pri x 18 | enako |

Položaji (x, y v varianti), izmerjeni iz izpisa:

| Varianta | Vprašanje | Ikona | Desni rob ikone |
|---|---|---|---|
| Desktop Collapsed | 21, 23 (669 × 24) | 706, 19 | 738 |
| Desktop Hover | 22, 24 (669 × 24) | 707, 20 | 739 |
| Desktop Focused | 22, 24 (669 × 24) | 707, 20 | 739 |
| Desktop Expanded | 21, 21,5 (671 × 27) | 708, 19 | 740 |
| Desktop Disabled | 21, 21,5 (671 × 27) | 708, 19 | 740 |
| Mobile Collapsed | 17, 22 (276 × 26) | 309, 19 | 341 |
| Mobile Focused | 18, 23 (276 × 26) | 310, 20 | 342 |
| Mobile Expanded | 17, 22 | 309, 19 | 341 |
| Mobile Disabled | 17, 22 | 309, 19 | 341 |

Odgovor (Expanded), Desktop: odstavek 21, 88 (680 × 48, dve vrstici); povezava 21, 150 (276 × 23);
»Za začetek uporabe:« 21, 187 (134 × 23); alineje 21, 224 / 262 / 300 (674 × 24), besedilo alineje
pri x 39. Mobile: odstavek 17, 88 (323 × 96, štiri vrstice); povezava 17, 198; »Za začetek
uporabe:« 17, 235; alineje 17, 272 / 310 / 348 (273, 273, 323 široke), besedilo pri x 35.
Višina: 1 + 68 + 1 + 274 + 1 = 345 (Desktop), 1 + 68 + 1 + 322 + 1 = 393 (Mobile).

## Tipografija

| Plast | Varianta | Pisava | Velikost / višina vrstice | Barva | Figma slog (po ujemanju) |
|---|---|---|---|---|---|
| Vprašanje | Desktop Collapsed | Republika Bold (700) | 18 / 27 | `#182125` Components/Neutral/182125 | Title/18–27/Bold |
| Vprašanje | Desktop Hover, Focused | Republika Medium (500) | 18 / 27 | `#182125` | Title/18–27/Medium |
| Vprašanje | Desktop Expanded | Republika Bold | 18 / 27 | `#000000` Color/Text/Primary | Title/18–27/Bold |
| Vprašanje | Desktop Disabled | Republika Bold | 18 / 27 | `#979ea2` Components/Neutral/979EA2 | Title/18–27/Bold |
| Vprašanje | Mobile Collapsed, Focused, Expanded | Republika Bold | 17 / 26 | `#000000` | Label/17–26/Bold |
| Vprašanje | Mobile Disabled | Republika Bold | 17 / 26 | `#979ea2` | Label/17–26/Bold |
| Odstavek odgovora | Expanded | Republika Regular (400) | 16 / 24 | `#000000` | Body/16–24/Regular |
| Povezava | Desktop Expanded | Republika Bold, podčrtano | 15 / 23 | `#3c7b94` Color/Text/Action | Link/15–23/Bold · underline |
| Povezava | Mobile Expanded | Republika Bold, podčrtano | 15 / 23 | `#225669` Components/Blue/225669 | Link/15–23/Bold · underline |
| »Za začetek uporabe:« | Expanded | Republika Bold | 15 / 23 | `#000000` | Label/15–23/Bold |
| »•« | Expanded | Republika Bold | 16 / 24 | `#000000` | Label/16–24/Bold |
| Besedilo alineje | Expanded | Republika Regular | 15 / 23 | `#000000` | Body/15–23/Regular |

Vsa besedila: letter-spacing 0 %, poravnava levo, zgoraj. Puščica ikone: `#3c7b94`
(Color/Action/Primary) v vseh stanjih. Krog ikone: `#f2f7f9` (Components/Neutral/F2F7F9), Hover
`#ffffff` (Color/Surface/Base), Disabled `#f0f0f0` (Components/Neutral/F0F0F0).

Vsebina v Figmi: vprašanje »Kako pričnem z uporabo storitve?«; odgovor: »Pred začetkom preverite,
ali je program, ki ga uporabljate, verificiran pri ZZZS. Seznam verificiranih programov je na voljo
na spletni strani.«, povezava »Oglejte si seznam verificiranih programov«, »Za začetek uporabe:« in
alineje »Prijavite se v portal SPOT.«, »V meniju izberite »Vmesniki«.«, »Prijavite digitalno
potrdilo za izbrani modul.«.

## Dokumentacijski okvir (`5054:3275`)

»Accordion za postopno razkrivanje odgovorov brez preobremenitve strani.« Anatomija: vprašanje ·
indikator odprtosti · ločilo · odgovor · povezave in seznami. Stanja: »Fokus je viden tudi brez
miške.« Desktop in mobile: »Vsebina ohrani pomen in zaporedje; horizontalne skupine se na
mobilniku smiselno zložijo.« Ali je lahko odprtih več vprašanj hkrati, okvir ne pove.

## Semantika in obnašanje

- Vsak element je razkritje (disclosure): vprašanje je `<button type="button" aria-expanded
  aria-controls>` v naslovu (`<h2>` … `<h6>`, lastnost `headingLevel`, privzeto 3), odgovor je
  `role="region"` z `aria-labelledby` (gumb) in atributom `hidden`, ko je zaprt (ni v drevesu
  dostopnosti, ni fokusa na njegovih povezavah).
- Tipkovnica: Tab do vprašanja, Enter ali preslednica odpre in zapre (nativni gumb).
- Onemogočen element: `disabled` na gumbu (ni v zaporedju Tab).
- Ikona je okrasna (`aria-hidden`); stanje pove `aria-expanded`.
- Odgovor je poljubna vsebina (React). Gradnik oblikuje elemente, ki jih ima Figma: `p` (odstavek),
  `a` kot samostojna vrstica (neposredni otrok odgovora), `strong` kot samostojna vrstica (uvod v
  seznam), `ul` / `ol` (alineje »•«).

## Odzivnost

Figma ima dve postavitvi (760 in 357), prelomne točke pa ne. Gradnik zapolni širino stolpca in
postavitev izbere po **svoji širini** (poizvedba vsebnika na seznamu, `container: ms-accordion /
inline-size`): **Desktop od 480 px**, pod tem Mobile (predpostavka, glej spodaj). Pri 760 je
Desktop, pri 357 Mobile. Seznam širino dobi od starša (omejitev `inline-size`).

## Česar bridge ni vrnil

- **Učinkov:** senca Hover je izmerjena iz pikslov (zgoraj).
- **Definicij lastnosti komponente:** znani sta le Viewport in State iz imen variant.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Animacije / prototipa** (prehod Collapsed → Expanded).
- **Razmika med elementi** seznama: set ima en element.

## Nedoslednosti v Figmi

1. **Mobile Focused ima obrobo `#3c7b94`** (Color/Border/Primary), Desktop Focused `#246bfd`
   (Color/Border/Focus). Gradnik kopira dobesedno.
2. **Barva vprašanja:** Desktop Collapsed, Hover, Focused `#182125`, Desktop Expanded in vse Mobile
   `#000000`. Hover in Focused imata Medium, Collapsed Bold (besedilo se ob lebdenju stanjša).
3. **Vprašanje je v Desktop Collapsed / Hover / Focused fiksno visoko 24 (NONE) ob višini vrstice
   27**, v Expanded in Disabled 27 (HEIGHT). Črke so zato v zaprtem stanju 1,5 px niže kot v
   odprtem; dolgo vprašanje v dveh vrsticah bi v Figmi prekrilo rob.
4. **Ikona v Desktop Collapsed je 2 px bolj levo** (Frame 1 717 namesto 719); Hover / Focused 1 px,
   Expanded / Disabled 0. Ob odprtju se ikona premakne za 2 px.
5. **Sprožilnik sega 1 px čez desno obrobo** (Desktop 759 v 758, Mobile 356 v 355; Mobile Focused
   356 pri x 2: 3 px čez notranji rob, 1 px čez okvir).
6. **Povezava v Mobile je `#225669`**, v Desktop `#3c7b94` (Color/Text/Action); besedilo v Mobile
   ima dva presledka na koncu.
7. **Fiksne širine besedil odgovora:** odstavek 680 (Answer 718), besedila alinej 656 / 255 / 306,
   alineje »hug« 674 / 273 (zadnja Mobile 323 fiksno). Prelomi vrstic so pri širini odgovora enaki.
8. **»Chevron down«** je obrnjena puščica »Chevron up«; izpis za vektor pove izhodišče obrata
   (y 38,44), ne okvirja (31,56).

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Desni padding sprožilnika.** Gumb zapolni notranjo širino (ne sega čez obrobo, nesmiselno in
   ob Mobile Focused bi povzročil vodoravni drsnik). Da sta vprašanje in ikona na Figma mestu, je
   desni padding manjši za previs: Desktop 20 − 1 = **19**, Desktop Collapsed 20 + 2 − 1 = **21**
   (Frame 1); Mobile 16 − 1 = **15**, Mobile Focused 16 − 3 = **13**. Okvir gumba je zato 1 px
   (Mobile Focused 3 px) ožji od Figma okvira (`accept` v mapi, glej Preverjanje).
2. **Vprašanje 24 visoko ob vrstici 27** (Desktop Collapsed / Hover / Focused): notranji `span` z
   `margin-bottom: -3px`; ena vrstica da okvir 24 (črke kot v Figmi, vrstica se začne na vrhu
   okvira), več vrstic raste (27 n − 3) namesto prekrivanja.
3. **Besedila odgovora zapolnijo širino** namesto Figminih fiksnih 680 / 656 / 255 / 306:
   odgovor je flex stolpec z `align-items: flex-start`; odstavek zapolni širino, povezava in uvod
   sta široka po vsebini kot v Figmi (`hug`), seznam zapolni širino (Mobile zadnja alineja 323 kot
   v Figmi; Desktop 718 namesto 674).
4. **Alineja:** `li::before` z »•« (Label/16–24/Bold, širina po vsebini zaokrožena navzgor kot v
   Figmi, `calc-size`), razmik 10, besedilo je `li` sam. V primerjavi je »•« izpuščen (psevdo
   element ni izbirljiv); njegovo črnilo je izmerjeno posebej (glej Preverjanje).
5. **Premik črk Title 18 / 27 Bold** (Desktop Collapsed, Expanded, Disabled): brskalnik črke nariše
   višje kot Figma (vzpon in spust zaokroži posebej, osnovnico postavi na celo piko: zaprto 23 + B in
   odprto 21,5 + B se v brskalniku razlikujeta za 1, v Figmi za 1,5). Izmerjeno s težiščem črnila:
   zaprto −1,08 px, odprto −0,58 px. Notranji `span` dobi `top: 1px` (zaprto 0,00 / 0,00 px
   robovi, odprto +0,5 / +0,5 px). Tokena `--ms-type-title-18-27-bold-top` ni: vrednost je v CSS z
   oznako `TOKEN`. Medium 18 / 27 (Hover, Focused) in Bold 17 / 26 (Mobile) premika ne rabita
   (težišče −0,06 px).
6. **Podčrtaj povezave:** Figma ga nariše niže in tanjše kot brskalnik s privzetimi merami pisave
   (izmerjeno pri 2×: Figma vrh 21,5 px pod vrhom okvira besedila, debelina 0,75 px; brskalnik 18 in
   1 px, rob črnila −2,5 px). `text-underline-offset: 4.5px`, `text-decoration-thickness: 0.75px`
   (po popravku rob črnila +0,5 px).
7. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.

## Predpostavke (Figma jih ne določa)

- **Več odprtih hkrati:** privzeto da (`multiple`, neodvisna razkritja kot GOV.UK); z
  `multiple={false}` odprtje enega zapre ostale.
- **Animacija odpiranja:** brez (takojšnje odprtje; ni podatka o prehodu, `prefers-reduced-motion`
  ni potreben).
- **Fokus:** stanje Focused je `:focus-visible` gumba (tipkovnica), obroba na celem elementu.
  Na odprtem elementu le obroba (2 px, barva kot Focused te postavitve), besedilo ostane Bold.
  Ob fokusu in lebdenju hkrati velja obroba fokusa, polnilo in senca lebdenja.
- **Lebdenje:** samo zaprt, omogočen element v postavitvi Desktop in le na napravah z miško
  (`@media (hover: hover)`); Mobile varianto Hover nima. Odprt element ob lebdenju ostane enak
  (kazalec roka).
- **Razmik med elementi seznama:** 16 px (set ima en element; enak razmik kot gap sprožilnika).
- **Prelom Desktop / Mobile pri 480 px širine seznama:** telefoni (do 430 px) dobijo Mobile, širši
  stolpci Desktop. Mobile varianta (357) je zaslon 390 z robom 16.
- **Povezava v odstavku** (Figma je nima): barva Color/Text/Action, Bold, podčrtana, velikost
  odstavka.

## Preverjanje

Edge (Playwright), 2×, Storybook `SB_ONLY=accordion`:

- `compare.mjs --map tools/web-figma/maps/accordion.json`: **ALL MATCH (23 cases, 52 KNOWN)**: 9
  variant v Privzeto in v Vse različice, pravo lebdenje (Desktop), pravi fokus s tipko Tab (Desktop,
  Mobile), pravo odprtje s klikom (Desktop, Mobile). Mere, obrobe, radiji, barve, slogi besedil enaki;
  robovi črnila do 0,5 px. `accept` (v mapi z razlogi):
  - okvir sprožilnika 1 px ožji (Mobile Focused 3 px; Prilagoditve 1);
  - odstavek Desktop 718 namesto 680 in alineja Desktop 718 namesto 674 (fiksne širine Figme,
    Nedoslednosti 7; prelomi enaki);
  - 2 piksla zunaj besedil v vsakem primeru: konca krakov puščice (glajenje robov; puščica iz
    izvirnega SVG ima 10 % manj črnila kot Figmina, težišče na 0,03 px enako).
- Pike alinej (»•«, v mapi `ignore`, psevdo element): robovi črnila vseh šestih (Desktop, Mobile)
  enaki Figmi na 0 px.
- Senca Hover (zunaj okvira, ni v `compare.mjs`): izrez okoli variante iz `set.png` (rob 14 px)
  proti zgodbi, vsiljeno in pravo lebdenje: največja razlika 3 / 255, 0 pikslov nad pragom.
- `standalone.mjs`: ALL EQUAL (23 cases).
- `webcontrols.mjs` (zgodbe in Dokumentacija): »Raven naslova« namenoma ne spremeni videza
  (`BY_DESIGN`). Klik na vprašanje v zgodbi in na strani Dokumentacija zapiše Stanje (Zaprto ↔
  Odprto); v Seznamu vprašanj klik zapiše »Odprta vprašanja«.
- Tipkovnica: Tab do vprašanja, Enter odpre, preslednica zapre (`aria-expanded`, `hidden`).
- Širine 280–1000: brez prekrivanja, prelom Mobile → Desktop pri 480; dolgo vprašanje se prelomi.

Storybook: dinamični izvorni zapis zgodbe (`docs.source`) je izklopljen (`type: 'code'`), ker je
serializacija odgovorov (React elementi v lastnosti) predogled spravila ob pomnilnik.

Ni preverjeno: Firefox in Safari (WebKit).
