import React, { useLayoutEffect, useRef as useReactRef } from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { Footer, footerDefaults } from './Footer';
import footerCss from './footer.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5055-3682';

// The Figma properties, in Figma's order.
const THEMES = {
  light: { label: 'Svetla', figma: 'Theme=Light' },
  dark: { label: 'Temna', figma: 'Theme=Dark' },
};
const THEME_KEYS = Object.keys(THEMES);

// The Figma property Viewport: the width of the frame. The footer picks its layout by its own
// width (Desktop from 890 px, a container query), so the frame's width is what this control sets.
const VIEWPORTS = {
  desktop: { label: 'Namizje (1440 px)', figma: 'Viewport=Desktop', px: 1440 },
  mobile: { label: 'Mobilno (343 px)', figma: 'Viewport=Mobile', px: 343 },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);

const SIZES = {
  extended: { label: 'Razširjena', figma: 'Size=Extended' },
  standard: { label: 'Standardna', figma: 'Size=Standard' },
  compact: { label: 'Kompaktna', figma: 'Size=Compact' },
};
const SIZE_KEYS = Object.keys(SIZES);

const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default' },
  focused: { label: 'Fokus', figma: 'State=Focused' },
};
const STATE_KEYS = Object.keys(STATES);

// Figma has Focused for Theme Dark, Viewport Desktop only.
const hasVariant = (theme, viewport, state) => state === 'default' || (theme === 'dark' && viewport === 'desktop');

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

// ---- The content of the Figma variants.
const link = (label, href) => ({ label, href });
const GROUPS = {
  vsebine: { title: 'Vsebine', links: [link('Novice', '#novice'), link('Dogodki', '#dogodki'), link('Objave', '#objave')] },
  storitve: {
    title: 'Storitve',
    links: [link('Najpogostejše storitve', '#najpogostejse-storitve'), link('Vse storitve', '#vse-storitve'), link('Obrazci in vloge', '#obrazci')],
  },
  pomoc: { title: 'Pomoč', links: [link('Navodila', '#navodila'), link('Pogosta vprašanja', '#vprasanja'), link('Kontakt', '#kontakt')] },
  informacije: { title: 'O spletnem mestu', links: [link('Novice', '#o-novice'), link('Varstvo osebnih podatkov', '#varstvo')] },
};
const PARTNERS = [{ label: 'EU' }, { label: 'NextGenerationEU' }, { label: 'NIO' }, { label: 'I FEEL SLOVENIA' }];

// The texts of the brand and the copyright: the same in every variant but Light Mobile Standard
// and Compact.
const TEXTS = {
  organization: { label: 'Ime organizacije', portal: 'REPUBLIKA SLOVENIJA' },
  site: { label: 'Ime spletnega mesta', portal: 'Portal državne uprave' },
  description: { label: 'Kratek opis organizacije ali spletnega mesta.', portal: 'Informacije in storitve državne uprave na enem mestu.' },
  helpLabel: { label: 'Pomoč uporabnikom', portal: 'Pomoč uporabnikom' },
  copyright: { label: '© 2026 Ime organizacije', portal: '© 2026 Ministrstvo za digitalno preobrazbo' },
};
const TEXT_KEYS = Object.keys(TEXTS);
const isPortal = (theme, viewport, size) => theme === 'light' && viewport === 'mobile' && size !== 'extended';
const textsOf = (theme, viewport, size) =>
  Object.fromEntries(TEXT_KEYS.map((key) => [key, TEXTS[key][isPortal(theme, viewport, size) ? 'portal' : 'label']]));

/** The props of the Figma variant (the texts can be replaced: `texts`). */
function variantProps(theme, viewport, size, texts = textsOf(theme, viewport, size)) {
  const mobile = viewport === 'mobile';
  const legal = [
    ...(isPortal(theme, viewport, size) ? [link('Upravljavec', '#upravljavec')] : []),
    link('Zasebnost', '#zasebnost'),
    link('Piškotki', '#piskotki'),
    link(mobile ? 'Dostopnost' : 'Izjava o dostopnosti', '#dostopnost'),
    link('Pogoji uporabe', '#pogoji'),
  ];
  const props = { theme, size, organization: texts.organization, site: texts.site, copyright: texts.copyright, legalLinks: legal };
  if (size === 'compact') return props;
  return {
    ...props,
    description: texts.description,
    help: link(texts.helpLabel, '#pomoc'),
    groups:
      size === 'extended'
        ? [GROUPS.vsebine, GROUPS.storitve, GROUPS.pomoc, GROUPS.informacije]
        : [GROUPS.storitve, GROUPS.informacije],
    ...(size === 'extended' ? { partners: mobile ? PARTNERS.slice(0, 3) : PARTNERS } : {}),
  };
}

// Props as the React tab of Koda shows them: no default values.
const shownProps = (props) =>
  Object.fromEntries(
    Object.entries(props).filter(([key, value]) => value !== undefined && !(key in footerDefaults && footerDefaults[key] === value)),
  );

// Storybook only: Figma shows Focused on two links at once (Pomoč uporabnikom and Zasebnost); a
// page has one focused element. The forcing attribute (data-force, .storybook-web/vite-web-css.js)
// goes on the parent of the first of them: the brand (its help link), or in Compact the first
// legal link's item. StoryFrame's force would put the ring on every link. The Koda tab leaves
// data-* attributes out.
function ForceFocus({ on, children }) {
  const ref = useReactRef(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.querySelectorAll('[data-force]').forEach((el) => {
      if (!el.classList.contains('sb-frame')) el.removeAttribute('data-force');
    });
    if (!on) return;
    const help = root.querySelector('.ms-footer__help');
    const target = help ? help.parentElement : root.querySelector('.ms-footer__legal-item');
    target?.setAttribute('data-force', 'focus');
  });
  return h('div', { ref }, children);
}

function Example({ theme, viewport, size, state, props }) {
  return h(
    ForceFocus,
    { on: state === 'focused' },
    h(StoryFrame, { width: VIEWPORTS[viewport].px, props: shownProps(props) }, h(Footer, props)),
  );
}

export default {
  title: 'Gradniki/Noga strani',
  parameters: {
    docs: {
      description: {
        component: [
          `Noga strani z imenom organizacije, skupinami povezav, partnerji in pravnimi povezavami. Figma: [FINAL / Footer / Responsive](${FIGMA_URL}).`,
          '',
          '- Velikost določa vsebino: kompaktna ima samo ime organizacije in spletnega mesta, standardna še opis, povezavo s puščico in skupine povezav (desno), razširjena skupine levo in partnerje.',
          '- Vsaka skupina je navigacija (`<nav>`), poimenovana z naslovom skupine; raven naslovov določi `headingLevel`. Pravne povezave so navigacija z imenom `legalLabel`.',
          '- Noga zapolni širino strani in postavitev izbere po svoji širini: od 890 px je namizna (stolpci po 205 px, kolikor jih gre v vrsto), ožja je mobilna: naslov skupine je gumb, ki skupino odpre.',
          '- Fokus s tipkovnico obkroži povezavo z obročem 2 px, ki vsebine ne premakne.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'Footer',
      css: footerCss,
      defaults: footerDefaults,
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
        VIEWPORT_KEYS.flatMap((viewport) =>
          SIZE_KEYS.flatMap((size) =>
            STATE_KEYS.filter((state) => hasVariant(theme, viewport, state)).map((state) => {
              const variant = `${THEMES[theme].figma}, ${VIEWPORTS[viewport].figma}, ${SIZES[size].figma}, ${STATES[state].figma}`;
              return h(
                ShowcaseItem,
                {
                  key: variant,
                  label: `${THEMES[theme].label}, ${VIEWPORTS[viewport].label}, ${SIZES[size].label}, ${STATES[state].label}`,
                  variant,
                },
                h(Example, { theme, viewport, size, state, props: variantProps(theme, viewport, size) }),
              );
            }),
          ),
        ),
      ),
    ),
};

// The heading level as a word (a number from the URL would not be one of the options).
const HEADING_LEVELS = ['h2', 'h3', 'h4', 'h5', 'h6'];

// every text a variant has: a text that is one of these follows the variant
const VARIANT_TEXTS = Object.fromEntries(TEXT_KEYS.map((key) => [key, new Set(Object.values(TEXTS[key]))]));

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
    size: {
      name: 'Velikost',
      description: 'Figma: Size. Kompaktna: samo ime; standardna: opis, povezava in dve skupini desno; razširjena: štiri skupine in partnerji.',
      type: { name: 'enum', value: SIZE_KEYS },
      control: { type: 'inline-radio', labels: labelsOf(SIZES, SIZE_KEYS) },
      options: SIZE_KEYS,
    },
    state: {
      name: 'Stanje',
      description:
        'Figma: State. Fokus pokaže obroč na prvi povezavi, ki jo Figma kaže v fokusu (Pomoč uporabnikom; pri kompaktni Zasebnost). Figma ga riše samo za temno namizno nogo.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'inline-radio', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    viewport: {
      name: 'Postavitev',
      description: 'Figma: Viewport. Širina okvira; noga postavitev izbere po svoji širini (namizna od 890 px).',
      type: { name: 'enum', value: VIEWPORT_KEYS },
      control: { type: 'select', labels: labelsOf(VIEWPORTS, VIEWPORT_KEYS) },
      options: VIEWPORT_KEYS,
    },
    organization: { name: 'Ime organizacije', type: { name: 'string' }, control: 'text' },
    site: { name: 'Ime spletnega mesta', type: { name: 'string' }, control: 'text' },
    description: {
      name: 'Opis',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'size', neq: 'compact' },
    },
    helpLabel: {
      name: 'Povezava s puščico',
      description: 'Besedilo povezave `help.label` (ne pri kompaktni).',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'size', neq: 'compact' },
    },
    copyright: { name: 'Besedilo spodnjega pasu', type: { name: 'string' }, control: 'text' },
    headingLevel: {
      name: 'Raven naslovov',
      description: 'Element naslovov skupin (`<h2>` … `<h6>`); videz ostane enak.',
      type: { name: 'enum', value: HEADING_LEVELS },
      control: { type: 'select' },
      options: HEADING_LEVELS,
      if: { arg: 'size', neq: 'compact' },
    },
  },
  args: {
    theme: 'light',
    size: 'extended',
    state: 'default',
    viewport: 'desktop',
    ...textsOf('light', 'desktop', 'extended'),
    headingLevel: 'h2',
  },
  render: ({ theme, size, state, viewport, headingLevel, ...args }, { initialArgs }) => {
    const [, updateArgs] = useArgs();
    // A control hidden in this size (if) is left out by Storybook: the story keeps the last value.
    const last = useRef({ ...initialArgs });
    Object.keys(args).forEach((key) => {
      if (args[key] !== undefined) last.current[key] = args[key];
    });
    // On the first render and when the variant changes, a text that is a variant's text becomes
    // the text of the new variant; a text typed by hand stays. The controls follow.
    const variant = `${theme} ${viewport} ${size}`;
    const shown = useRef(null);
    const fresh = textsOf(theme, viewport, size);
    const texts = { ...last.current };
    if (shown.current !== variant) {
      TEXT_KEYS.forEach((key) => {
        if (VARIANT_TEXTS[key].has(texts[key] ?? '')) texts[key] = fresh[key];
      });
    }
    useEffect(() => {
      if (shown.current === variant) return;
      shown.current = variant;
      const changed = Object.fromEntries(TEXT_KEYS.filter((key) => key in args && texts[key] !== args[key]).map((key) => [key, texts[key]]));
      Object.assign(last.current, texts);
      if (Object.keys(changed).length) updateArgs(changed);
    });
    const props = { ...variantProps(theme, viewport, size, texts), headingLevel: Number((headingLevel ?? 'h2').slice(1)) };
    return h(Example, { theme, viewport, size, state, props });
  },
};
