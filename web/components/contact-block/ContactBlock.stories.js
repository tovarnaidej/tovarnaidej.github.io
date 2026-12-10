import React from 'react';
import { useArgs, useEffect, useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { ContactBlock, contactBlockDefaults } from './ContactBlock';
import contactBlockCss from './contact-block.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5272-5711';

// Example links (the form of each type; not verified numbers, FIGMA.md, Predpostavke).
const CONTACTS = [
  { type: 'phone', label: '080 20 02', href: 'tel:0802002' },
  { type: 'email', label: 'ekc@gov.si', href: 'mailto:ekc@gov.si' },
  { type: 'viber', label: 'Viber', href: 'viber://chat?number=%2B386802002' },
  { type: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/386802002' },
];
const LINK_HREF = '#pristojni-organ';

// The content of the Figma variants: the same but the opening hours (Desktop with a capital).
const CONTENT = {
  badge: 'POMOČ IN PODPORA',
  title: 'Potrebujete pomoč?',
  text: 'Za tehnična vprašanja in pomoč pri uporabi digitalnih storitev smo vam na voljo po telefonu, e-pošti ali prek sporočil.',
  hoursLabel: 'Odzivni čas',
  contactTitle: 'Enotni kontaktni center državne uprave',
  contacts: CONTACTS,
  supportTitle: 'Vsebinska pomoč',
  supportText: 'Za vprašanja o posameznem postopku se obrnite na pristojni organ.',
  linkLabel: 'Poiščite pristojni organ',
};

// The Figma property Viewport: the width of the frame. The block picks its layout by its own width
// (Desktop from 704 px, a container query), so the frame's width is what this control sets.
const VIEWPORTS = {
  mobile: { label: 'Mobilno (343 px)', figma: 'Viewport=Mobile', px: 343, hours: 'ponedeljek–petek, 8.00–22.00' },
  desktop: { label: 'Namizje (720 px)', figma: 'Viewport=Desktop', px: 720, hours: 'Ponedeljek–petek, 8.00–22.00' },
};
const VIEWPORT_KEYS = Object.keys(VIEWPORTS);
const VARIANT_HOURS = new Set(VIEWPORT_KEYS.map((key) => VIEWPORTS[key].hours));

const LEVELS = { h2: 2, h3: 3, h4: 4 };
const LEVEL_KEYS = Object.keys(LEVELS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

// The props for the widget and for the React tab: an empty text is left out (that part is not drawn).
function propsOf({ headingLevel, contacts, ...texts }) {
  const props = Object.fromEntries(Object.entries(texts).map(([key, value]) => [key, value || undefined]));
  return {
    ...props,
    contacts: contacts?.length ? contacts : undefined,
    linkHref: texts.linkLabel ? LINK_HREF : undefined,
    headingLevel,
  };
}

const text = (name, description) => ({ name, description, type: { name: 'string' }, control: 'text' });

const argTypes = {
  viewport: {
    name: 'Postavitev',
    description: 'Figma: Viewport. Širina okvira; gradnik postavitev izbere po svoji širini (namizna od 704 px).',
    type: { name: 'enum', value: VIEWPORT_KEYS },
    control: { type: 'inline-radio', labels: labelsOf(VIEWPORTS, VIEWPORT_KEYS) },
    options: VIEWPORT_KEYS,
  },
  badge: text('Značka', 'Figma: Badge / Support. Prazno: brez značke.'),
  title: text('Naslov', 'Ime orientirja `<aside>`.'),
  text: text('Opis', 'Prazno: brez opisa.'),
  hoursLabel: text('Oznaka odzivnega časa', 'Prazno: brez oznake.'),
  hours: text('Odzivni čas', 'Izbira postavitve pokaže besedilo te različice; ročno vpisano ostane. \\n je prelom vrstice.'),
  contactTitle: text('Naslov kontaktnega centra', 'Prazno: brez naslova.'),
  contacts: {
    name: 'Kontaktne povezave',
    description:
      'Figma: Link / Contact. type: phone | email | viber | whatsapp; label; href (tel:, mailto:, viber://, https://wa.me/); description: kaj se odpre (bralnik zaslona).',
    type: { name: 'array', value: { name: 'object', value: {} } },
    control: 'object',
  },
  supportTitle: text('Naslov vsebinske pomoči', 'Prazno: brez naslova.'),
  supportText: text('Besedilo vsebinske pomoči', 'Prazno: brez besedila.'),
  linkLabel: text('Povezava s puščico', 'Figma: Link / With arrow / Contact. Prazno: brez povezave.'),
  headingLevel: {
    name: 'Raven naslova',
    description: 'Element naslova (h2 … h4); naslova centra in vsebinske pomoči sta raven nižje. Videz ostane enak.',
    type: { name: 'enum', value: LEVEL_KEYS },
    control: { type: 'select' },
    options: LEVEL_KEYS,
  },
};

export default {
  title: 'Gradniki/Kontaktni in podporni blok',
  parameters: {
    docs: {
      description: {
        component: [
          `Kontaktni in podporni blok uporabniku pokaže, kje dobi pomoč: tehnično (kontaktni center po telefonu, e-pošti ali prek sporočil) in vsebinsko (pristojni organ). Figma: [FINAL / Support / Contact block](${FIGMA_URL}).`,
          '',
          '- Anatomija: značka, naslov, opis, odzivni čas; naslov kontaktnega centra, kontaktne povezave, ločilna črta; vsebinska pomoč z besedilom in povezavo s puščico. Vse razen naslova je neobvezno.',
          '- Blok je `<aside>` z imenom iz naslova. Kontaktne povezave so seznam; vsaka bralniku zaslona pove, kaj se odpre (»odpre aplikacijo za klic«, »odpre klepet v aplikaciji Viber«). Viber in WhatsApp imata `rel="external noopener noreferrer"`, povezava `https://` se odpre v novem zavihku.',
          '- Telefon `tel:`, e-pošta `mailto:`, Viber `viber://chat?number=…`, WhatsApp `https://wa.me/…`. Zaporedni sporočilni povezavi stojita v isti vrstici.',
          '- Blok zapolni širino stolpca in postavitev izbere po svoji širini: od 704 px sta dela drug ob drugem (280 in 320 kot v Figmi), ožji drug pod drugim.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'ContactBlock',
      css: contactBlockCss,
      defaults: contactBlockDefaults,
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
      ...VIEWPORT_KEYS.map((viewport) => {
        const props = propsOf({ ...CONTENT, hours: VIEWPORTS[viewport].hours, headingLevel: 2 });
        return h(
          ShowcaseItem,
          { key: viewport, label: VIEWPORTS[viewport].label, variant: VIEWPORTS[viewport].figma },
          h(StoryFrame, { width: VIEWPORTS[viewport].px, props }, h(ContactBlock, props)),
        );
      }),
    ),
};

export const Default = {
  name: 'Privzeto',
  argTypes,
  args: {
    viewport: 'desktop',
    ...CONTENT,
    hours: VIEWPORTS.desktop.hours,
    headingLevel: 'h2',
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    const { viewport, headingLevel } = args;
    // On the first render and when Postavitev changes, opening hours that are a variant's text
    // become the text of the new variant; a text typed by hand stays. The control follows.
    const shown = useRef(null);
    let { hours } = args;
    if (shown.current !== viewport && VARIANT_HOURS.has(hours ?? '')) hours = VIEWPORTS[viewport].hours;
    useEffect(() => {
      if (shown.current === viewport) return;
      shown.current = viewport;
      if (hours !== args.hours) updateArgs({ hours });
    });
    const { viewport: _, ...rest } = args;
    const props = propsOf({ ...rest, hours, headingLevel: LEVELS[headingLevel] });
    return h(StoryFrame, { width: VIEWPORTS[viewport].px, props }, h(ContactBlock, props));
  },
};

// The page frame "Contact and support block / Responsive" (5225:4300): no text, the hours in two lines.
export const PageExample = {
  name: 'Primer: brez opisa',
  parameters: { controls: { disable: true } },
  render: () => {
    const props = propsOf({
      ...CONTENT,
      title: 'Tehnična pomoč',
      text: undefined,
      hours: 'ponedeljek–petek\n8.00–22.00',
      headingLevel: 2,
    });
    return h(StoryFrame, { width: 720, props }, h(ContactBlock, props));
  },
};
