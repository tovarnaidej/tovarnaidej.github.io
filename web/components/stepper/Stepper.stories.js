import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Stepper, stepperDefaults } from './Stepper';
import stepperCss from './stepper.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5210-281';

// The step names of the Figma variants: Horizontal has a placeholder, Vertical a real process.
const STEPS = {
  horizontal: ['Naziv koraka', 'Naziv koraka', 'Naziv koraka', 'Naziv koraka'].map((label) => ({ label })),
  vertical: ['Osnovni podatki', 'Podatki vlagatelja', 'Priloge', 'Pregled in oddaja'].map((label) => ({ label })),
};
const sameSteps = (a, b) =>
  Array.isArray(a) && a.length === b.length && a.every((step, i) => step?.label === b[i].label && !step.description);

// The Figma property Orientation: the width of the frame (Horizontal 1280, Vertical 375).
const WIDTHS = {
  desktop: { label: 'Namizje (1280 px)', px: 1280, orientation: 'horizontal' },
  mobile: { label: 'Mobilno (375 px)', px: 375, orientation: 'vertical' },
};
const WIDTH_KEYS = Object.keys(WIDTHS);

const ORIENTATIONS = {
  auto: { label: 'Samodejno (po širini)' },
  horizontal: { label: 'Vodoravna', figma: 'Orientation=Horizontal' },
  vertical: { label: 'Navpična', figma: 'Orientation=Vertical' },
};
const ORIENTATION_KEYS = Object.keys(ORIENTATIONS);

// The Figma property State, in the order of the Figma canvas.
const STATES = {
  progress: { label: 'V teku', figma: 'State=In progress', prop: 'in-progress' },
  completed: { label: 'Zaključeno', figma: 'State=Completed', prop: 'completed' },
  error: { label: 'Napaka', figma: 'State=Error', prop: 'error' },
};
const STATE_KEYS = Object.keys(STATES);

// The Figma property Active step as a word: Storybook reads a number in the URL as a number, which
// is then none of a select's options.
const CURRENT = { step1: 1, step2: 2, step3: 3, step4: 4 };
const CURRENT_KEYS = Object.keys(CURRENT);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

export default {
  title: 'Gradniki/Koračnik',
  parameters: {
    docs: {
      description: {
        component: [
          `Koračnik pokaže, kje v postopku z več koraki je uporabnik. Figma: [FINAL / Process navigation / Stepper / Blue](${FIGMA_URL}).`,
          '',
          '- Koraki so urejen seznam (`<ol>`), poimenovan z naslovom nad njim (»Korak 2 od 4«); trenutni korak ima `aria-current="step"`.',
          '- Stanje vsakega koraka je zapisano tudi z besedilom za bralnike zaslona (»zaključeno«, »napaka«, »ni še opravljeno«); oznaka s številko ali kljukico je le slika.',
          '- Stanje postopka: v teku, zaključen ali napaka v trenutnem koraku. Naslov in povzetek (»50 % postopka«, »Naslednji korak: …«) gradnik sestavi sam.',
          '- Postavitev izbere po svoji širini: od 768 px je vodoravna, ožja navpična (v njej trenutni korak dobi še opis, npr. »Trenutni korak«). Lahko jo tudi določite.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Stepper',
      css: stepperCss,
      defaults: stepperDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. V teku, zaključen postopek ali napaka v aktivnem koraku.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    current: {
      name: 'Aktivni korak',
      description: 'Figma: Active step. Trenutni korak oziroma korak z napako; pri zaključenem postopku nima učinka.',
      type: { name: 'enum', value: CURRENT_KEYS },
      control: { type: 'select', labels: Object.fromEntries(CURRENT_KEYS.map((key) => [key, `${CURRENT[key]}. korak`])) },
      options: CURRENT_KEYS,
      if: { arg: 'state', neq: 'completed' },
    },
    orientation: {
      name: 'Postavitev',
      description: 'Figma: Orientation. Samodejno: vodoravna od širine 768 px, ožja navpična.',
      type: { name: 'enum', value: ORIENTATION_KEYS },
      control: { type: 'select', labels: labelsOf(ORIENTATIONS, ORIENTATION_KEYS) },
      options: ORIENTATION_KEYS,
    },
    width: {
      name: 'Širina',
      description: 'Širina okvira: Figma riše vodoravno postavitev pri 1280 px, navpično pri 375 px.',
      type: { name: 'enum', value: WIDTH_KEYS },
      control: { type: 'select', labels: labelsOf(WIDTHS, WIDTH_KEYS) },
      options: WIDTH_KEYS,
    },
    steps: {
      name: 'Koraki',
      description: 'Koraki po vrsti: `label` (naziv) in neobvezen `description` (opis trenutnega koraka v navpični postavitvi).',
      type: { name: 'object' },
      control: 'object',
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
      ...['horizontal', 'vertical'].flatMap((orientation) =>
        STATE_KEYS.flatMap((stateKey) =>
          CURRENT_KEYS.map((currentKey) => {
            const state = STATES[stateKey];
            const props = { steps: STEPS[orientation], current: CURRENT[currentKey], state: state.prop, orientation };
            const variant = `${ORIENTATIONS[orientation].figma}, ${state.figma}, Active step=${CURRENT[currentKey]}`;
            return h(
              ShowcaseItem,
              {
                key: variant,
                label: `${ORIENTATIONS[orientation].label}, ${state.label}, ${CURRENT[currentKey]}. korak`,
                variant,
              },
              h(StoryFrame, { width: orientation === 'horizontal' ? 1280 : 375, props }, h(Stepper, props)),
            );
          }),
        ),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'progress',
    current: 'step2',
    orientation: 'auto',
    width: 'desktop',
    steps: STEPS.horizontal,
  },
  render: ({ state, current, orientation, width, steps: stepsArg }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // "Aktivni korak" is hidden when the process is completed (it changes nothing), and Storybook
    // then leaves the arg out: the story keeps the last one.
    const active = useRef(initialArgs.current);
    if (current !== undefined) active.current = current;
    // The step names follow the orientation shown, as in Figma ("Naziv koraka" in Horizontal, a
    // real process in Vertical), while they are one of the two Figma lists; edited steps stay.
    const shown = orientation === 'auto' ? WIDTHS[width].orientation : orientation;
    let steps = stepsArg;
    if ((sameSteps(steps, STEPS.horizontal) || sameSteps(steps, STEPS.vertical)) && !sameSteps(steps, STEPS[shown])) {
      steps = STEPS[shown];
    }
    useEffect(() => {
      if (steps !== stepsArg) updateArgs({ steps });
    });
    const props = { steps: steps ?? [], current: CURRENT[active.current], state: STATES[state].prop, orientation };
    return h(StoryFrame, { width: WIDTHS[width].px, props }, h(Stepper, props));
  },
};
