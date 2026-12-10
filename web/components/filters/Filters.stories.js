import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Filters, filtersDefaults } from './Filters';
import filtersCss from './filters.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5054-2803';

// The content of the Figma variants.
const SORT_OPTIONS = [
  { value: 'relevance', label: 'Najbolj relevantno' },
  { value: 'newest', label: 'Najnovejše' },
  { value: 'oldest', label: 'Najstarejše' },
  { value: 'title', label: 'Po abecedi' },
];
const GROUPS = [
  {
    id: 'podrocje',
    title: 'Področje',
    options: [
      { value: 'gospodarstvo', label: 'Gospodarstvo', count: 28 },
      { value: 'prebivalstvo', label: 'Prebivalstvo in družba', count: 21 },
      { value: 'finance', label: 'Finance in davki', count: 14 },
      { value: 'sociala', label: 'Sociala in zaposlovanje', count: 6 },
      { value: 'okolje', label: 'Okolje in prostor', count: 5 },
    ],
  },
  {
    id: 'vir',
    title: 'Vir podatkov',
    options: [
      { value: 'drzavni-organi', label: 'Državni organi', count: 46 },
      // Figma Applied lists this filter as "Občinski podatki" (FIGMA.md, Neskladja 7)
      { value: 'obcine', label: 'Občine', count: 74, chipLabel: 'Občinski podatki' },
    ],
  },
  {
    id: 'vrsta',
    title: 'Vrsta vsebine',
    options: [
      { value: 'velike-vrednosti', label: 'Podatki velike vrednosti', count: 18 },
      { value: 'odprti', label: 'Odprti podatki', count: 63 },
    ],
  },
];
const RESULT_COUNT = 128;
const ALL_GROUPS = GROUPS.map((group) => group.id);
const OPTIONS = GROUPS.flatMap((group) => group.options);

// The Figma property State, in Figma's order: the widget's state and the content of the variant
// (selected options, open groups).
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default', state: 'default', selected: [], open: ['podrocje'] },
  open: { label: 'Odprte skupine', figma: 'State=Open', state: 'default', selected: [], open: ALL_GROUPS },
  applied: { label: 'Izbrani filtri', figma: 'State=Applied', state: 'default', selected: ['gospodarstvo', 'obcine'], open: ['podrocje'] },
  loading: { label: 'Nalaganje', figma: 'State=Loading', state: 'loading' },
  empty: { label: 'Ni filtrov', figma: 'State=Empty', state: 'empty' },
  error: { label: 'Napaka', figma: 'State=Error', state: 'error' },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', state: 'disabled', selected: [], open: ['podrocje'] },
};
const STATE_KEYS = Object.keys(STATES);
const MESSAGE_STATES = new Set(['loading', 'empty', 'error']);

// The Figma property Viewport: the width of the frame. The widget picks its layout by its own
// width (Desktop from 360 px, a container query), so the frame's width is what this control sets.
const VIEWPORTS = {
  desktop: { label: 'Namizje (360 px)', figma: 'Viewport=Desktop', px: 360 },
  mobile: { label: 'Mobilno (343 px)', figma: 'Viewport=Mobile', px: 343 },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));
const same = (a = [], b = []) => a.length === b.length && a.every((v, i) => v === b[i]);
const isVariantContent = (list, key) => STATE_KEYS.some((state) => STATES[state][key] && same(STATES[state][key], list));

// The props of a Figma variant (and the React tab of Koda: no defaults, no empty lists).
function propsOf(stateKey, { selected, open, sort, resultCount } = {}) {
  const s = STATES[stateKey];
  if (MESSAGE_STATES.has(stateKey)) return { state: s.state };
  const props = {
    state: s.state,
    resultCount: resultCount ?? RESULT_COUNT,
    sortOptions: SORT_OPTIONS,
    groups: GROUPS,
    selected: selected ?? s.selected,
    openGroups: open ?? s.open,
  };
  if (sort && sort !== SORT_OPTIONS[0].value) props.sort = sort;
  return props;
}
const shownProps = (props) =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key, value]) => value !== undefined && typeof value !== 'function' && value !== filtersDefaults[key] && !(Array.isArray(value) && !value.length),
    ),
  );

// Callbacks stay in the story (without them the widget keeps its own state: Vse različice).
const select = (name, description, table, keys, extra = {}) => ({
  name,
  description,
  type: { name: 'enum', value: keys },
  control: { type: 'select', labels: labelsOf(table, keys) },
  options: keys,
  ...extra,
});
const FILTER_CONTROLS = { arg: 'panel', truthy: true };

const argTypes = {
  state: select('Stanje', 'Figma: State. Izbira pokaže vsebino te različice (izbrani filtri, odprte skupine).', STATES, STATE_KEYS),
  viewport: select(
    'Postavitev',
    'Figma: Viewport. Širina okvira; gradnik postavitev izbere po svoji širini (namizna od 360 px, mobilna ima gumb in število izbranih v naslovu).',
    VIEWPORTS,
    VIEWPORT_KEYS,
  ),
  selected: {
    name: 'Izbrani filtri',
    description: 'Lastnost `selected`; klik na možnost, na izbrani filter ali »Počisti vse« jo spremeni.',
    type: { name: 'array', value: { name: 'string' } },
    control: { type: 'inline-check', labels: Object.fromEntries(OPTIONS.map((option) => [option.value, option.label])) },
    options: OPTIONS.map((option) => option.value),
    if: FILTER_CONTROLS,
  },
  openGroups: {
    name: 'Odprte skupine',
    description: 'Lastnost `openGroups`; klik na naslov skupine jo odpre ali zapre.',
    type: { name: 'array', value: { name: 'string' } },
    control: { type: 'inline-check', labels: Object.fromEntries(GROUPS.map((group) => [group.id, group.title])) },
    options: ALL_GROUPS,
    if: FILTER_CONTROLS,
  },
  sort: {
    name: 'Razvrščanje',
    description: 'Lastnost `sort` (izbira v izbirniku jo spremeni).',
    type: { name: 'enum', value: SORT_OPTIONS.map((option) => option.value) },
    control: { type: 'select', labels: Object.fromEntries(SORT_OPTIONS.map((option) => [option.value, option.label])) },
    options: SORT_OPTIONS.map((option) => option.value),
    if: FILTER_CONTROLS,
  },
  resultCount: {
    name: 'Število rezultatov',
    description: 'Lastnost `resultCount`: »128 rezultatov« in besedilo gumba mobilne postavitve ob izbiri.',
    type: { name: 'number' },
    control: { type: 'number', min: 0 },
    if: FILTER_CONTROLS,
  },
  // whether the state shows the filters (not a message): hides the controls above in Loading, Empty
  // and Error, where they change nothing
  panel: { type: { name: 'boolean' }, control: false, table: { disable: true } },
};

export default {
  title: 'Gradniki/Filtri in sortiranje',
  parameters: {
    docs: {
      description: {
        component: [
          `Filtri in razvrščanje seznama rezultatov. Figma: [FINAL / Filters and sorting / Responsive](${FIGMA_URL}) (in deli Sort select, Checkbox / Filters, Filter option, Button / Filters).`,
          '',
          '- Okvir je območje (`<section>`), poimenuje ga naslov. Razvrščanje je nativen `<select>` z oznako; vsaka skupina je razkritje (gumb v naslovu z `aria-expanded`), možnosti so prava potrditvena polja z oznako (klik na besedilo, preslednica).',
          '- Izbrani filtri so nad skupinami kot gumbi, ki filter odstranijo; »Počisti vse« odstrani vse.',
          '- Stanja Nalaganje in Ni filtrov sta najavljena kot status, Napaka kot opozorilo (`role="status"` / `role="alert"`) z gumbom Poskusi znova.',
          '- Gradnik zapolni širino stolpca in postavitev izbere po svoji širini: od 360 px je namizna (filtri veljajo takoj), ožja je mobilna (število izbranih v naslovu in gumb »Uporabi filtre« / »Prikaži 128 rezultatov«).',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Filters',
      css: filtersCss,
      defaults: filtersDefaults,
    },
  },
};

// ---- Vse različice: the 14 variants of the set, in Figma's order.
export const Variants = {
  name: 'Vse različice',
  parameters: { controls: { disable: true } },
  render: () =>
    h(
      Showcase,
      null,
      ...VIEWPORT_KEYS.flatMap((viewportKey) =>
        STATE_KEYS.map((stateKey) => {
          const viewport = VIEWPORTS[viewportKey];
          const state = STATES[stateKey];
          const props = propsOf(stateKey);
          const variant = `${viewport.figma}, ${state.figma}`;
          // without the controlled props the widget keeps its own selection and open groups
          const { selected, openGroups, ...own } = props;
          const widget = { ...own, defaultSelected: selected, defaultOpenGroups: openGroups };
          return h(
            ShowcaseItem,
            { key: variant, label: `${viewport.label}, ${state.label}`, variant },
            h(StoryFrame, { width: viewport.px, props: shownProps(widget) }, h(Filters, widget)),
          );
        }),
      ),
    ),
};

// ---- Privzeto: the Figma properties as controls; clicks write back to them.
export const Default = {
  name: 'Privzeto',
  argTypes,
  args: {
    state: 'default',
    viewport: 'desktop',
    selected: STATES.default.selected,
    openGroups: STATES.default.open,
    sort: SORT_OPTIONS[0].value,
    resultCount: RESULT_COUNT,
    panel: true,
  },
  render: ({ state, viewport, ...args }) => {
    const [, updateArgs] = useArgs();
    // On the first render and when the state changes, a selection / open groups that are a
    // variant's content become the content of the new variant; a choice made by hand stays.
    const shown = useRef(null);
    const s = STATES[state];
    let { selected = [], openGroups = [] } = args;
    if (shown.current !== state && !MESSAGE_STATES.has(state)) {
      if (isVariantContent(selected, 'selected')) selected = s.selected;
      if (isVariantContent(openGroups, 'open')) openGroups = s.open;
    }
    const panel = !MESSAGE_STATES.has(state);
    useEffect(() => {
      if (shown.current === state) return;
      shown.current = state;
      const next = {};
      if (panel && !same(selected, args.selected ?? [])) next.selected = selected;
      if (panel && !same(openGroups, args.openGroups ?? [])) next.openGroups = openGroups;
      if (panel !== args.panel) next.panel = panel;
      if (Object.keys(next).length) updateArgs(next);
    });
    const props = propsOf(state, { selected, open: openGroups, sort: args.sort, resultCount: args.resultCount });
    return h(
      StoryFrame,
      { width: VIEWPORTS[viewport].px, props: shownProps(props) },
      h(Filters, {
        ...props,
        sort: args.sort,
        onSelectedChange: (next) => updateArgs({ selected: next }),
        onOpenGroupsChange: (next) => updateArgs({ openGroups: next }),
        onSortChange: (next) => updateArgs({ sort: next }),
      }),
    );
  },
};
