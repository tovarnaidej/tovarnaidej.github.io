import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { COOKIE_BAR_LABELS, COOKIE_BAR_TEXTS, CookieBar, cookieBarDefaults } from './CookieBar';
import cookieBarCss from './cookie-bar.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5055-3536';
const MORE_HREF = '#piskotki';

// The Figma properties, in Figma's order.
const THEMES = {
  primary: { label: 'Primarna (moder pas)', figma: 'Theme=Primary' },
  light: { label: 'Svetla (bel pas)', figma: 'Theme=Light' },
};
const THEME_KEYS = Object.keys(THEMES);

const STATES = {
  default: { label: 'Soglasje', figma: 'State=Default' },
  settings: { label: 'Nastavitve', figma: 'State=Settings' },
  saved: { label: 'Shranjeno', figma: 'State=Saved' },
  error: { label: 'Napaka', figma: 'State=Error' },
};
const STATE_KEYS = Object.keys(STATES);

// The Figma property Viewport: the width of the frame. The bar picks its layout by its own width
// (Desktop from 781 px, a container query), so the frame's width is what this control sets.
const VIEWPORTS = {
  desktop: { label: 'Namizje (1440 px)', figma: 'Viewport=Desktop', px: 1440 },
  mobile: { label: 'Mobilno (343 px)', figma: 'Viewport=Mobile', px: 343 },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

// the titles and descriptions of the variants: a text that is one of these follows the state
const VARIANT_TITLES = new Set(STATE_KEYS.map((key) => COOKIE_BAR_TEXTS[key].title));
const VARIANT_DESCRIPTIONS = new Set(STATE_KEYS.map((key) => COOKIE_BAR_TEXTS[key].description));

// The button label controls: the state each one is seen in.
const LABEL_ARGS = {
  settingsLabel: { key: 'settings', state: 'default', name: 'Gumb Nastavitve' },
  rejectOptionalLabel: { key: 'rejectOptional', state: 'default', name: 'Gumb Zavrni neobvezne' },
  acceptAllLabel: { key: 'acceptAll', state: 'default', name: 'Gumb Sprejmi vse' },
  cancelLabel: { key: 'cancel', state: 'settings', name: 'Gumb Prekliči' },
  saveLabel: { key: 'save', state: 'settings', name: 'Gumb Shrani izbiro' },
  closeLabel: { key: 'close', state: 'saved', name: 'Gumb Zapri' },
  retryLabel: { key: 'retry', state: 'error', name: 'Gumb Poskusi znova' },
};

// Props as the React tab of Koda shows them: no default values, no empty labels.
const shownProps = (props) =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key, value]) =>
        value !== undefined && !(key in cookieBarDefaults && cookieBarDefaults[key] === value) && !(key === 'labels' && !Object.keys(value).length),
    ),
  );

export default {
  title: 'Gradniki/Pas za piškotke',
  parameters: {
    docs: {
      description: {
        component: [
          `Pas za soglasje s piškotki na robu strani. Figma: [FINAL / Cookie consent bar / Responsive](${FIGMA_URL}).`,
          '',
          '- Pas ni modalen: stran ostane uporabna. Je območje (`<section>`), ki ga poimenuje njegov naslov.',
          '- Stanja: soglasje (Nastavitve, Zavrni neobvezne, Sprejmi vse), nastavitve (Prekliči, Shrani izbiro), shranjeno (Zapri) in napaka (Poskusi znova). Vsak gumb ima svoj povratni klic.',
          '- Ko se pas odpre v nastavitvah, gre fokus na njegov naslov. Shranjeno je najavljeno kot status, napaka kot opozorilo (`role="status"` / `role="alert"`).',
          '- Figma v nastavitvah ne riše kategorij piškotkov; vsebino nastavitev doda stran kot `children`.',
          '- Pas zapolni širino strani in postavitev izbere po svoji širini: od 781 px je namizna (gumbi desno ob besedilu), ožja je mobilna (gumbi pod besedilom).',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'CookieBar',
      css: cookieBarCss,
      defaults: cookieBarDefaults,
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
      ...THEME_KEYS.flatMap((themeKey) =>
        VIEWPORT_KEYS.flatMap((viewportKey) =>
          STATE_KEYS.map((stateKey) => {
            const props = { theme: themeKey, state: stateKey, ...(stateKey === 'default' ? { moreHref: MORE_HREF } : {}) };
            const variant = `${THEMES[themeKey].figma}, ${VIEWPORTS[viewportKey].figma}, ${STATES[stateKey].figma}`;
            return h(
              ShowcaseItem,
              {
                key: variant,
                label: `${THEMES[themeKey].label}, ${VIEWPORTS[viewportKey].label}, ${STATES[stateKey].label}`,
                variant,
              },
              h(StoryFrame, { width: VIEWPORTS[viewportKey].px, props: shownProps(props) }, h(CookieBar, props)),
            );
          }),
        ),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  argTypes: {
    theme: {
      name: 'Tema',
      description: 'Figma: Theme.',
      type: { name: 'enum', value: THEME_KEYS },
      control: { type: 'inline-radio', labels: labelsOf(THEMES, THEME_KEYS) },
      options: THEME_KEYS,
    },
    state: {
      name: 'Stanje',
      description: 'Figma: State. Izbira pokaže besedila te različice; klik na gumb pasu preklopi stanje (Nastavitve → Nastavitve, Shrani izbiro / Sprejmi vse / Zavrni neobvezne → Shranjeno, Prekliči / Zapri → Soglasje).',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'inline-radio', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    viewport: {
      name: 'Postavitev',
      description: 'Figma: Viewport. Širina okvira; pas postavitev izbere po svoji širini (namizna od 781 px).',
      type: { name: 'enum', value: VIEWPORT_KEYS },
      control: { type: 'select', labels: labelsOf(VIEWPORTS, VIEWPORT_KEYS) },
      options: VIEWPORT_KEYS,
    },
    title: { name: 'Naslov', type: { name: 'string' }, control: 'text' },
    description: { name: 'Opis', type: { name: 'string' }, control: 'text' },
    moreLabel: {
      name: 'Povezava',
      description: 'Besedilo povezave »Več o piškotkih« (samo v stanju Soglasje).',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'state', eq: 'default' },
    },
    ...Object.fromEntries(
      Object.entries(LABEL_ARGS).map(([arg, { state, name }]) => [
        arg,
        {
          name,
          description: `Oznaka gumba (\`labels.${LABEL_ARGS[arg].key}\`); vidna v stanju ${STATES[state].label}.`,
          type: { name: 'string' },
          control: 'text',
          if: { arg: 'state', eq: state },
        },
      ]),
    ),
  },
  args: {
    theme: 'primary',
    state: 'default',
    viewport: 'desktop',
    title: COOKIE_BAR_TEXTS.default.title,
    description: COOKIE_BAR_TEXTS.default.description,
    moreLabel: cookieBarDefaults.moreLabel,
    ...Object.fromEntries(Object.entries(LABEL_ARGS).map(([arg, { key }]) => [arg, COOKIE_BAR_LABELS[key]])),
  },
  render: ({ theme, state, viewport, ...args }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // A control hidden in this state (if) is left out by Storybook: the story keeps the last value.
    const last = useRef({ ...initialArgs });
    Object.keys(args).forEach((key) => {
      if (args[key] !== undefined) last.current[key] = args[key];
    });
    const current = last.current;
    // On the first render and when "Stanje" changes, a title / description that is a variant's
    // text becomes the text of the new variant; a text typed by hand stays. The controls follow.
    const shown = useRef(null);
    let { title, description } = current;
    if (shown.current !== state) {
      if (VARIANT_TITLES.has(title ?? '')) title = COOKIE_BAR_TEXTS[state].title;
      if (VARIANT_DESCRIPTIONS.has(description ?? '')) description = COOKIE_BAR_TEXTS[state].description;
    }
    useEffect(() => {
      if (shown.current === state) return;
      shown.current = state;
      if (title !== args.title || description !== args.description) updateArgs({ title, description });
    });
    const labels = Object.fromEntries(
      Object.entries(LABEL_ARGS)
        .filter(([arg, { key }]) => current[arg] !== COOKIE_BAR_LABELS[key])
        .map(([arg, { key }]) => [key, current[arg]]),
    );
    const props = {
      theme,
      state,
      title: title === COOKIE_BAR_TEXTS[state].title ? undefined : title,
      description: description === COOKIE_BAR_TEXTS[state].description ? undefined : description,
      moreLabel: current.moreLabel,
      moreHref: MORE_HREF,
      labels,
    };
    // a click on a button of the bar writes the next state back to "Stanje"
    const go = (next) => () => updateArgs({ state: next });
    return h(
      StoryFrame,
      { width: VIEWPORTS[viewport].px, props: shownProps(props) },
      h(CookieBar, {
        ...props,
        onSettings: go('settings'),
        onRejectOptional: go('saved'),
        onAcceptAll: go('saved'),
        onCancel: go('default'),
        onSave: go('saved'),
        onClose: go('default'),
        onRetry: go('saved'),
      }),
    );
  },
};
