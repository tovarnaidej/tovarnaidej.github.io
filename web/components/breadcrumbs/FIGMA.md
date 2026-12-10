# Drobtinice: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Drobtinice« (`5054:2618`).
- **Komponenta:** `FINAL / Navigation / Breadcrumbs`, component set `5054:2664`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/drobtinice.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`); dokumentacijski okvir
  `5054:2627` (`.web-ref/drobtinice/page/drobtinice-documentation-5054-2627.png`).
- **Referenca za primerjavo:** `.web-ref/drobtinice/breadcrumbs/ref.json` in `viewport-*-state-*.png` (ni v gitu).

V kodi (`breadcrumbs.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne
more izrisati neposredno ali Figma česa ne določa, je to zapisano v razdelkih »Prilagoditve« in
»Predpostavke«.

## Variante (lastnosti Viewport in State)

| Viewport | State | Node | Okvir | Kaj je drugače |
|---|---|---|---|---|
| Desktop | Default | `5054:2665` | 280 × 48 | Domov › Storitve › Otroški dodatek |
| Desktop | Hover | `5054:2671` | 280 × 80 | »Storitve« podčrtano; senca celega okvira |
| Desktop | Focused | `5054:2677` | 292 × 80 | obroč okoli »Storitve«, vrstica v okvirju »Frame 1« |
| Desktop | Disabled | `5054:2685` | 280 × 80 | prosojnost 0,72; vsa besedila `#757e82`; trenutna stran **Bold** |
| Mobile | Default | `5054:2691` | 213 × 80 | ‹ Nazaj › Otroški dodatek |
| Mobile | Hover | `5054:2695` | 213 × 80 | samo senca (brez podčrtaja) |
| Mobile | Focused | `5054:2699` | 235 × 80 | obroč okoli »‹ Nazaj«, vrstica v okvirju »Frame 2« |
| Mobile | Disabled | `5054:2705` | 213 × 80 | prosojnost 0,72; »‹ Nazaj« `#5f6368`, ostalo `#757e82`; trenutna stran Medium |

Pod vsebino okvirjev ni nobene plasti (ne opisa ne namiga): višina 80 je prazna, piksli pod
vsebino so v izvozih prozorni (alfa 0, izmerjeno). Glej Nedoslednosti 1.

## Postavitev

| Plast | Vrednosti |
|---|---|
| Varianta (okvir) | Auto Layout vodoravno, gap 8, MIN / MIN, širina po vsebini, višina fiksna (48 / 80); padding 12 / 12 / 12 / 12; radij 12; brez polnila in obrobe; `clipsContent` false |
| Frame 1 (Desktop / Focused) | 12, 12; 268 × 30; vodoravno, gap 8, MIN / **CENTER**, po vsebini |
| Focus ring — posamezna povezava | 68, 0 v Frame 1 (80, 12 v varianti); 61 × 30; obroba 2 INSIDE `#3c7b94` (Color/Border/Primary), radij 2; padding 2 / 4 / 2 / 4; obroba je del postavitve (besedilo pri 6, 4 = 4 + 2, 2 + 2) |
| Frame 2 (Mobile / Focused) | 12, 12; 211 × 44; vodoravno, gap 8, MIN / CENTER, po vsebini |
| Focus ring / Active breadcrumb | 0, 0 v Frame 2; 72 × 44; obroba 3 INSIDE `#005fcc` (Color/Components/Blue/005FCC), radij 4; padding 8 / 8 / 8 / 8; besedilo pri 11, 11 (8 + 3) |

Položaji besedil (x, y v varianti, mera):

| Varianta | Domov | › | Storitve | › | Otroški dodatek |
|---|---|---|---|---|---|
| Desktop Default / Hover / Disabled | 12, 12 · 46 × 22 | 66, 12 · 6 × 22 | 80, 12 · 49 × 22 | 137, 12 · 6 × 22 | 151, 12 · 117 × 22 |
| Desktop Focused | 12, 16 | 66, 16 | 86, 16 (obroč 80, 12) | 149, 16 | 163, 16 |

| Varianta | ‹ Nazaj | › | Otroški dodatek |
|---|---|---|---|
| Mobile Default / Hover / Disabled | 12, 12 · 50 × 22 | 70, 12 · 6 × 22 | 84, 12 · 117 × 22 |
| Mobile Focused | 23, 23 (obroč 12, 12 · 72 × 44) | 92, 23 | 106, 23 |

Okvirji besedil: »Domov« in »Storitve« po vsebini (WIDTH_AND_HEIGHT); »›«, »‹ Nazaj« in »Otroški
dodatek« fiksne širine (HEIGHT): 6, 50 in 117.

## Tipografija

| Plast | Pisava | Velikost / line-height | Letter-spacing | Barva | Figma slog (po ujemanju) |
|---|---|---|---|---|---|
| Domov, Storitve, ‹ Nazaj | Republika Regular (400) | 15 / 22 px | 0 % | `#3c7b94` (Color/Text/Action) | Components/Body/15–22/Regular |
| Storitve (Desktop / Hover) | Republika Regular (400), podčrtano | 15 / 22 px | 0 % | `#3c7b94` | Components/Link/15–22/Regular · underline |
| › | Republika Regular (400) | 15 / 22 px | 0 % | `#000000` (Color/Text/Primary) | Components/Body/15–22/Regular |
| Otroški dodatek | Republika Medium (500) | 15 / 22 px | 0 % | `#000000` (Color/Text/Primary) | Components/Label/15–22/Medium |
| Disabled, Desktop: vsa besedila | Regular; trenutna stran **Bold (700)** | 15 / 22 px | 0 % | `#757e82` (Color/Components/Neutral/757E82) | Body/15–22/Regular, Label/15–22/Bold |
| Disabled, Mobile: ‹ Nazaj | Regular | 15 / 22 px | 0 % | `#5f6368` (Color/Components/Neutral/5F6368) | Body/15–22/Regular |
| Disabled, Mobile: ›, Otroški dodatek | Regular / Medium | 15 / 22 px | 0 % | `#757e82` | Body/15–22/Regular, Label/15–22/Medium |

Vsa besedila: poravnava levo, zgoraj. Znaki: »›« U+203A, »‹« U+2039 in navaden presledek.

## Učinki

- **Hover** (obe postavitvi): DROP_SHADOW na okvirju variante, x 0, y 4, radij 12, razteg 0,
  `#000000` 12 %, NORMAL. Okvir nima polnila, zato Figma senco meče iz besedil (in podčrtaja).
  Ni sloga učinka (ni `effectStyleId`), zato tudi ne žetona.
- Disabled: prosojnost okvira 0,72.

## Česar bridge ni vrnil

- **Definicij lastnosti komponente:** znani sta le Viewport in State iz imen variant.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Položaja in debeline podčrtaja:** izmerjeno na izvozu Hover: zgornji rob 32,5, debelina ≈ 0,75
  (1,5 napravne pike pri 2×); to so mere iz pisave (`post`: underlinePosition −562 / 2048 em,
  underlineThickness 102 / 2048 em = 0,75 px pri 15 px).
- **Prelomne točke** med Desktop in Mobile (glej Odzivnost).

## Odzivnost

Figma ima dve postavitvi, okvirja sta po vsebini (280 / 213); prelomne točke ne določa. Dokumentacija
(»03 — Desktop in mobile«): »Vsebina ohrani pomen in zaporedje; horizontalne skupine se na mobilniku
smiselno zložijo«, primer Mobile je »‹ Nazaj › Otroški dodatek«.

Gradnik postavitev izbere po **svoji širini** (`container: ms-breadcrumbs / inline-size`):
**Desktop (cela pot), ko je navigacija široka vsaj 560 px**, pod tem Mobile (samo nadrejena raven kot
»‹ Nazaj« in trenutna stran).

- 560: najožji namizni stolpec v datoteki (Modalno okno Desktop 560); mobilni stolpci v datoteki so
  343–390 (Glava, Noga, Obvestila, Filtri, obrazec 390). Pri 720 (obrazec Desktop) je Desktop, pri
  390 Mobile.
- Zakaj ne `@media`: gradnik stoji v stolpcu strani; isti CSS mora isto pokazati v Storybooku, na
  strani Dokumentacija, v kopiji iz zavihka Koda in na strani.
- Posledica: `nav` širino dobi od starša (omejitev `inline-size`); v staršu, ki se prilagaja vsebini,
  mu jo daj. Sama pot (`ol`) se prilagaja vsebini, kot okvir v Figmi.
- Izmerjeno (kopirana koda na prazni strani, Edge): 280, 320, 343, 390, 480, 559 → Mobile; 560, 640,
  720, 1000 → Desktop. Tudi z dolgo potjo (4 ravni, trenutna stran z 62 znaki) brez prekrivanja in
  vodoravnega drsenja: Mobile ostane v eni vrstici (besedilo trenutne strani se prelomi), Desktop se
  prelomi med ravnmi.

## Semantika

- `<nav aria-label="Drobtinice">` (lastnost `label`) z urejenim seznamom `<ol>`; vsaka raven je `<li>`.
- Ravni so lastnost `items` (`label`, `href`); zadnja je trenutna stran: `<span aria-current="page">`,
  ni povezava.
- Ločila »›« so `<span aria-hidden="true">` (bralnik zaslona jih ne prebere).
- Mobile: ravni pred nadrejeno so skrite (`display: none`, tudi bralniku); povezava na nadrejeno
  raven pokaže »‹ Nazaj« (lastnost `backLabel`), »‹« je skrit bralniku; dostopno ime povezave je
  »Nazaj«.
- Onemogočeno (`disabled`): povezave nimajo `href` (niso fokusabilne, niso povezave), besedila so siva.

## Nedoslednosti v Figmi

1. **Višina okvirja** je fiksna in brez pomena za vsebino: Desktop Default 48, vse ostale variante 80,
   vsebina pa je visoka 22 (Focused 30 / 44). Pod vsebino ni plasti, izvozi so tam prozorni.
   Gradnik je visok po vsebini (12 + vsebina + 12: 46, Focused 54 / 68); dobesedna višina bi pomenila
   skok strani za 32 px ob lebdenju. V primerjavi je razlika sprejeta (`accept`), glej Preverjanje.
2. **Fiksni okvirji besedil:** »‹ Nazaj« 50 (besedilo 46) in »Otroški dodatek« 117 (besedilo 104).
   Okvir »‹ Nazaj« je viden: ločilo je 12 px za besedilom, ne 8. Gradnik ju prenese kot najmanjši
   širini (Prilagoditve 3).
3. **Desktop / Disabled** ima trenutno stran v Bold, Mobile / Disabled v Medium. **Mobile / Disabled**
   ima »‹ Nazaj« `#5f6368`, Desktop / Disabled vse povezave `#757e82`. Gradnik kopira oboje.
4. **Fokusni obroč** je v obeh postavitvah drugačen (Desktop 2 px `#3c7b94` radij 2 padding 2 / 4,
   Mobile 3 px `#005fcc` radij 4 padding 8) in je del postavitve: ob fokusu se pot premakne (Desktop:
   ravni za povezavo 12 px desno, vse 4 px dol; Mobile 22 px desno, 11 px dol). Gradnik kopira Figmo.
5. **Mobile / Hover** nima podčrtaja (Desktop ga ima); senca je v obeh.
6. **Dokumentacijski okvir** (`5054:2627`, »02 — Stanja«) ima pomanjšane primerke (×0,727 / ×0,667:
   besedilni slogi 10,91 / 10,93 / 10 px, npr. »Label/10.90908–15.99999/Medium«) in obroč fokusa
   `#246bfd` namesto `#3c7b94`. Velja set FINAL.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Medium 15 / 22 je v brskalniku višje kot v Figmi** (izmerjeno s profilom črnila: 1,15 px;
   Chromium pri 2× črke postavi na celo napravno piko, zato 1 px). Notranji `span`
   (`.ms-breadcrumbs__current-text`) ima `position: relative; top: 1px`; okvir ostane na Figma mestu.
   Po popravku: težišče črnila +0,15 px, robovi T −0,5 / B 0. Žetona `--ms-type-label-15-22-medium-top`
   še ni (literal z oznako `TOKEN:`). Regular 15 / 22 (+0,2 px) in Bold 15 / 22 (+0,1 px) premika ne
   potrebujeta.
2. **Okvir besedila po vsebini je cela pika, zaokrožena navzgor** (`calc-size(max-content, round(up,
   size + 0.01px, 1px))`): »Domov« 46, »Storitve« 49, »›« 6. Brez `calc-size()` (Firefox, Safari)
   so ravni do 1 px bolj levo.
3. **Fiksna okvirja besedil** (Nedoslednosti 2) kot `min-width: 50px` (»‹ Nazaj«) in `min-width:
   117px` (trenutna stran): pri Figma besedilu enaka mera, daljše besedilo se prilagodi.
4. **Podčrtaj ob lebdenju:** `text-decoration-thickness` in `text-underline-position: from-font`
   (mere iz pisave, kot Figma). Chromium debelino 0,75 px zaokroži na 1 px (2 napravni piki):
   spodnji rob črnila −0,5 px.
5. **Senca:** `text-shadow: 0 4px 12px rgb(0 0 0 / 0.12)` na celi poti (Figma meče senco okvira brez
   polnila iz besedil). Izmerjeno pod besedilom: največja razlika 9 / 765 (vsota kanalov), senca v
   brskalniku je nekoliko širša (vsota temnosti 1,24–1,56 × Figma); oboje pod pragom primerjave (60).
6. **Radij 12 okvirja ni prenesen:** okvir nima polnila ne obrobe, radij se nikjer ne vidi.
7. **Prelom dolge poti** (Figma NO_WRAP): pot se prelomi med ravnmi (`flex-wrap: wrap`, brez razmika
   med vrsticami), dolgo besedilo kjerkoli (`overflow-wrap: anywhere`). Figma tega ne prikaže.
8. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.

## Predpostavke (Figma jih ne določa)

- **Prelomna točka 560 px** (Odzivnost).
- **Kdaj senca:** ko kazalec lebdi nad katerokoli povezavo poti (`:has(.ms-breadcrumbs__link:any-link:hover)`);
  Figma ima stanje celega gradnika, podčrtana pa je ena povezava.
- **Katera povezava** ima v Figmi stanje Hover / Focused: nadrejena raven (»Storitve«, »‹ Nazaj«).
  V gradniku ga ima tista, nad katero je kazalec oziroma fokus; Desktop podčrta vsako povezavo.
- **Fokus** je `:focus-visible` (s tipkovnico); obroč nadomesti brskalnikovega (`outline: none`).
- **Mobile pri dveh ravneh** (začetna stran in trenutna): »‹ Nazaj« vodi na začetno stran. Pri eni
  ravni je prikazana samo trenutna stran.
- **Onemogočeno:** povezave brez `href`; trenutna stran ostane `aria-current="page"`.

## Preverjanje

`PORT=… node tools/web-figma/compare.mjs --map tools/web-figma/maps/breadcrumbs.json` (Edge, 2×):
20 primerov (8 variant v Privzeto in v Vse različice, Lebdenje in Fokus tudi s pravim kazalcem in
fokusom), ALL MATCH, 60 KNOWN (trije na primer, vsi zaradi višine okvirja, Nedoslednosti 1):

- `(root) height`, `max` = razlika višin (2 / 34 / 26 / 12 px);
- `(png) size` (ista razlika);
- `(png) pixels outside text`, `max` = natanko vrstice Figme pod gradnikom (npr. 560 × 68 = 38 080):
  vsak drug različen piksel zunaj besedil preseže mejo. Figma je tam prozorna (izmerjeno: alfa 0 v
  vseh variantah), senca Hover se konča znotraj višine gradnika.

Mere, obrobe obročev, radiji, barve in slogi besedil enaki; robovi črnila do ±0,5 px (Medium T −0,5,
podčrtaj B −0,5). Prvo ločilo »›« ima v Figmi isto pot kot drugo, zato ga `compare.mjs` ne preveri
posebej; izmerjeno posebej (profil črnila): odmik 0,00 / −0,03 px.
`standalone.mjs`: ALL EQUAL (20). `webcontrols.mjs` (zgodba in Dokumentacija): »Dostopno ime«
namenoma ne spremeni videza.

Ni preverjeno: Firefox in Safari (WebKit); tam tudi ni `calc-size()` (Prilagoditve 2).
