import React from 'react';
import { useArgs, useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Accordion, accordionDefaults } from './Accordion';
import accordionCss from './accordion.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5054-3305';

// The content of the Figma variants.
const QUESTION = 'Kako pričnem z uporabo storitve?';
const PARAGRAPH =
  'Pred začetkom preverite, ali je program, ki ga uporabljate, verificiran pri ZZZS. Seznam verificiranih programov je na voljo na spletni strani.';
const answerOf = (paragraph) =>
  h(
    React.Fragment,
    null,
    h('p', null, paragraph),
    h('a', { href: '#seznam-verificiranih-programov' }, 'Oglejte si seznam verificiranih programov'),
    h('strong', null, 'Za začetek uporabe:'),
    h(
      'ul',
      null,
      h('li', null, 'Prijavite se v portal SPOT.'),
      h('li', null, 'V meniju izberite »Vmesniki«.'),
      h('li', null, 'Prijavite digitalno potrdilo za izbrani modul.'),
    ),
  );
// The React tab of Koda shows props as JSON: an answer (JSX) is named, not written out.
const ANSWER_IN_CODE = '<JSX: odgovor, glej zavihek HTML>';

// The Figma property State, in Figma's order: how the widget gets there (open, disabled, or a
// pseudo-state StoryFrame forces).
const STATES = {
  collapsed: { label: 'Zaprto', figma: 'State=Collapsed' },
  hover: { label: 'Lebdenje (samo namizje)', figma: 'State=Hover', force: 'hover' },
  focused: { label: 'Fokus', figma: 'State=Focused', force: 'focus' },
  expanded: { label: 'Odprto', figma: 'State=Expanded', open: true },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', disabled: true },
};
const STATE_KEYS = Object.keys(STATES);

// The Figma property Viewport: the width of the frame. The widget picks its layout by its own
// width (Desktop from 480 px, a container query), so the frame's width is what this control sets.
const VIEWPORTS = {
  desktop: { label: 'Namizje (760 px)', figma: 'Viewport=Desktop', px: 760, states: STATE_KEYS },
  mobile: { label: 'Mobilno (357 px)', figma: 'Viewport=Mobile', px: 357, states: STATE_KEYS.filter((key) => key !== 'hover') },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);

// The heading level as a word: Storybook reads a number in the URL as a number, which is then
// none of a select's options.
const LEVELS = { h2: 2, h3: 3, h4: 4 };
const LEVEL_KEYS = Object.keys(LEVELS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

const ID = 'kako-pricnem';

// One item in the state of a Figma variant; `onOpen` writes a click back to the story's control.
function item(stateKey, question, paragraph) {
  const state = STATES[stateKey];
  return { id: ID, question, answer: answerOf(paragraph), ...(state.disabled ? { disabled: true } : {}) };
}
const codeItems = (items) => items.map((it) => ({ ...it, answer: ANSWER_IN_CODE }));

const argTypes = {
  state: {
    name: 'Stanje',
    description: 'Figma: State. Lebdenje in Fokus sta vsiljeni stanji gumba (Mobile nima Lebdenja); klik na vprašanje preklopi Zaprto / Odprto.',
    type: { name: 'enum', value: STATE_KEYS },
    control: { type: 'inline-radio', labels: labelsOf(STATES, STATE_KEYS) },
    options: STATE_KEYS,
  },
  viewport: {
    name: 'Postavitev',
    description: 'Figma: Viewport. Širina okvira; gradnik postavitev izbere po svoji širini (namizna od 480 px).',
    type: { name: 'enum', value: VIEWPORT_KEYS },
    control: { type: 'select', labels: labelsOf(VIEWPORTS, VIEWPORT_KEYS) },
    options: VIEWPORT_KEYS,
  },
  question: { name: 'Vprašanje', type: { name: 'string' }, control: 'text' },
  paragraph: {
    name: 'Odgovor (odstavek)',
    description: 'Prvi odstavek odgovora; viden v stanju Odprto.',
    type: { name: 'string' },
    control: 'text',
    if: { arg: 'state', eq: 'expanded' },
  },
  headingLevel: {
    name: 'Raven naslova',
    description: 'Element naslova vprašanja (h2 … h4); videz ostane enak.',
    type: { name: 'enum', value: LEVEL_KEYS },
    control: { type: 'select' },
    options: LEVEL_KEYS,
  },
};

export default {
  title: 'Gradniki/Harmonika',
  parameters: {
    docs: {
      // Storybook writes the dynamic source of a story by serialising the rendered element; the
      // answers are React elements in a prop, which ran the preview out of memory ("Target
      // crashed"). The code is in the Koda tab.
      source: { type: 'code' },
      description: {
        component: [
          `Pogosta vprašanja: vprašanje odpre odgovor, stran ostane pregledna. Figma: [FINAL / Accordion / FAQ](${FIGMA_URL}).`,
          '',
          '- Vprašanje je gumb v naslovu (`aria-expanded`, `aria-controls`); odgovor je območje, ki je zaprto skrito.',
          '- S tipkovnico: Tab do vprašanja, Enter ali preslednica ga odpre in zapre; fokus je viden kot obroba.',
          '- Privzeto je lahko odprtih več vprašanj hkrati (`multiple`).',
          '- Seznam zapolni širino stolpca in postavitev izbere po svoji širini: od 480 px je namizna, ožja mobilna.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Accordion',
      css: accordionCss,
      defaults: accordionDefaults,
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
        VIEWPORTS[viewportKey].states.map((stateKey) => {
          const viewport = VIEWPORTS[viewportKey];
          const state = STATES[stateKey];
          const items = [item(stateKey, QUESTION, PARAGRAPH)];
          const defaultOpen = state.open ? [ID] : undefined;
          const variant = `${viewport.figma}, ${state.figma}`;
          return h(
            ShowcaseItem,
            { key: variant, label: `${viewport.label}, ${state.label}`, variant },
            h(
              StoryFrame,
              { force: state.force, width: viewport.px, props: { items: codeItems(items), defaultOpen } },
              h(Accordion, { items, defaultOpen }),
            ),
          );
        }),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  argTypes,
  args: {
    state: 'collapsed',
    viewport: 'desktop',
    question: QUESTION,
    paragraph: PARAGRAPH,
    headingLevel: 'h3',
  },
  render: ({ state, viewport, question, paragraph, headingLevel }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // "Odgovor" is hidden while closed (it would change nothing) and Storybook then leaves the arg
    // out: the story keeps the last one.
    const lastParagraph = useRef(initialArgs.paragraph);
    if (paragraph !== undefined) lastParagraph.current = paragraph;
    const items = [item(state, question, lastParagraph.current)];
    const open = STATES[state].open ? [ID] : [];
    const props = { items, headingLevel: LEVELS[headingLevel], open };
    return h(
      StoryFrame,
      {
        force: STATES[state].force,
        width: VIEWPORTS[viewport].px,
        props: { items: codeItems(items), headingLevel: LEVELS[headingLevel], defaultOpen: open.length ? open : undefined },
      },
      // a click on the question writes the new state back to "Stanje"
      h(Accordion, { ...props, onOpenChange: (next) => updateArgs({ state: next.length ? 'expanded' : 'collapsed' }) }),
    );
  },
};

// Several questions: the items prop, "multiple" and the open items.
const LIST = [
  { id: ID, question: QUESTION, answer: answerOf(PARAGRAPH) },
  {
    id: 'kdo-lahko',
    question: 'Kdo lahko uporablja storitev?',
    answer: h('p', null, 'Storitev lahko uporabljajo izvajalci zdravstvene dejavnosti z veljavnim digitalnim potrdilom.'),
  },
  {
    id: 'kaj-potrebujem',
    question: 'Kaj potrebujem za prijavo?',
    answer: h('p', null, 'Za prijavo potrebujete kvalificirano digitalno potrdilo in dostop do portala SPOT.'),
  },
];
const LIST_IDS = LIST.map((it) => it.id);
const LIST_LABELS = Object.fromEntries(LIST.map((it) => [it.id, it.question]));

export const List = {
  name: 'Seznam vprašanj',
  argTypes: {
    multiple: {
      name: 'Več odprtih hkrati',
      description: 'Lastnost `multiple`; izklopljena: odprtje enega vprašanja zapre ostala.',
      type: { name: 'boolean' },
      control: 'boolean',
    },
    open: {
      name: 'Odprta vprašanja',
      description: 'Lastnost `open`; klik na vprašanje ga doda ali odstrani.',
      type: { name: 'array', value: { name: 'string' } },
      control: { type: 'inline-check', labels: LIST_LABELS },
      options: LIST_IDS,
    },
    viewport: argTypes.viewport,
  },
  args: { multiple: true, open: [ID, 'kdo-lahko'], viewport: 'desktop' },
  render: ({ multiple, open = [], viewport }) => {
    const [, updateArgs] = useArgs();
    // without "multiple" only one stays open: the first of the list
    const shown = multiple ? open : open.slice(0, 1);
    return h(
      StoryFrame,
      {
        width: VIEWPORTS[viewport].px,
        props: { items: codeItems(LIST), multiple, defaultOpen: shown.length ? shown : undefined },
      },
      h(Accordion, { items: LIST, multiple, open: shown, onOpenChange: (next) => updateArgs({ open: next }) }),
    );
  },
};
