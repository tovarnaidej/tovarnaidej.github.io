import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { useControlled } from '../../../stories/use-controlled';
import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { TextField, textFieldDefaults } from './TextField';
import textFieldCss from './text-field.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-8978';
const MESSAGE = 'Dodatno pojasnilo ali zahtevan format.';

// The Figma property State of "FINAL / Form / Text field", in Figma's order: what each variant
// shows (value, message) and how the widget gets there (props, or a forced pseudo-state).
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default', value: '', message: '' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', value: '', message: '', force: 'hover', note: 'v Figmi enako kot Privzeto' },
  focus: { label: 'Fokus', figma: 'State=Focus', value: 'V', message: '', force: 'focus' },
  filled: { label: 'Izpolnjeno', figma: 'State=Filled', value: 'Vnešen podatek', message: '' },
  valid: { label: 'Veljavno', figma: 'State=Valid', value: '', message: MESSAGE, props: { validation: 'valid' } },
  error: { label: 'Napaka', figma: 'State=Error', value: '', message: MESSAGE, props: { validation: 'error' } },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', value: '', message: MESSAGE, props: { disabled: true } },
};
const STATE_KEYS = Object.keys(STATES);
const labelsOf = (key) => Object.fromEntries(STATE_KEYS.map((state) => [state, STATES[state][key]]));
// the texts the variants show: a value or message that is one of these follows the state
const VARIANT_VALUES = new Set(STATE_KEYS.map((state) => STATES[state].value));
const VARIANT_MESSAGES = new Set(STATE_KEYS.map((state) => STATES[state].message));

// The widths the field has in Figma: the component set, and the two form examples of the page
// ("Sestavljeni primeri": the form is 720 / 390 wide with 24 px of padding). The keys are words:
// Storybook reads a number in the URL as a number, which is then none of a select's options.
const WIDTHS = {
  component: { px: 480, label: '480 px (gradnik v Figmi)' },
  desktop: { px: 672, label: '672 px (obrazec, namizje 720)' },
  mobile: { px: 342, label: '342 px (obrazec, mobilni 390)' },
};
const WIDTH_KEYS = Object.keys(WIDTHS);

// Props as the React tab of Koda shows them: no empty texts.
const shownProps = (props) =>
  Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined && value !== ''));

// The input and the "Vrednost" control share one value (stories/use-controlled.js); without
// onValue (Vse različice) the field keeps what is typed into it.
function Field({ value, onValue, ...props }) {
  const [current, setCurrent] = useControlled(value ?? '', onValue);
  return h(TextField, { ...props, value: current, onChange: (event) => setCurrent(event.target.value) });
}

export default {
  title: 'Gradniki/Vnosno polje',
  parameters: {
    docs: {
      description: {
        component: [
          `Enovrstično vnosno polje z oznako in sporočilom. Figma: [FINAL / Form / Text field](${FIGMA_URL}).`,
          '',
          '- Oznaka je vedno vidna; obveznost je zapisana z besedo ali z zvezdico, ki je v obrazcu razložena.',
          '- Sporočilo pod poljem ostane na istem mestu; napaka je zapisana z besedilom in povezana s poljem (`aria-describedby`, `aria-invalid`).',
          '- Polje zapolni širino stolpca. Obrazec je širok največ 720 px; na mobilnih zaslonih polja zapolnijo širino.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'TextField',
      css: textFieldCss,
      defaults: textFieldDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. Izbira pokaže vsebino te različice (vrednost, sporočilo).',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: labelsOf('label') },
      options: STATE_KEYS,
    },
    label: { name: 'Oznaka', type: { name: 'string' }, control: 'text' },
    required: {
      name: 'Obvezno polje',
      description: 'Zvezdica ob oznaki in atribut required.',
      type: { name: 'boolean' },
      control: 'boolean',
    },
    placeholder: {
      name: 'Namig',
      description: 'Viden v praznem polju.',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'value', truthy: false },
    },
    value: { name: 'Vrednost', type: { name: 'string' }, control: 'text' },
    message: {
      name: 'Sporočilo',
      description: 'Pojasnilo, zahtevan format ali besedilo napake pod poljem.',
      type: { name: 'string' },
      control: 'text',
    },
    width: {
      name: 'Širina',
      description: 'Polje zapolni širino stolpca; na izbiro so širine iz Figme.',
      type: { name: 'enum', value: WIDTH_KEYS },
      control: { type: 'select', labels: Object.fromEntries(WIDTH_KEYS.map((key) => [key, WIDTHS[key].label])) },
      options: WIDTH_KEYS,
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
        const props = shownProps({
          label: 'Naziv polja',
          required: true,
          placeholder: 'Vnesite podatek',
          value: state.value,
          message: state.message,
          ...state.props,
        });
        return h(
          ShowcaseItem,
          { key, label: state.label, note: state.note, variant: state.figma },
          h(StoryFrame, { force: state.force, width: 480, props }, h(Field, props)),
        );
      }),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'default',
    label: 'Naziv polja',
    required: true,
    placeholder: 'Vnesite podatek',
    value: '',
    message: '',
    width: 'component',
  },
  render: ({ state, width, ...args }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // "Namig" is hidden while the field has a value (it would change nothing), and Storybook
    // then leaves the arg out: the field keeps the last one, so the markup still has it.
    const placeholder = useRef(initialArgs.placeholder);
    if (args.placeholder !== undefined) placeholder.current = args.placeholder;
    // The state whose Figma content is shown. On the first render and when "Stanje" changes, a
    // value / message that is a variant's text becomes the text of the new variant (Izpolnjeno:
    // "Vnešen podatek", Napaka: the message ...); a text typed by hand stays. The controls follow.
    const shown = useRef(null);
    let { value, message } = args;
    if (shown.current !== state) {
      if (VARIANT_VALUES.has(value ?? '')) value = STATES[state].value;
      if (VARIANT_MESSAGES.has(message ?? '')) message = STATES[state].message;
    }
    useEffect(() => {
      if (shown.current === state) return;
      shown.current = state;
      if (value !== args.value || message !== args.message) updateArgs({ value, message });
    });
    const props = { ...args, placeholder: placeholder.current, value, message, ...STATES[state].props };
    return h(
      StoryFrame,
      { force: STATES[state].force, width: WIDTHS[width].px, props: shownProps(props) },
      h(Field, { ...props, onValue: (next) => updateArgs({ value: next }) }),
    );
  },
};
