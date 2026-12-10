import React from 'react';
import { action } from 'storybook/actions';
import { useRef } from 'storybook/preview-api';

import { Showcase, ShowcaseItem } from '../../storybook/Showcase';
import { StoryFrame } from '../../storybook/StoryFrame';
import { FileUpload, fileUploadDefaults } from './FileUpload';
import fileUploadCss from './file-upload.css?raw';

const h = React.createElement;

const FIGMA_URL =
  'https://www.figma.com/design/JHOKN1rfU3ABUXTEPYbAj0/mSlovenija---WEB-Design-System--DEV-view---Copy-?node-id=3604-9158';
const HEADING = 'Povlecite dokument sem ali izberite datoteko';
const MESSAGE = 'PDF, JPG ali PNG · največ 10 MB';
// the file types of the message, as the attribute the file dialog and a drop apply
const ACCEPT = '.pdf,.jpg,.jpeg,.png';

// The Figma property State of "FINAL / Form / File upload", in Figma's order, and how the widget
// gets there (props, or a forced pseudo-state). Every variant has the same heading and message.
const STATES = {
  empty: { label: 'Prazno', figma: 'State=Empty' },
  hover: { label: 'Lebdenje', figma: 'State=Hover', force: 'hover', note: 'enako ob datoteki, povlečeni nad cono' },
  uploading: { label: 'Nalaganje', figma: 'State=Uploading', props: { state: 'uploading', progress: 60 } },
  uploaded: { label: 'Naloženo', figma: 'State=Uploaded', props: { state: 'uploaded' } },
  error: { label: 'Napaka', figma: 'State=Error', props: { state: 'error' } },
  disabled: { label: 'Onemogočeno', figma: 'State=Disabled', props: { disabled: true } },
};
const STATE_KEYS = Object.keys(STATES);

// The widths the zone has in Figma: the component set, and the two form examples of the page
// ("Sestavljeni primeri": the form is 720 / 390 wide with 24 px of padding). The keys are words:
// Storybook reads a number in the URL as a number, which is then none of a select's options.
const WIDTHS = {
  component: { px: 560, label: '560 px (gradnik v Figmi)' },
  desktop: { px: 672, label: '672 px (obrazec, namizje 720)' },
  mobile: { px: 342, label: '342 px (obrazec, mobilni 390)' },
};
const WIDTH_KEYS = Object.keys(WIDTHS);

// Props as the React tab of Koda shows them: no empty texts.
const shownProps = (props) =>
  Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined && value !== ''));

// What the zone hands over shows in the Actions panel (the upload itself is the caller's).
const onFiles = (accepted, rejected) =>
  action('onFiles')({ accepted: accepted.map((file) => file.name), rejected: rejected.map((file) => file.name) });

export default {
  title: 'Gradniki/Nalaganje datoteke',
  parameters: {
    docs: {
      description: {
        component: [
          `Cona za izbiro ali spust datoteke. Figma: [FINAL / Form / File upload](${FIGMA_URL}).`,
          '',
          '- Cona je oznaka pravega vnosa `<input type="file">`: klik ali tipka odpre izbiro datoteke, datoteko se lahko tudi spusti nanjo.',
          '- Gradnik datoteke preda klicatelju (`onFiles`); nalaganje, stanje (`state`, `progress`) in besedila določi klicatelj.',
          '- Dovoljene vrste in največja velikost so zapisane v sporočilu; napaka je zapisana z besedilom, ne samo z barvo.',
          '- Cona zapolni širino stolpca. Obrazec je širok največ 720 px; na mobilnih zaslonih cona zapolni širino.',
        ].join('\n'),
      },
    },
    webCode: {
      component: 'FileUpload',
      css: fileUploadCss,
      defaults: fileUploadDefaults,
    },
  },
  // Every arg has a type: Storybook leaves an arg without one out of the URL.
  argTypes: {
    state: {
      name: 'Stanje',
      description: 'Figma: State. Lebdenje je stanje kazalca, Onemogočeno lastnost disabled, ostalo lastnost state.',
      type: { name: 'enum', value: STATE_KEYS },
      control: { type: 'select', labels: Object.fromEntries(STATE_KEYS.map((key) => [key, STATES[key].label])) },
      options: STATE_KEYS,
    },
    heading: { name: 'Naslov', type: { name: 'string' }, control: 'text' },
    message: {
      name: 'Sporočilo',
      description: 'Dovoljene vrste in velikost, ime datoteke ali besedilo napake.',
      type: { name: 'string' },
      control: 'text',
    },
    progress: {
      name: 'Napredek',
      description: 'Odstotki naloženega; viden v stanju Nalaganje.',
      type: { name: 'number' },
      control: { type: 'range', min: 0, max: 100, step: 1 },
      if: { arg: 'state', eq: 'uploading' },
    },
    width: {
      name: 'Širina',
      description: 'Cona zapolni širino stolpca; na izbiro so širine iz Figme.',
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
        const props = { heading: HEADING, message: MESSAGE, accept: ACCEPT, ...state.props };
        return h(
          ShowcaseItem,
          { key, label: state.label, note: state.note, variant: state.figma },
          h(StoryFrame, { force: state.force, width: WIDTHS.component.px, props }, h(FileUpload, { ...props, onFiles })),
        );
      }),
    ),
};

export const Default = {
  name: 'Privzeto',
  args: {
    state: 'empty',
    heading: HEADING,
    message: MESSAGE,
    progress: 60,
    width: 'component',
  },
  render: ({ state, width, progress, ...args }, { initialArgs }) => {
    // "Napredek" is hidden outside Nalaganje (it would change nothing), and Storybook then leaves
    // the arg out: the story keeps the last one for the next time the bar shows.
    const lastProgress = useRef(initialArgs.progress);
    if (progress !== undefined) lastProgress.current = progress;
    const props = shownProps({
      ...args,
      accept: ACCEPT,
      ...STATES[state].props,
      ...(state === 'uploading' && { progress: lastProgress.current }),
    });
    return h(
      StoryFrame,
      { force: STATES[state].force, width: WIDTHS[width].px, props },
      h(FileUpload, { ...props, onFiles }),
    );
  },
};
