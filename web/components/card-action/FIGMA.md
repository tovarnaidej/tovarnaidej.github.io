# Akcija kartice: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Kartica storitev in novic« `5054:2321`.
- **Komponenta:** `FINAL / Link / Card action`, `5272:655` (ena komponenta, brez variant).
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/kartica.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `.web-ref/kartica/card-action/component.png`, ikona
  `.web-ref/kartica/icons/arrow-right-cards.svg`).

Skupni del Kartice storitve in Kartice novice (vrstica »Action« na dnu obeh). Gradnik je en sam
(`CardAction.jsx`, `card-action.css`); kartici ga uvozita, CSS je v zavihku Koda obeh kartic.
Svoje zgodbe nima: preverjen je v obeh karticah (`maps/service-card.json`, `maps/news-card.json`,
plasti `Action`, `Action/CTA`, `Action/Icon / →`, `Action/Icon / →/Arrow`).

## Postavitev

| Plast | Vrednosti |
|---|---|
| Card action (koren) | 312 × 44 (širina zapolni vsebino kartice); Auto Layout vodoravno, gap 8, glavna os SPACE_BETWEEN, prečna CENTER, širina in višina fiksni; brez polnila, obrobe in paddinga; `clipsContent` true |
| CTA | besedilo po vsebini (WIDTH_AND_HEIGHT), x 0, y 12 = (44 − 20) / 2; »Odpri storitev« 91 × 20, »Preberi novico« 95 × 20 |
| Icon / → | instanca 18 × 20, x 294 (= 312 − 18), y 12; `clipsContent` true; brez polnila |
| Arrow (vektor) | 2,25, 5,07 v ikoni, 13,155 × 12,401; polnilo `#3c7b94` (Color/Action/Primary) |

## Tipografija

| Plast | Pisava | Velikost | Line-height | Letter-spacing | Barva | Figma slog |
|---|---|---|---|---|---|---|
| CTA | Republika Bold (700) | 15 | 20 px | 0 % | `#3c7b94` (Color/Text/Action) | Components/Label/15–20/Bold |

Izmerjeno (osnovnica z robom pasu x-višine, 2×): −0,05 … −0,07 px od Figme; premik črk ni potreben.

## Stanja

Figma nima stanj te komponente; v karticah je v vseh stanjih enaka (barva, položaj puščice).

## Prilagoditve

1. **Ikona** je izvirna pot iz Figme (`arrow-right-cards.svg`) kot vgrajen SVG, barva prek
   `currentColor` (`color: var(--ms-color-action-primary)`), da je HTML iz zavihka Koda samostojen.
2. **`clipsContent`** ni prenesen: vsebina je v mejah vrstice, rez ni viden; `overflow: hidden` bi
   pri dolgem besedilu akcije odrezal črke.

## Predpostavke

- **Ni povezava.** Ime »Link / Card action« pove, da kaže na cilj kartice; kartica je ena povezava
  (naslov), zato je vrstica le vizualni namig in je skrita pred bralniki zaslona (`aria-hidden`).
- **Dolgo besedilo akcije** se prelomi v vrstici (puščica ostane desno, gap 8).

## Preverjanje

V obeh karticah (glej njun `FIGMA.md`): mere, barve in slogi enaki, robovi črnila 0. Puščica:
Chromium konici zgladi drugače kot Figma (2 napravni piki, vsota kanalov 80–90 nad pragom 60);
`accept` v obeh mapah.
