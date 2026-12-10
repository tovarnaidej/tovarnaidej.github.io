import React from 'react';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { DownloadButton, downloadButtonDefaults } from './DownloadButton';
import downloadButtonCss from './download-button.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-9543';
const LABEL = 'Prenesi';

// The Figma property Size.
const SIZES = {
  small: { label: 'Majhen (40 px)', figma: 'Size=Small' },
  medium: { label: 'Srednji (48 px)', figma: 'Size=Medium' },
  large: { label: 'Velik (56 px)', figma: 'Size=Large' },
};
const SIZE_KEYS = Object.keys(SIZES);

// The Figma property State, in Figma's order, and how the widget gets there.
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', force: 'hover' },
  focus: { label: 'Fokus', figma: 'State=Focus', force: 'focus' },
  pressed: { label: 'Pritisnjen', figma: 'State=Pressed', force: 'active' },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', props: { disabled: true } },
};
const STATE_KEYS = Object.keys(STATES);

// Full width: the mobile form of the page's examples (390 − 2 × 24).
const FULL_WIDTH_PX = 342;

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

export default {
  title: 'Gradniki/Gumb za prenos',
  parameters: {
    docs: {
      description: {
        component: [
          `Gumb, ki sproži prenos datoteke. Figma: [FINAL / Button / Download](${FIGMA_URL}).`,
          '',
          '- Ikona prenosa in besedilo; prenos ima zato večjo površino kot povezava.',
          '- Z `href` je povezava do datoteke (`<a>`, atribut `download` se prenese); brez nje je `<button>`.',
          '- Tri velikosti (40, 48, 56 px visoko); širina se prilagodi vsebini ali zapolni stolpec.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'DownloadButton',
      css: downloadButtonCss,
      defaults: downloadButtonDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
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
      description: 'Ni Figma lastnost (kot pri Gumbu): okvir je širok 342 px (mobilni obrazec 390).',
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
      ...SIZE_KEYS.flatMap((size) =>
        STATE_KEYS.map((state) => {
          const props = { size, ...STATES[state].props, children: LABEL };
          const variant = `${SIZES[size].figma}, ${STATES[state].figma}`;
          return h(
            ShowcaseItem,
            { key: variant, label: `${SIZES[size].label}, ${STATES[state].label}`, variant },
            h(StoryFrame, { force: STATES[state].force, props }, h(DownloadButton, props)),
          );
        }),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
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
      h(DownloadButton, props),
    );
  },
};
