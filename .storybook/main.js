// The web widgets (Gradniki, Primeri, Dokumentacija/Nastavitev projekta) are hidden for now: only
// Gradniki - mobile is shown, locally and on the published site. SB_WEB=1 brings them back.
const showWeb = process.env.SB_WEB === '1';

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "staticDirs": ["../public"],
  "stories": showWeb
    ? [
        "../stories/**/*.mdx",
        "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"
      ]
    : ["../stories/Mobile*.stories.@(js|jsx)"],
  "addons": [
    "@whitespace/storybook-addon-html",
    "@storybook/addon-docs",
    "@storybook/addon-mcp"
  ],
  "docs": {
    "defaultName": "Dokumentacija"
  },
  "framework": "@storybook/react-vite"
};
export default config;
