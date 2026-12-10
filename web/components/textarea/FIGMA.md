# Večvrstično vnosno polje: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Vnosna polja« `3604:6668`.
- **Komponenta:** `FINAL / Form / Textarea`, component set `3604:9037`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`get_document`, `get_styles`, `save_screenshots` 2×, `clip: true`).
- **Referenca za primerjavo:** `.web-ref/textarea/ref.json` in `state-*.png` (ni v gitu; naredi jo `tools/web-figma/figref.mjs`); primera v obrazcu `example-desktop-672.png`, `example-mobile-342.png`.

V kodi (`textarea.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne
more izrisati neposredno, je to zapisano v razdelku »Prilagoditve«.

## Variante (lastnost State)

| State | Node | Mera | Vsebina polja | Sporočilo | Števec |
|---|---|---|---|---|---|
| Default | `3604:9038` | 480 × 167 | namig »Vnesite opis« | »Največ 500 znakov.« | »0 / 500« |
| Hover | `3604:9045` | 480 × 167 | namig | enako | »0 / 500« |
| Focus | `3604:9052` | 480 × 167 | vrednost »V« (brez kazalca) | enako | »0 / 500« |
| Filled | `3604:9059` | 480 × 167 | vrednost »Vnešen podatek« | enako | »0 / 500« |
| Valid | `3604:9066` | 480 × 167 | namig | enako | »0 / 500« |
| Error | `3604:9073` | 480 × 167 | namig | enako, rdeče | »0 / 500« |
| Disabled | `3604:9080` | 480 × 167 | namig | enako | »0 / 500« |

Hover je v Figmi enak Default: izvoza obeh variant sta enaka do bajta, plasti imajo enake vrednosti.

## Postavitev

| Plast | Vrednosti |
|---|---|
| Varianta (koren) | Auto Layout navpično, gap 6, poravnava MIN / MIN, širina fiksna 480, višina po vsebini (20 + 6 + 120 + 6 + 15 = 167); brez polnila in obrobe; `clipsContent` false; Disabled: opacity 0,45 |
| Label | besedilo po vsebini, 38 × 20, pri 0, 0 |
| Textarea control | 480 × 120 fiksno, pri 0, 26; Auto Layout navpično, gap 0, MIN / MIN (besedilo zgoraj levo); padding 12 / 16 / 12 / 16; radij 8; polnilo `#ffffff` (Color/Surface/Base); obroba INSIDE; `clipsContent` true |
| Message row | 480 × 15, pri 0, 152; Auto Layout vodoravno, gap 8, MIN / MIN, širina fiksna, višina po vsebini; `clipsContent` true |
| Message | zapolni vrstico (431 × 15, pri 0, 152; `textAutoResize` HEIGHT) |
| Character count | po vsebini (41 × 15, pri 439, 152), na desnem robu vrstice |

Obroba je vključena v postavitev: besedilo v polju je pri obrobi 1 na 17, 13 v polju (1 + 16,
1 + 12), pri obrobi 2 na 18, 14. Padding ostane 12 / 16. V varianti: 17, 39 oziroma 18, 40.

### Obroba in barve po stanjih

| State | Obroba Control | Namig | Sporočilo | Števec |
|---|---|---|---|---|
| Default, Hover | 1 px `#d9dde5` (Color/Components/Neutral/D9DDE5) | `#57585a` (Color/Brand/Gray/700) | `#57585a` | `#57585a` |
| Focus | 2 px `#3c7b94` (Color/Action/Primary) | – (vrednost) | `#57585a` | `#57585a` |
| Filled | 1 px `#d9dde5` | – (vrednost) | `#57585a` | `#57585a` |
| Valid | 1 px `#137a42` (Color/Components/Green/137A42) | `#162033` (Color/Components/Blue/162033) | `#57585a` | `#57585a` |
| Error | 2 px `#c5221f` (Color/Components/Red/C5221F) | `#667085` (Color/Components/Blue/667085) | `#c5221f` | `#57585a` |
| Disabled | 1 px `#d9dde5` | `#667085` | `#57585a` | `#57585a` |

Senc ni: primerjava pikslov zunaj besedil je 0 v vseh variantah.

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Figma slog |
|---|---|---|---|---|---|---|
| Label »Opis *« (eno besedilo, zvezdica je del njega) | Republika Bold (700) | 14 | AUTO (okvir 38 × 20) | 0 % | `#162033` (Color/Components/Blue/162033) | Components/Label/14–Auto/Bold |
| Value, namig »Vnesite opis« | Republika Regular (400) | 16 | AUTO (okvir 82 × 19) | 0 % | po stanju | Components/Body/16–Auto/Regular |
| Value, vrednost | Republika Medium (500) | 16 | AUTO (okvir visok 16) | 0 % | `#000000` (Color/Brand/Black) | Components/Label/16–Auto/Medium |
| Message | Republika Regular (400) | 13 | AUTO (okvir visok 15) | 0 % | po stanju | Components/Body/13–Auto/Regular |
| Character count »0 / 500« | Republika Regular (400) | 13 | AUTO (okvir 41 × 15) | 0 % | `#57585a` | Components/Body/13–Auto/Regular |

Vsa besedila: poravnava levo, zgoraj. Label, Value in Character count: okvir po vsebini; Message:
širina zapolni vrstico, višina po vsebini.

Osnovnice v varianti (y, izmerjeno na spodnjem robu navpičnih stebel v Figma izvozu): Label 15,
namig 54 (Error 55), vrednost 51 (Focus 52), Message in števec 164.

## Odzivnost

Dokumentacijski okvir strani (»Forms / Web / Documentation«, `3604:8950`, »Responsive form
examples«): obrazec je širok 720 (polje 672, `3604:8969`) in 390 (polje 342, `3604:8975`). Polje
zapolni širino, višina ostane 120; sporočilo zapolni vrstico (623 oziroma 328), števec je na desnem
robu (x 631). Polje nima svojih prelomnih točk.

Primera sta primerka starejše glavne komponente »Form / Textarea«, ne seta FINAL. Od seta FINAL se
razlikujeta v barvi oznake (`#000000`, Color/Text/Primary; FINAL `#162033`), mobilni primer ima
namesto števca besedilo »x« (okvir 6 × 15 pri x 336). Velja set FINAL.

## Neskladja v Figmi (prenesena, kot so, ali zapisana kot odstopanje)

1. **Barva namiga se razlikuje po stanjih:** Default / Hover `#57585a`, Valid `#162033`, Error in
   Disabled `#667085`. Preneseno točno (namig ima barvo svoje variante).
2. **Števec ostane »0 / 500« tudi ob vrednosti** (Focus: »V«, Filled: »Vnešen podatek«). Gradnik
   šteje znake vrednosti (»1 / 500«, »14 / 500«); to je edino odstopanje od izvozov (»Preverjanje«).
3. **Hover je enak Default** (gradnik nima pravila `:hover`).
4. **Focus nima kazalca** (pri Vnosnem polju je narisan).
5. **Razlike do seta »FINAL / Form / Text field«** (Vnosno polje), ki jih Figma ne pojasni:
   - oznaka je `#162033` (tam `#000000`), zvezdica je del besedila oznake in v njeni barvi (tam
     ločena plast, rdeča `#c5221f`, 4 px za oznako);
   - Valid: obroba `#137a42` (tam `#2e7d32`, Color/Status/Success), sporočilo ostane sivo (tam
     zeleno);
   - sporočilo ima line-height AUTO (15), tam 18 px (Components/Body/13–18/Regular);
   - vrednost ima slog barve Color/Brand/Black, tam Color/Text/Primary (oba `#000000`).
6. **Besedilo v polju je okvir po vsebini** (`textAutoResize` WIDTH_AND_HEIGHT), ne zapolni polja:
   Figma ne pove, kako se dolga vrednost prelomi in kakšen je razmik vrstic (»Predpostavke«).

## Česar bridge ni vrnil

- **Definicij lastnosti komponente** (boolean / text / instance swap): znana je le varianta State iz
  imen. Oznaka, namig, vrednost, sporočilo in števec so v gradniku lastnosti po vsebini plasti.
- **Vezave besedilnih slogov:** slog v tabeli je določen po ujemanju lastnosti s slogi datoteke.
- **Načina prilagajanja plasti** (fill / hug): da Message zapolni vrstico in je števec desno, sledi
  iz mer pri 480, 672 in 342.
- **Učinkov** izpis plasti nima; odsotnost senc potrjuje primerjava pikslov.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Polje je nativni `<textarea>`** z obrobo, radijem in paddingom; `box-sizing: border-box`, zato
   je obroba del mere 120 in se besedilo ob obrobi 2 premakne za 1 px (17, 13 → 18, 14) kot v Figmi.
2. **Line-height AUTO je v tokenih zapisan v px** (višina Figma okvira): Bold 14 → 20,
   Regular 16 → 19, Medium 16 → 16, Regular 13 → 15. Izmerjeno (spodnji rob navpičnih stebel, 2×):
   osnovnice Label 15, namig 54 / 55, vrednost 51 / 52, sporočilo 164: v vseh variantah 0,00 px
   razlike do Figme.
3. **Metrike Republike Medium** so pripete v `public/fonts/republika-web.css` (108 % / 58 %), zato
   je pri izrecni višini vrstice 16 osnovnica vrednosti tam kot v Figmi (13 + 12 = 25 v polju).
4. **Namig ne potrebuje popravka.** `<textarea>` namig postavi kot svoj blok na vrh vsebine, zato se
   vrstica Regular (19 px) začne pri y 13 kot Figmin okvir (osnovnica 13 + 15 = 28; izmerjeno 0,00).
   Pri `<input>` (Vnosno polje) brskalnik namig postavi na osnovnico vrednosti in je popravek potreben.
5. **Širina števca je zaokrožena navzgor na celo piko** (`calc-size(max-content, round(up, size +
   0.01px, 1px))`). Figma okvir besedila po vsebini meri v celih pikah (»0 / 500« 40,8 → 41),
   sporočilo se konča 8 px pred njim (431). Brez zaokrožitve je števec 0,2 px bolj desno (izmerjeno).
   Brez `calc-size()` (Firefox, Safari) je števec do 1 px bolj desno.
6. **Oznaka je eno besedilo** kot v Figmi; zvezdica je v `<span aria-hidden="true">` (bralnik
   zaslona obveznost prebere iz atributa `required`), brez svojega sloga. Med besedilom in zvezdico
   je navaden presledek kot v Figmi (»Opis *«).
7. **Kazalec je brskalnikov** (`caret-color: #3c7b94`, kot pri Vnosnem polju); Figma ga pri tem
   gradniku ne riše.
8. **`clipsContent` polja:** `<textarea>` vsebino reže sam na notranjem robu obrobe in jo pomika
   (`overflow: auto`, privzeto). **`clipsContent` vrstice s sporočilom ni prenesen:** vrstica je po
   vsebini, zato rez ni viden; `overflow: hidden` bi pri sporočilu v več vrsticah lahko odrezal črke.
9. **Širina:** v component setu 480 fiksno, v obrazcih zapolni stolpec. Gradnik zapolni stolpec;
   širino določi nadrejena postavitev.
10. **Fokus:** obroba je Figmin prikaz fokusa, zato `outline: 0`.
11. **Nadomestni pisavi** `Arial, sans-serif`, dokler se Republika ne naloži (Figma ima samo
    Republiko).

## Predpostavke (Figma jih ne določa)

- **Ročica za spreminjanje velikosti:** ni je (`resize: none`), ker je Figma ne riše; višina je
  fiksnih 120 px, daljše besedilo se v polju pomika.
- **Razmik vrstic vrednosti v več vrsticah: 16 px**, višina Figminega okvira za Medium 16 z
  line-height AUTO (slog plasti). Figma ima samo eno vrstico. Črke niso odrezane (izris polja je do
  piksla enak izrisu istega besedila v `<div>` brez rezanja), vrstice pa so tesne: strešice druge
  vrstice (Š, Č, Ž: vrh 14,75 px nad osnovnico) segajo 2,25 px v višino spodnjih zank prve
  (g, j, p, q, y: 3,5 px pod osnovnico). **Vprašanje za oblikovalca.** Najmanjši popravek, če naj
  bo razmik večji: slog datoteke Components/Label/16–23/Medium (23 px) in `padding-top` 12 −
  (23 − 16) / 2 = 8,5 px, da prva vrstica ostane na Figmini osnovnici (preizkušeno: vrednost 0,00 px;
  namig potem potrebuje svoj popravek navzdol). Ni vgrajeno.
- **Števec sledi vnosu:** kaže število znakov vrednosti in `maxLength` (»14 / 500«); `maxLength`
  je tudi atribut `maxlength`, zato polje več znakov ne sprejme. Brez `maxLength` števca ni. Števec
  je vedno siv (`#57585a`), tudi ob napaki, kot v Figmi.
- **Fokus na polju z rezultatom preverjanja** (Valid ali Error): polje dobi obrobo fokusa
  (2 px `#3c7b94`), sporočilo ohrani barvo; enako kot Vnosno polje. Figma ima fokus samo za polje
  brez preverjanja.
- **Vrstica pod poljem:** brez sporočila ostane števec na desnem robu; brez sporočila in števca
  vrstice ni (gradnik je visok 146).
- **Vrednost v stanjih Valid, Error in Disabled** (Figma ima v njih samo namig) je kot v Filled:
  Medium 16, `#000000`.

## Preverjanje

`node tools/web-figma/compare.mjs --map tools/web-figma/maps/textarea.json` (Edge, 2×, širina
480): 16 primerov (7 variant v zgodbi Privzeto in v Vse različice, pravi `hover` in pravi fokus z
vnosom). Mere, obrobe, radiji, barve in slogi besedil enaki; robovi črnila besedil do ±0,5 px;
zunaj besedil 0 različnih pikslov. Razlike znotraj besedil (0,25–0,8 % pikslov) so glajenje robov
in hinting: Chromium na Windows vrh malih črk Regular nariše do pol pike višje, osnovnice so enake.

Znano odstopanje (`accept` v mapi), samo v Focus in Filled, ker gradnik šteje znake, Figma pa ne:
- Focus: števec »1 / 500« je širok 38 px (Figma »0 / 500« 41), sporočilo zato 434 (Figma 431);
- Filled: števec »14 / 500« je širok 45 px, sporočilo 427 (Figma 431); prva števka se začne pri
  x 435, 4 px levo od Figminega okvira števca (439), zato je 9 pikslov razlike zunaj primerjanih
  območij besedil. Plast Character count je v teh primerih izpuščena iz primerjave (`ignore`).

Širini 672 in 342 (primera v obrazcu, starejša komponenta): pri 672 vse enako razen barve oznake;
pri 342 se razlikuje samo števec (Figma »x«), zato tudi širina sporočila (293, Figma 328).

`node tools/web-figma/standalone.mjs --map tools/web-figma/maps/textarea.json`: HTML in CSS iz
zavihka Koda dasta na prazni strani enak izris kot zgodba (16 primerov, 0 pikslov razlike).

Ni preverjeno: Firefox in Safari (WebKit), drsni trak polja na zaslonu (brskalnik za zajem ga ne riše).
