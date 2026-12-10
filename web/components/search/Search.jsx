import React, { useId, useState } from 'react';
import PropTypes from 'prop-types';

import arrowSvg from './assets/arrow-right-search.svg?raw';
import './search.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const searchDefaults = {
  variant: 'universal',
  size: 'large',
  theme: 'light',
  label: 'Iskalni izraz',
  placeholder: 'Kaj iščete?',
  actionLabel: 'Iskanje',
  name: 'q',
  error: false,
  disabled: false,
  headingLevel: 2,
};

/** Figma component sets: Universal, Compact, Embedded action. */
export const SEARCH_VARIANTS = ['universal', 'compact', 'embedded'];
/** Figma Size of "Embedded action": Large 56, Compact 48. */
export const SEARCH_SIZES = ['large', 'compact'];
/** The surface the row stands on: light (the Iskalnik sets), blue (Compact in the header's Theme=Blue). */
export const SEARCH_THEMES = ['light', 'blue'];
/** Figma State of "FINAL / Search / Results". */
export const RESULTS_STATES = ['loading', 'results', 'empty', 'error'];

// The original Figma icons (assets/*.svg), drawn in currentColor (the colour depends on the
// state, search.css sets it).
// - The arrow (Compact): the path of the file, a fill.
// - The magnifiers (20: Field, 22: Embedded Compact) are strokes in the file: a circle and a
//   line with round caps. They are drawn here as the exact outline of those strokes (a ring and a
//   capsule, numbers from the file): Chromium's GPU rasterizer anti-aliases a stroked path in
//   four levels and leaves 75 edge pixels off Figma's at 2x, the outline 5 (FIGMA.md).
const magnifier = ({ size, c, r, width, from, to }) => {
  const h = width / 2;
  const d = h / Math.SQRT2;
  const n = (v) => Number(v.toFixed(4));
  const ring = (radius, sweep) =>
    `M${n(c + radius)} ${c}A${radius} ${radius} 0 1 ${sweep} ${n(c - radius)} ${c}A${radius} ${radius} 0 1 ${sweep} ${n(c + radius)} ${c}Z`;
  const capsule =
    `M${n(from + d)} ${n(from - d)}L${n(to + d)} ${n(to - d)}A${h} ${h} 0 0 1 ${n(to - d)} ${n(to + d)}` +
    `L${n(from - d)} ${n(from + d)}A${h} ${h} 0 0 1 ${n(from + d)} ${n(from - d)}Z`;
  return { size, ring: `${ring(r + h, 1)}${ring(r - h, 0)}`, capsule };
};
// search--state-default-size-20px.svg: circle 8.5, 8.5 r 5.5, line 12.5 -> 17, stroke 1.8
const SEARCH_20 = magnifier({ size: 20, c: 8.5, r: 5.5, width: 1.8, from: 12.5, to: 17 });
// search--state-default-size-22px.svg: circle 9, 9 r 5.8, line 13.4 -> 19, stroke 2
const SEARCH_22 = magnifier({ size: 22, c: 9, r: 5.8, width: 2, from: 13.4, to: 19 });
// arrow-right-search.svg (15 x 18). Figma centres the 15 px icon in the 60 px button: x 22.5.
// Chromium draws an <svg> at a whole CSS px (here 23, measured at 2x), so the svg takes the
// 16 px between the paddings (x 22) and the half px is in its viewBox.
const ARROW = { width: 16, height: 18, viewBox: '-0.5 0 16 18', d: /<path d="([^"]+)"/.exec(arrowSvg)[1] };

const Icon = ({ className, width, height, viewBox, d }) => (
  <svg className={className} width={width} height={height} viewBox={viewBox ?? `0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
    <path d={d} fill="currentColor" />
  </svg>
);
// the ring (even-odd: its hole) and the handle, two paths: the handle overlaps the ring
const searchIcon = (icon, className) => (
  <svg className={className} width={icon.size} height={icon.size} viewBox={`0 0 ${icon.size} ${icon.size}`} aria-hidden="true" focusable="false">
    <path d={icon.ring} fill="currentColor" fillRule="evenodd" />
    <path d={icon.capsule} fill="currentColor" />
  </svg>
);

// Slovenian plural of "zadetek": 1, 2, 3–4, 5+ (by the last two digits).
export const hitsLabel = (n) => {
  const m = Math.abs(n) % 100;
  if (m === 1) return `${n} zadetek`;
  if (m === 2) return `${n} zadetka`;
  if (m === 3 || m === 4) return `${n} zadetki`;
  return `${n} zadetkov`;
};

// The texts of the Figma Results set; `results` can replace any of them.
const resultTexts = (r) => {
  const q = r.query ?? '';
  switch (r.state) {
    case 'loading':
      return { heading: r.heading ?? 'Iščem rezultate …', text: r.text };
    case 'results':
      return {
        heading: r.heading ?? `Rezultati za »${q}«`,
        text: r.text ?? (r.count !== undefined ? hitsLabel(r.count) : undefined),
      };
    case 'empty':
      return {
        heading: r.heading ?? `Ni rezultatov za »${q}«`,
        text: r.text ?? 'Preverite zapis, uporabite širši izraz ali odstranite filtre.',
      };
    default:
      return {
        heading: r.heading ?? 'Rezultatov ni mogoče naložiti',
        text: r.text ?? 'Poskusite znova. Če se težava ponavlja, se vrnite pozneje.',
      };
  }
};

const suggestionLabel = (s) => (typeof s === 'string' ? s : s.label);

/**
 * Iskalnik: a search form (role="search") with a search field and its button, and optionally the
 * suggestions below the field (a combobox with a listbox) and the results below the form.
 * Figma: "FINAL / Search / Universal | Compact | Embedded action", "… / Results", "… / Suggestions".
 *
 * The states Hover, Focus and Filled are the form's own (pointer, focus, a value); Error and
 * Disabled are props; Results is the `results` prop (the results region below the form).
 *
 * The value: `value` + `onValueChange` (controlled) or `defaultValue`. `onSearch(value)` on submit
 * (without it the form submits to `formAction` as a plain GET form). Suggestions: the app passes
 * the ones for the current value (strings or { label, id }); arrows move the active one, Enter
 * takes it, Escape closes the list; `onSuggestionSelect(suggestion, index)`.
 */
export function Search({
  variant = searchDefaults.variant,
  size = searchDefaults.size,
  theme = searchDefaults.theme,
  label = searchDefaults.label,
  placeholder = searchDefaults.placeholder,
  actionLabel = searchDefaults.actionLabel,
  value,
  defaultValue = '',
  onValueChange,
  onSearch,
  formAction,
  name = searchDefaults.name,
  error = searchDefaults.error,
  disabled = searchDefaults.disabled,
  suggestions = [],
  defaultActiveSuggestion = -1,
  onSuggestionSelect,
  results,
  headingLevel = searchDefaults.headingLevel,
  id,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const baseId = id ?? `ms-search-${useId().replace(/:/g, '')}`;
  const inputId = `${baseId}-input`;
  const listId = `${baseId}-suggestions`;
  const headingId = `${baseId}-results-heading`;

  const [ownValue, setOwnValue] = useState(defaultValue);
  const current = value ?? ownValue;
  const setValue = (next) => {
    if (value === undefined) setOwnValue(next);
    onValueChange?.(next);
  };

  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(defaultActiveSuggestion);
  const count = suggestions.length;
  const expanded = !disabled && count > 0 && !dismissed;
  const activeIndex = expanded && active >= 0 && active < count ? active : -1;

  const select = (index) => {
    const suggestion = suggestions[index];
    setValue(suggestionLabel(suggestion));
    setDismissed(true);
    setActive(-1);
    onSuggestionSelect?.(suggestion, index);
  };

  const onKeyDown = (event) => {
    if (!count || disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const down = event.key === 'ArrowDown';
      if (!expanded) {
        setDismissed(false);
        setActive(down ? 0 : count - 1);
        return;
      }
      if (down) setActive(activeIndex < 0 || activeIndex >= count - 1 ? 0 : activeIndex + 1);
      else setActive(activeIndex <= 0 ? count - 1 : activeIndex - 1);
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      select(activeIndex);
    } else if (event.key === 'Escape' && expanded) {
      // a search input clears its value on Escape: here Escape only closes the list
      event.preventDefault();
      setDismissed(true);
      setActive(-1);
    }
  };

  const onSubmit = (event) => {
    setDismissed(true);
    if (!onSearch) return;
    event.preventDefault();
    onSearch(current);
  };

  // the list closes when the focus leaves the widget
  const onBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setDismissed(true);
  };

  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const texts = results ? resultTexts(results) : null;
  const items = results?.state === 'results' ? (results.items ?? []) : [];

  const classes = [
    'ms-search',
    `ms-search--${variant}`,
    variant === 'embedded' && `ms-search--size-${size}`,
    theme === 'blue' && 'ms-search--theme-blue',
    error && 'ms-search--error',
    disabled && 'ms-search--disabled',
    results && 'ms-search--with-results',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // the button's content: a label, or an icon (Compact: arrow, Embedded Compact: search 22)
  let actionContent = <span className="ms-search__action-label">{actionLabel}</span>;
  if (variant === 'compact') actionContent = <Icon className="ms-search__action-icon" {...ARROW} />;
  else if (variant === 'embedded' && size === 'compact') actionContent = searchIcon(SEARCH_22, 'ms-search__action-icon');
  const iconOnly = variant === 'compact' || (variant === 'embedded' && size === 'compact');

  return (
    <div {...rest} id={id} className={classes} onBlur={onBlur}>
      <form className="ms-search__form" role="search" action={formAction} onSubmit={onSubmit}>
        <div className="ms-search__field">
          {variant !== 'embedded' && searchIcon(SEARCH_20, 'ms-search__icon')}
          <label className="ms-search__label" htmlFor={inputId}>
            {label}
          </label>
          <input
            className="ms-search__input"
            id={inputId}
            type="search"
            name={name}
            placeholder={placeholder}
            value={current}
            onChange={(event) => {
              setValue(event.target.value);
              setDismissed(false);
              setActive(-1);
            }}
            onKeyDown={onKeyDown}
            disabled={disabled || undefined}
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={expanded}
            aria-controls={listId}
            aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
            aria-invalid={error ? 'true' : undefined}
          />
        </div>
        <button className="ms-search__action" type="submit" disabled={disabled || undefined} aria-label={iconOnly ? actionLabel : undefined}>
          {actionContent}
        </button>
      </form>
      {expanded && (
        <ul className="ms-search__suggestions" id={listId} role="listbox" aria-label="Predlogi">
          {suggestions.map((suggestion, index) => (
            <li
              key={typeof suggestion === 'string' ? suggestion : (suggestion.id ?? suggestion.label)}
              className="ms-search__suggestion"
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              // keep the focus in the field
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActive(index)}
              onClick={() => select(index)}
            >
              <span className="ms-search__suggestion-text">
                <span className="ms-search__glyphs">{suggestionLabel(suggestion)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      {results && (
        <section
          className={`ms-search__results ms-search__results--${results.state}`}
          aria-labelledby={headingId}
          aria-busy={results.state === 'loading' || undefined}
        >
          {/* the live status: the same element for every state, so a change is announced */}
          <div className="ms-search__status" role="status">
            <Heading className="ms-search__heading" id={headingId}>
              <span className="ms-search__heading-text">{texts.heading}</span>
            </Heading>
            {texts.text && (
              <p className="ms-search__text">
                <span className="ms-search__glyphs">{texts.text}</span>
              </p>
            )}
          </div>
          {results.state === 'loading' && (
            <div className="ms-search__skeleton" aria-hidden="true">
              <span className="ms-search__skeleton-bar" />
              <span className="ms-search__skeleton-bar" />
              <span className="ms-search__skeleton-bar" />
            </div>
          )}
          {items.length > 0 && (
            <ol className="ms-search__hits">
              {items.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <li className="ms-search__hit" key={item.href ?? index}>
                  <a className="ms-search__hit-title" href={item.href}>
                    {item.title}
                  </a>
                  {item.description && (
                    <p className="ms-search__hit-description">
                      <span className="ms-search__glyphs">{item.description}</span>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          )}
        </section>
      )}
    </div>
  );
}

Search.propTypes = {
  /** Figma set: Universal (polje z ikono in gumb z besedilom), Compact (gumb s puščico), Embedded (gumb v polju). */
  variant: PropTypes.oneOf(SEARCH_VARIANTS),
  /** Figma Size ugnezdene različice: large 56 px (gumb z besedilom), compact 48 px (gumb z ikono). */
  size: PropTypes.oneOf(SEARCH_SIZES),
  /** Podlaga: light (privzeto) ali blue, različica Compact na modri podlagi (Figma: primerek v mobilni glavi, Theme=Blue). */
  theme: PropTypes.oneOf(SEARCH_THEMES),
  /** Oznaka polja za bralnike zaslona (vizualno skrita). */
  label: PropTypes.string,
  /** Namig v praznem polju. Iskalnik ga potrebuje (stanje »Privzeto« prepozna po prikazanem namigu). */
  placeholder: PropTypes.string,
  /** Besedilo gumba; pri gumbu z ikono njegovo dostopno ime. */
  actionLabel: PropTypes.string,
  /** Vrednost (nadzorovano polje, skupaj z `onValueChange`). */
  value: PropTypes.string,
  /** Začetna vrednost (nenadzorovano polje). */
  defaultValue: PropTypes.string,
  onValueChange: PropTypes.func,
  /** Oddaja iskanja (Enter ali gumb): `onSearch(vrednost)`. Brez nje se obrazec odda na `formAction`. */
  onSearch: PropTypes.func,
  /** Naslov, kamor se obrazec odda brez `onSearch` (GET, parameter `name`). */
  formAction: PropTypes.string,
  name: PropTypes.string,
  /** Napaka: obroba polja in `aria-invalid`. */
  error: PropTypes.bool,
  disabled: PropTypes.bool,
  /** Predlogi za trenutno vrednost (besedila ali { label, id }); prazen seznam zapre seznam. */
  suggestions: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.string, PropTypes.shape({ label: PropTypes.string.isRequired, id: PropTypes.string })])),
  /** Indeks aktivnega predloga ob prvem izrisu (-1: noben). */
  defaultActiveSuggestion: PropTypes.number,
  onSuggestionSelect: PropTypes.func,
  /** Rezultati pod obrazcem: stanje, iskalni izraz, število in zadetki; besedila lahko zamenjate. */
  results: PropTypes.shape({
    state: PropTypes.oneOf(RESULTS_STATES).isRequired,
    query: PropTypes.string,
    count: PropTypes.number,
    heading: PropTypes.string,
    text: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({ title: PropTypes.string.isRequired, description: PropTypes.string, href: PropTypes.string })),
  }),
  /** Raven naslova rezultatov (h2 … h6). */
  headingLevel: PropTypes.number,
  id: PropTypes.string,
  className: PropTypes.string,
};
