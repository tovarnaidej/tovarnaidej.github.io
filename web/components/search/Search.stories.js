import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { useControlled } from '../../../stories/use-controlled';
import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Search, searchDefaults } from './Search';
import searchCss from './search.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-6667';

// The content of the Figma variants.
const PLACEHOLDER = 'Kaj iščete?';
const PLACEHOLDER_DISABLED = 'Iskanje trenutno ni na voljo'; // Compact Disabled
const VALUE = 'Digitalno potrdilo';
const QUERY = 'digitalno potrdilo';
const HITS = [
  { title: 'Digitalno potrdilo', description: 'Pridobitev in uporaba kvalificiranega digitalnega potrdila.', href: '#digitalno-potrdilo' },
  { title: 'Digitalna identiteta', description: 'Varna elektronska identifikacija za uporabo javnih storitev.', href: '#digitalna-identiteta' },
  { title: 'SIGEN-CA', description: 'Navodila za naročilo, prevzem in obnovitev potrdila.', href: '#sigen-ca' },
];
const SUGGESTIONS = ['Digitalno potrdilo', 'Digitalna identiteta', 'Pridobitev potrdila SIGEN-CA'];
const RESULTS = { state: 'results', query: QUERY, count: 12, items: HITS };

// The Figma sets of the row: the variant and size props, the width of the set.
const VARIANTS = {
  universal: { label: 'Universal (polje z ikono, gumb z besedilom)', figma: 'Universal', px: 760 },
  compact: { label: 'Compact (gumb s puščico)', figma: 'Compact', px: 420 },
  embedded: { label: 'Embedded action (gumb v polju)', figma: 'Embedded action' },
};
const VARIANT_KEYS = Object.keys(VARIANTS);
const SIZES = {
  large: { label: 'Large (56 px, gumb z besedilom)', figma: 'Large', px: 760 },
  compact: { label: 'Compact (48 px, gumb z ikono)', figma: 'Compact', px: 560 },
};
const SIZE_KEYS = Object.keys(SIZES);

// The surface the row stands on. The Iskalnik sets are drawn on a light page; "blue" is Compact
// as Figma overrides its instance in the mobile header (Theme=Blue, 335 wide), the only look
// Figma has for a blue surface, drawn in Default only.
const THEMES = {
  light: { label: 'Svetla' },
  blue: { label: 'Modra (Compact na modri podlagi)' },
};
const THEME_KEYS = Object.keys(THEMES);
const BLUE_SURFACE = 'var(--ms-color-action-primary)'; // the header's blue bar: Color/Action/Primary
const BLUE_PX = 335;
const BLUE_VARIANT = 'Theme=Blue, State=Default';

// The Figma property State of the rows, in Figma's order (Embedded has no Results): what each
// variant shows and how the widget gets there (props, or a pseudo-state StoryFrame forces).
const STATES = {
  default: { label: 'Privzeto', figma: 'Default' },
  hover: { label: 'Lebdenje', figma: 'Hover', force: 'hover' },
  focus: { label: 'Fokus', figma: 'Focus', force: 'focus' },
  filled: { label: 'Izpolnjeno', figma: 'Filled', value: VALUE },
  error: { label: 'Napaka', figma: 'Error', props: { error: true } },
  disabled: { label: 'Onemogočeno', figma: 'Disabled', props: { disabled: true } },
  results: { label: 'Rezultati', figma: 'Results', props: { results: RESULTS } },
};
const STATE_KEYS = Object.keys(STATES);
const valueOf = (state) => STATES[state].value ?? '';
const placeholderOf = (variant, state) => (variant === 'compact' && state === 'disabled' ? PLACEHOLDER_DISABLED : PLACEHOLDER);
const VARIANT_VALUES = new Set(['', VALUE]);
const VARIANT_PLACEHOLDERS = new Set([PLACEHOLDER, PLACEHOLDER_DISABLED]);

// Figma State of "FINAL / Search / Results"; the button says "Išči" in Empty and Error.
const RESULT_STATES = {
  loading: { label: 'Nalaganje', figma: 'State=Loading', action: 'Iskanje' },
  results: { label: 'Rezultati', figma: 'State=Results', action: 'Iskanje' },
  empty: { label: 'Ni rezultatov', figma: 'State=Empty', action: 'Išči' },
  error: { label: 'Napaka', figma: 'State=Error', action: 'Išči' },
};
const RESULT_KEYS = Object.keys(RESULT_STATES);
const resultsOf = (state, query) => (state === 'results' ? { ...RESULTS, query } : { state, query });
const ACTION_LABELS = new Set(['Iskanje', 'Išči']);

// The active suggestion as a word (a number in the URL would be none of the options).
const ACTIVE = { first: 0, second: 1, third: 2, none: -1 };
const ACTIVE_LABELS = { first: 'Prvi (Figma)', second: 'Drugi', third: 'Tretji', none: 'Noben' };

// Widths: the Figma set's, and the mobile examples of the page (390, widget 342).
const WIDTHS = { figma: 'Širina iz Figme', mobile: '342 px (mobilni primer, zaslon 390)' };
const WIDTH_KEYS = Object.keys(WIDTHS);
const widthOf = (variant, size, width, blue) => {
  if (width === 'mobile') return 342;
  if (blue) return BLUE_PX;
  return variant === 'embedded' ? SIZES[size].px : VARIANTS[variant].px;
};
const figmaName = (variant, size, state) =>
  variant === 'embedded' ? `Size=${SIZES[size].figma}, State=${STATES[state].figma}` : `State=${STATES[state].figma}`;

// Props as the React tab of Koda shows them: no empty texts, no defaults.
const shownProps = (props) =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key, value]) => value !== undefined && value !== '' && typeof value !== 'function' && value !== searchDefaults[key],
    ),
  );

// The input and the "Vrednost" control share one value (stories/use-controlled.js); without
// onValue (Vse različice) the field keeps what is typed into it. A search stays in the story
// (without onSearch the form would submit and reload the preview).
const stay = () => {};
function Field({ value, onValue, ...props }) {
  const [current, setCurrent] = useControlled(value ?? '', onValue);
  return h(Search, { onSearch: stay, ...props, value: current, onValueChange: setCurrent });
}

const select = (name, description, table, keys, extra = {}) => ({
  name,
  description,
  type: { name: 'enum', value: keys },
  control: { type: 'select', labels: Object.fromEntries(keys.map((key) => [key, typeof table[key] === 'string' ? table[key] : table[key].label])) },
  options: keys,
  ...extra,
});

const ARG_TYPES = {
  variant: select('Različica', 'Figma: component set (Universal, Compact, Embedded action).', VARIANTS, VARIANT_KEYS),
  size: select('Velikost', 'Figma: Size (Embedded action).', SIZES, SIZE_KEYS, { if: { arg: 'variant', eq: 'embedded' } }),
  theme: select(
    'Tema',
    'Podlaga, na kateri stoji iskalnik. Modra: Figma, primerek Compact v mobilni glavi (Theme=Blue, širok 335 px); samo različica Compact.',
    THEMES,
    THEME_KEYS,
    { if: { arg: 'variant', eq: 'compact' } },
  ),
  state: select('Stanje', 'Figma: State. Izbira pokaže vsebino te različice (vrednost, namig).', STATES, STATE_KEYS),
  placeholder: { name: 'Namig', description: 'Viden v praznem polju.', type: { name: 'string' }, control: 'text', if: { arg: 'value', truthy: false } },
  value: { name: 'Vrednost', type: { name: 'string' }, control: 'text' },
  actionLabel: { name: 'Besedilo gumba', description: 'Pri gumbu z ikono je to njegovo dostopno ime.', type: { name: 'string' }, control: 'text' },
  label: { name: 'Oznaka', description: 'Oznaka polja za bralnike zaslona (vizualno skrita).', type: { name: 'string' }, control: 'text' },
  width: select('Širina', 'Iskalnik zapolni širino stolpca (največ 760 px); na izbiro so širine iz Figme.', WIDTHS, WIDTH_KEYS),
};

export default {
  title: 'Gradniki/Iskalnik',
  parameters: {
    docs: {
      description: {
        component: [
          `Iskalno polje z gumbom, predlogi in rezultati. Figma: [stran Iskalnik](${FIGMA_URL}) (FINAL / Search / Universal, Compact, Embedded action, Results, Suggestions).`,
          '',
          '- Polje in gumb sta v eni vrstici; iskalnik zapolni stolpec do 760 px. Na ozkem zaslonu polje zapolni razpoložljiv prostor, gumb ostane najmanj 44 px širok.',
          '- Obrazec ima `role="search"`, polje oznako (vizualno skrito) in `type="search"`; predlogi so seznam `listbox` (puščici, Enter, Escape); rezultati imajo stanje v živem območju (`role="status"`).',
          '- Na modri podlagi (`theme="blue"`, mobilni meni glave) je različica Compact brez polnila polja, z belim besedilom in belim gumbom. Figma jo riše samo v stanju Privzeto (primerek v mobilni glavi, Theme=Blue): pod kazalcem ostane enaka, obroba polja je ob fokusu bela.',
          '- Napaka polja ni označena samo z barvo: obroba in `aria-invalid`, besedilo napake pa da stran (npr. stanje Napaka rezultatov).',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Search',
      css: searchCss,
      defaults: searchDefaults,
    },
  },
};

// ---- Vse različice: every variant of the five sets, in Figma's order.
const rowItem = (variant, size, state) => {
  const s = STATES[state];
  const props = shownProps({
    variant,
    size: variant === 'embedded' ? size : undefined,
    placeholder: placeholderOf(variant, state),
    value: valueOf(state),
    ...s.props,
  });
  return h(
    ShowcaseItem,
    { key: `${variant}-${size}-${state}`, label: `${variant === 'embedded' ? `Embedded ${SIZES[size].figma}` : VARIANTS[variant].figma} · ${s.label}`, variant: figmaName(variant, size, state) },
    h(StoryFrame, { force: s.force, width: widthOf(variant, size, 'figma'), props }, h(Field, props)),
  );
};
const ROW_STATES = STATE_KEYS;
const EMBEDDED_STATES = STATE_KEYS.filter((key) => key !== 'results');

export const Variants = {
  name: 'Vse različice',
  parameters: { controls: { disable: true } },
  render: () =>
    h(
      'div',
      null,
      h('div', { 'data-set': 'universal' }, h(Showcase, null, ...ROW_STATES.map((state) => rowItem('universal', 'large', state)))),
      h(
        'div',
        { 'data-set': 'compact' },
        h(
          Showcase,
          null,
          ...ROW_STATES.map((state) => rowItem('compact', 'large', state)),
          // not a variant of the set: the instance in the mobile header, Theme=Blue
          h(
            ShowcaseItem,
            { key: BLUE_VARIANT, label: 'Compact · Privzeto, modra tema', note: 'Figma: primerek v mobilni glavi (Theme=Blue), samo stanje Privzeto', variant: BLUE_VARIANT },
            h(
              StoryFrame,
              { width: BLUE_PX, surface: BLUE_SURFACE, props: { variant: 'compact', theme: 'blue' } },
              h(Field, { variant: 'compact', theme: 'blue', placeholder: PLACEHOLDER }),
            ),
          ),
        ),
      ),
      h(
        'div',
        { 'data-set': 'embedded' },
        h(Showcase, null, ...SIZE_KEYS.flatMap((size) => EMBEDDED_STATES.map((state) => rowItem('embedded', size, state)))),
      ),
      h(
        'div',
        { 'data-set': 'results' },
        h(
          Showcase,
          null,
          ...RESULT_KEYS.map((key) => {
            const r = RESULT_STATES[key];
            const props = shownProps({ value: VALUE, actionLabel: r.action, results: resultsOf(key, QUERY) });
            return h(
              ShowcaseItem,
              { key, label: `Rezultati · ${r.label}`, variant: r.figma },
              h(StoryFrame, { width: 760, props }, h(Field, props)),
            );
          }),
        ),
      ),
      h(
        'div',
        { 'data-set': 'suggestions' },
        h(
          Showcase,
          null,
          h(
            ShowcaseItem,
            { label: 'Predlogi (polje v fokusu)', variant: 'FINAL / Search / Suggestions' },
            h(
              StoryFrame,
              { force: 'focus', width: 760, props: { value: 'Dig', suggestions: SUGGESTIONS, defaultActiveSuggestion: 0 } },
              h(Field, { value: 'Dig', suggestions: SUGGESTIONS, defaultActiveSuggestion: 0 }),
            ),
          ),
        ),
      ),
    ),
};

// ---- Privzeto: the row (Universal, Compact, Embedded action) with its states.
export const Default = {
  name: 'Privzeto',
  argTypes: ARG_TYPES,
  args: {
    variant: 'universal',
    size: 'large',
    theme: 'light',
    state: 'default',
    placeholder: PLACEHOLDER,
    value: '',
    actionLabel: searchDefaults.actionLabel,
    label: searchDefaults.label,
    width: 'figma',
  },
  render: ({ variant, size, state, width, theme, ...args }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // "Tema" is hidden for the other variants (Storybook then leaves the arg out)
    const blue = theme === 'blue' && variant === 'compact';
    // "Namig" is hidden while the field has a value; Storybook then leaves the arg out, and the
    // field keeps the last one.
    const placeholder = useRef(initialArgs.placeholder);
    if (args.placeholder !== undefined) placeholder.current = args.placeholder;
    // On the first render and when the state or the set changes, a value / placeholder that is a
    // variant's text becomes the text of the new variant; a text typed by hand stays.
    const shown = useRef(null);
    const key = `${variant}:${state}`;
    let { value } = args;
    let ph = placeholder.current;
    if (shown.current !== key) {
      if (VARIANT_VALUES.has(value ?? '')) value = valueOf(state);
      if (VARIANT_PLACEHOLDERS.has(ph ?? '')) ph = placeholderOf(variant, state);
    }
    placeholder.current = ph;
    useEffect(() => {
      if (shown.current === key) return;
      shown.current = key;
      const next = {};
      if (value !== args.value) next.value = value;
      if (ph !== args.placeholder && args.placeholder !== undefined) next.placeholder = ph;
      if (Object.keys(next).length) updateArgs(next);
    });
    const props = {
      variant,
      size: variant === 'embedded' ? size : undefined,
      theme: blue ? 'blue' : undefined,
      label: args.label,
      placeholder: ph,
      actionLabel: args.actionLabel,
      value,
      ...STATES[state].props,
    };
    return h(
      StoryFrame,
      { force: STATES[state].force, width: widthOf(variant, size, width, blue), surface: blue ? BLUE_SURFACE : undefined, props: shownProps(props) },
      h(Field, { ...props, onValue: (next) => updateArgs({ value: next }) }),
    );
  },
};

// ---- Rezultati: the Figma set "FINAL / Search / Results".
export const Results = {
  name: 'Rezultati',
  argTypes: {
    resultsState: select('Stanje rezultatov', 'Figma: State (FINAL / Search / Results).', RESULT_STATES, RESULT_KEYS),
    value: ARG_TYPES.value,
    query: { name: 'Iskalni izraz v naslovu', description: 'Izraz, za katerega so prikazani rezultati.', type: { name: 'string' }, control: 'text' },
    actionLabel: ARG_TYPES.actionLabel,
    width: select('Širina', 'Iskalnik zapolni širino stolpca (največ 760 px).', { figma: '760 px (Figma)', mobile: WIDTHS.mobile }, WIDTH_KEYS),
  },
  args: { resultsState: 'results', value: VALUE, query: QUERY, actionLabel: 'Iskanje', width: 'figma' },
  render: ({ resultsState, width, query, ...args }) => {
    const [, updateArgs] = useArgs();
    // the button's text follows the state ("Iskanje" / "Išči") unless typed by hand
    const shown = useRef(null);
    let { actionLabel } = args;
    if (shown.current !== resultsState && ACTION_LABELS.has(actionLabel)) actionLabel = RESULT_STATES[resultsState].action;
    useEffect(() => {
      if (shown.current === resultsState) return;
      shown.current = resultsState;
      if (actionLabel !== args.actionLabel) updateArgs({ actionLabel });
    });
    const props = { value: args.value, actionLabel, results: resultsOf(resultsState, query) };
    return h(
      StoryFrame,
      { width: width === 'mobile' ? 342 : 760, props: shownProps(props) },
      h(Field, { ...props, onValue: (next) => updateArgs({ value: next }) }),
    );
  },
};

// ---- Predlogi: "FINAL / Search / Suggestions" (the field in focus, the list below it).
export const Suggestions = {
  name: 'Predlogi',
  argTypes: {
    value: { ...ARG_TYPES.value, description: 'Predlogi so prikazani, ko polje ni prazno.' },
    active: select('Aktiven predlog', 'Figma: Suggestion State=Active (puščici ali kazalec).', ACTIVE_LABELS, Object.keys(ACTIVE)),
    width: select('Širina', 'Iskalnik zapolni širino stolpca (največ 760 px).', { figma: '760 px (Figma)', mobile: WIDTHS.mobile }, WIDTH_KEYS),
  },
  args: { value: 'Dig', active: 'first', width: 'figma' },
  render: ({ value, active, width }) => {
    const [, updateArgs] = useArgs();
    const props = { value, suggestions: value ? SUGGESTIONS : [], defaultActiveSuggestion: ACTIVE[active] };
    return h(
      StoryFrame,
      { force: 'focus', width: width === 'mobile' ? 342 : 760, props: shownProps(props) },
      // the active suggestion is read on mount: a new one remounts the widget
      h(Field, { key: active, ...props, onValue: (next) => updateArgs({ value: next }) }),
    );
  },
};
