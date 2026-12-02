import React from 'react';
import { useArgs } from 'storybook/preview-api';

import { Switch } from './Switch';
import {
  MobileShowcase,
  ShowcasePanel,
  ShowcaseStack,
  figmaMobileUrl,
} from './mobile-showcase';

const states = [
  { key: 'on', value: true, enabled: true },
  { key: 'off', value: false, enabled: true },
  { key: 'disabled', value: true, enabled: false },
];

const renderColumn = (platform) =>
  React.createElement(
    ShowcaseStack,
    { gap: 20 },
    ...states.map((s) =>
      React.createElement(Switch, {
        key: `${platform}-${s.key}`,
        platform,
        value: s.value,
        enabled: s.enabled,
        showLabel: false,
      }),
    ),
  );

const renderVariants = () =>
  React.createElement(
    MobileShowcase,
    { title: 'Izbira - preklopnik' },
    React.createElement(
      ShowcasePanel,
      null,
      renderColumn('android'),
    ),
  );

export default {
  title: 'Gradniki - mobile/Izbira - preklopnik',
  component: Switch,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: figmaMobileUrl('3911:6388') },
    platformCode: { component: 'switch' },
  },
  tags: ['autodocs'],
  args: {
    value: false,
    enabled: true,
    showLabel: true,
    label: 'Switch label',
    platform: 'android',
  },
  argTypes: {
    value: { name: 'Vklopljeno', control: { type: 'boolean' } },
    enabled: { name: 'Omogočeno', control: { type: 'boolean' } },
    showLabel: { name: 'Prikaži oznako', control: { type: 'boolean' } },
    label: { name: 'Oznaka', if: { arg: 'showLabel', eq: true } },
    // Android (no Platforma control; user's choice)
    platform: { table: { disable: true } },
    className: { table: { disable: true } },
    onChange: { table: { disable: true } },
  },
};

export const Variants = {
  name: 'Vse različice',
  render: renderVariants,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
};

export const Default = {
  name: 'Privzeto',
  // Tapping the switch changes "Vklopljeno" too (the catalog shares one value).
  render: (args) => {
    const [, updateArgs] = useArgs();
    return React.createElement(Switch, { ...args, onChange: (value) => updateArgs({ value }) });
  },
};
