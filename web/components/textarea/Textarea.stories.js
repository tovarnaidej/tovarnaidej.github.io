import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { useControlled } from '../../../stories/use-controlled';
import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Textarea, textareaDefaults } from './Textarea';
import textareaCss from './textarea.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-9037';
const MESSAGE = 'Največ 500 znakov.';

// The Figma property State of "FINAL / Form / Textarea", in Figma's order: the value each variant
// shows and how the widget gets there (props, or a forced pseudo-state). Every variant has the
// same message and limit; the count is the widget's own (Figma keeps "0 / 500" next to a value).
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default', value: '' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', value: '', force: 'hover', note: 'v Figmi enako kot Privzeto' },
  focus: { label: 'Fokus', figma: 'State=Focus', value: 'V', force: 'focus' },
  filled: { label: 'Izpolnjeno', figma: 'State=Filled', value: 'Vnešen podatek' },
  valid: { label: 'Veljavno', figma: 'State=Valid', value: '', props: { validation: 'valid' } },
  error: { label: 'Napaka', figma: 'State=Error', value: '', props: { validation: 'error' } },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', value: '', props: { disabled: true } },
};
const STATE_KEYS = Object.keys(STATES);
const labelsOf = (key) => Object.fromEntries(STATE_KEYS.map((state) => [state, STATES[state][key]]));
// the values the variants show: a value that is one of these follows the state
const VARIANT_VALUES = new Set(STATE_KEYS.map((state) => STATES[state].value));

// The widths the field has in Figma: the component set, and the two form examples of the page
// ("Responsive form examples": the form is 720 / 390 wide with 24 px of padding). The keys are
// words: Storybook reads a number in the URL as a number, which is then none of a select's options.
const WIDTHS = {
  component: { px: 480, label: '480 px (gradnik v Figmi)' },
  desktop: { px: 672, label: '672 px (obrazec, namizje 720)' },
  mobile: { px: 342, label: '342 px (obrazec, mobilni 390)' },
};
const WIDTH_KEYS = Object.keys(WIDTHS);

// Props as the React tab of Koda shows them: no empty texts.
const shownProps = (props) =>
  Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined && value !== ''));

// The textarea and the "Vrednost" control share one value (stories/use-controlled.js); without
// onValue (Vse različice) the field keeps what is typed into it.
function Field({ value, onValue, ...props }) {
  const [current, setCurrent] = useControlled(value ?? '', onValue);
  return h(Textarea, { ...props, value: current, onChange: (event) => setCurrent(event.target.value) });
}

export default {
  title: 'Gradniki/Večvrstično vnosno polje',
  parameters: {
    docs: {
      description: {
        component: [
          `Večvrstično vnosno polje z oznako, sporočilom in števcem znakov. Figma: [FINAL / Form / Textarea](${FIGMA_URL}).`,
          '',
          '- Oznaka je vedno vidna; zvezdica obveznega polja je del oznake in je v obrazcu razložena.',
          '- Sporočilo pod poljem ostane na istem mestu; napaka je zapisana z besedilom in povezana s poljem (`aria-describedby`, `aria-invalid`).',
          '- Števec desno pod poljem kaže število vnesenih znakov in največje dovoljeno število (`maxLength`); več znakov polje ne sprejme.',
          '- Polje je visoko 120 px in zapolni širino stolpca; daljše besedilo se v njem pomika. Obrazec je širok največ 720 px.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Textarea',
      css: textareaCss,
      defaults: textareaDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. Izbira pokaže vsebino te različice (vrednost).',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: labelsOf('label') },
      options: STATE_KEYS,
    },
    label: { name: 'Oznaka', type: { name: 'string' }, control: 'text' },
    required: {
      name: 'Obvezno polje',
      description: 'Zvezdica v oznaki in atribut required.',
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
      description: 'Pojasnilo, omejitev ali besedilo napake pod poljem.',
      type: { name: 'string' },
      control: 'text',
    },
    maxLength: {
      name: 'Največ znakov',
      description: 'Atribut maxlength in števec desno pod poljem (vneseno / največ).',
      type: { name: 'number' },
      control: { type: 'number', min: 1, step: 1 },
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
          label: 'Opis',
          required: true,
          placeholder: 'Vnesite opis',
          value: state.value,
          message: MESSAGE,
          maxLength: 500,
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
    label: 'Opis',
    required: true,
    placeholder: 'Vnesite opis',
    value: '',
    message: MESSAGE,
    maxLength: 500,
    width: 'component',
  },
  render: ({ state, width, ...args }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // "Namig" is hidden while the field has a value (it would change nothing), and Storybook
    // then leaves the arg out: the field keeps the last one, so the markup still has it.
    const placeholder = useRef(initialArgs.placeholder);
    if (args.placeholder !== undefined) placeholder.current = args.placeholder;
    // The state whose Figma content is shown. On the first render and when "Stanje" changes, a
    // value that is a variant's value becomes the value of the new variant (Izpolnjeno: "Vnešen
    // podatek", Fokus: "V"); a text typed by hand stays. The control follows.
    const shown = useRef(null);
    let { value } = args;
    if (shown.current !== state && VARIANT_VALUES.has(value ?? '')) value = STATES[state].value;
    useEffect(() => {
      if (shown.current === state) return;
      shown.current = state;
      if (value !== args.value) updateArgs({ value });
    });
    const props = { ...args, placeholder: placeholder.current, value, ...STATES[state].props };
    return h(
      StoryFrame,
      { force: STATES[state].force, width: WIDTHS[width].px, props: shownProps(props) },
      h(Field, { ...props, onValue: (next) => updateArgs({ value: next }) }),
    );
  },
};
