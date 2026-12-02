import React from 'react';

import { Divider } from './Divider';
import {
  MobileShowcase,
  ShowcasePanel,
  ShowcaseStack,
  figmaMobileUrl,
  withMobileWidth,
} from './mobile-showcase';

const types = ['fullWidth', 'inset'];

const column = (platform) =>
  React.createElement(
    ShowcaseStack,
    { gap: 24 },
    React.createElement(Divider, { platform, type: 'fullWidth' }),
    React.createElement(Divider, { platform, type: 'inset' }),
    React.createElement(Divider, { platform, type: 'fullWidth', showLabel: true, label: 'Subheader' }),
    React.createElement(Divider, { platform, type: 'inset', showLabel: true, label: 'Subheader' }),
  );

const renderVariants = () =>
  React.createElement(
    MobileShowcase,
    { title: 'Razdelilnik' },
    React.createElement(
      ShowcasePanel,
      null,
      column('android'),
    ),
  );

export default {
  title: 'Gradniki - mobile/Razdelilnik',
  component: Divider,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: figmaMobileUrl('3911:3645') },
    platformCode: { component: 'divider' },
  },
  tags: ['autodocs'],
  decorators: [withMobileWidth],
  args: {
    platform: 'android',
    type: 'fullWidth',
    showLabel: false,
    label: 'Subheader',
  },
  argTypes: {
    // Android (no Platforma control; user's choice)
    platform: { table: { disable: true } },
    type: {
      name: 'Vrsta',
      control: {
        type: 'select',
        labels: {
          fullWidth: 'Celotna širina',
          inset: 'Vdelan',
        },
      },
      options: types,
    },
    showLabel: { name: 'Prikaži oznako', control: { type: 'boolean' } },
    label: { table: { disable: true } },
    className: { table: { disable: true } },
  },
};

export const Variants = {
  name: 'Vse različice',
  render: renderVariants,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
};

/* Catalog preview fills the pane (393 wide phone). */
export const Default = { name: 'Privzeto', parameters: { mobileWidth: 393 } };
