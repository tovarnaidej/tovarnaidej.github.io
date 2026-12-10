import React from 'react';
import { useArgs, useEffect, useRef, useState } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Button } from '../button/Button';
import { Alert, alertDefaults, ALERT_TYPES } from './Alert';
import alertCss from './alert.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5054-1955';
const LINK_HREF = '#podrobnosti';

// The Figma property Type, in Figma's order, with the content of its variants.
const MESSAGE = 'Kratko pojasnilo sporočila z jasnim naslednjim korakom za uporabnika.';
const TYPES = {
  success: { label: 'Uspešno', figma: 'Success', title: 'Sprememba je bila uspešno shranjena', message: MESSAGE, linkLabel: 'Poglej podrobnosti' },
  warning: { label: 'Opozorilo', figma: 'Warning', title: 'Pred nadaljevanjem preverite podatke', message: MESSAGE, linkLabel: 'Poglej podrobnosti' },
  error: { label: 'Napaka', figma: 'Error', title: 'Dejanja ni bilo mogoče dokončati', message: MESSAGE, linkLabel: 'Poskusi znova' },
  information: {
    label: 'Informacija',
    figma: 'Information',
    title: 'Pomembno obvestilo',
    message: 'Spremljajte pomembne informacije in pravočasno preverite podrobnosti, ki vplivajo na izvedbo postopka.',
    linkLabel: 'Poglej podrobnosti',
  },
};
const TYPE_KEYS = ALERT_TYPES;

// The Figma property Theme: Primary is the component set, Light the eight separate components.
const THEMES = {
  primary: { label: 'Primarna (modra)', figma: 'Primary' },
  light: { label: 'Svetla', figma: 'Light' },
};
const THEME_KEYS = Object.keys(THEMES);

// The Figma property Viewport: the width of the frame. The widget picks its layout by its own width
// (Desktop from 480 px, a container query), so the frame's width is what this control sets.
const VIEWPORTS = {
  desktop: { label: 'Namizje (720 px)', figma: 'Desktop', px: 720 },
  mobile: { label: 'Mobilno (380 px)', figma: 'Mobile', px: 380 },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

// A Figma variant: its name, its width (Primary Warning Desktop hugs its content: 724), whether it
// has the close button (Desktop only) and the link with the arrow (Light Information Mobile only).
function variantOf(theme, type, viewport) {
  const name = theme === 'primary'
    ? `Theme=Primary, Type=${TYPES[type].figma}, Viewport=${VIEWPORTS[viewport].figma}`
    : `FINAL / Alert / Responsive/Light/${TYPES[type].figma}/${VIEWPORTS[viewport].figma}`;
  const px = theme === 'primary' && type === 'warning' && viewport === 'desktop' ? 724 : VIEWPORTS[viewport].px;
  return {
    name,
    px,
    dismissible: viewport === 'desktop',
    linkArrow: theme === 'light' && type === 'information' && viewport === 'mobile',
  };
}

const VARIANT_TITLES = new Set(TYPE_KEYS.map((key) => TYPES[key].title));
const VARIANT_MESSAGES = new Set(TYPE_KEYS.map((key) => TYPES[key].message));
const VARIANT_LINKS = new Set(TYPE_KEYS.map((key) => TYPES[key].linkLabel));

// The props of a variant for the widget and for the React tab (a function is not shown there).
function propsOf({ theme, type, title, message, linkLabel, linkArrow }) {
  return {
    type,
    theme,
    title,
    message: message || undefined,
    linkLabel: linkLabel || undefined,
    linkHref: linkLabel ? LINK_HREF : undefined,
    linkArrow,
  };
}

const argTypes = {
  theme: {
    name: 'Tema',
    description: 'Figma: Theme (Primary je component set, Light osem ločenih komponent).',
    type: { name: 'enum', value: THEME_KEYS },
    control: { type: 'inline-radio', labels: labelsOf(THEMES, THEME_KEYS) },
    options: THEME_KEYS,
  },
  type: {
    name: 'Vrsta',
    description: 'Figma: Type. Izbira pokaže besedila te različice; ročno vpisano besedilo ostane.',
    type: { name: 'enum', value: TYPE_KEYS },
    control: { type: 'inline-radio', labels: labelsOf(TYPES, TYPE_KEYS) },
    options: TYPE_KEYS,
  },
  viewport: {
    name: 'Postavitev',
    description: 'Figma: Viewport. Širina okvira (Primarna, Opozorilo, Namizje: 724 kot v Figmi); gradnik postavitev izbere po svoji širini (namizna od 480 px).',
    type: { name: 'enum', value: VIEWPORT_KEYS },
    control: { type: 'select', labels: labelsOf(VIEWPORTS, VIEWPORT_KEYS) },
    options: VIEWPORT_KEYS,
  },
  title: { name: 'Naslov', type: { name: 'string' }, control: 'text' },
  message: { name: 'Sporočilo', description: 'Prazno: brez sporočila.', type: { name: 'string' }, control: 'text' },
  linkLabel: {
    name: 'Besedilo povezave',
    description: 'Prazno: brez povezave.',
    type: { name: 'string' },
    control: 'text',
  },
  linkArrow: {
    name: 'Puščica ob povezavi',
    description: 'Figma: Link / With arrow / Alerts (v Figmi le Light, Information, Mobile).',
    type: { name: 'boolean' },
    control: 'boolean',
  },
  dismissible: {
    name: 'Zapiranje',
    description: 'Gumb × (lastnost `onClose`); v Figmi le Desktop. Klik nanj obvestilo skrije.',
    type: { name: 'boolean' },
    control: 'boolean',
  },
};

export default {
  title: 'Gradniki/Obvestilo',
  parameters: {
    docs: {
      description: {
        component: [
          `Obvestilo uporabniku sporoča pomemben izid, opozorilo, napako ali nevtralno informacijo. Barva vedno dopolnjuje ikono in besedilo, nikoli ju ne nadomešča. Figma: [FINAL / Alert / Responsive](${FIGMA_URL}).`,
          '',
          '- Anatomija: statusna ikona, naslov, razlaga, neobvezna povezava, neobvezno zapiranje.',
          '- Uspešno in Informacija sta vljudni živi regiji (`role="status"`), Opozorilo in Napaka nujni (`role="alert"`). Ikona je okrasna; bralnik zaslona pred naslovom prebere vrsto (»Napaka: …«).',
          '- Povezava je `<a>` z `linkHref`, brez njega gumb z `onLinkClick`. Z `onClose` ima obvestilo gumb × (»Zapri obvestilo«); obvestilo skrije starš.',
          '- Eno obvestilo naj predstavlja eno sporočilo; napaka naj vključuje naslednji korak. Obvestil z napako ali pomembno odločitvijo ne zapiramo samodejno.',
          '- Obvestilo zapolni širino stolpca in postavitev izbere po svoji širini: od 480 px je namizna, ožja mobilna.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Alert',
      css: alertCss,
      defaults: alertDefaults,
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
      ...THEME_KEYS.flatMap((theme) =>
        TYPE_KEYS.flatMap((type) =>
          VIEWPORT_KEYS.map((viewport) => {
            const variant = variantOf(theme, type, viewport);
            const props = propsOf({ theme, type, ...TYPES[type], linkArrow: variant.linkArrow });
            return h(
              ShowcaseItem,
              {
                key: variant.name,
                label: `${THEMES[theme].label}, ${TYPES[type].label}, ${VIEWPORTS[viewport].label}`,
                note: variant.linkArrow ? 'v Figmi edina s puščico ob povezavi, razmik 4' : undefined,
                variant: variant.name,
              },
              h(
                StoryFrame,
                { width: variant.px, props },
                h(Alert, { ...props, onClose: variant.dismissible ? () => {} : undefined }),
              ),
            );
          }),
        ),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  argTypes,
  args: {
    theme: 'primary',
    type: 'success',
    viewport: 'desktop',
    title: TYPES.success.title,
    message: TYPES.success.message,
    linkLabel: TYPES.success.linkLabel,
    linkArrow: false,
    dismissible: true,
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    const [closed, setClosed] = useState(false);
    const { theme, type, viewport } = args;
    const variant = variantOf(theme, type, viewport);
    // The variant whose Figma content is shown. On the first render and when Tema / Vrsta /
    // Postavitev changes, a text that is a variant's text becomes the text of the new variant; a
    // text typed by hand stays. On a change (not on the first render, which keeps the URL's args)
    // Zapiranje and Puščica follow the new Figma variant too. The controls follow.
    const shown = useRef(null);
    const changed = shown.current !== variant.name;
    let { title, message, linkLabel, linkArrow, dismissible } = args;
    if (changed) {
      if (VARIANT_TITLES.has(title ?? '')) title = TYPES[type].title;
      if (VARIANT_MESSAGES.has(message ?? '')) message = TYPES[type].message;
      if (VARIANT_LINKS.has(linkLabel ?? '')) linkLabel = TYPES[type].linkLabel;
      if (shown.current !== null) ({ linkArrow, dismissible } = variant);
    }
    useEffect(() => {
      if (shown.current === variant.name) return;
      shown.current = variant.name;
      const next = { title, message, linkLabel, linkArrow, dismissible };
      if (Object.keys(next).some((key) => next[key] !== args[key])) updateArgs(next);
    });
    const props = propsOf({ theme, type, title, message, linkLabel, linkArrow });
    return h(
      StoryFrame,
      { width: variant.px, props },
      closed
        ? // the close button hides the alert; this brings it back (Storybook only)
          h(Button, { hierarchy: 'outline', size: 'small', onClick: () => setClosed(false) }, 'Pokaži obvestilo znova')
        : h(Alert, { ...props, onClose: dismissible ? () => setClosed(true) : undefined }),
    );
  },
};
