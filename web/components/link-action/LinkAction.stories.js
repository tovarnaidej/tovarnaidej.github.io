import React from 'react';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { LinkAction, linkActionDefaults } from './LinkAction';
import linkActionCss from './link-action.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-9524';
const LABEL = 'Preberi več';

// Link targets. "Obiskana" links to the page it is on (an empty href: the document itself), which
// the browser has in its history: the link is :visited for real (a page cannot force :visited,
// and a script cannot read its colours). The other states link to a part of the page not visited.
const HREFS = { section: '#preberi-vec', visited: '' };
const hrefOf = (key) => HREFS[key];

// The Figma property State (Type=Link), in Figma's order, and how the widget gets there.
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default', target: 'section' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', target: 'section', force: 'hover' },
  focus: { label: 'Fokus', figma: 'State=Focus', target: 'section', force: 'focus' },
  pressed: { label: 'Pritisnjen', figma: 'State=Pressed', target: 'section', force: 'active' },
  visited: { label: 'Obiskana', figma: 'State=Visited', target: 'visited' },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', target: 'section', props: { disabled: true } },
};
const STATE_KEYS = Object.keys(STATES);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

export default {
  title: 'Gradniki/Povezava z dejanjem',
  parameters: {
    docs: {
      description: {
        component: [
          `Samostojna povezava, ki vodi na drugo stran ali del strani (»Preberi več«). Figma: [FINAL / Link / Action](${FIGMA_URL}).`,
          '',
          '- Ob lebdenju in pritisku je besedilo podčrtano; obiskana povezava ima temnejšo zeleno barvo.',
          '- Fokus s tipkovnico je viden obroč okrog povezave.',
          '- Onemogočena povezava nima cilja (`href`) in je ni mogoče izbrati.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'LinkAction',
      css: linkActionCss,
      defaults: linkActionDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State (Type=Link). Lebdenje, Fokus, Pritisnjen in Obiskana so stanja povezave, Onemogočeno je `disabled`. Obiskana: cilj je ta stran.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    children: {
      name: 'Besedilo',
      description: 'Figma: plast Label.',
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
      ...STATE_KEYS.map((state) => {
        const props = { href: hrefOf(STATES[state].target), ...STATES[state].props, children: LABEL };
        const variant = `Type=Link, ${STATES[state].figma}`;
        return h(
          ShowcaseItem,
          { key: variant, label: STATES[state].label, variant },
          h(StoryFrame, { force: STATES[state].force, props }, h(LinkAction, props)),
        );
      }),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'default',
    children: LABEL,
  },
  render: ({ state, ...args }) => {
    const props = { href: hrefOf(STATES[state].target), ...args, ...STATES[state].props };
    return h(StoryFrame, { force: STATES[state].force, props }, h(LinkAction, props));
  },
};
