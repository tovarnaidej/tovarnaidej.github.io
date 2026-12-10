import React from 'react';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Review, reviewDefaults } from './Review';
import reviewCss from './review.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-9089';
const HEADING = 'Pregled podatkov';

// The rows of the Figma variants; State=Missing differs in the third value.
const ROW_PERSON = { id: 'osebni-podatki', title: 'Osebni podatki', value: 'Ana Novak · ana@example.si', href: '#osebni-podatki' };
const ROW_ADDRESS = { id: 'naslov', title: 'Naslov', value: 'Dunajska cesta 1, 1000 Ljubljana', href: '#naslov' };
const ROW_DOCUMENTS = { id: 'dokumenti', title: 'Dokumenti', value: 'potrdilo.pdf · 1,8 MB', href: '#dokumenti' };

// The Figma property State, in Figma's order: the rows each variant shows.
const STATES = {
  complete: { label: 'Popolno', figma: 'State=Complete', rows: [ROW_PERSON, ROW_ADDRESS, ROW_DOCUMENTS] },
  missing: {
    label: 'Manjka podatek',
    figma: 'State=Missing',
    note: 'v Figmi brez obrobe kartice',
    rows: [ROW_PERSON, ROW_ADDRESS, { ...ROW_DOCUMENTS, value: 'Dokument manjka', missing: true }],
  },
};
const STATE_KEYS = Object.keys(STATES);

// The Figma property Layout: the width of the frame. The widget picks its layout by its own width
// (Desktop from 578 px, a container query), so the frame's width is what this control sets.
const LAYOUTS = {
  desktop: { label: 'Namizje (640 px)', figma: 'Layout=Desktop', px: 640 },
  mobile: { label: 'Mobilno (390 px)', figma: 'Layout=Mobile', px: 390 },
};
const LAYOUT_KEYS = Object.keys(LAYOUTS);

// The heading level as a word: Storybook reads a number in the URL as a number, which is then
// none of a select's options.
const LEVELS = { h2: 2, h3: 3, h4: 4 };
const LEVEL_KEYS = Object.keys(LEVELS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

export default {
  title: 'Gradniki/Pregled pred oddajo',
  parameters: {
    docs: {
      description: {
        component: [
          `Pregled vnesenih podatkov pred oddajo obrazca, z dejanjem za urejanje vsakega dela. Figma: [FINAL / Form / Review](${FIGMA_URL}).`,
          '',
          '- Vrstice so opisni seznam (`<dl>`): naslov, vnesena vrednost in dejanje »Uredi«, ki vodi na korak obrazca (povezava) ali ga odpre (gumb).',
          '- Dostopno ime dejanja pove, kaj ureja (»Uredi Osebni podatki«).',
          '- Manjkajoč podatek je zapisan z besedilom (»Dokument manjka«) in obarvan rdeče.',
          '- Kartica zapolni širino stolpca in postavitev izbere po svoji širini: od 578 px je namizna (dejanje desno ob podatkih), ožja je mobilna (dejanje pod podatki).',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Review',
      css: reviewCss,
      defaults: reviewDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. Izbira pokaže vrstice te različice; Manjka podatek: vrstica z `missing`.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    layout: {
      name: 'Postavitev',
      description: 'Figma: Layout. Širina okvira; gradnik postavitev izbere po svoji širini (namizna od 578 px).',
      type: { name: 'enum', value: LAYOUT_KEYS },
      control: { type: 'select', labels: labelsOf(LAYOUTS, LAYOUT_KEYS) },
      options: LAYOUT_KEYS,
    },
    heading: { name: 'Naslov', type: { name: 'string' }, control: 'text' },
    headingLevel: {
      name: 'Raven naslova',
      description: 'Element naslova (h2 … h4); videz ostane enak.',
      type: { name: 'enum', value: LEVEL_KEYS },
      control: { type: 'select' },
      options: LEVEL_KEYS,
    },
    actionLabel: {
      name: 'Oznaka dejanja',
      description: 'Besedilo dejanja v vsaki vrstici; dostopno ime mu doda naslov vrstice.',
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
      ...LAYOUT_KEYS.flatMap((layoutKey) =>
        STATE_KEYS.map((stateKey) => {
          const layout = LAYOUTS[layoutKey];
          const state = STATES[stateKey];
          const props = { heading: HEADING, rows: state.rows };
          const variant = `${layout.figma}, ${state.figma}`;
          return h(
            ShowcaseItem,
            { key: variant, label: `${layout.label}, ${state.label}`, note: state.note, variant },
            h(StoryFrame, { width: layout.px, props }, h(Review, props)),
          );
        }),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'complete',
    layout: 'desktop',
    heading: HEADING,
    headingLevel: 'h2',
    actionLabel: reviewDefaults.actionLabel,
  },
  render: ({ state, layout, headingLevel, ...args }) => {
    const props = { ...args, headingLevel: LEVELS[headingLevel], rows: STATES[state].rows };
    return h(StoryFrame, { width: LAYOUTS[layout].px, props }, h(Review, props));
  },
};
