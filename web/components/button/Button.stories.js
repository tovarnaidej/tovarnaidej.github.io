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

// The surface the button stands on. The Gumbi sets are drawn on a light page; "blue" is the
// primary button as Figma overrides its instance in the header (Theme=Blue), the only look Figma
// has for a blue surface, drawn in Default only.
const THEMES = {
  light: { label: 'Svetla' },
  blue: { label: 'Modra (primarni gumb na modri podlagi)' },
};
const THEME_KEYS = Object.keys(THEMES);
const BLUE_SURFACE = 'var(--ms-color-action-primary)'; // the header's blue bar: Color/Action/Primary
const BLUE_LABEL = 'Primer gumba'; // the label of the instance in the header
const BLUE_VARIANT = 'Theme=Blue, State=Default';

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
          '- Na modri podlagi (`theme="blue"`, glava) je primarni gumb bel s temno oznako. Figma ga riše samo v stanju Privzeto (primerek v glavi, Theme=Blue): pod kazalcem in ob pritisku ostane enak, obroč fokusa je v barvi oznake. Ostale hierarhije modre teme nimajo.',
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
    theme: {
      name: 'Tema',
      description: 'Podlaga, na kateri stoji gumb. Modra: Figma, primerek primarnega gumba v glavi (Theme=Blue); samo primarni gumb.',
      type: { name: 'enum', value: THEME_KEYS },
      control: { type: 'select', labels: labelsOf(THEMES, THEME_KEYS) },
      options: THEME_KEYS,
      if: { arg: 'hierarchy', eq: 'primary' },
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
      // not a variant of the sets: the instance in the header, Theme=Blue
      h(
        ShowcaseItem,
        {
          key: BLUE_VARIANT,
          label: 'Primarni, Srednji (48 px), Privzeto, modra tema',
          note: 'Figma: primerek v glavi (Theme=Blue), samo stanje Privzeto',
          variant: BLUE_VARIANT,
        },
        h(
          StoryFrame,
          { surface: BLUE_SURFACE, props: { theme: 'blue', children: BLUE_LABEL } },
          h(Button, { theme: 'blue', children: BLUE_LABEL }),
        ),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    hierarchy: 'primary',
    size: 'medium',
    theme: 'light',
    state: 'default',
    children: LABEL,
    fullWidth: false,
  },
  render: ({ state, theme, ...args }) => {
    // "Tema" is hidden for the other hierarchies (Storybook then leaves the arg out)
    const blue = theme === 'blue' && args.hierarchy === 'primary';
    const props = { ...args, ...(blue ? { theme: 'blue' } : {}), ...STATES[state].props };
    return h(
      StoryFrame,
      { force: STATES[state].force, width: args.fullWidth ? FULL_WIDTH_PX : undefined, surface: blue ? BLUE_SURFACE : undefined, props },
      h(Button, props),
    );
  },
};
