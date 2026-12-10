# Kontaktni in podporni blok: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran
  »Kontaktni in podporni blok« (`5055:4085`).
- **Komponente:** `FINAL / Support / Contact block` (component set `5272:5711`, lastnost Viewport:
  Mobile, Desktop) in njeni deli `FINAL / Badge / Support` (`5272:1764`), `FINAL / Link / Contact`
  (set `5272:1777`, Type: Phone, Email, Viber, WhatsApp), `FINAL / Link / With arrow / Contact`
  (`5272:1774`), ikoni `FINAL / Icon / Arrow up right / Contact` (`5268:3269`) in
  `FINAL / Icon / Arrow right / Contact` (`5268:3270`).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/kontaktni-blok.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`) in okvirjev strani
  (`.web-ref/kontaktni-blok/page/`: Contact and support block / Responsive `5225:4300`, Alternative
  examples `5055:4878`, FINAL / Primeri / Contact / controls | icons | roots).
- **Referenca za primerjavo:** `.web-ref/kontaktni-blok/<contact-block | support-badge |
  link-with-arrow | contact-link>/ref.json` in PNG-ji (ni v gitu).
- **Ikoni:** izvirna SVG-ja v `assets/` (`arrow-up-right-contact.svg` 15 × 22, `arrow-right-contact.svg`
  15 × 22); gradnik vzame pot (`?raw`), barva je `Color/Surface/Base`.

V kodi (`contact-block.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne
more izrisati ali Figma česa ne določa, je to v razdelkih »Prilagoditve«, »Nedoslednosti Figme« in
»Predpostavke«.

## Variante

| Viewport | Node | Mera | Polnilo | Obroba | Radij | Senca | Vsebina (x, y) |
|---|---|---|---|---|---|---|---|
| Mobile | `5272:3285` | 343 × 616 | `#3c7b94` Color/Action/Primary | 1 px `#245b70` (Color/Components/Blue/245B70 / Variant 2) INSIDE, vključena v postavitev | 12 | DROP_SHADOW `#000000` 14 %, x 0, y 3, blur 12, spread 0 | 25, 33 |
| Desktop | `5272:5677` (okvir brez polnila) z instanco `Contact and support block / Responsive` `5272:5678` 720 × 355 | 720 × 355 | `#3c7b94` Color/Action/Primary | brez (slog obrobe je vezan, potez ni) | 12 | enaka kot Mobile | 32, 32 |

Desktop varianta je instanca starejše komponente (`Contact and support block / Responsive`, kot okvir
strani `5225:4300`): ima druge dele kot Mobile (glej Nedoslednosti 1–3).

## Postavitev

### Mobile (343)
| Plast | Vrednosti |
|---|---|
| Varianta | Auto Layout navpično, gap 24, MIN / MIN; širina FIXED, višina po vsebini; padding 32 / 24 / 32 / 24; obroba 1 (v postavitvi: vsebina pri 25, 33; širina vsebine 343 − 2 − 48 = 293) |
| Introduction | navpično, gap 12, MIN / MIN; širina FIXED 293 (zapolni), višina po vsebini 217 |
| Support badge (instanca) | vodoravno, gap 8, MIN / CENTER, po vsebini 131 × 29; padding 6 / 10 / 6 / 10; radij 16; polnilo `#1d4b5c` (Color/Components/Blue/1D4B5C) |
| Naslov »Potrebujete pomoč?« | HEIGHT, 295 × 38 (2 px širši od Introduction) |
| Opis | HEIGHT, 295 × 69 (3 vrstice) |
| Opening hours | navpično, gap 3, po vsebini 193 × 45: oznaka 71 × 20, vrednost 193 × 22 |
| Contact details | navpično, gap 8, MIN / MIN; FIXED 293, višina 309 |
| »Enotni kontaktni center državne uprave« | HEIGHT, 293 × 44 (2 vrstici po 22) |
| Contact link (instanca, ×4) | vodoravno, gap 10, MIN / CENTER; po vsebini, višina 39; padding 8 / 0 / 8 / 0. Besedilo pri 0, 8 (hug), ikona 15 × 22 pri x besedilo + 10, y 8,5 |
| Messaging links | vodoravno, gap 16, MIN / MIN, WRAP (razmik vrstic 0), po vsebini 178 × 39: Viber 63, WhatsApp 99 |
| Divider | pravokotnik 293 × 1, polnilo `#ffffff` 45 % (Color/Surface/Base / 45%) |
| Content support | navpično, gap 8, MIN / MIN, po vsebini 295 × 107: naslov 132 × 25, besedilo HEIGHT 295 × 44, povezava 176 × 22 |
| Link / Text and arrow (instanca) | vodoravno, gap 8, MIN / CENTER, po vsebini 176 × 22, `clipsContent`: besedilo 153 × 22, ikona 15 × 22 pri 161, 0 |

Položaji (Mobile, v varianti): Introduction 25, 33; badge 25, 33 (besedilo 35, 39); naslov 25, 74;
opis 25, 124; Opening hours 25, 205 (vrednost 25, 228); Contact details 25, 274; telefon 25, 326;
e-pošta 25, 373; Messaging links 25, 420 (WhatsApp 104, 420); Divider 25, 467; Content support 25, 476
(besedilo 25, 509; povezava 25, 561).

### Desktop (720)
| Plast | Vrednosti |
|---|---|
| Blok (instanca) | Auto Layout vodoravno, gap 40, MIN / MIN; širina FIXED 720, višina po vsebini 355; padding 32 / 32 / 32 / 32 |
| Introduction | navpično, gap 12; FIXED 280, višina 240; naslov 280 × 38, opis 280 × 92 (4 vrstice), Opening hours 194 × 45 |
| Support badge (okvir, ne instanca) | enako kot Mobile: 131 × 29, padding 6 / 10, radij 16, `#1d4b5c` |
| Contact details | navpično, gap 8; FIXED 320, višina 291; x 352 = 32 + 280 + 40; desno ostane 16 prazno (720 − 32 − 352 − 320) |
| »Enotni kontaktni center državne uprave« | WIDTH_AND_HEIGHT, 314 × 26 (ena vrstica) |
| Contact link (okvir, ×4) | enako kot Mobile, le da je »↗« besedilo (Regular 15 / 22, 15 × 22 pri y 8,5), ne ikona |
| Divider | 320 × 1, `#ffffff` 45 % |
| Content support | 320 × 107: naslov 132 × 25, besedilo HEIGHT 320 × 44, povezava je eno besedilo »Poiščite pristojni organ  →« 174 × 22 (mešani slogi) |

Položaji (Desktop): Introduction 32, 32; badge besedilo 42, 38; naslov 32, 73; opis 32, 123; Opening
hours 32, 227 (vrednost 32, 250); Contact details 352, 32; telefon 352, 66; e-pošta 352, 113;
Messaging links 352, 160 (WhatsApp 431, 160); Divider 352, 207; Content support 352, 216 (besedilo
352, 249; povezava 352, 301).

## Barve

| Plast | Barva | Figma slog |
|---|---|---|
| Ozadje bloka | `#3c7b94` | Color/Action/Primary |
| Obroba (Mobile) | `#245b70` | Color/Components/Blue/245B70 / Variant 2 |
| Ozadje značke | `#1d4b5c` | Color/Components/Blue/1D4B5C |
| Značka, naslov, oznaka časa, naslov centra, povezave, naslov vsebinske pomoči | `#ffffff` | Color/Text/On primary |
| Opis, vrednost časa, besedilo vsebinske pomoči | `#e0edf2` | Color/Components/Neutral/E0EDF2 |
| Ikoni ↗ in → | `#ffffff` | Color/Surface/Base |
| Divider | `#ffffff` 45 % | Color/Surface/Base / 45% |
| Senca | `#000000` 14 %, 0 / 3, blur 12 | brez sloga (ni tokena: `--ms-shadow-contact-block` manjka) |

## Tipografija (vse Republika, poravnava levo / zgoraj, dekoracija NONE, letter-spacing 0 %)

| Plast | Rez | Velikost / line-height | Okvir | Token |
|---|---|---|---|---|
| Značka »POMOČ IN PODPORA« | Bold 700 | 12 / 17 | hug 111 × 17 | `--ms-type-label-12-17-bold` |
| Naslov »Potrebujete pomoč?« | Bold 700 | 26 / 38 | HEIGHT | `--ms-type-heading-26-38-bold` |
| Opis | Regular 400 | 16 / 23 | HEIGHT | `--ms-type-body-16-23-regular` |
| Oznaka »Odzivni čas« | Bold 700 | 14 / 20 | hug 71 × 20 | `--ms-type-label-14-20-bold` |
| Vrednost »ponedeljek–petek, 8.00–22.00« | Regular 400 | 15 / 22 | hug | `--ms-type-body-15-22-regular` |
| »Enotni kontaktni center državne uprave« Mobile | Bold 700 | 18 / 22 | HEIGHT 293 | `--ms-type-title-18-22-bold` |
| ista plast Desktop | Bold 700 | 18 / 26 | hug 314 | `--ms-type-title-18-26-bold` |
| Kontaktna povezava (»080 20 02«, »ekc@gov.si«, »Viber«, »WhatsApp«) | Bold 700 | 16 / 23 | hug | `--ms-type-label-16-23-bold` |
| »↗« (Desktop, besedilo) | Regular 400 | 15 / 22 | 15 × 22 | (gradnik riše ikono, glej Nedoslednosti 2) |
| »Vsebinska pomoč« | Bold 700 | 17 / 25 | hug 132 × 25 | `--ms-type-label-17-25-bold` |
| Besedilo vsebinske pomoči | Regular 400 | 15 / 22 | HEIGHT | `--ms-type-body-15-22-regular` |
| Povezava »Poiščite pristojni organ« | Bold 700 | 15 / 22 | hug 153 × 22 | `--ms-type-label-15-22-bold` |

Bridge ne vrne vezav besedilnih slogov: token je izbran po ujemanju rezov, velikosti in line-height.

## Deli: primerjava z obstoječimi gradniki

- **Značka (`FINAL / Badge / Support`):** v knjižnici ni gradnika značke (Filtri imajo »chip« z gumbom
  za odstranitev, drugačen). Zasebni del `.ms-contact-block__badge`.
- **Kontaktna povezava (`FINAL / Link / Contact`):** v knjižnici je ni (LinkAction nima ikone in je
  Bold 16 / AUTO, 40 visoka, padding 0 / 4, barva Text/Action). Zasebni del `.ms-contact-block__link`.
- **Povezava s puščico (`FINAL / Link / With arrow / Contact`):** zasebni del `.ms-contact-block__more`.
  Primerjava:

  | | Contact | Footer (`.ms-footer__help`) | Alert (`.ms-alert__link`) | LinkAction |
  |---|---|---|---|---|
  | Pisava | Bold 15 / 22 | Regular 15 / 22 | Bold 14 / 21, podčrtano | Bold 16 / AUTO (23) |
  | Barva | `#ffffff` On primary | `#174859` Brand/Blue/700 (Light) | po temi | `#3c7b94` Text/Action |
  | Puščica | 15 × 22, gap 8 | 15 × 22, gap 8 (ista pot) | 14 × 21, gap 8 (druga pot) | brez |
  | Okvir | po vsebini, 22 visok | po vsebini, 22 visok | po vsebini, 21 | min. višina 40, padding 0 / 4 |

  Geometrija je enaka kot v nogi (ista ikona, gap, višina), razlikujeta se rez (Bold / Regular) in
  barva. Skupni gradnik »Povezava s puščico« z rezom in barvo kot lastnostjo bi pokril nogo in ta blok.

## Postavitev po širini (kje se preklopi)

Figma ima dve postavitvi (343 in 720), prelomne točke ne. Gradnik zapolni stolpec in postavitev izbere
po **svoji širini** (`container: ms-contact-block / inline-size`): **Desktop od 704 px**, ožji Mobile.

- 704 = najožja širina, kjer stolpca Desktop stojita v Figmini širini brez krčenja: padding 32 +
  Introduction 280 + gap 40 + Contact details 320 + padding 32. Pri 720 (Figma) je Desktop, pri 343
  Mobile.
- Nad 720 stolpca ostaneta 280 in 320 (Figma: FIXED), prostor desno ostane prazen, kot v Figmi 16 px.
- Pod 704 je Mobile: oba dela zapolnita širino (Figma FIXED 293 = širina − 50).
- Zakaj ne `@media`: blok stoji v stolpcu vsebine ali stranskem stolpcu; isti CSS mora isto pokazati v
  Storybooku, na strani Dokumentacija, v kopiji iz zavihka Koda in na strani.

## Semantika

- `<aside>` z `aria-labelledby` na naslov (orientir »complementary« z imenom »Potrebujete pomoč?«).
- Naslov je `<h2>` … `<h5>` (`headingLevel`, privzeto 2); naslova »Enotni kontaktni center …« in
  »Vsebinska pomoč« sta raven nižje.
- Značka je `<p>` pred naslovom.
- Kontaktne povezave so en seznam `<ul>`: telefon in e-pošta sta vsak v svoji vrstici, zaporedni
  sporočilni povezavi (Viber, WhatsApp) v isti vrstici (Messaging links). Okvir Messaging links nima
  svojega elementa.
- Vsaka kontaktna povezava ima v dostopnem imenu vidno besedilo in vizualno skrito, kaj se odpre
  (»080 20 02 (odpre aplikacijo za klic)«, »Viber (odpre klepet v aplikaciji Viber)«; pri `http(s)`
  povezavi sporočilne aplikacije še »v novem zavihku«). Viber in WhatsApp imata
  `rel="external noopener noreferrer"`, `http(s)` povezava pa `target="_blank"`.
- Divider je `<hr>` (tematski prelom med kontaktnim centrom in vsebinsko pomočjo).
- Ikoni sta okrasni (`aria-hidden`).

## Česar bridge ni vrnil

- **Definicij lastnosti komponent:** znana je le Viewport (in Type pri kontaktni povezavi) iz imen
  variant. Vsebina je v gradniku lastnost po plasteh.
- **Vezav besedilnih slogov** (glej Tipografija).
- Stanja povezav (lebdenje, fokus) v Figmi niso narisana (glej Predpostavke).

## Nedoslednosti Figme

1. **Desktop je instanca starejše komponente**, Mobile uporablja dele FINAL. Gradnik v obeh
   postavitvah riše dele FINAL (ikona ↗, Link / With arrow / Contact).
2. **»↗« je v Desktop besedilo** (Regular 15 / 22, znak »↗«), v Mobile ikona `Icon / ↗` (15 × 22, pot
   8,161 × 8,171 pri 2,972, 5,091). Enak okvir in položaj; gradnik riše ikono. V primerjavi je
   besedilo Desktop »↗« sprejeto (`accept`: text).
3. **Povezava s puščico je v Desktop eno besedilo** »Poiščite pristojni organ  →« (174 × 22, mešani
   slogi), v Mobile instanca 176 × 22 (153 + 8 + 15). Gradnik riše instanco; razlika širine 2 px je
   sprejeta.
4. **Obroba samo v Mobile** (1 px `#245b70`, v postavitvi), Desktop je brez. Kopirano dobesedno.
5. **Line-height naslova centra:** Mobile 18 / 22, Desktop 18 / 26. Kopirano po postavitvi.
6. **Mobile: naslov, opis in Content support so 295 široki**, Introduction in Contact details pa 293
   (= 343 − 48 − 2 × 1 obrobe): obroba je okvir zožila, besedil ne. Kopirano (`margin-right: -2px`);
   vidno ni, vpliva le na prelom.
7. **Vrednost časa:** Mobile »ponedeljek–petek, …«, Desktop »Ponedeljek–petek, …« (velika začetnica).
   Vsebina, zgodba pokaže besedilo variante.
8. **Kontaktna povezava, set:** vse štiri variante Type (Phone, Email, Viber, WhatsApp) imajo besedilo
   »080 20 02« in so enake; razlikujejo se le v imenu. Vrsta v gradniku določa `href`, `rel` in dostopno
   ime, videz je enak.

## Prilagoditve brskalnika

1. **Širina besedila po vsebini** (značka, kontaktne povezave, povezava s puščico, naslov centra v
   Desktop): `calc-size(max-content, round(up, size + 0.01px, 1px))`, kot Figma (cela pika navzgor),
   da ikona stoji na Figmi mestu.
2. **Messaging links:** en `<ul>` z `flex-wrap`, razmik vrstic 8 (gap Contact details). Figma razmik
   vrstic ob prelomu sporočilnih povezav je 0; prelom nastane šele pri vsebini, ožji od 178 px
   (glej Predpostavke).
3. **Dolga besedila** (e-naslov, naslovi): `overflow-wrap: anywhere`; Figma tega ne prikaže.
4. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.
5. **Ikona ↗ pri y 8,5:** Figma jo centrira ob besedilu (8 + (23 − 22) / 2 = 8,5). Chromium `<svg>`
   nariše na celi CSS piki (8,5 → 9, izmerjeno); ikona stoji na vrhu vsebine (8) in jo premakne
   `transform: translateY(0.5px)`, ki se ne zaokroži. Posledica: pri oznaki v več vrsticah (dolg
   e-naslov v ozkem stolpcu) ikona stoji ob prvi vrstici, ne na sredini.
6. **Povezava s puščico z dolgim besedilom:** okvir besedila se skrči na širino stolpca (manj 8 + 15),
   puščica ostane desno od okvirja (kot v nogi).

## Predpostavke (Figma jih ne določa)

- **Prelomna točka** 704 px (glej Postavitev po širini).
- **Nad 720 px** stolpca ostaneta 280 / 320 (Figma FIXED); prostor desno ostane prazen.
- **Lebdenje nad povezavo:** besedilo podčrtano (barva ostane).
- **Fokus s tipkovnico** (`:focus-visible`): obroba 2 px `#ffffff` (Color/Text/On primary), 2 px od
  povezave (kot Obvestilo na Primary).
- **Razmik vrstic sporočilnih povezav** ob prelomu 8 (Figma 0, glej Prilagoditve 2).
- **Neobvezni deli:** značka, opis, odzivni čas, naslov centra, kontakti, vsebinska pomoč (naslov,
  besedilo, povezava) so neobvezni; prazen del ni izrisan. Okvir strani `5225:4300` pokaže blok brez
  opisa in z vrednostjo časa v dveh vrsticah (`\n` v vrednosti je prelom vrstice).
- **Vzorčne povezave v zgodbah:** `tel:0802002`, `mailto:ekc@gov.si`, `viber://chat?number=%2B386802002`,
  `https://wa.me/386802002` so primeri oblike, ne preverjene številke.
- **Alternative examples** (`5055:4878`, kartica institucije: naslov, zemljevid, družbena omrežja) je
  drug videz (bela kartica z levim robom), ni del tega seta in ni izdelan.

## Preverjanje (10. 12. 2026, Edge, 2×)

`PORT=6102 node tools/web-figma/compare.mjs --map tools/web-figma/maps/contact-block.json`: 4 primeri
(Mobile, Desktop v Privzeto in v Vse različice), **ALL MATCH (4 cases, 14 KNOWN)**. Mere, obrobe,
radiji, barve in slogi besedil enaki; robovi črnila vseh besedil do ±0,5 px (brez premikov
`--ms-type-…-top`). Sprejeto (`accept`):
- Mobile: zunaj besedil 5 različnih pik (`max` 5): po ena robna pika na ikono (↗ ×4, →), druga
  pokritost glajenja (vsota kanalov 88); okvirji ikon in poti enaki.
- Desktop: »↗« ×4 je v Figmi besedilo, gradnik riše ikono (`text`; okvir in položaj enaka; piksli
  zunaj besedil 0); »Poiščite pristojni organ  →« je eno besedilo 174, gradnik 176 (`text`, `box w`
  `max` 2).

Deli (značka, kontaktna povezava, povezava s puščico) so preverjeni znotraj bloka (iste instance, isti
notranji položaji). Ločena primerjava z izvozi delov ni mogoča: kontaktna povezava in povezava s puščico
sta belo besedilo na prozornem (`compare.mjs` sliko splošči na belo), značka ima prozorne vogale, v
bloku pa je za njimi modro ozadje.

Senca (zunaj izreza variante): spodnja polovica obroča 20 px okoli bloka iz `set.png` (sploščen na belo) proti zgodbi: največja razlika vsote kanalov 24, povprečje 2,5; Figmine vrednosti (0 / 3, blur 12, 14 %) se ujemajo najbolje (preizkušeno 12–16 px, 12–14 %).

`standalone.mjs`: ALL EQUAL (4). Širine: 320, 343, 500, 703 (Mobile), 704, 720, 1000 (Desktop), dolgi
naslovi in povezava: brez prekrivanja in vodoravnega drsenja. `webcontrols.mjs`: »Raven naslova«
namenoma ne spremeni videza.

Ni preverjeno: Firefox in Safari (WebKit).
