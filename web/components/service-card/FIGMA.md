# Kartica storitve: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Kartica storitev in novic« `5054:2321`.
- **Komponenta:** `FINAL / Card / Service`, component set `5054:2446`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/kartica.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`, in `set.png` celega seta).
- **Referenca za primerjavo:** `.web-ref/kartica/service/ref.json` in `state-*.png` (ni v gitu).
- **Dokumentacija na strani:** okvir »Cards / Documentation« `5054:2346`.

V kodi (`service-card.css`, `../card-action/card-action.css`) ni vrednosti, ki je ni na tem
seznamu. Kar brskalnik izriše drugače ali česar Figma ne določa, je v »Prilagoditve« in
»Predpostavke«.

## Variante (lastnost State)

| State | Node | Mera | Polnilo | Obroba | Vsebina (x, y) | Naslov | Senca |
|---|---|---|---|---|---|---|---|
| Default | `5054:2447` | 360 × 296 | `#ffffff` Color/Surface/Base | 1 px `#d9dde5` Color/Components/Neutral/D9DDE5, INSIDE | 25, 25 | `#000000` | – |
| Hover | `5054:2455` | 360 × 296 | `#ffffff` | 1 px `#d1d2d4` Color/Border/Default, INSIDE | 25, 25 | `#3c7b94` Color/Text/Action | 0 8 24 0 `#0f1729` 14 % |
| Focused | `5054:2463` | 360 × 296 | `#ffffff` | 3 px `#246bfd` Color/Border/Focus, **OUTSIDE** (notranje obrobe ni) | 24, 24 | `#000000` | – |
| Active | `5054:2471` | 360 × 296 | `#f7f8fa` Color/Components/Neutral/F7F8FA / Variant 2 | 2 px `#3c7b94` Color/Border/Primary, INSIDE | 26, 26 | `#000000` | – |
| Disabled | `5054:2479` | 360 × 296, opacity 0,48 | `#f7f8fa` | 1 px `#d9dde5`, INSIDE | 25, 25 | `#000000` | – |

Ostale plasti so v vseh stanjih enake. Obroba INSIDE je del postavitve (vsebina pri 1 / 2 + 24).
Senca Hover je učinek brez sloga (`DROP_SHADOW`, barva `#0f1729`, prosojnost 0,14, odmik 0, 8,
zameglitev 24, razširitev 0); zunaj okvira, zato je v izvozu `clip: true` ni (glej Preverjanje).

## Postavitev

| Plast | Vrednosti |
|---|---|
| Varianta (koren) | Auto Layout navpično, gap 16, MIN / MIN, širina in višina **fiksni** (360 × 296); padding 24 / 24 / 24 / 24; radij 12; `clipsContent` false |
| Type | Auto Layout vodoravno, gap 0, po vsebini 77 × 26; padding 4 / 10 / 4 / 10; radij 999; polnilo `#edf5f8` (Color/Surface/Input); `clipsContent` true |
| Eyebrow | besedilo po vsebini 57 × 18, v Type pri 10, 4 |
| Title | 312 × 56, velikost fiksna (`autoResize` NONE): dve vrstici, tudi ko je besedilo v eni |
| Description | 312 × 66, fiksna: tri vrstice (besedilo ima dve) |
| Action | primerek `FINAL / Link / Card action` (312 × 44; `../card-action/FIGMA.md`) |

Položaji v Default (x, y): Type 25, 25; Eyebrow 35, 29; Title 25, 67; Description 25, 139;
Action 25, 221; CTA 25, 233; puščica 319, 233. Vsebina je visoka 26 + 16 + 56 + 16 + 66 + 16 + 44 =
240; pod Action je 296 − 25 − 240 = 31 (padding 24 + obroba 1 + 6 prostora fiksne višine).

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Figma slog |
|---|---|---|---|---|---|---|
| Eyebrow »E-storitev« | Republika Bold (700) | 13 | 18 px | 0 % | `#3c7b94` (Color/Text/Action) | Components/Label/13–18/Bold |
| Title »Prijava začasnega prebivališča« | Republika Bold (700) | 20 | 28 px | 0 % | po stanju (tabela zgoraj) | Components/Title/20–28/Bold |
| Description | Republika Regular (400) | 15 | 22 px | 0 % | `#000000` (Color/Text/Primary) | Components/Body/15–22/Regular |
| CTA »Odpri storitev« | Republika Bold (700) | 15 | 20 px | 0 % | `#3c7b94` (Color/Text/Action) | Components/Label/15–20/Bold |

Vsa besedila: levo, zgoraj, dekoracija NONE. Opis v Figmi: »Elektronsko uredite prijavo
začasnega prebivališča zase ali za drugo osebo.«

Osnovnice (rob pasu x-višine, 2×): Eyebrow −0,04, Title −0,10, Description −0,12, CTA −0,07 px
od Figme. Premiki črk (`--ms-type-…-top`) niso potrebni.

## Česar bridge ni vrnil

- **Definicij lastnosti komponente:** znana je le State. Oznaka, naslov, opis, besedilo akcije in
  cilj so v gradniku lastnosti po vsebini plasti.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Obnašanja ob preveliki vsebini** (daljši naslov ali opis): glej Predpostavke.

## Nedoslednosti v Figmi

1. **Focused nima notranje obrobe**, zato je vsebina 1 px levo in višje kot v Default (24 namesto
   25). Gradnik to kopira (ob fokusu se vsebina premakne za 1 px).
2. **Active** ima obrobo 2 px: vsebina je 1 px desno in nižje kot v Default.
3. Besedila so fiksno široka 312 (= 360 − 2 × 24) in se začnejo za obrobo, zato pri obrobi segajo
   1 / 2 px v desni padding (Prilagoditve 2).
4. Primerek na dokumentacijski strani (`5054:2361`, »01 — Kartica storitve«) ima enake vrednosti
   kot set FINAL (tudi senco Hover).

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Višina:** Figma 296 fiksno, gradnik `min-height: 296px` (`border-box`): z daljšimi besedili
   kartica zraste, ne odreže jih. Vsebina ostane zgoraj (MIN), pod njo prostor kot v Figmi.
2. **Desni padding** `24 − 2 × obroba`: Default / Disabled 22, Active 20, Focused 24 (brez notranje
   obrobe). Besedila so tako 312 pri širini 360 kot v Figmi; pri drugi širini `širina − 48`.
3. **Focused:** obroba OUTSIDE 3 px je obroč iz sence `0 0 0 3px` (zunaj mere, sledi radiju 12 → 15)
   in `border-width: 0`, padding 24. Za način vsiljenih barv (Windows kontrastne teme, sence niso
   narisane) ima kartica še prozoren `outline: 3px`. Lastni obroč povezave ob tem odpade.
4. **Senca Hover** `0 8px 24px 0 rgb(15 23 41 / 0.14)`: Figma zameglitev 24 = CSS zameglitev 24.
   Tokena ni (učinek brez sloga): vrednost je v CSS z oznako `TOKEN: --ms-shadow-card-hover`.
5. **Širina oznake** je zaokrožena navzgor na celo piko (`calc-size(max-content, round(up, size +
   0.01px, 1px))`): Figma okvir po vsebini meri v celih pikah, Type je 10 + 57 + 10 = 77.
6. **Naslov in opis imata najmanjšo višino** 56 / 66 (dve / tri vrstice), kot fiksna okvirja v
   Figmi. Opis je omejen na tri vrstice (`line-clamp: 3`, tri pike); naslov se ne odreže.
7. **`clipsContent` Type** je `overflow: hidden` (oznaka je v eni vrstici, nič ni odrezano).
8. **Dolge besede** (`overflow-wrap: anywhere`) v naslovu in opisu, da ne povzročijo vodoravnega
   drsenja v ozkem stolpcu.
9. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži.

## Semantika in obnašanje

- Dokumentacija strani: »Kartica je ena sama interaktivna površina … stanje fokusa mora biti vedno
  vidno«, »Celotna kartica naj bo ena povezava. Ne dodajajte sekundarnih gumbov ali povezav znotraj
  kartice.«
- Naslov je `<h2>` … `<h6>` (`headingLevel`, privzeto 3) s povezavo (`href`); njen `::after`
  pokrije kartico (`z-index: 1`, nad besedili), zato klik kjerkoli sledi povezavi in je dostopno
  ime povezave naslov. Oznaka in opis sta navadno besedilo, akcija (»Odpri storitev«) ni povezava
  in je skrita pred bralniki zaslona (`aria-hidden`).
- Stanja so stanja povezave, prikazana na kartici (`:has()`): Hover = `:hover`, Focused =
  `:focus-visible` (fokus s tipkovnico), Active = `:active`. Disabled = `disabled` (brez povezave,
  `.ms-service-card--disabled`).

## Predpostavke (Figma jih ne določa)

- **Kombinacije stanj:** pravila si sledijo Hover → Focused → Active; poznejše določi videz v celoti
  (fokus med lebdenjem je Focused brez sence, pritisk je Active).
- **Fokus z miško** (klik) obroča ne pokaže (`:focus-visible`); s tipkovnico vedno.
- **Daljša besedila:** naslov se prelomi (kartica zraste), opis se po treh vrsticah konča s tremi
  pikami, oznaka ostane v eni vrstici.
- **Disabled** ostane s polnilom in prosojnostjo iz Figme in brez povezave; ni ji dodan
  `aria-disabled` (ni interaktivni element).
- **Element kartice** je `<div>`; v seznamu kartic ga postavi nadrejena postavitev v `<li>`.

## Preverjanje

`PORT=6104 node tools/web-figma/compare.mjs --map tools/web-figma/maps/service-card.json` (Edge, 2×,
širina 360): 12 primerov (5 variant v Privzeto in Vse različice, pravo lebdenje in pravi fokus),
ALL MATCH (10 KNOWN). Mere, barve, slogi enaki; robovi črnila do ±0,5 px; zunaj besedil 2 napravni
piki (konici puščice, `accept`, glej `../card-action/FIGMA.md`).

Zunaj izvoza (izrez iz `set.png` z robom 20 px): senca Hover največ 11, obroč Focused 43 (vsota
kanalov, prag 60), 0 različnih pik. Pravi `:active` (miška pritisnjena) = vsiljeni Active, 0 pik.
`standalone.mjs`: ALL EQUAL (10 primerov brez Active; za Active orodje nima koraka s pritisnjeno
miško: preverjeno posebej, kopirana koda s pritisnjeno miško = zgodba, 0 pik).

Ni preverjeno: Firefox in Safari (WebKit).
