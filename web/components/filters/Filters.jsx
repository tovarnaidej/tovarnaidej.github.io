import React, { useId, useState } from 'react';
import PropTypes from 'prop-types';

import checkSvg from './assets/check-filters.svg?raw';
import chevronSvg from './assets/chevron-up-filters.svg?raw';
import './filters.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const filtersDefaults = {
  title: 'Filtri',
  state: 'default',
  headingLevel: 2,
  sortLabel: 'Razvrsti po',
  clearLabel: 'Počisti vse',
};

// Texts of the Figma variants; any of them can be replaced with the `texts` prop.
export const filtersTexts = {
  apply: 'Uporabi filtre',
  showResults: (results) => `Prikaži ${results}`,
  removeFilter: (label) => `Odstrani filter: ${label}`,
  loadingTitle: 'Nalaganje filtrov …',
  loadingText: 'Pripravljamo možnosti filtriranja.',
  emptyTitle: 'Filtri niso na voljo',
  emptyText: 'Za trenutni nabor rezultatov ni dodatnih možnosti.',
  errorTitle: 'Filtrov ni bilo mogoče naložiti',
  errorText: 'Preverite povezavo in poskusite znova.',
  retry: 'Poskusi znova',
};

// The original Figma icons (assets/*.svg); their colour comes from the CSS (currentColor).
const pathOf = (svg) => /<path d="([^"]+)"/.exec(svg)[1];
const CHECK = pathOf(checkSvg);
const CHEVRON = pathOf(chevronSvg);

/** "128 rezultatov": the Slovenian plural of the number of results. */
export function resultsText(count) {
  const n = Math.abs(count) % 100;
  const word = n === 1 ? 'rezultat' : n === 2 ? 'rezultata' : n === 3 || n === 4 ? 'rezultati' : 'rezultatov';
  return `${count} ${word}`;
}

// A value that is controlled (prop given) or kept by the widget (default), with its change callback.
function useValue(value, defaultValue, onChange) {
  const [own, setOwn] = useState(defaultValue);
  const current = value === undefined ? own : value;
  const set = (next) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [current, set];
}

const cx = (...names) => names.filter(Boolean).join(' ');

// `line`: the icon of a group title is drawn in the title's line (23 high, the 20 x 20 icon centred
// at 1.5): an svg box at a half pixel is moved to a whole one by Chromium, its content is not.
function Chevron({ className, line }) {
  return (
    <svg
      className={cx('ms-filters__chevron', className)}
      viewBox={line ? `0 ${-(line - 20) / 2} 20 ${line}` : '0 0 20 20'}
      aria-hidden="true"
      focusable="false"
    >
      <path d={CHEVRON} />
    </svg>
  );
}

/**
 * Filtri in sortiranje: the filter and sort panel of a result list. Figma: "FINAL / Filters and
 * sorting / Responsive". The sort is a native select, every filter group a disclosure (a button
 * with aria-expanded in a heading) with checkboxes; the selected options are listed as removable
 * filters. Viewport Desktop / Mobile follows the widget's own width (filters.css): the mobile
 * layout adds the number of selected filters to the title and the button that applies them.
 *
 * Controlled or not: `sort` / `defaultSort`, `selected` / `defaultSelected` (option values),
 * `openGroups` / `defaultOpenGroups` (group ids), each with its change callback.
 */
export function Filters({
  title = filtersDefaults.title,
  resultCount,
  state = filtersDefaults.state,
  headingLevel = filtersDefaults.headingLevel,
  sortLabel = filtersDefaults.sortLabel,
  sortOptions = [],
  sort,
  defaultSort,
  onSortChange,
  groups = [],
  selected,
  defaultSelected = [],
  onSelectedChange,
  onOptionToggle,
  openGroups,
  defaultOpenGroups = [],
  onOpenGroupsChange,
  clearLabel = filtersDefaults.clearLabel,
  onClear,
  applyLabel,
  onApply,
  onRetry,
  texts,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const baseId = `ms-filters-${useId().replace(/:/g, '')}`;
  const t = { ...filtersTexts, ...texts };
  const [currentSort, setSort] = useValue(sort, defaultSort ?? sortOptions[0]?.value, onSortChange);
  const [chosen, setChosen] = useValue(selected, defaultSelected, onSelectedChange);
  const [opened, setOpened] = useValue(openGroups, defaultOpenGroups, onOpenGroupsChange);
  const disabled = state === 'disabled';
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const GroupHeading = `h${Math.min(6, Math.max(1, headingLevel + 1))}`;
  const classes = cx('ms-filters', disabled && 'ms-filters--disabled', className);

  // Loading, Empty, Error: a message instead of the panel, announced to screen readers.
  if (state === 'loading' || state === 'empty' || state === 'error') {
    const error = state === 'error';
    return (
      <div {...rest} className={classes}>
        <div className={cx('ms-filters__box', 'ms-filters__box--message', `ms-filters__box--${state}`)} role={error ? 'alert' : 'status'}>
          <p className="ms-filters__message-title">{t[`${state}Title`]}</p>
          <p className="ms-filters__message-text">
            <span className="ms-filters__message-text-inner">{t[`${state}Text`]}</span>
          </p>
          {error && (
            <button type="button" className="ms-filters__retry" onClick={onRetry}>
              <span className="ms-filters__button-label">{t.retry}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const options = groups.flatMap((group) => group.options.map((option) => ({ ...option, group })));
  const active = chosen.map((value) => options.find((option) => option.value === value)).filter(Boolean);
  const toggleOption = (option, checked) => {
    setChosen(checked ? [...chosen, option.value] : chosen.filter((value) => value !== option.value));
    onOptionToggle?.(option.value, checked, option.group.id);
  };
  const clear = () => {
    setChosen([]);
    onClear?.();
  };
  const toggleGroup = (id) => setOpened(opened.includes(id) ? opened.filter((x) => x !== id) : [...opened, id]);
  const results = resultCount === undefined || resultCount === null ? null : resultsText(resultCount);
  const apply = applyLabel ?? (active.length && results ? t.showResults(results) : t.apply);
  const titleId = `${baseId}-title`;
  const sortId = `${baseId}-sort`;

  return (
    <div {...rest} className={classes}>
      <section className="ms-filters__box" aria-labelledby={titleId}>
        <div className="ms-filters__header">
          <Heading className="ms-filters__title" id={titleId}>
            <span className="ms-filters__title-text">{title}</span>
            {active.length > 0 && <span className="ms-filters__title-count">{` (${active.length})`}</span>}
          </Heading>
          {active.length > 0 && (
            <button type="button" className="ms-filters__clear" disabled={disabled || undefined} onClick={clear}>
              {clearLabel}
            </button>
          )}
        </div>

        {results && (
          <p className="ms-filters__results" aria-live="polite">
            <span className="ms-filters__results-text">{results}</span>
          </p>
        )}

        {sortOptions.length > 0 && (
          <div className="ms-filters__sorting">
            <label className="ms-filters__sort-label" htmlFor={sortId}>
              <span className="ms-filters__sort-label-text">{sortLabel}</span>
            </label>
            <span className="ms-filters__select-wrap">
              <select
                className="ms-filters__select"
                id={sortId}
                value={currentSort}
                disabled={disabled || undefined}
                onChange={(event) => setSort(event.target.value)}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Chevron className="ms-filters__select-icon" />
            </span>
          </div>
        )}

        {active.length > 0 && (
          <ul className="ms-filters__chips" aria-label="Izbrani filtri">
            {active.map((option) => (
              <li className="ms-filters__chip-item" key={option.value}>
                <button
                  type="button"
                  className="ms-filters__chip"
                  aria-label={t.removeFilter(option.chipLabel ?? option.label)}
                  disabled={disabled || undefined}
                  onClick={() => toggleOption(option, false)}
                >
                  <span className="ms-filters__chip-label">
                    <span className="ms-filters__chip-text">{option.chipLabel ?? option.label}</span>
                  </span>
                  <span className="ms-filters__chip-remove" aria-hidden="true">
                    ×
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {groups.map((group, index) => {
          const isOpen = opened.includes(group.id);
          const toggleId = `${baseId}-group-${index}`;
          const listId = `${baseId}-options-${index}`;
          return (
            <div className={cx('ms-filters__group', isOpen && 'ms-filters__group--open')} key={group.id}>
              <GroupHeading className="ms-filters__group-heading">
                <button
                  type="button"
                  className="ms-filters__group-toggle"
                  id={toggleId}
                  aria-expanded={isOpen}
                  aria-controls={listId}
                  disabled={disabled || undefined}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span className="ms-filters__group-title">
                    <span className="ms-filters__group-title-text">{group.title}</span>
                  </span>
                  <Chevron className="ms-filters__group-icon" line={23} />
                </button>
              </GroupHeading>
              <ul className="ms-filters__options" id={listId} aria-labelledby={toggleId} hidden={!isOpen}>
                {group.options.map((option) => {
                  const optionDisabled = disabled || option.disabled;
                  return (
                    <li className="ms-filters__option-item" key={option.value}>
                      <label className={cx('ms-filters__option', optionDisabled && 'ms-filters__option--disabled')}>
                        <span className="ms-filters__control">
                          <input
                            type="checkbox"
                            className="ms-filters__input"
                            value={option.value}
                            checked={chosen.includes(option.value)}
                            disabled={optionDisabled || undefined}
                            onChange={(event) => toggleOption({ ...option, group }, event.target.checked)}
                          />
                          <span className="ms-filters__checkbox" aria-hidden="true">
                            {/* 13 x 20 in the middle of the 20 px box is at x 3.5; Chromium draws an svg at a
                                whole CSS px, so the svg is 14 wide (x 3) with the half px in its viewBox */}
                            <svg className="ms-filters__check" viewBox="-0.5 0 14 20" focusable="false">
                              <path d={CHECK} />
                            </svg>
                          </span>
                        </span>
                        <span className="ms-filters__option-label">{option.label}</span>
                        {option.count !== undefined && option.count !== null && (
                          <span className="ms-filters__option-count">
                            <span className="ms-filters__option-count-text">{option.count}</span>
                          </span>
                        )}
                      </label>
                    </li>
                  );
                })}
              </ul>
              <div className="ms-filters__divider" />
            </div>
          );
        })}

        <button type="button" className="ms-filters__apply" disabled={disabled || undefined} onClick={() => onApply?.(chosen)}>
          <span className="ms-filters__button-label">{apply}</span>
        </button>
      </section>
    </div>
  );
}

Filters.propTypes = {
  /** Naslov okvira (Figma: »Filtri«). */
  title: PropTypes.node,
  /** Število rezultatov: »128 rezultatov« pod naslovom in v gumbu mobilne postavitve; brez vrednosti vrstice ni. */
  resultCount: PropTypes.number,
  /** Stanje: `default` (filtri), `loading`, `empty`, `error` (sporočilo namesto filtrov), `disabled`. */
  state: PropTypes.oneOf(['default', 'loading', 'empty', 'error', 'disabled']),
  /** Raven naslova (`<h2>`); naslovi skupin so raven nižje. Videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5]),
  /** Oznaka izbirnika razvrščanja. */
  sortLabel: PropTypes.node,
  /** Možnosti razvrščanja (`value`, `label`); brez njih izbirnika ni. */
  sortOptions: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string.isRequired, label: PropTypes.string.isRequired })),
  /** Izbrano razvrščanje (nadzorovano, z `onSortChange`). */
  sort: PropTypes.string,
  /** Razvrščanje ob prvem izrisu (privzeto prva možnost). */
  defaultSort: PropTypes.string,
  /** Klic z vrednostjo izbranega razvrščanja. */
  onSortChange: PropTypes.func,
  /**
   * Skupine filtrov: `id`, `title`, `options` (`value` – edinstvena med vsemi skupinami, `label`,
   * `count`, `chipLabel` – besedilo izbranega filtra, privzeto `label`, `disabled`).
   */
  groups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.node.isRequired,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.string.isRequired,
          label: PropTypes.string.isRequired,
          count: PropTypes.number,
          chipLabel: PropTypes.string,
          disabled: PropTypes.bool,
        }),
      ).isRequired,
    }),
  ),
  /** Izbrane možnosti (vrednosti), nadzorovano z `onSelectedChange`. */
  selected: PropTypes.arrayOf(PropTypes.string),
  /** Izbrane možnosti ob prvem izrisu. */
  defaultSelected: PropTypes.arrayOf(PropTypes.string),
  /** Klic z novim seznamom izbranih vrednosti (klik, odstranitev filtra, »Počisti vse«). */
  onSelectedChange: PropTypes.func,
  /** Klic ob preklopu ene možnosti: `(value, checked, groupId)`. */
  onOptionToggle: PropTypes.func,
  /** Odprte skupine (id-ji), nadzorovano z `onOpenGroupsChange`. */
  openGroups: PropTypes.arrayOf(PropTypes.string),
  /** Odprte skupine ob prvem izrisu. */
  defaultOpenGroups: PropTypes.arrayOf(PropTypes.string),
  /** Klic z novim seznamom odprtih skupin. */
  onOpenGroupsChange: PropTypes.func,
  /** Besedilo gumba, ki počisti vse izbrane filtre (viden ob izbiri). */
  clearLabel: PropTypes.node,
  /** Klic ob »Počisti vse« (izbira je že prazna). */
  onClear: PropTypes.func,
  /** Besedilo gumba mobilne postavitve; privzeto »Uporabi filtre« / »Prikaži 128 rezultatov«. */
  applyLabel: PropTypes.node,
  /** Klic gumba mobilne postavitve z izbranimi vrednostmi. */
  onApply: PropTypes.func,
  /** Klic gumba »Poskusi znova« (stanje `error`). */
  onRetry: PropTypes.func,
  /** Zamenjava besedil (`filtersTexts`): sporočila stanj, gumbi, dostopno ime odstranitve filtra. */
  texts: PropTypes.object,
  className: PropTypes.string,
};
