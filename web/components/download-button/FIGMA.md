# Gumb za prenos: kontrolni seznam iz Figme

- **Datoteka:** `JHOKN1rfU3ABUXTEPYbAj0` (mSlovenija / WEB Design System, DEV view, Copy), stran »Gumbi« (`3604:6669`).
- **Komponenta:** `FINAL / Button / Download`, component set `3604:9543`.
- **Prebrano:** 10. 12. 2026 iz izvozov figma-bridge (`.web-ref/pages/gumbi.page.raw.txt`,
  `.web-ref/styles.raw.txt`, `save_screenshots` 2×, `clip: true`); ikona `.web-ref/gumbi/icons/download.svg`
  (kopija v `assets/download.svg`).
- **Referenca za primerjavo:** `.web-ref/gumbi/download/ref.json` in `size-*-state-*.png` (ni v gitu).

V kodi (`download-button.css`) ni vrednosti, ki je ni na tem seznamu. Kjer brskalnik Figma vrednosti
ne more izrisati ali Figma česa ne določa, je to v razdelkih »Prilagoditve« in »Predpostavke«.

## Odločitev: lasten gradnik, ne Gumb z ikono

Izmerjeno proti `FINAL / Button / Outline`: okvir (višine 40 / 48 / 56, padding 16 / 20 / 24, radij 8),
Default (bela, obroba 1 px `#3c7b94`) in Hover (`#f7f8fa`, obroba in besedilo `#174859`) so enaki.
Različno pa je:

| | Outline (Gumb) | Download |
|---|---|---|
| Besedilo Medium / Large | Bold 16 / Bold 18 | **Bold 15 / Bold 16** |
| Focus | obroba 3 px `#174859` | **2 px `#246bfd`** (Color/Border/Focus) |
| Pressed obroba | `#3c7b94` + 20 % črne | **`#174859` + 20 % črne** |
| Pressed besedilo | `#3c7b94` | **`#174859` + 20 % črne**, ikona **`#162033`** |

Gumb z ikono bi moral prepisati tipografijo dveh velikosti in dve stanji od petih; zato je Gumb za
prenos svoj gradnik (svoj CSS, enaka zgradba in tokeni kot Gumb), ne razširitev Gumba.

## Variante (Size × State)

| Size | Default | Hover | Focus | Pressed | Disabled |
|---|---|---|---|---|---|
| Small | `3604:9544` | `3604:9547` | `3604:9550` | `3604:9553` | `3604:9556` |
| Medium | `3604:9559` | `3604:9562` | `3604:9565` | `3604:9568` | `3604:9571` |
| Large | `3604:9574` | `3604:9577` | `3604:9580` | `3604:9583` | `3604:9586` |

## Postavitev

| Size | Mera (»Prenesi«) | Padding (T / R / B / L) | Ikona (x, y) | Label (x, y, w × h) |
|---|---|---|---|---|
| Small | 107 × 40 | 0 / 16 / 0 / 16 | 16, 10 | 44, 10, 47 × 20 |
| Medium | 118 × 48 | 0 / 20 / 0 / 20 | 20, 14 | 48, 13.5, 50 × 21 |
| Large | 130 × 56 | 0 / 24 / 0 / 24 | 24, 18 | 52, 16.5, 54 × 23 |

- Auto Layout vodoravno, **gap 8** (ikona, besedilo), poravnava CENTER / CENTER; širina AUTO (hug),
  višina FIXED; radij 8; `clipsContent` false. Obroba OUTSIDE.
- **Ikona** »Download icon« (primerek, 20 × 20, okvir »Download« z `clipsContent`, polnilo
  Color/Surface/Base / Hidden): vektor 6, 3, 8 × 10 (puščica `M10 3V13M14 9L10 13L6 9`) in vektor
  4, 16, 12 × 0 (`M4 16H16`), obroba 1,8 (1.7999999523162842) CENTER, zaobljeni konci in stiki
  (izvoz SVG).
- Učinkov (senc) izpis nima.

## Barve po stanjih (Disabled: opacity 0,45, sicer kot Default)

| State | Polnilo | Obroba (OUTSIDE) | Besedilo | Ikona |
|---|---|---|---|---|
| Default | `#ffffff` Color/Surface/Base | 1 px `#3c7b94` Color/Border/Primary | `#3c7b94` Color/Action/Primary | `#3c7b94` Color/Action/Primary |
| Hover | `#f7f8fa` Color/Components/Neutral/F7F8FA / Variant 2 | 1 px `#174859` Color/Brand/Blue/700 | `#174859` | `#174859` |
| Focus | `#ffffff` | 2 px `#246bfd` Color/Border/Focus | `#3c7b94` | `#3c7b94` |
| Pressed | `#f7f8fa` | 1 px Color/Components/Layered/174859-100+000000-20 (`#123a47`) | ista Layered (`#123a47`) | `#162033` Color/Components/Blue/162033 |

## Tipografija (Label »Prenesi«)

| Size | Pisava | Velikost | Line-height | Letter-spacing | Slog (po vrednostih) | Token |
|---|---|---|---|---|---|---|
| Small | Republika Bold (700) | 14 | AUTO (okvir 20) | 0 % | Components/Label/14–Auto/Bold | `--ms-type-label-14-auto-bold` |
| Medium | Republika Bold (700) | 15 | AUTO (okvir 21) | 0 % | Components/Label/15–Auto/Bold | `--ms-type-label-15-auto-bold` |
| Large | Republika Bold (700) | 16 | AUTO (okvir 23) | 0 % | Components/Label/16–Auto/Bold | `--ms-type-label-16-auto-bold` |

Poravnava LEFT / TOP, dekoracija NONE.

## Česar bridge ni vrnil

- Definicij lastnosti komponente (Size, State iz imen variant), vezav besedilnih slogov, učinkov.

## Nedoslednosti v Figmi

- Besedilo in ikona Default sta vezana na Color/Action/Primary, obroba na Color/Border/Primary (obe
  `#3c7b94`); Outline gumb ima besedilo na Color/Text/Action. Gradnik uporabi sloge iz Downloada.
- Dokumentacija strani (`3604:9302`) kaže »Prenesi« z ikono, kot set FINAL.

## Prilagoditve (Figma vrednost, omejitev brskalnika, izračun)

1. **Obroba OUTSIDE** je `outline` z `outline-offset: 0` (ne poveča mere, sledi radiju). Pod njo
   leži 1 px polnila (`box-shadow: 0 0 0 1px`), kot pri Gumbu: Figma zgladi rob polnila v obrobo,
   brskalnik bi med njima pustil svetel šiv v vogalih.
2. **Ikona je `<svg>` na svojem sloju** (`will-change: transform`). Z `<svg>` v gumbu Chromium
   vogale obrobe zgladi svetleje kot Figma (izmerjeno 8–16 pik na varianto); na svojem sloju 0.
   Maska (`mask-image`) da enake vogale, a ikono zgladi grobo in v načinu prisilnih barv izgine.
3. **Glajenje ikone:** Chromium poti v SVG zgladi v stopnjah po 1/4 pokritosti, Figma finejše.
   Geometrija je ista (premik 0,25 px ali obroba 1,7 / 2,0 da več razlik). Razlika v pikslih ikone je
   v mapi pod `accept` z izmerjeno mejo na primer (glej poročilo).
4. **Barva Layered** (Pressed) je v tokenu sploščena (`#123a47`); `compare.mjs` bere prvo plast
   (`#174859`), zato je barva besedila v mapi pod `accept`.
5. **Širina besedila:** cela pika navzgor (`calc-size(max-content, round(up, size + 0.01px, 1px))`),
   besedilo levo v okvirju (Figma LEFT).
6. **Višina** je `min-height` (Figma FIXED).
7. **Line-height AUTO v px:** Bold 14 → 20, Bold 15 → 21, Bold 16 → 23. Pri y 13,5 / 16,5 Chromium
   besedilo postavi na celo piko; robovi črnila do 0,5 px.

## Predpostavke (Figma jih ne določa)

- **Element:** z `href` povezava `<a>` (atribut `download` se prenese), brez `<button>`. Onemogočena
  povezava nima `href` in `download`, ima `role="link"` in `aria-disabled="true"`.
- **Fokus** je fokus s tipkovnico (`:focus-visible`).
- **Polna širina** (`fullWidth`) kot pri Gumbu; vsebina ostane na sredini.
- **Dolgo besedilo** (ime, vrsta in velikost datoteke) se prelomi, gumb zraste.

## Preverjanje

`compare.mjs` (Edge, 2×), `tools/web-figma/maps/download-button.json`: ALL MATCH (39 primerov,
42 KNOWN). Znano: piksli ikone (Default / Focus 14, Hover 73, Pressed 73 + 4 v vogalih obrobe;
Disabled 0) in barva Layered besedila v Pressed (Prilagoditve 3, 4). Mere, obrobe, radiji, barve
in slogi enaki; robovi črnila do 0,5 px. `standalone.mjs`: ALL EQUAL (39). `webcontrols.mjs`
(zgodbe in Dokumentacija): brez STALE in NO EFFECT. Koraki `down:<sel>` (pritisk miške, pravi `:active`) potrebujejo vrstico v `compare.mjs` in `standalone.mjs` (glej poročilo agenta, 10. 12.).

Ni preverjeno: Firefox in Safari (WebKit).
