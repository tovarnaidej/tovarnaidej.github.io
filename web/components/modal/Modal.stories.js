import React from 'react';
import { useArgs, useEffect, useRef, useState } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Button } from '../button/Button';
import { Modal, modalDefaults, MODAL_TYPES } from './Modal';
import modalCss from './modal.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5055-3421';

// The Figma property Type, in Figma's order, with the content of its variants.
const TYPES = {
  info: {
    label: 'Informacija',
    figma: 'Info',
    title: 'Pomembna informacija',
    text: 'Pred nadaljevanjem preverite vnesene podatke. Po zaprtju okna boste ostali na trenutnem koraku.',
    note: '',
    primaryLabel: 'Razumem',
    secondaryLabel: '',
  },
  success: {
    label: 'Uspeh',
    figma: 'Success',
    title: 'Vloga je bila uspešno oddana',
    text: 'Potrdilo o oddaji je shranjeno v vašem uporabniškem profilu. Kopijo smo poslali tudi na vaš e-naslov.',
    note: '',
    primaryLabel: 'Zapri',
    secondaryLabel: '',
  },
  error: {
    label: 'Napaka',
    figma: 'Error',
    title: 'Oddaje ni bilo mogoče dokončati',
    text: 'Prišlo je do napake. Vaši podatki so ohranjeni, zato lahko varno poskusite znova.',
    note: 'Koda napake: E-104',
    primaryLabel: 'Poskusi znova',
    secondaryLabel: 'Prekliči',
  },
  confirm: {
    label: 'Potrditev',
    figma: 'Confirm',
    title: 'Potrdite oddajo vloge',
    text: 'Po oddaji vloge podatkov ne boste mogli več spreminjati. Ali želite nadaljevati?',
    note: '',
    primaryLabel: 'Oddaj vlogo',
    secondaryLabel: 'Nazaj',
  },
};
const TYPE_KEYS = MODAL_TYPES;

// The Figma property Viewport: the width of the frame. The dialog picks its layout by its own
// width (Desktop from 480 px, a container query), so the frame's width is what this control sets.
const VIEWPORTS = {
  desktop: { label: 'Namizje (560 px)', figma: 'Desktop', px: 560 },
  mobile: { label: 'Mobilno (343 px)', figma: 'Mobile', px: 343 },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);

// The variants in the order of the Figma component set.
const FIGMA_ORDER = [
  ['desktop', 'info'],
  ['desktop', 'success'],
  ['desktop', 'error'],
  ['mobile', 'info'],
  ['mobile', 'confirm'],
  ['mobile', 'success'],
  ['mobile', 'error'],
  ['desktop', 'confirm'],
];

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));
const variantName = (viewport, type) => `Viewport=${VIEWPORTS[viewport].figma}, Type=${TYPES[type].figma}`;

// the texts of the variants: a text that is one of these follows the type
const TEXT_ARGS = ['title', 'text', 'note', 'primaryLabel', 'secondaryLabel'];
const VARIANT_TEXTS = Object.fromEntries(TEXT_ARGS.map((arg) => [arg, new Set(TYPE_KEYS.map((key) => TYPES[key][arg]))]));

// The props of a dialog shown in place (open, not modal: no backdrop) for the widget and the React
// tab (a function is not shown there); empty texts are left out.
function propsOf({ type, title, text, note, primaryLabel, secondaryLabel }) {
  return {
    type,
    open: true,
    modal: false,
    title,
    text: text || undefined,
    note: note || undefined,
    primaryLabel: primaryLabel || undefined,
    secondaryLabel: secondaryLabel || undefined,
  };
}

const argTypes = {
  type: {
    name: 'Vrsta',
    description: 'Figma: Type. Izbira pokaže besedila te različice; ročno vpisano besedilo ostane.',
    type: { name: 'enum', value: TYPE_KEYS },
    control: { type: 'inline-radio', labels: labelsOf(TYPES, TYPE_KEYS) },
    options: TYPE_KEYS,
  },
  viewport: {
    name: 'Postavitev',
    description: 'Figma: Viewport. Širina okvira; okno postavitev izbere po svoji širini (namizna od 480 px).',
    type: { name: 'enum', value: VIEWPORT_KEYS },
    control: { type: 'select', labels: labelsOf(VIEWPORTS, VIEWPORT_KEYS) },
    options: VIEWPORT_KEYS,
  },
  title: { name: 'Naslov', type: { name: 'string' }, control: 'text' },
  text: { name: 'Besedilo', description: 'Prazno: brez besedila.', type: { name: 'string' }, control: 'text' },
  note: {
    name: 'Opomba',
    description: 'Figma: Error note (»Koda napake: E-104«). Prazno: brez opombe.',
    type: { name: 'string' },
    control: 'text',
  },
  primaryLabel: {
    name: 'Glavni gumb',
    description: 'Poln gumb (Figma: Button / Modal, Appearance=Filled). Prazno: brez njega.',
    type: { name: 'string' },
    control: 'text',
  },
  secondaryLabel: {
    name: 'Drugi gumb',
    description: 'Gumb z obrobo levo od glavnega (Appearance=Light). Prazno: brez njega.',
    type: { name: 'string' },
    control: 'text',
  },
};

export default {
  title: 'Gradniki/Modalno okno',
  parameters: {
    docs: {
      description: {
        component: [
          `Modalno okno zahteva uporabnikovo pozornost: obvestilo, potrditev, uspeh ali napako, preden nadaljuje. Figma: [FINAL / Modal / Responsive](${FIGMA_URL}).`,
          '',
          '- Gradnik je nativni `<dialog>`: z `open` ga odpre `showModal()`. Preostanek strani je nedosegljiv, Escape in gumb × okno zapreta (`onClose`), fokus se po zaprtju vrne na element, ki ga je odprl.',
          '- Naslov je dostopno ime okna (`aria-labelledby`), besedilo njegov opis (`aria-describedby`). Napaka in Potrditev sta `alertdialog`.',
          '- Postavitev izbere okno po svoji širini: od 480 px namizna, ožja mobilna. Modalno okno je široko največ 560 px in vsaj 16 px od roba okna (Figma: 343 v 375).',
          '- Zgodbi Privzeto in Vse različice okno pokažeta odprto na mestu (`modal={false}`, brez zatemnitve), da je primerljivo s Figmo; pravo modalno okno odpre zgodba »Odpri modalno okno«.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Modal',
      css: modalCss,
      defaults: modalDefaults,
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
      ...FIGMA_ORDER.map(([viewport, type]) => {
        const props = propsOf({ type, ...TYPES[type] });
        return h(
          ShowcaseItem,
          {
            key: variantName(viewport, type),
            label: `${TYPES[type].label}, ${VIEWPORTS[viewport].label}`,
            variant: variantName(viewport, type),
          },
          h(StoryFrame, { width: VIEWPORTS[viewport].px, props }, h(Modal, { ...props, onClose: () => {} })),
        );
      }),
    ),
};

export const Default = {
  name: 'Privzeto',
  argTypes,
  args: {
    type: 'info',
    viewport: 'desktop',
    ...Object.fromEntries(TEXT_ARGS.map((arg) => [arg, TYPES.info[arg]])),
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    const [closed, setClosed] = useState(false);
    const { type, viewport } = args;
    // On the first render and when Vrsta changes, a text that is a variant's text becomes the text
    // of the new variant; a text typed by hand stays. The controls follow.
    const shown = useRef(null);
    const next = {};
    for (const arg of TEXT_ARGS) {
      const value = args[arg] ?? '';
      next[arg] = shown.current !== type && VARIANT_TEXTS[arg].has(value) ? TYPES[type][arg] : value;
    }
    useEffect(() => {
      if (shown.current === type) return;
      shown.current = type;
      if (TEXT_ARGS.some((arg) => next[arg] !== (args[arg] ?? ''))) updateArgs(next);
    });
    const props = propsOf({ type, ...next });
    return h(
      StoryFrame,
      { width: VIEWPORTS[viewport].px, props },
      closed
        ? // the × and the buttons close the dialog; this brings it back (Storybook only)
          h(Button, { hierarchy: 'outline', size: 'small', onClick: () => setClosed(false) }, 'Pokaži okno znova')
        : h(Modal, { ...props, onClose: () => setClosed(true) }),
    );
  },
};

// The real modal: a button per type opens it (showModal, backdrop, Escape, focus back to the button).
export const Open = {
  name: 'Odpri modalno okno',
  parameters: { controls: { disable: true } },
  render: () => {
    const [openType, setOpenType] = useState(null);
    const type = openType ?? 'info';
    const { title, text, note, primaryLabel, secondaryLabel } = TYPES[type];
    const props = { type, title, text, note: note || undefined, primaryLabel, secondaryLabel: secondaryLabel || undefined };
    const close = () => setOpenType(null);
    return h(
      StoryFrame,
      { props: { ...props, open: false } },
      h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', gap: 16 } },
        ...TYPE_KEYS.map((key) =>
          h(Button, { key, hierarchy: key === 'info' ? 'primary' : 'outline', onClick: () => setOpenType(key) }, `Odpri modalno okno: ${TYPES[key].label}`),
        ),
      ),
      h(Modal, { ...props, open: openType !== null, onClose: close }),
    );
  },
};
