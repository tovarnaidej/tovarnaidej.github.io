// The web Storybook (Gradniki: web widgets built from Figma, web/components/<name>/), published
// under /web/ of the site, next to the mobile one (.storybook) at the root. Every URL in it is
// relative, so it works under that subpath. It shares the docs page, the story-fill rules, the
// manager head (translations, sidebar styling) and the look of the Koda panel with .storybook.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import webStorybookCss from './vite-web-css.js';

const here = dirname(fileURLToPath(import.meta.url));

// SB_ONLY=name1,name2: only these widget folders (several agents each run their own instance)
const only = (process.env.SB_ONLY || '')
  .split(',')
  .map((name) => name.trim())
  .filter(Boolean);
const widgetStories = only.length
  ? only.map((name) => `../web/components/${name}/*.stories.@(js|jsx)`)
  : ['../web/components/*/*.stories.@(js|jsx)'];

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  staticDirs: ['../public'],
  stories: [...widgetStories, '../web/**/*.mdx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-mcp'],
  docs: {
    defaultName: 'Dokumentacija',
  },
  framework: '@storybook/react-vite',
  // no "Add 5 components / Publish your Storybook" checklist of Storybook's own in the sidebar
  features: { sidebarOnboardingChecklist: false },
  // The flag tells the shared manager head that the Koda panel is this Storybook's own (shown on
  // every story); the rest of the head is read from .storybook, not copied.
  managerHead: (head) => `${head}
<script>window.MS_STORYBOOK='web'</script>
<meta name="robots" content="noindex">
${readFileSync(join(here, '../.storybook/manager-head.html'), 'utf8')}`,
  viteFinal: async (viteConfig) => {
    const { mergeConfig } = await import('vite');
    return mergeConfig(viteConfig, {
      plugins: [webStorybookCss()],
      // The checks write pages and images into the repo (.web-ref/<widget>/out, design-qa runs, the
      // static build): Vite reloaded every open story on each of them, also in the middle of a check.
      server: { watch: { ignored: ['**/.web-ref/**', '**/.design-qa/**', '**/storybook-static/**'] } },
    });
  },
};
export default config;
