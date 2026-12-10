import { create } from 'storybook/theming/create';

// As .storybook/brand-theme.js, with relative URLs: this Storybook is served under /web/.

export default create({
  base: 'light',
  brandTitle: 'mSlovenija spletni gradniki',
  brandUrl: './',
  brandImage: 'branding/mslovenija-logo.svg',
  brandTarget: '_self',
  colorPrimary: '#3f859b',
  colorSecondary: '#3f859b',
  appBg: '#f6f8f9',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#d7e1e5',
  appBorderRadius: 8,
  textColor: '#0b3a4a',
  textInverseColor: '#ffffff',
  barTextColor: '#0b3a4a',
  barSelectedColor: '#3f859b',
  barBg: '#ffffff',
  inputBg: '#ffffff',
  inputBorder: '#3f859b',
  inputTextColor: '#0b3a4a',
  inputBorderRadius: 8,
  fontBase: 'Republika, Arial, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, monospace',
});
