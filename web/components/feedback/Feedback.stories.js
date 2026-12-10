import React from 'react';
import { useArgs, useRef } from 'storybook/preview-api';

import { useControlled } from '../../../stories/use-controlled';
import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { FEEDBACK_TEXTS, Feedback, feedbackDefaults } from './Feedback';
import feedbackCss from './feedback.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5272-3423';

// The Figma property State, in Figma's order, and the state after sending (not in Figma). `px`: the
// width of the Figma variant (Sent: as Prompt, whose layout it has).
const STATES = {
  prompt: { label: 'Vprašanje', figma: 'State=Prompt', px: 1440 },
  form: { label: 'Obrazec', figma: 'State=Form', px: 920 },
  sent: { label: 'Poslano (ni v Figmi)', figma: 'State=Sent', px: 1440 },
};
const STATE_KEYS = Object.keys(STATES);

// The width of the frame: the widget picks its layout by its own width (Prompt in one row from 616 px).
const WIDTHS = {
  figma: { label: 'Kot v Figmi (1440 / 920 px)' },
  narrow: { label: 'Ozko (600 px)', px: 600 },
  mobile: { label: 'Mobilno (343 px)', px: 343 },
};
const WIDTH_KEYS = Object.keys(WIDTHS);

// The heading level: a word in the control (a number from the URL is no longer one of the options).
const LEVELS = { h2: 2, h3: 3, h4: 4, h5: 5, h6: 6 };
const LEVEL_KEYS = Object.keys(LEVELS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

// The text controls: the state each one is seen in.
const TEXT_ARGS = {
  question: { state: 'prompt', name: 'Vprašanje' },
  hint: { state: 'prompt', name: 'Pojasnilo' },
  yes: { state: 'prompt', name: 'Gumb Da' },
  no: { state: 'prompt', name: 'Gumb Ne' },
  formTitle: { state: 'form', name: 'Naslov obrazca' },
  formDescription: { state: 'form', name: 'Opis obrazca' },
  fieldLabel: { state: 'form', name: 'Oznaka polja' },
  placeholder: { state: 'form', name: 'Namig' },
  countUnit: { state: 'form', name: 'Enota števca' },
  reply: { state: 'form', name: 'Besedilo potrditve' },
  cancel: { state: 'form', name: 'Gumb Prekliči' },
  submit: { state: 'form', name: 'Gumb Pošlji' },
  sentTitle: { state: 'sent', name: 'Naslov zahvale' },
  sentDescription: { state: 'sent', name: 'Besedilo zahvale' },
};

// the arg of a text: `<key>Label` (the text `reply` and the checkbox `reply` are two args)
const argOf = (key) => `${key}Label`;

// Props as the React tab of Koda shows them: no default values, no empty texts.
const shownProps = (props) =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key, value]) =>
        value !== undefined &&
        !(key in feedbackDefaults && feedbackDefaults[key] === value) &&
        !(key === 'texts' && !Object.keys(value).length),
    ),
  );

// The text and the checkbox follow their controls, and typing / a click writes back to them.
function ControlledFeedback({ text, reply, onText, onReply, ...props }) {
  const [currentText, setText] = useControlled(text, onText);
  const [currentReply, setReply] = useControlled(reply, onReply);
  return h(Feedback, {
    ...props,
    text: currentText,
    reply: currentReply,
    onTextChange: (value) => setText(value),
    onReplyChange: (value) => setReply(value),
  });
}

export default {
  title: 'Gradniki/Odziv uporabnika',
  parameters: {
    docs: {
      description: {
        component: [
          `Vprašanje »Je bila ta vsebina uporabna?« na koncu strani, kratek obrazec po odgovoru »Ne povsem« in zahvala po oddaji. Figma: [FINAL / Feedback / Page](${FIGMA_URL}).`,
          '',
          '- Gradnik je območje (`<section>`), ki ga poimenuje naslov trenutnega stanja; obrazec je pravi `<form>`.',
          '- »Da, bila je« in »Pošlji odziv« pokažeta zahvalo (Figma je nima), ki jo bralnik zaslona najavi (`role="status"`). »Ne povsem« odpre obrazec, »Prekliči« ga zapre.',
          '- Ob menjavi stanja gre fokus na naslov novega stanja.',
          '- Brez lastnosti `state` gradnik stanje vodi sam; s `state` ga vodi stran prek povratnih klicev (`onYes`, `onNo`, `onCancel`, `onSubmit({ text, reply })`).',
          '- Gumbi, polje in potrditveno polje so deli tega gradnika (v Figmi lokalne komponente, drugačne od Gumba in Večvrstičnega vnosnega polja).',
          '- Vprašanje je v eni vrstici z gumboma od 616 px širine gradnika; ožje so gumbi pod vprašanjem.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Feedback',
      css: feedbackCss,
      defaults: feedbackDefaults,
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
      ...STATE_KEYS.map((key) =>
        h(
          ShowcaseItem,
          { key, label: STATES[key].label, variant: STATES[key].figma },
          h(StoryFrame, { width: STATES[key].px, props: { defaultState: key } }, h(Feedback, { defaultState: key })),
        ),
      ),
      h(
        ShowcaseItem,
        {
          key: 'form-filled',
          label: 'Obrazec z vnosom in označeno izbiro',
          note: 'ni v Figmi',
          variant: 'State=Form (filled)',
        },
        h(
          StoryFrame,
          { width: STATES.form.px, props: { defaultState: 'form', defaultText: 'Manjka podatek o rokih.', defaultReply: true } },
          h(Feedback, { defaultState: 'form', defaultText: 'Manjka podatek o rokih.', defaultReply: true }),
        ),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  argTypes: {
    state: {
      name: 'Stanje',
      description:
        'Figma: State (Prompt, Form); Poslano ni v Figmi. Klik na gumb gradnika preklopi stanje (Da, bila je / Pošlji odziv → Poslano, Ne povsem → Obrazec, Prekliči → Vprašanje).',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'inline-radio', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    width: {
      name: 'Širina okvira',
      description: 'Gradnik postavitev izbere po svoji širini (vprašanje in gumba v eni vrstici od 616 px).',
      type: { name: 'enum', value: WIDTH_KEYS },
      control: { type: 'select', labels: labelsOf(WIDTHS, WIDTH_KEYS) },
      options: WIDTH_KEYS,
    },
    headingLevel: {
      name: 'Raven naslova',
      description: 'Element naslovov (h2 … h6); videz ostane enak.',
      type: { name: 'enum', value: LEVEL_KEYS },
      control: { type: 'select' },
      options: LEVEL_KEYS,
    },
    text: {
      name: 'Besedilo odziva',
      description: 'Vsebina polja; tipkanje v polje jo zapiše sem.',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'state', eq: 'form' },
    },
    reply: {
      name: 'Odgovor po e-pošti',
      description: 'Potrditveno polje (označeno ni v Figmi); klik nanj ga zapiše sem.',
      type: { name: 'boolean' },
      control: 'boolean',
      if: { arg: 'state', eq: 'form' },
    },
    maxLength: {
      name: 'Največ znakov',
      description: 'Atribut `maxlength` polja in števec pod njim.',
      type: { name: 'number' },
      control: { type: 'number', min: 1, step: 1 },
      if: { arg: 'state', eq: 'form' },
    },
    ...Object.fromEntries(
      Object.entries(TEXT_ARGS).map(([key, { state, name }]) => [
        argOf(key),
        {
          name,
          description: `\`texts.${key}\`; vidno v stanju ${STATES[state].label}.`,
          type: { name: 'string' },
          control: 'text',
          if: { arg: 'state', eq: state },
        },
      ]),
    ),
  },
  args: {
    state: 'prompt',
    width: 'figma',
    headingLevel: 'h2',
    text: '',
    reply: false,
    maxLength: feedbackDefaults.maxLength,
    ...Object.fromEntries(Object.keys(TEXT_ARGS).map((key) => [argOf(key), FEEDBACK_TEXTS[key]])),
  },
  render: ({ state, width, headingLevel, ...args }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // A control hidden in this state (if) is left out by Storybook: the story keeps the last value.
    const last = useRef({ ...initialArgs });
    Object.keys(args).forEach((key) => {
      if (args[key] !== undefined) last.current[key] = args[key];
    });
    const current = last.current;
    const texts = Object.fromEntries(
      Object.keys(TEXT_ARGS)
        .filter((key) => current[argOf(key)] !== FEEDBACK_TEXTS[key])
        .map((key) => [key, current[argOf(key)]]),
    );
    const props = {
      state,
      headingLevel: LEVELS[headingLevel],
      maxLength: current.maxLength,
      text: current.text,
      reply: current.reply,
      texts,
    };
    // a click on a button of the widget writes the next state back to "Stanje"; sending empties the form
    const go = (next) => () => updateArgs({ state: next });
    return h(
      StoryFrame,
      { width: WIDTHS[width].px ?? STATES[state].px, props: shownProps({ ...props, text: props.text || undefined, reply: props.reply || undefined }) },
      h(ControlledFeedback, {
        ...props,
        onText: (text) => updateArgs({ text }),
        onReply: (reply) => updateArgs({ reply }),
        onYes: go('sent'),
        onNo: go('form'),
        onCancel: go('prompt'),
        onSubmit: () => updateArgs({ state: 'sent', text: '', reply: false }),
      }),
    );
  },
};
