# Kartica novice: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Kartica storitev in novic« `5054:2321`.
- **Komponenta:** `FINAL / Card / News`, component set `5054:2487`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/kartica.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`, in `set.png` celega seta).
- **Referenca za primerjavo:** `.web-ref/kartica/news/ref.json` in `media-*-state-*.png` (ni v gitu).
- **Vzorčna slika:** `assets/image-placeholder.png` (izvoz plasti Image iz Figme, 716 × 352 = 358 ×
  176 pri 2×); v gradniku je slika lastnost (`image`, `imageAlt`).

V kodi (`news-card.css`, `../card-action/card-action.css`) ni vrednosti, ki je ni na tem seznamu.
Kar brskalnik izriše drugače ali česar Figma ne določa, je v »Prilagoditve« in »Predpostavke«.

## Variante (lastnosti Media in State)

| Media | State | Node | Mera | Višina | Polnilo | Obroba | Image (x, y, š) | Content (x, y) |
|---|---|---|---|---|---|---|---|---|
| Image | Default | `5054:2488` | 360 × 452 | po vsebini | `#ffffff` | 1 px `#d9dde5` INSIDE | 1, 1, 358 | 1, 177 |
| Image | Hover | `5054:2499` | 360 × **450** | fiksna | `#f7f8fa` | 1 px `#d9dde5` INSIDE | 1, 1, 358 | 1, 177 |
| Image | Focused | `5054:2510` | 360 × 450 | fiksna | `#ffffff` | 3 px `#246bfd` **OUTSIDE** | 0, 0, **360** | 0, 176 |
| Image | Active | `5054:2551` | 360 × 454 | po vsebini | `#f7f8fa` | 2 px `#3c7b94` INSIDE | 2, 2, **358** | 2, 178 |
| Image | Disabled | `5054:2562` | 360 × 452, opacity 0,48 | po vsebini | `#f7f8fa` | 1 px `#d9dde5` INSIDE | 1, 1, 358 | 1, 177 |
| None | Default | `5054:2521` | 360 × 274 | fiksna | `#ffffff` | 1 px `#d9dde5` INSIDE | – | 1, 1 |
| None | Hover | `5054:2531` | 360 × 274 | fiksna | `#f7f8fa` | 1 px `#d9dde5` INSIDE | – | 1, 1 |
| None | Focused | `5054:2541` | 360 × 274 | fiksna | `#ffffff` | 3 px `#246bfd` OUTSIDE | – | 0, 0 |
| None | Active | `5054:2573` | 360 × 274 | fiksna | `#f7f8fa` | 2 px `#3c7b94` INSIDE | – | 2, 2 |
| None | Disabled | `5054:2583` | 360 × 274, opacity 0,48 | fiksna | `#f7f8fa` | 1 px `#d9dde5` INSIDE | – | 1, 1 |

Barve: `#ffffff` Color/Surface/Base, `#f7f8fa` Color/Components/Neutral/F7F8FA / Variant 2, `#d9dde5`
Color/Components/Neutral/D9DDE5, `#246bfd` Color/Border/Focus, `#3c7b94` Color/Border/Primary.
Naslov: Hover `#3c7b94` (Color/Text/Action), ostala stanja `#000000` (Color/Text/Primary).
Hover ima senco (učinek brez sloga): `DROP_SHADOW` `#0f1729`, 0,14, odmik 0, 8, zameglitev 24,
razširitev 0. Koren: Auto Layout navpično, gap 0, MIN / MIN, brez paddinga, radij 12,
`clipsContent` false.

## Postavitev

| Plast | Vrednosti |
|---|---|
| Image | primerek slike, 176 visok, radiji 11 / 11 / 0 / 0, polnilo `#e6e7e9` (Color/Surface/Subtle), `clipsContent` true; v njem vzorec (Sun `#949598`, Landscape `#bcbdc0`) |
| Content | 360 × 274, fiksno; Auto Layout navpično, gap 12, MIN / MIN; padding 24 / 24 / 24 / 24; `clipsContent` true; brez polnila |
| Metadata | 312 × 20, fiksno; Auto Layout vodoravno, gap 12, SPACE_BETWEEN / MIN; `clipsContent` true |
| Category, Date | besedilo po vsebini: »Novice« 39 × 18 (x 0), »6. oktober 2026« 87 × 18 (x 225 = 312 − 87) |
| Title | 312 × 56, fiksno (`autoResize` NONE): dve vrstice |
| Excerpt | 312 × 66, fiksno: tri vrstice; v Media=Image / Default `autoResize` TRUNCATE (tri pike) |
| Action | `FINAL / Link / Card action` (312 × 44; `../card-action/FIGMA.md`) |

Položaji v Media=Image / Default (x, y): Image 1, 1; Metadata 25, 201; Category 25, 201; Date 250,
201; Title 25, 233; Excerpt 25, 301; Action 25, 379; CTA 25, 391; puščica 319, 391. Vsebina
Content je visoka 24 + 20 + 12 + 56 + 12 + 66 + 12 + 44 + 24 = 270 (do 274 je prostor fiksne višine).

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Figma slog |
|---|---|---|---|---|---|---|
| Category »Novice« | Republika Bold (700) | 13 | 18 px | 0 % | `#3c7b94` (Color/Text/Action) | Components/Label/13–18/Bold |
| Date »6. oktober 2026« | Republika Regular (400) | 13 | 18 px | 0 % | `#000000` (Color/Text/Primary) | Components/Body/13–18/Regular |
| Title »Nove možnosti digitalnega urejanja storitev« | Republika Bold (700) | 20 | 28 px | 0 % | po stanju | Components/Title/20–28/Bold |
| Excerpt | Republika Regular (400) | 15 | 22 px | 0 % | `#000000` (Color/Text/Primary) | Components/Body/15–22/Regular |
| CTA »Preberi novico« | Republika Bold (700) | 15 | 20 px | 0 % | `#3c7b94` (Color/Text/Action) | Components/Label/15–20/Bold |

Vsa besedila: levo, zgoraj, dekoracija NONE. Povzetek v Figmi: »Preberite, katere javne storitve
lahko po novem uredite hitreje in v celoti prek spleta.«

Osnovnice (rob pasu x-višine, 2×): Category −0,04, Date −0,04, Title −0,09, Excerpt −0,11, CTA
−0,05 px od Figme. Premiki črk (`--ms-type-…-top`) niso potrebni.

## Česar bridge ni vrnil

- **Definicij lastnosti komponente:** znani sta Media in State. Slika, kategorija, datum, naslov,
  povzetek, besedilo akcije in cilj so v gradniku lastnosti.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Kako se obnaša prava fotografija** (obrez, poravnava): vzorec je primerek z oblikami, ne slika.

## Nedoslednosti v Figmi

1. **Višine:** z obrobo INSIDE bi morala biti kartica s sliko 452 v vseh stanjih z obrobo 1 px;
   **Hover je fiksno 450** (Content sega 1 px čez spodnji rob). Active je 454 (obroba 2), Focused 450
   (brez notranje obrobe). **Brez slike je kartica 274 v vseh stanjih** (fiksno), Content 274 pa
   sega 2 / 4 px čez spodnji rob. Gradnik kopira vse višine (Prilagoditve 1); če je 450 pri Hover
   spodrsljaj, zadošča odstraniti pravilo `min-height: 272px` za Hover.
2. **Image v Active** je 358 širok pri x 2 in pokrije desno obrobo (2 px) ob sliki; v Default in
   Disabled je 358 pri x 1, v Focused 360 pri x 0. Content je povsod 360 širok in sega čez desni rob
   kartice (brez vidnega učinka).
3. **Focused nima notranje obrobe:** vsebina je 1 px levo in višje kot v Default.
4. **Excerpt:** TRUNCATE (tri pike) le v Media=Image / Default, drugod NONE; gradnik povsod omeji na
   tri vrstice.
5. Primerki na dokumentacijski strani (`5054:2393`, `5054:2425`, »02 — Kartica novice«) imajo enake
   vrednosti kot set FINAL (tudi senco Hover).

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Višine kot v Figmi, a najmanjše:** s sliko ima Content `min-height: 274px` (Hover 272), kartica
   je po vsebini: 1 + 176 + 274 + 1 = 452, Hover 1 + 176 + 272 + 1 = 450, Focused 0 + 176 + 274 = 450,
   Active 2 + 176 + 274 + 2 = 454. Brez slike ima kartica `min-height: 274px` (`border-box`) in Content
   svojo višino (270 + obroba ≤ 274). Daljša besedila kartico podaljšajo. Okvir Content je v
   primerjavi brez mer (`box: false`): v Figmi sega čez kartico, njegova vsebina je preverjena.
2. **Desni padding Content** `24 − 2 × obroba`: Default / Hover / Disabled 22, Active 20, Focused 24.
   Besedila so 312 pri širini 360 kot v Figmi; pri drugi širini `širina − 48`.
3. **Image v Active** `margin-right: -2px`: 358 pri x 2, čez desno obrobo kot v Figmi.
4. **Slika** zapolni okvir Image (`object-fit: cover`, sredina). Pri 358 je vzorec 1 : 1; v Focused
   je okvir 360 in vzorec je povečan za 360 / 358 (Figma oblike pripne levo in pokaže 2 px več):
   `accept` (glej Preverjanje).
5. **Focused:** obroba OUTSIDE 3 px je obroč iz sence `0 0 0 3px` (zunaj mere, sledi radiju 12 → 15),
   `border-width: 0`, desni padding 24. Senca je pod sliko kot v Figmi (vogal slike z radijem 11 sega
   0,3 px čez obroč; `outline` bi sliko prekril). Za način vsiljenih barv ima kartica prozoren
   `outline: 3px`. Lastni obroč povezave ob tem odpade.
6. **Senca Hover** `0 8px 24px 0 rgb(15 23 41 / 0.14)`; tokena ni (učinek brez sloga): vrednost je v
   CSS z oznako `TOKEN: --ms-shadow-card-hover`.
7. **Širini kategorije in datuma** sta zaokroženi navzgor na celo piko (`calc-size(max-content,
   round(up, size + 0.01px, 1px))`), da je datum desno pri x 225 kot v Figmi.
8. **Metadata** ima `min-height: 20px` in prelom (`flex-wrap`, razmik vrstic 0) namesto fiksne
   višine z rezom: v ozkem stolpcu gre datum v novo vrstico, nič ni odrezano.
9. **Naslov in povzetek** imata najmanjšo višino 56 / 66; povzetek je omejen na tri vrstice
   (`line-clamp: 3`), naslov se ne odreže. `clipsContent` Content ni prenesen (vsebina je v mejah).
10. **Dolge besede** (`overflow-wrap: anywhere`) v naslovu in povzetku.
11. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.

## Semantika in obnašanje

- Dokumentacija strani: »Različico s sliko uporabite za izpostavljene vsebine; brez slike za
  gostejše sezname. Slika mora imeti vsebinsko ustrezen alternativni opis.«
- Kartica je `<article>`; naslov `<h2>` … `<h6>` (`headingLevel`, privzeto 3) s povezavo (`href`),
  katere `::after` pokrije kartico (tudi sliko): ena povezava, dostopno ime je naslov. Akcija
  (»Preberi novico«) ni povezava in je skrita pred bralniki zaslona.
- Datum je `<time>` z `dateTime`. Slika ima `alt` = `imageAlt` (prazen, kadar je le okras).
- Stanja so stanja povezave, prikazana na kartici (`:has()`): Hover, Focused (`:focus-visible`),
  Active. Disabled = `disabled` (brez povezave).

## Predpostavke (Figma jih ne določa)

- **Media** sledi lastnosti `image`: brez nje je kartica Media=None.
- **Kombinacije stanj:** Hover → Focused → Active; poznejše določi videz v celoti.
- **Fokus z miško** obroča ne pokaže (`:focus-visible`); s tipkovnico vedno.
- **Prava fotografija** je obrezana na sredini (`object-fit: cover`) na 176 px višine.
- **Daljša besedila:** naslov se prelomi, povzetek se po treh vrsticah konča s tremi pikami,
  kategorija in datum se po potrebi razporedita v dve vrstici.
- **Disabled** brez `aria-disabled` (ni interaktivni element).

## Preverjanje

`PORT=6104 node tools/web-figma/compare.mjs --map tools/web-figma/maps/news-card.json` (Edge, 2×,
širina 360): 24 primerov (10 variant v Privzeto in Vse različice, pravo lebdenje in pravi fokus),
ALL MATCH (20 KNOWN). Mere, barve, slogi enaki; robovi črnila do ±0,5 px. Zunaj besedil (`accept`):
konici puščice 2 napravni piki; Image / Active 3 (puščica in 1 pika vogala slike pri 356,5, 5);
Image / Focused 45–46 (40 pik na desnem robu sonca, x 325–325,5, y 42–53,5, zaradi povečave 360 / 358;
4 v vogalih slike ob obroču; 2 puščica).

Zunaj izvoza (izrez iz `set.png` z robom 20 px): senca Hover največ 11 (s sliko) / 35 (brez slike),
obroč Focused 43 (vsota kanalov, prag 60), 0 različnih pik. Pravi `:active` (miška pritisnjena) =
vsiljeni Active (s sliko in brez nje), 0 pik. `standalone.mjs`: ALL EQUAL (20 primerov brez Active;
kopirana koda s pritisnjeno miško = zgodba Active, 0 pik, preverjeno posebej).

Ni preverjeno: Firefox in Safari (WebKit).
