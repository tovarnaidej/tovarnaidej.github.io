import React, { useLayoutEffect, useRef as useReactRef } from 'react';
import { useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Breadcrumbs, breadcrumbsDefaults } from './Breadcrumbs';
import breadcrumbsCss from './breadcrumbs.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5054-2664';

// The trail of the Figma variants.
const HOME = 'Domov';
const PARENT = 'Storitve';
const CURRENT = 'Otroški dodatek';
const itemsOf = (home, parent, current) => [
  { id: 'domov', label: home, href: '#domov' },
  { id: 'storitve', label: parent, href: '#storitve' },
  { id: 'trenutna', label: current },
];

// The Figma property State, in Figma's order. Hover and Focused are the parent link's own states
// (forced in Storybook on that link only, see ForceOnParent); Disabled is a prop.
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', force: 'hover' },
  focused: { label: 'Fokus', figma: 'State=Focused', force: 'focus' },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', props: { disabled: true } },
};
const STATE_KEYS = Object.keys(STATES);

// The Figma property Viewport: the width of the column the widget is in. The widget picks its
// layout by its own width (Desktop from 560 px, a container query); 720 and 390 are the desktop and
// mobile form columns of the Figma file.
const VIEWPORTS = {
  desktop: { label: 'Namizje (720 px)', figma: 'Viewport=Desktop', px: 720 },
  mobile: { label: 'Mobilno (390 px)', figma: 'Viewport=Mobile', px: 390 },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

// Storybook only: Figma shows Hover and Focused on one link, the parent level ("Storitve",
// "‹ Nazaj"). StoryFrame's force would put the state on every link of the trail, so the forcing
// attribute (data-force, .storybook-web/vite-web-css.js) goes on the parent's list item instead.
// The Koda tab leaves data-* attributes out.
function ForceOnParent({ force, children }) {
  const ref = useReactRef(null);
  useLayoutEffect(() => {
    const items = ref.current ? [...ref.current.querySelectorAll('.ms-breadcrumbs__item')] : [];
    items.forEach((item, index) => {
      if (force && index === items.length - 2) item.setAttribute('data-force', force);
      else item.removeAttribute('data-force');
    });
  });
  return h('div', { ref }, children);
}

function Example({ state, viewport, props }) {
  const shown = { ...props, ...STATES[state].props };
  return h(
    ForceOnParent,
    { force: STATES[state].force },
    h(StoryFrame, { width: VIEWPORTS[viewport].px, props: shown }, h(Breadcrumbs, shown)),
  );
}

export default {
  title: 'Gradniki/Drobtinice',
  parameters: {
    docs: {
      description: {
        component: [
          `Mesto strani v strukturi spletišča in povezave na nadrejene ravni. Figma: [FINAL / Navigation / Breadcrumbs](${FIGMA_URL}).`,
          '',
          '- Navigacija (`<nav>` z dostopnim imenom) z urejenim seznamom ravni; ločila so skrita bralnikom zaslona.',
          '- Zadnja raven je trenutna stran: ni povezava, označena je z `aria-current="page"`.',
          '- Gradnik postavitev izbere po svoji širini: od 560 px pokaže celotno pot, ožji samo povezavo »‹ Nazaj« na nadrejeno raven in trenutno stran.',
          '- Fokus s tipkovnico obkroži povezavo; obroba je del postavitve, kot v Figmi.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Breadcrumbs',
      css: breadcrumbsCss,
      defaults: breadcrumbsDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. Lebdenje in Fokus sta stanji povezave na nadrejeno raven; Onemogočeno je lastnost `disabled`.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    viewport: {
      name: 'Postavitev',
      description: 'Figma: Viewport. Širina stolpca; gradnik postavitev izbere po svoji širini (celotna pot od 560 px).',
      type: { name: 'enum', value: VIEWPORT_KEYS },
      control: { type: 'select', labels: labelsOf(VIEWPORTS, VIEWPORT_KEYS) },
      options: VIEWPORT_KEYS,
    },
    home: {
      name: 'Začetna stran',
      description: 'Oznaka prve ravni (`items[0].label`); v ozki postavitvi ni prikazana.',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'viewport', eq: 'desktop' },
    },
    parent: {
      name: 'Nadrejena raven',
      description: 'Oznaka predzadnje ravni (`items[1].label`); v ozki postavitvi je povezava »‹ Nazaj«.',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'viewport', eq: 'desktop' },
    },
    current: {
      name: 'Trenutna stran',
      description: 'Oznaka zadnje ravni (`items[2].label`), `aria-current="page"`.',
      type: { name: 'string' },
      control: 'text',
    },
    backLabel: {
      name: 'Besedilo povezave nazaj',
      description: 'Povezava na nadrejeno raven v ozki postavitvi (»‹ Nazaj«).',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'viewport', eq: 'mobile' },
    },
    label: {
      name: 'Dostopno ime',
      description: 'Ime navigacije za bralnike zaslona (`aria-label`); videz ostane enak.',
      type: { name: 'string' },
      control: 'text',
    },
  },
};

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
          const variant = `${viewport.figma}, ${state.figma}`;
          return h(
            ShowcaseItem,
            { key: variant, label: `${viewport.label}, ${state.label}`, variant },
            h(Example, { state: stateKey, viewport: viewportKey, props: { items: itemsOf(HOME, PARENT, CURRENT) } }),
          );
        }),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'default',
    viewport: 'desktop',
    home: HOME,
    parent: PARENT,
    current: CURRENT,
    backLabel: breadcrumbsDefaults.backLabel,
    label: breadcrumbsDefaults.label,
  },
  render: ({ state, viewport, current, label, ...args }, { initialArgs }) => {
    // A control hidden by "Postavitev" is left out of the args by Storybook: the story keeps its
    // last value, so the markup (and the other layout) still has it.
    const kept = useRef({ home: initialArgs.home, parent: initialArgs.parent, backLabel: initialArgs.backLabel });
    for (const key of Object.keys(kept.current)) if (args[key] !== undefined) kept.current[key] = args[key];
    const { home, parent, backLabel } = kept.current;
    const props = { items: itemsOf(home, parent, current), label, backLabel };
    return h(Example, { state, viewport, props });
  },
};
