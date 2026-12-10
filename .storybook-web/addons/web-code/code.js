// The Koda panel of the web Storybook: channel events and the code builders (no React, no
// Storybook imports, so the builders run in node as well).

export const ADDON_ID = 'mslovenija/web-code';
export const PARAM_KEY = 'webCode';
// preview -> manager: { storyId, html, props } (html: null when the story has no [data-code-root];
// props: the widget props of each code root that gave them, see StoryFrame)
export const EVENT_HTML = `${ADDON_ID}/html`;
// manager -> preview: { storyId }; the story answers with EVENT_HTML
export const EVENT_REQUEST = `${ADDON_ID}/request`;

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

// Custom property declarations of the top-level :root blocks of tokens.css, in file order.
export const parseTokens = (tokensCss = '') => {
  const tokens = new Map();
  const source = stripComments(tokensCss);
  for (const block of source.matchAll(/(?:^|})\s*:root\s*\{([^}]*)\}/g)) {
    for (const [, name, value] of block[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);?/g)) {
      tokens.set(name, value.trim());
    }
  }
  return tokens;
};

const varNames = (css) => [...stripComments(css).matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]);

/**
 * The CSS tab: a :root block with the custom properties the widget CSS uses (and the ones those
 * reference), in tokens.css order, then the untouched widget CSS (an array in its order).
 */
export const buildCss = (css, tokensCss, header = '') => {
  const widget = (Array.isArray(css) ? css : [css]).filter(Boolean).map((part) => part.trim()).join('\n\n');
  const body = buildBody(widget, tokensCss);
  return header ? `${header.trim()}\n\n${body}` : body;
};

const buildBody = (source, tokensCss) => {
  const tokens = parseTokens(tokensCss);
  const used = new Set();
  const visit = (name) => {
    if (used.has(name) || !tokens.has(name)) return;
    used.add(name);
    varNames(tokens.get(name)).forEach(visit);
  };
  varNames(source).forEach(visit);
  if (!used.size) return source;
  const declarations = [...tokens.keys()]
    .filter((name) => used.has(name))
    .map((name) => `  ${name}: ${tokens.get(name)};`);
  return `:root {\n${declarations.join('\n')}\n}\n\n${source}`;
};

export const deepEqual = (a, b) => {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  return keysA.length === keysB.length && keysA.every((key) => deepEqual(a[key], b[key]));
};

const literal = (value) => JSON.stringify(value) ?? String(value);

const attribute = (name, value) => {
  if (value === true) return name;
  if (typeof value === 'string' && !/["\n]/.test(value)) return `${name}="${value}"`;
  return `${name}={${literal(value)}}`;
};

/**
 * The React tab: <Component … /> with the current args, without the story-only ones, the ones equal
 * to the component's defaults, undefined ones and functions. `children` goes between the tags.
 */
export const buildJsx = (component, args = {}, { defaults = {}, storyOnly = [] } = {}) => {
  const shown = Object.entries(args).filter(
    ([name, value]) =>
      !storyOnly.includes(name) &&
      value !== undefined &&
      typeof value !== 'function' &&
      !(name in defaults && deepEqual(value, defaults[name])),
  );
  const childrenEntry = shown.find(([name]) => name === 'children');
  const attributes = shown.filter(([name]) => name !== 'children').map(([name, value]) => attribute(name, value));
  let children = null;
  if (childrenEntry) {
    const value = childrenEntry[1];
    children = typeof value === 'string' && !/[{}<>]/.test(value) ? value : `{${literal(value)}}`;
  }
  const oneLine = children === null
    ? `<${component}${attributes.map((a) => ` ${a}`).join('')} />`
    : `<${component}${attributes.map((a) => ` ${a}`).join('')}>${children}</${component}>`;
  if (oneLine.length <= 80 || !attributes.length) return oneLine;
  const open = `<${component}\n${attributes.map((a) => `  ${a}`).join('\n')}\n`;
  return children === null ? `${open}/>` : `${open}>\n  ${children}\n</${component}>`;
};
