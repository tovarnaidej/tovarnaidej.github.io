import React from 'react';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Button, buttonDefaults } from './Button';
import buttonCss from './button.css?raw';

const h = React.createElement;

const FIGMA_FILE = 'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-';
const LABEL = 'Nadaljuj';

// The four Figma component sets, in Figma's order: the widget's hierarchy.
const HIERARCHIES = {
  primary: { label: 'Primarni', figma: 'FINAL / Button / Primary', node: '3604-9241' },
  secondary: { label: 'Sekundarni', figma: 'FINAL / Button / Secondary', node: '3604-9341' },
  outline: { label: 'Obrobljen', figma: 'FINAL / Button / Outline', node: '3604-9402' },
  text: { label: 'Besedilni', figma: 'FINAL / Button / Text', node: '3604-9463' },
};
const HIERARCHY_KEYS = Object.keys(HIERARCHIES);

// The Figma property Size.
const SIZES = {
  small: { label: 'Majhen (40 px)', figma: 'Size=Small' },
  medium: { label: 'Srednji (48 px)', figma: 'Size=Medium' },
  large: { label: 'Velik (56 px)', figma: 'Size=Large' },
};
const SIZE_KEYS = Object.keys(SIZES);

// The Figma property State, in Figma's order, and how the widget gets there: a forced
// pseudo-state (StoryFrame force) or a prop.
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', force: 'hover' },
  focus: { label: 'Fokus', figma: 'State=Focus', force: 'focus' },
  pressed: { label: 'Pritisnjen', figma: 'State=Pressed', force: 'active' },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', props: { disabled: true } },
};
const STATE_KEYS = Object.keys(STATES);

// Notes on variants where Figma is not what the widget does (FIGMA.md, Nedoslednosti).
const NOTE = {
  'primary/medium/disabled': 'v Figmi besedilo Medium 16 (širina 99), gradnik Bold 16 kot ostale variante',
  'text/pressed': 'v Figmi enako kot Privzeto',
};
const noteOf = (hierarchy, size, state) => NOTE[`${hierarchy}/${size}/${state}`] ?? NOTE[`${hierarchy}/${state}`];

// Full width: the mobile form of the page's examples (390 − 2 × 24).
const FULL_WIDTH_PX = 342;

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

/** data-variant of an item of "Vse različice": the Figma set and the variant name. */
const variantName = (hierarchy, size, state) =>
  `${HIERARCHIES[hierarchy].figma}: ${SIZES[size].figma}, ${STATES[state].figma}`;

export default {
  title: 'Gradniki/Gumb',
  parameters: {
    docs: {
      description: {
        component: [
          `Gumb za dejanje na strani ali v obrazcu. Figma: [Primary](${FIGMA_FILE}?node-id=3604-9241), [Secondary](${FIGMA_FILE}?node-id=3604-9341), [Outline](${FIGMA_FILE}?node-id=3604-9402), [Text](${FIGMA_FILE}?node-id=3604-9463).`,
          '',
          '- Štiri hierarhije: primarni gumb je na vsebinskem območju največ enkrat; sekundarni, obrobljeni in besedilni so za druga dejanja.',
          '- Tri velikosti (40, 48, 56 px visoko); širina se prilagodi besedilu, v mobilnih obrazcih lahko zapolni širino stolpca.',
          '- Fokus s tipkovnico je viden obroč okrog gumba.',
          '- Gumb je `<button>`; z `href` je povezava (`<a>`) z enakim videzom.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Button',
      css: buttonCss,
      defaults: buttonDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    hierarchy: {
      name: 'Hierarhija',
      description: 'Figma: component set FINAL / Button / Primary, Secondary, Outline, Text.',
      type: { name: 'enum', value: HIERARCHY_KEYS },
      control: { type: 'select', labels: labelsOf(HIERARCHIES, HIERARCHY_KEYS) },
      options: HIERARCHY_KEYS,
    },
    size: {
      name: 'Velikost',
      description: 'Figma: Size.',
      type: { name: 'enum', value: SIZE_KEYS },
      control: { type: 'select', labels: labelsOf(SIZES, SIZE_KEYS) },
      options: SIZE_KEYS,
    },
    state: {
      name: 'Stanje',
      description: 'Figma: State. Lebdenje, Fokus in Pritisnjen so stanja elementa (kazalec, tipkovnica, pritisk), Onemogočeno je `disabled`.',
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
    fullWidth: {
      name: 'Polna širina',
      description: 'Ni Figma lastnost: dokumentacija strani (»Fill container na mobilnih obrazcih«). Okvir je širok 342 px (mobilni obrazec 390).',
      type: { name: 'boolean' },
      control: 'boolean',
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
      ...HIERARCHY_KEYS.flatMap((hierarchy) =>
        SIZE_KEYS.flatMap((size) =>
          STATE_KEYS.map((state) => {
            const props = { hierarchy, size, ...STATES[state].props, children: LABEL };
            const variant = variantName(hierarchy, size, state);
            return h(
              ShowcaseItem,
              {
                key: variant,
                label: `${HIERARCHIES[hierarchy].label}, ${SIZES[size].label}, ${STATES[state].label}`,
                note: noteOf(hierarchy, size, state),
                variant,
              },
              h(StoryFrame, { force: STATES[state].force, props }, h(Button, props)),
            );
          }),
        ),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    hierarchy: 'primary',
    size: 'medium',
    state: 'default',
    children: LABEL,
    fullWidth: false,
  },
  render: ({ state, ...args }) => {
    const props = { ...args, ...STATES[state].props };
    return h(
      StoryFrame,
      { force: STATES[state].force, width: args.fullWidth ? FULL_WIDTH_PX : undefined, props },
      h(Button, props),
    );
  },
};
