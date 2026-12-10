# Pas za piškotke: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Pas za
  piškotke« (`5055:3534`).
- **Komponenti:** `FINAL / Cookie consent bar / Responsive` (component set `5055:3536`, 16 variant) in
  njeni gumbi `FINAL / Button / Cookies` (`5272:1225`, 9 variant).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/pas-za-piskotke.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`); okvir strani
  `FINAL / Primeri / Cookies / controls` (`5272:1282`) kaže samo gumbe.
- **Referenca za primerjavo:** `.web-ref/pas-za-piskotke/cookie-bar/ref.json` in
  `theme-*-viewport-*-state-*.png`, senca iz `set.png` (ni v gitu).

V kodi (`cookie-bar.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti ne
more izrisati neposredno ali Figma česa ne določa, je to zapisano v razdelkih »Prilagoditve« in
»Predpostavke«; nedoslednosti Figme so v razdelku »Nedoslednosti Figme«.

## Variante (Theme × Viewport × State)

| Theme | Viewport | State | Node | Mera | Obroba (INSIDE, v postavitvi) | Senca | Vsebina (x, y) |
|---|---|---|---|---|---|---|---|
| Primary | Desktop | Default | `5055:3537` | 1440 × 114 | zgoraj 1 px `#3c7b94` | da | 32, 19 |
| Primary | Desktop | Settings | `5055:3549` | 1440 × 89 | zgoraj 1 px `#3c7b94` | da | 32, 19 |
| Primary | Desktop | Saved | `5055:3558` | 1440 × 89 | zgoraj 1 px `#3c7b94` | da | 32, 19 |
| Primary | Desktop | Error | `5055:3565` | 1440 × 89 | zgoraj 1 px `#3c7b94` | da | 32, 19 |
| Primary | Mobile | Default | `5055:3572` | 343 × 262 | zgoraj 1 px `#3c7b94` | da | 20, 23 |
| Primary | Mobile | Settings | `5055:3586` | 343 × 183 | zgoraj 1 px `#3c7b94` | da | 20, 23 |
| Primary | Mobile | Saved | `5055:3595` | 343 × 159 | zgoraj 1 px `#3c7b94` | da | 20, 23 |
| Primary | Mobile | Error | `5055:3602` | 343 × 159 | zgoraj 1 px `#3c7b94` | da | 20, 23 |
| Light | Desktop | Default | `5055:3609` | 1440 × 113 | brez | ne | 32, 18 |
| Light | Desktop | Settings | `5055:3621` | 1440 × 88 | brez | ne | 32, 18 |
| Light | Desktop | Saved | `5055:3630` | 1440 × 88 | brez | ne | 32, 18 |
| Light | Desktop | Error | `5055:3637` | 1440 × 88 | brez | ne | 32, 18 |
| Light | Mobile | Default | `5055:3644` | 343 × 261 | brez | ne | 20, 22 |
| Light | Mobile | Settings | `5055:3657` | 343 × 182 | brez | ne | 20, 22 |
| Light | Mobile | Saved | `5055:3666` | 343 × 158 | brez | ne | 20, 22 |
| Light | Mobile | Error | `5055:3673` | 343 × 159 | zgoraj 1 px `#d1d2d4` (Color/Border/Default) | da | 20, 23 |

Obroba: bridge vrne `strokeWeight: mixed`; stranice so izpeljane iz postavitve (vsebina 1 px niže
od paddinga, višina = 1 + padding + vsebina + padding) in iz izvoza (Light Mobile Error: siva črta
čez zgornji rob). Primary: obroba je enake barve kot polnilo (Color/Border/Primary = `#3c7b94`), vidi
se le kot 1 px višji pas.

Senca (bridge jo vrne v `effects`): DROP_SHADOW `#000000` 12 %, x 0, y −3, blur 12, spread 0.
Tokena ni (`/* TOKEN: --ms-shadow-cookie-bar */`). V izvozu variante (`clip: true`) je ni; primerjana
je z izrezom iz `set.png`.

## Postavitev

| Plast | Desktop | Mobile |
|---|---|---|
| Pas (varianta) | Auto Layout vodoravno, gap 28, MIN / MIN, širina fiksna 1440, višina po vsebini; padding 18 / 32 / 18 / 32; radij 0; `clipsContent` false | Auto Layout navpično, gap 18, MIN / MIN, širina fiksna 343, višina po vsebini; padding 22 / 20 / 22 / 20 |
| Polnilo | Primary `#3c7b94` (Color/Action/Primary); Light `#ffffff` (Color/Surface/Base) | enako |
| Cookie content | navpično, gap 5, MIN / MIN; širina zapolni (962 / 1138 / 1281 / 1221 = 1440 − 64 − 28 − Actions), višina po vsebini | navpično, gap 5; širina 303 (zapolni) |
| Naslov | po vsebini (WIDTH_AND_HEIGHT), y 0 | enako |
| Opis | širina fiksna 760, višina po vsebini (HEIGHT), y 30 | zapolni 303, y 30 |
| »Več o piškotkih« (samo Default) | po vsebini 94 × 20, y 57 | y 79 (opis v dveh vrsticah) |
| Actions | vodoravno, gap 10, MAX / CENTER, po vsebini (46 visok: gumbi 44 so pri y 1) | glej spodaj |

Actions, Mobile:
- **Default:** navpično, gap 10: vrstica (vodoravno, gap 10) z gumboma »Nastavitve« in »Zavrni
  neobvezne« (vsak polovica: Light (303 − 10) / 2 = 146,5; Primary 147,5, glej Nedoslednosti), pod
  njo »Sprejmi vse« čez vso širino (303; Primary 305), 44 visok.
- **Settings:** vodoravno, gap 10, 46 visoka gumba: »Prekliči« 147,5 in »Shrani izbiro« 145,5
  (oba FIXED; 147,5 + 10 + 145,5 = 303).
- **Saved / Error:** en gumb po vsebini (67 / 127 × 44), levo.

## Gumbi (»FINAL / Button / Cookies«)

Dve vlogi, vsaka v obeh temah:

| Vloga | Tema | Polnilo | Obroba (INSIDE, v postavitvi) | Besedilo | Mera |
|---|---|---|---|---|---|
| Drugotni (Nastavitve, Zavrni neobvezne, Prekliči) | Primary | `#3c7b94` (Color/Action/Primary) | 1 px `#ffffff` (Color/Surface/Base) | `#ffffff` (Color/Text/On primary) | 46 visok, padding 11 / 16 (besedilo pri 17, 12) |
| Drugotni | Light | `#ffffff` (Color/Surface/Base) | 1 px `#3c7b94` (Color/Border/Primary) | `#225669` (Color/Components/Blue/225669) | 46 visok |
| Glavni (Sprejmi vse, Shrani izbiro, Zapri, Poskusi znova) | Primary | `#ffffff` (Color/Surface/Base) | brez | `#225669` | 44 visok, padding 11 / 16 (besedilo pri 16, 11); Mobile Settings 46 |
| Glavni | Light | `#3c7b94` (Color/Action/Primary) | brez | `#ffffff` | enako |

Vsi: radij 4, Auto Layout vodoravno, gap 8, CENTER / CENTER, širina po besedilu (Desktop, Mobile
Saved / Error) ali fiksna (Mobile Default, Settings), besedilo centrirano. Stanj Hover, Focus,
Pressed Figma nima.

### Razlika od Gumba (`web/components/button/`)

| | Gumb | Gumb pasu za piškotke |
|---|---|---|
| Višina | 40 / 48 / 56 | 44 (brez obrobe) / 46 (z obrobo 1 px) |
| Padding | 0 16 / 0 20 / 0 24 | 11 16 |
| Radij | 8 | 4 |
| Obroba | OUTSIDE (zunaj mere) | INSIDE in v postavitvi |
| Besedilo | Bold 14 / 16 / 18 | Bold 15/22 (Light Desktop Default: Medium 15/22) |
| Barve | Primary `#3c7b94` / Outline bel + `#3c7b94` | tudi bel gumb na modrem pasu z besedilom `#225669` in moder gumb z belo obrobo |
| Stanja | Hover, Focus, Pressed, Disabled | jih ni |

Zato je gumb zasebni del gradnika (`.ms-cookie-bar__button`), ne Gumb.

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Token |
|---|---|---|---|---|---|---|
| Naslov | Republika Bold (700) | 17 | 25 px | 0 % | Primary `#ffffff` (Color/Text/On primary); Light `#000000` (Color/Text/Primary); Light Error `#d32f2f` (Color/Status/Error) | `--ms-type-label-17-25-bold` |
| Opis | Republika Regular (400) | 15 | 22 px | 0 % | Primary `#edf7fa` (Color/Components/Neutral/EDF7FA); Light `#000000`; Light Mobile Error `#535e63` (Color/Components/Neutral/535E63) | `--ms-type-body-15-22-regular` |
| »Več o piškotkih« | Republika Bold (700) | 14 | 20 px | 0 % | Primary `#ffffff`; Light `#225669`; podčrtano | `--ms-type-link-14-20-bold-underline` |
| Besedilo gumba | Republika Bold (700) | 15 | 22 px | 0 % | glej Gumbi | `--ms-type-label-15-22-bold` |
| Besedilo gumba, Light Desktop Default | Republika Medium (500) | 15 | 22 px | 0 % | glej Gumbi | `--ms-type-label-15-22-medium` (+ `-top` 1 px) |

Vsa besedila: poravnava levo, zgoraj. Bridge vezave besedilnega sloga ne vrne: token je izbran po
družini, rezu, velikosti in višini vrstice.

Besedila variant: Default »Piškotki na mSlovenija« / »Nujni piškotki omogočajo delovanje strani. Za
druge piškotke potrebujemo vaše soglasje.« / »Več o piškotkih« (v Figmi z dvema presledkoma na
koncu; ne vplivata na okvir); Settings »Nastavitve piškotkov« / »Izberite, katere neobvezne piškotke
dovoljujete. Izbiro lahko kadar koli spremenite.«; Saved »Nastavitve so shranjene« / »Vašo izbiro smo
uspešno shranili.«; Error »Nastavitev ni bilo mogoče shraniti« / »Preverite povezavo in poskusite
znova.«

## Odzivnost (kje se postavitev preklopi)

Figma ima dve postavitvi (1440 in 343), prelomne točke pa ne (stran nima dokumentacije o odzivnosti). Pas izbere postavitev po svoji širini
(container query, ne `@media`): **namizna od 781 px**. Namizna vrsta potrebuje 64 (padding) + 28
(gap) + Actions (najširši 386, Primary Default) = 478 px; pri 781 px ostane vsebini 303 px, toliko
kot v Figmini mobilni varianti, zato besedilo nikoli ni ožje kot v kateri od variant Figme.
Opis je na namizju širok 760, v ožjem pasu pa največ toliko, kolikor je prostora.

## Prilagoditve brskalnika

- **Podčrtaj »Več o piškotkih«:** Figma ga nariše čez spodnji rob 20 px okvira (y 19–20, debelina 1),
  Chromium sam pri 16–17. `text-underline-offset: 4px` (od osnovnice pri 15) ga postavi na 19–20
  (izmerjeno po vrsticah pikslov; debelina 1 px je enaka).
- **Medium 15/22** (Light Desktop Default): brskalnik ga nariše 1 px višje kot Figma; premik je v
  tokenu `--ms-type-label-15-22-medium-top` (1 px) na notranjem `span`, okvir ostane na Figminem mestu.
- **Oznaka gumba v fiksni širini:** Figma pusti oznako v padding (»Zavrni neobvezne« 118 v 147,5: pri
  14,75 namesto 17). Oznaka sme segati do obrobe (`max-width: 100% + 2 × 16`), daljša se prelomi v
  vrstice, poravnane na sredino.
- **Senca** ni v izvozu variante; primerjana z izrezom iz `set.png` (16 px roba, Primary Desktop
  Settings, Primary Mobile Default / Error): največja razlika vsote kanalov 12, 0 pikslov nad 60.
- Ostali Figma slogi brez premika: Bold 17/25, Regular 15/22, Bold 15/22, Bold 14/20 (robovi črnila
  do 0,5 px).

## Rezultat primerjave (`tools/web-figma/maps/cookie-bar.json`)

32 primerov (vsaka varianta v Privzeto in v Vse različice): vse enako, razen znanih odstopanj
(`accept`), vsa iz Figme:
- pokvarjene oznake gumbov (Nedoslednosti 1): širina in položaj okvira besedila ter robovi črnila
  pravega besedila proti Figminemu »Nastavitve«, piksli črk zunaj Figminega okvira;
- naslov »Nastavitev ni bilo mogoče shraniti«: brskalnik ga izmeri 254,95, Figma 256 (okvir 1,05 px);
- Light Desktop Saved: opis po vsebini (Nedoslednosti 7);
- Mobile, gumbi širine x,5 (146,5 / 147,5 / 145,5): postavitev je točna (izmerjeno), primerjalni
  brskalnik (emuliran DPR 2) pa obrobo pri x,5 nariše na celo piko (0,5 px).

## Nedoslednosti Figme (kopirane dobesedno, razen kjer je napisano drugače)

1. **Napačne oznake gumbov v izvozu.** V 7 primerkih ima plast besedila pravilno besedilo (`Sprejmi
   vse`, `Prekliči`, `Shrani izbiro`, tudi ime primerka »Button / Sprejmi vse«), Figma pa nariše
   privzeto besedilo komponente »Nastavitve« (okvir besedila 71 = širina »Nastavitve«): Primary
   Desktop Default (Sprejmi vse), Primary Mobile Default (Sprejmi vse), Primary Mobile Settings
   (Shrani izbiro), Light Desktop Settings (oba), Light Mobile Settings (oba). Mera gumba ustreza
   pravemu besedilu (npr. Prekliči 84 = 1 + 16 + 50 + 16 + 1). **Ni kopirano:** gradnik nariše pravo
   besedilo; v primerjavi je to `accept` (besedilo / črnilo) za te gumbe.
2. **Light Desktop Default** ima besedilo gumbov Medium 15, vse druge variante Bold 15 (tudi Light
   Mobile Default). Kopirano.
3. **Primary Mobile Default:** Actions so 305 široke v 303 vsebine (segajo 2 px v desni padding),
   gumba v vrstici 147,5, »Sprejmi vse« 305. Light Mobile Default ima 303 / 146,5. Kopirano.
4. **Mobile Settings:** gumba sta 147,5 in 145,5 (oba fiksna), ne enaka. Kopirano: prvi stolpec je
   (širina − 10) / 2 + 1.
5. **Mobile Settings:** glavni gumb »Shrani izbiro« je 46 visok (drugje 44). Kopirano (vrstica je
   visoka kot drugotni gumb).
6. **Light Mobile Error** ima zgornjo obrobo `#d1d2d4`, senco in opis `#535e63`; nobena druga Light
   varianta tega nima. Kopirano.
7. **Light Desktop Saved:** opis je po vsebini (214), drugje fiksen 760. Videz je enak; v
   primerjavi `accept` za širino okvira.
8. **Settings nima kategorij piškotkov** (ne stikal ne potrditvenih polj): samo naslov, opis,
   Prekliči in Shrani izbiro. Gradnik jih ne izmišlja; za vsebino nastavitev ima režo (`children`),
   ki jo pas v stanju Settings pokaže pod opisom.

## Predpostavke

- **Pomen:** pas ni modalen (stran ostane uporabna, Figma ne kaže zatemnitve): `<section>` z dostopnim
  imenom iz naslova (vloga `region`).
- **Fokus:** ko pas preide v Settings, gre fokus na naslov (`tabindex="-1"`, brskalnikov obroč); z
  `autoFocus` tudi, ko se pas pokaže že v Settings. Ko pas preide v drugo stanje, medtem ko je fokus v
  njem ali se je izgubil z njim (kliknjen gumb izgine, fokus je na `<body>`), gre fokus na naslov
  novega stanja.
- **Najava:** v Saved je vsebina `role="status"` (`aria-live="polite"`), v Error `role="alert"`
  (`aria-live="assertive"`); element vsebine ostane isti, spremenita se vloga in besedilo.
- **Fokus gumbov in povezave** (Figma ga nima): obroba 2 px z odmikom 2 px, na modrem pasu bela
  (`#ffffff`, Color/Text/On primary), na belem `#246bfd` (Color/Border/Focus). Lebdenja in pritiska
  Figma nima: gumbi ju nimajo (le kazalec roke).
- **Reža za nastavitve** (`children`) nima Figma oblike: stoji v stolpcu vsebine pod opisom, z razmikom
  stolpca (5).
