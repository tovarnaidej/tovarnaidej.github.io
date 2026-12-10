import tokensCss from '../web/tokens.css?raw';
import { DocsPage } from '../.storybook/docs-page.jsx';
import { withWebCode } from './addons/web-code/preview.jsx';

import '../web/tokens.css';
import '../.storybook/story-fill.css';
import './docs-page.css';

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  tags: ['autodocs'],
  decorators: [withWebCode],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      codePanel: false,
      page: DocsPage,
    },
    // The Koda panel looks the custom properties a widget uses up here; a story adds component,
    // css, defaults and storyOnly (.storybook-web/addons/web-code/manager.jsx).
    webCode: {
      tokens: tokensCss,
      // first lines of every CSS tab: what the widget CSS needs besides the tokens listed below it
      header: '/* Pisava Republika: fonts/republika-web.css (@font-face 400 / 500 / 700; Medium ima tam pripete metrike). */',
    },
    options: {
      // Gradniki first, other groups after it; widgets inside a group alphabetically (Slovenian
      // collation); stories keep their export order.
      // Storybook inlines this function, so it must stay self-contained.
      storySort: (a, b) => {
        const split = (title) => {
          const i = title.indexOf('/');
          return i < 0 ? [title, ''] : [title.slice(0, i), title.slice(i + 1)];
        };
        const [groupA, nameA] = split(a.title);
        const [groupB, nameB] = split(b.title);
        if (groupA !== groupB) {
          const rank = (group) => (group === 'Gradniki' ? 0 : 1);
          return rank(groupA) - rank(groupB) || groupA.localeCompare(groupB, 'sl');
        }
        return nameA.localeCompare(nameB, 'sl');
      },
    },
  },
};

export default preview;
