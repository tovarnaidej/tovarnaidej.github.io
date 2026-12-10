import React from 'react';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { ServiceCard, serviceCardDefaults } from './ServiceCard';
import cardActionCss from '../card-action/card-action.css?raw';
import serviceCardCss from './service-card.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5054-2446';
// the width of the card in Figma; the card fills its column
const WIDTH = 360;

// The texts of the Figma variants (the same in all of them).
const CONTENT = {
  eyebrow: 'E-storitev',
  title: 'Prijava začasnega prebivališča',
  description: 'Elektronsko uredite prijavo začasnega prebivališča zase ali za drugo osebo.',
  href: '#prijava-zacasnega-prebivalisca',
};

// The Figma property State, in Figma's order: how the widget gets there (a state of the link the
// story forces, Storybook only, or a prop).
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', force: 'hover' },
  focused: { label: 'Fokus', figma: 'State=Focused', force: 'focus', note: 'fokus s tipkovnico' },
  active: { label: 'Pritisnjeno', figma: 'State=Active', force: 'active' },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', props: { disabled: true }, note: 'brez povezave' },
};
const STATE_KEYS = Object.keys(STATES);

// The heading level as a word: Storybook reads a number in the URL as a number, which is then
// none of a select's options.
const LEVELS = { h2: 2, h3: 3, h4: 4 };
const LEVEL_KEYS = Object.keys(LEVELS);

const LONG = {
  eyebrow: 'E-storitev',
  title: 'Vloga za izdajo potrdila o stalnem in začasnem prebivališču za otroke in druge družinske člane',
  description:
    'Elektronsko oddajte vlogo za izdajo potrdila o prebivališču zase, za mladoletne otroke ali za druge družinske člane, ki so vas za to pooblastili; potrdilo prejmete v varni elektronski predal.',
  href: '#vloga-za-potrdilo',
};

export default {
  title: 'Gradniki/Kartica storitve',
  parameters: {
    docs: {
      description: {
        component: [
          `Kartica za vstop v posamezno storitev ali postopek. Figma: [FINAL / Card / Service](${FIGMA_URL}).`,
          '',
          '- Celotna kartica je ena povezava: povezava naslova pokrije kartico, zato je dostopno ime kartice naslov. Akcija na dnu (»Odpri storitev«) ni druga povezava.',
          '- Fokus s tipkovnico je vedno viden (modra obroba 3 px okoli kartice).',
          '- Onemogočena kartica nima povezave.',
          '- Naslov je visok vsaj dve vrstici, opis tri (daljši se konča s tremi pikami), da so besedila v vrsti kartic poravnana. Kartica zapolni širino stolpca.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'ServiceCard',
      css: [cardActionCss, serviceCardCss],
      defaults: serviceCardDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. Lebdenje, Fokus in Pritisnjeno so stanja povezave (tu vsiljena); Onemogočeno: `disabled`.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: Object.fromEntries(STATE_KEYS.map((key) => [key, STATES[key].label])) },
      options: STATE_KEYS,
    },
    eyebrow: { name: 'Oznaka', description: 'Vrsta storitve nad naslovom.', type: { name: 'string' }, control: 'text' },
    title: { name: 'Naslov', description: 'Tudi dostopno ime povezave kartice.', type: { name: 'string' }, control: 'text' },
    description: { name: 'Opis', description: 'Največ tri vrstice.', type: { name: 'string' }, control: 'text' },
    actionLabel: { name: 'Besedilo akcije', type: { name: 'string' }, control: 'text' },
    headingLevel: {
      name: 'Raven naslova',
      description: 'Element naslova (h2 … h4); videz ostane enak.',
      type: { name: 'enum', value: LEVEL_KEYS },
      control: { type: 'select' },
      options: LEVEL_KEYS,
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
      ...STATE_KEYS.map((key) => {
        const state = STATES[key];
        const props = { ...CONTENT, ...state.props };
        return h(
          ShowcaseItem,
          { key, label: state.label, note: state.note, variant: state.figma },
          h(StoryFrame, { force: state.force, width: WIDTH, props }, h(ServiceCard, props)),
        );
      }),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'default',
    eyebrow: CONTENT.eyebrow,
    title: CONTENT.title,
    description: CONTENT.description,
    actionLabel: serviceCardDefaults.actionLabel,
    headingLevel: 'h3',
  },
  render: ({ state, headingLevel, ...args }) => {
    const props = { ...args, href: CONTENT.href, headingLevel: LEVELS[headingLevel], ...STATES[state].props };
    return h(StoryFrame, { force: STATES[state].force, width: WIDTH, props }, h(ServiceCard, props));
  },
};

export const LongTexts = {
  name: 'Dolga besedila',
  parameters: { controls: { disable: true } },
  render: () => h(StoryFrame, { width: WIDTH, props: LONG }, h(ServiceCard, LONG)),
};
