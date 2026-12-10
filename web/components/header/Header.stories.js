import React from 'react';
import { useArgs, useState } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import buttonCss from '../button/button.css?raw';
import searchCss from '../search/search.css?raw';
import { Header, headerDefaults } from './Header';
import headerCss from './header.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-6666';

// The Figma component sets of the page, in Figma's order. "mobile" is the same header in a
// 375 px frame (the header picks the mobile layout by its own width).
const VIEWS = {
  inline: { label: 'V vrstici', figma: 'Desktop / Inline', layout: 'inline', px: 1440 },
  dropdown: { label: 'S podmeniji', figma: 'Desktop / Dropdown', layout: 'dropdown', px: 1440 },
  compact: { label: 'Strnjena (meni za gumbom)', figma: 'Desktop / Compact', layout: 'compact', px: 1440 },
  mobile: { label: 'Mobilna (375 px)', figma: 'Mobile', layout: 'inline', px: 375 },
  twoRows: { label: 'V dveh vrsticah', figma: 'Desktop / Two rows', layout: 'two-rows', px: 1440 },
};
const VIEW_KEYS = Object.keys(VIEWS);

const THEMES = {
  light: { label: 'Svetla', figma: 'Light' },
  blue: { label: 'Modra', figma: 'Blue' },
};
const THEME_KEYS = Object.keys(THEMES);

// Figma State per set (Two rows has none in Figma: its submenu opens as the Dropdown one).
const STATES = {
  dropdown: {
    closed: { label: 'Zaprto', figma: 'Closed' },
    open: { label: 'Odprt podmeni', figma: 'Open' },
    active: { label: 'Odprt podmeni, trenutna stran', figma: 'Active' },
  },
  compact: {
    closed: { label: 'Zaprto', figma: 'Closed' },
    open: { label: 'Odprt meni', figma: 'Open' },
  },
  mobile: {
    closed: { label: 'Zaprto', figma: 'Closed' },
    open: { label: 'Odprt meni', figma: 'Open' },
    submenu: { label: 'Odprt podmeni', figma: 'Submenu' },
  },
  twoRows: {
    closed: { label: 'Zaprto', figma: null },
    open: { label: 'Odprt podmeni', figma: null },
  },
};
const STATE_ARG = { dropdown: 'dropdownState', compact: 'compactState', mobile: 'mobileState', twoRows: 'twoRowsState' };

const labelsOf = (table) => Object.fromEntries(Object.entries(table).map(([key, value]) => [key, value.label]));

// The content of the Figma variants.
const pages = (count, label) => Array.from({ length: count }, (_, i) => ({ label: `${label}${label === 'Lorem ipsum' ? '' : ` ${i + 1}`}`, href: `#stran-${i + 1}` }));
const titles = (count, children) =>
  Array.from({ length: count }, (_, i) => ({ label: `Naslov ${i + 1}`, href: `#naslov-${i + 1}`, ...(children ? { children: children() } : {}) }));
const itemsOf = (view, state, openIndex = 0) => {
  if (view === 'inline') return titles(5);
  if (view === 'compact') return titles(6, () => pages(6, 'Podstran'));
  if (view === 'mobile') return titles(5, () => pages(6, 'Podstran'));
  if (view === 'twoRows') return titles(10, () => pages(3, 'Lorem ipsum'));
  const items = titles(5, () => pages(3, 'Lorem ipsum'));
  // Figma State=Active: the second page of the open submenu is the current one
  if (state === 'active') items[openIndex].children[1].active = true;
  return items;
};

// The header's props for a view, a theme and a state of the view.
const propsOf = (view, theme, state, actionLabel, openIndex = 0) => {
  const props = {
    layout: VIEWS[view].layout,
    theme,
    items: itemsOf(view, state, openIndex),
    actionLabel,
    actionHref: '#gumb',
    loginHref: '#prijava',
    searchHref: '#iskanje',
    helpHref: '#pomoc',
    homeHref: '#domov',
  };
  if (view === 'compact') props.menuOpen = state === 'open';
  else if (view === 'mobile') {
    props.menuOpen = state !== 'closed';
    props.openItem = state === 'submenu' ? openIndex : null;
  } else if (view !== 'inline') props.openItem = state === 'open' || state === 'active' ? openIndex : null;
  return props;
};

// Props as the React tab of Koda shows them: no default values.
const shownProps = (props) =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key, value]) => value !== undefined && value !== null && value !== false && !(key in headerDefaults && headerDefaults[key] === value),
    ),
  );

const figmaName = (view, theme, state) => {
  if (view === 'twoRows') return `Desktop / Two rows / Navigation=${theme === 'light' ? 'White' : 'Blue'}`;
  const themeName = `Theme=${THEMES[theme].figma}`;
  return `${VIEWS[view].figma} / ${state ? `${themeName}, State=${STATES[view][state].figma}` : themeName}`;
};

export default {
  title: 'Gradniki/Glava',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: [
          `Glava strani. Figma: [Glava](${FIGMA_URL}) (FINAL / Header / Desktop / Inline, Dropdown, Compact, Two rows; Mobile; Menu item).`,
          '',
          '- Postavitev namizne glave izbere `layout`; pod širino, ki jo postavitev potrebuje (V vrstici in S podmeniji 1280 px, Strnjena 960 px, V dveh vrsticah 768 px širine glave), je glava mobilna: logotipa, gumb menija in meni pod vrstico.',
          '- Postavka navigacije z otroki je gumb, ki odpre podmeni (`aria-expanded`, `aria-controls`); gumb menija odpre meni (Strnjena, mobilna). Tipka Escape zapre podmeni, nato meni, in vrne fokus na gumb; klik zunaj zapre namizni podmeni.',
          '- Odprt meni je del glave: stran pod njo se pomakne, nič ni prekrito. Mobilni meni zapolni okno pod vrstico.',
          '- Trenutna stran ima `aria-current="page"` (`active` na postavki). Navigacija je `<nav>` z imenom (`navLabel`).',
          '- Glavni gumb je Gumb (Primary), iskalnik v mobilnem meniju je Iskalnik (Compact). Logotipa, prijava SI-PASS in ikone so izvirne grafike iz Figme.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Header',
      css: [buttonCss, searchCss, headerCss],
      defaults: headerDefaults,
    },
  },
};

const variantsOf = (view) =>
  view === 'twoRows'
    ? THEME_KEYS.map((theme) => [theme, 'closed', null])
    : view === 'inline'
      ? THEME_KEYS.map((theme) => [theme, null, null])
      : Object.keys(STATES[view]).flatMap((state) => THEME_KEYS.map((theme) => [theme, state, state]));

export const Variants = {
  name: 'Vse različice',
  parameters: { controls: { disable: true } },
  render: () =>
    h(
      Showcase,
      null,
      ...VIEW_KEYS.flatMap((view) =>
        variantsOf(view).map(([theme, state, figmaState]) => {
          // the header keeps its own state here (defaultOpenItem / defaultMenuOpen): every variant is live
          const { openItem, menuOpen, ...rest } = propsOf(view, theme, state, 'Primer gumba');
          const props = { ...rest, ...(openItem != null ? { defaultOpenItem: openItem } : {}), ...(menuOpen ? { defaultMenuOpen: true } : {}) };
          const variant = figmaName(view, theme, figmaState);
          const label = [VIEWS[view].label, THEMES[theme].label, figmaState && STATES[view][figmaState].label].filter(Boolean).join(', ');
          return h(ShowcaseItem, { key: variant, label, variant }, h(StoryFrame, { width: VIEWS[view].px, props: shownProps(props) }, h(Header, props)));
        }),
      ),
    ),
};

const stateArgType = (view) => ({
  name: 'Stanje',
  description:
    view === 'twoRows'
      ? 'Figma ne riše odprtega podmenija te postavitve: odpre se podmeni postavitve S podmeniji. Klik na postavko preklopi stanje.'
      : 'Figma: State. Klik na postavko ali gumb menija preklopi stanje.',
  type: { name: 'enum', value: Object.keys(STATES[view]) },
  control: { type: 'inline-radio', labels: labelsOf(STATES[view]) },
  options: Object.keys(STATES[view]),
  if: { arg: 'view', eq: view },
});

export const Default = {
  name: 'Privzeto',
  argTypes: {
    view: {
      name: 'Postavitev',
      description: 'Figma component set (FINAL / Header / …). Mobilna je ista glava v okviru 375 px: postavitev izbere po svoji širini.',
      type: { name: 'enum', value: VIEW_KEYS },
      control: { type: 'select', labels: labelsOf(VIEWS) },
      options: VIEW_KEYS,
    },
    theme: {
      name: 'Tema',
      description: 'Figma: Theme (V dveh vrsticah: Navigation White / Blue, barva navigacijskega pasu).',
      type: { name: 'enum', value: THEME_KEYS },
      control: { type: 'inline-radio', labels: labelsOf(THEMES) },
      options: THEME_KEYS,
    },
    dropdownState: stateArgType('dropdown'),
    compactState: stateArgType('compact'),
    mobileState: stateArgType('mobile'),
    twoRowsState: stateArgType('twoRows'),
    actionLabel: {
      name: 'Glavni gumb',
      description: 'Besedilo gumba (`actionLabel`). Strnjena postavitev ga nima; v mobilni je v meniju.',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'view', neq: 'compact' },
    },
  },
  args: {
    view: 'inline',
    theme: 'light',
    dropdownState: 'closed',
    compactState: 'closed',
    mobileState: 'closed',
    twoRowsState: 'closed',
    actionLabel: 'Primer gumba',
  },
  render: ({ view, theme, actionLabel, ...args }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // A control hidden in this view (if) is left out by Storybook: its default applies.
    const stateArg = STATE_ARG[view];
    const state = stateArg ? (args[stateArg] ?? initialArgs[stateArg]) : null;
    // "Stanje" opens the first item (Figma); a click on another item opens that one
    const [openIndex, setOpenIndex] = useState(0);
    const props = propsOf(view, theme, state, actionLabel ?? initialArgs.actionLabel, openIndex);
    // a click in the header writes the new state back to "Stanje"
    const write = (next) => stateArg && updateArgs({ [stateArg]: next });
    const onOpenItemChange = (index) => {
      setOpenIndex(index ?? 0);
      if (view === 'mobile') write(index === null ? 'open' : 'submenu');
      else write(index === null ? 'closed' : state === 'active' ? 'active' : 'open');
    };
    const onMenuOpenChange = (isOpen) => write(isOpen ? 'open' : 'closed');
    // 24 px around the header, as the page of the standalone check has (tools/web-figma): one edge
    // pixel of the SI-PASS image is anti-aliased differently at other places of the page
    return h(
      'div',
      { style: { padding: 24 } },
      h(StoryFrame, { width: VIEWS[view].px, props: shownProps(props) }, h(Header, { ...props, onOpenItemChange, onMenuOpenChange })),
    );
  },
};
