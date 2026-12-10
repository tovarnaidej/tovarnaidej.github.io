import React from 'react';
import { useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { NewsCard, newsCardDefaults } from './NewsCard';
import imagePlaceholder from './assets/image-placeholder.png';
import cardActionCss from '../card-action/card-action.css?raw';
import newsCardCss from './news-card.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=5054-2487';
// the width of the card in Figma; the card fills its column
const WIDTH = 360;
const IMAGE_ALT = 'Ponazoritev: pokrajina s soncem';

// The texts of the Figma variants (the same in all of them).
const CONTENT = {
  category: 'Novice',
  date: '6. oktober 2026',
  dateTime: '2026-10-06',
  title: 'Nove možnosti digitalnega urejanja storitev',
  excerpt: 'Preberite, katere javne storitve lahko po novem uredite hitreje in v celoti prek spleta.',
  href: '#nove-moznosti',
};

// The Figma property Media: the sample image of Figma (image-placeholder.png, 358 × 176) or none.
const MEDIA = {
  image: { label: 'S sliko', figma: 'Media=Image', props: { image: imagePlaceholder, imageAlt: IMAGE_ALT } },
  none: { label: 'Brez slike', figma: 'Media=None', props: {} },
};
const MEDIA_KEYS = Object.keys(MEDIA);

// The Figma property State, in Figma's order: how the widget gets there (a state of the link the
// story forces, Storybook only, or a prop).
const STATES = {
  default: { label: 'Privzeto', figma: 'State=Default' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', force: 'hover' },
  focused: { label: 'Fokus', figma: 'State=Focused', force: 'focus', note: 'fokus s tipkovnico' },
  active: { label: 'Pritisnjeno', figma: 'State=Active', force: 'active' },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', props: { disabled: true }, note: 'brez povezave' },
};
const STATE_KEYS = Object.keys(STATES);

// The heading level as a word: Storybook reads a number in the URL as a number, which is then
// none of a select's options.
const LEVELS = { h2: 2, h3: 3, h4: 4 };
const LEVEL_KEYS = Object.keys(LEVELS);

const labelsOf = (table, keys) => Object.fromEntries(keys.map((key) => [key, table[key].label]));

const LONG = {
  category: 'Obvestila za javnost',
  date: '16. september 2026',
  dateTime: '2026-09-16',
  title: 'Prenovljen portal omogoča elektronsko oddajo vlog za vse upravne storitve na enem mestu',
  excerpt:
    'Od jeseni lahko vloge za osebne dokumente, potrdila iz uradnih evidenc in prijave prebivališča oddate prek spleta, stanje postopka pa spremljate v svojem uporabniškem profilu brez obiska upravne enote.',
  href: '#prenovljen-portal',
};

export default {
  title: 'Gradniki/Kartica novice',
  parameters: {
    docs: {
      description: {
        component: [
          `Kartica novice v seznamu, s sliko ali brez nje. Figma: [FINAL / Card / News](${FIGMA_URL}).`,
          '',
          '- Različico s sliko uporabite za izpostavljene vsebine, brez slike za gostejše sezname. Slika mora imeti vsebinsko ustrezen alternativni opis (prazen, kadar je le okras).',
          '- Celotna kartica je ena povezava: povezava naslova pokrije kartico, zato je dostopno ime kartice naslov. Akcija na dnu (»Preberi novico«) ni druga povezava.',
          '- Fokus s tipkovnico je vedno viden (modra obroba 3 px okoli kartice). Onemogočena kartica nima povezave.',
          '- Naslov je visok vsaj dve vrstici, povzetek tri (daljši se konča s tremi pikami). Kartica zapolni širino stolpca.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'NewsCard',
      css: [cardActionCss, newsCardCss],
      defaults: newsCardDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. Lebdenje, Fokus in Pritisnjeno so stanja povezave (tu vsiljena); Onemogočeno: `disabled`.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: labelsOf(STATES, STATE_KEYS) },
      options: STATE_KEYS,
    },
    media: {
      name: 'Slika',
      description: 'Figma: Media. S sliko: lastnost `image` (tu vzorčna slika iz Figme).',
      type: { name: 'enum', value: MEDIA_KEYS },
      control: { type: 'select', labels: labelsOf(MEDIA, MEDIA_KEYS) },
      options: MEDIA_KEYS,
    },
    imageAlt: {
      name: 'Opis slike',
      description: 'Alternativni opis slike (`alt`); videz ostane enak.',
      type: { name: 'string' },
      control: 'text',
      if: { arg: 'media', eq: 'image' },
    },
    category: { name: 'Kategorija', type: { name: 'string' }, control: 'text' },
    date: { name: 'Datum', type: { name: 'string' }, control: 'text' },
    title: { name: 'Naslov', description: 'Tudi dostopno ime povezave kartice.', type: { name: 'string' }, control: 'text' },
    excerpt: { name: 'Povzetek', description: 'Največ tri vrstice.', type: { name: 'string' }, control: 'text' },
    actionLabel: { name: 'Besedilo akcije', type: { name: 'string' }, control: 'text' },
    headingLevel: {
      name: 'Raven naslova',
      description: 'Element naslova (h2 … h4); videz ostane enak.',
      type: { name: 'enum', value: LEVEL_KEYS },
      control: { type: 'select' },
      options: LEVEL_KEYS,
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
      ...MEDIA_KEYS.flatMap((mediaKey) =>
        STATE_KEYS.map((stateKey) => {
          const media = MEDIA[mediaKey];
          const state = STATES[stateKey];
          const props = { ...media.props, ...CONTENT, ...state.props };
          const variant = `${media.figma}, ${state.figma}`;
          return h(
            ShowcaseItem,
            { key: variant, label: `${media.label}, ${state.label}`, note: state.note, variant },
            h(StoryFrame, { force: state.force, width: WIDTH, props }, h(NewsCard, props)),
          );
        }),
      ),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'default',
    media: 'image',
    imageAlt: IMAGE_ALT,
    category: CONTENT.category,
    date: CONTENT.date,
    title: CONTENT.title,
    excerpt: CONTENT.excerpt,
    actionLabel: newsCardDefaults.actionLabel,
    headingLevel: 'h3',
  },
  render: ({ state, media, imageAlt, headingLevel, ...args }, { initialArgs }) => {
    // "Opis slike" is hidden without an image (it would change nothing), and Storybook then leaves
    // the arg out: the story keeps the last one for when the image is back.
    const alt = useRef(initialArgs.imageAlt);
    if (imageAlt !== undefined) alt.current = imageAlt;
    const props = {
      ...(media === 'image' ? { image: imagePlaceholder, imageAlt: alt.current } : {}),
      ...args,
      dateTime: CONTENT.dateTime,
      href: CONTENT.href,
      headingLevel: LEVELS[headingLevel],
      ...STATES[state].props,
    };
    return h(StoryFrame, { force: STATES[state].force, width: WIDTH, props }, h(NewsCard, props));
  },
};

export const LongTexts = {
  name: 'Dolga besedila',
  parameters: { controls: { disable: true } },
  render: () =>
    h(
      Showcase,
      null,
      ...MEDIA_KEYS.map((key) => {
        const props = { ...MEDIA[key].props, ...LONG };
        return h(
          ShowcaseItem,
          { key, label: MEDIA[key].label },
          h(StoryFrame, { width: WIDTH, props }, h(NewsCard, props)),
        );
      }),
    ),
};
