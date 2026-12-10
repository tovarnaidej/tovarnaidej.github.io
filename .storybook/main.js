// The mobile Storybook (Gradniki - mobile), published at the site root. The web widgets have their
// own Storybook (.storybook-web, web/components, published under /web/); the old web widgets in
// stories/ (WebButton, Search, Obvestilo, Header ...) are no longer loaded by either of them.

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "staticDirs": ["../public"],
  "stories": ["../stories/Mobile*.stories.@(js|jsx)"],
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
