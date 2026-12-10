// Vite plugin "web-storybook-css" (web Storybook only, .storybook-web/main.js).
//
// The production CSS of a web widget (web/components/<name>/<name>.css) has only real :hover /
// :focus... / :active and real @media. Inside Storybook this plugin rewrites that CSS so that a story
// can
//   1. force a pseudo-state from a control: every selector with :hover, :active, :focus,
//      :focus-visible or :focus-within gets a twin where the pseudo-class is
//      :is([data-force~="hover|active|focus"] *) (same specificity; StoryFrame sets data-force);
//   2. switch breakpoints by the width of the preview frame instead of the iframe (docs pages render
//      stories inline, without an iframe): a width-only @media becomes @container sb-view (the
//      container is StoryFrame's view element).
// The untouched source is still what the Koda tab shows: imports with ?raw (and other queries that
// must stay as they are) are never transformed.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// postcss is a dependency of vite (always installed with it); resolve it through vite so that it is
// found even when the package manager does not hoist it to the top of node_modules.
const loadPostcss = () => {
  try {
    return require('postcss');
  } catch {
    return createRequire(require.resolve('vite/package.json'))('postcss');
  }
};
const postcss = loadPostcss();

const STATE_OF = {
  hover: 'hover',
  active: 'active',
  focus: 'focus',
  'focus-visible': 'focus',
  'focus-within': 'focus',
};
// whole pseudo-class names only (:focus-visible is not :focus + "-visible")
const PSEUDO = /^:(hover|active|focus-visible|focus-within|focus)(?![\w-])/;
const forced = (state) => `:is([data-force~="${state}"] *)`;

// Copies a string, an attribute selector or an escape starting at s[i]; returns the end index, or
// -1 when s[i] starts none of them.
const skipAtom = (s, i) => {
  const c = s[i];
  if (c === '\\') return Math.min(i + 2, s.length);
  if (c === '"' || c === "'") {
    let j = i + 1;
    while (j < s.length && s[j] !== c) j += s[j] === '\\' ? 2 : 1;
    return Math.min(j + 1, s.length);
  }
  if (c === '[') {
    let j = i + 1;
    while (j < s.length && s[j] !== ']') {
      j = s[j] === '"' || s[j] === "'" || s[j] === '\\' ? skipAtom(s, j) : j + 1;
    }
    return Math.min(j + 1, s.length);
  }
  return -1;
};

// Index of the ")" that closes the "(" at s[open].
const closingParen = (s, open) => {
  let depth = 0;
  for (let i = open; i < s.length; ) {
    const end = skipAtom(s, i);
    if (end >= 0) {
      i = end;
      continue;
    }
    if (s[i] === '(') depth += 1;
    else if (s[i] === ')' && --depth === 0) return i;
    i += 1;
  }
  return s.length;
};

// Splits a selector list at top-level commas.
const splitList = (s) => {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; ) {
    const end = skipAtom(s, i);
    if (end >= 0) {
      i = end;
      continue;
    }
    if (s[i] === '(') depth += 1;
    else if (s[i] === ')') depth -= 1;
    else if (s[i] === ',' && depth === 0) {
      parts.push(s.slice(start, i).trim());
      start = i + 1;
    }
    i += 1;
  }
  parts.push(s.slice(start).trim());
  return parts.filter(Boolean);
};

const NOT_OPEN = /^:not\(/i;

// Walks a selector; `onNot(arg)` returns the new argument of every :not(...), `onPseudo(name)` the
// replacement of every state pseudo-class outside :not(...).
const walk = (s, onNot, onPseudo) => {
  let out = '';
  for (let i = 0; i < s.length; ) {
    const end = skipAtom(s, i);
    if (end >= 0) {
      out += s.slice(i, end);
      i = end;
      continue;
    }
    if (s[i] === ':' && s[i + 1] === ':') {
      // a pseudo-element (::before): copy the colons, the name follows as plain text
      out += '::';
      i += 2;
      continue;
    }
    if (s[i] === ':') {
      const rest = s.slice(i);
      if (NOT_OPEN.test(rest)) {
        const open = i + 4;
        const close = closingParen(s, open);
        out += `${s.slice(i, open + 1)}${onNot(s.slice(open + 1, close))})`;
        i = close + 1;
        continue;
      }
      const match = PSEUDO.exec(rest);
      if (match) {
        out += onPseudo(match[1], match[0]);
        i += match[0].length;
        continue;
      }
    }
    out += s[i];
    i += 1;
  }
  return out;
};

// One selector -> the selectors that replace it: itself (with every :not(...) rewritten in place)
// and, when it has a state pseudo-class outside :not(...), its forced twin.
export const expandSelector = (selector) => {
  const inPlace = walk(
    selector,
    (arg) => splitList(arg).flatMap(expandSelector).join(', '),
    (_name, text) => text,
  );
  const twin = walk(inPlace, (arg) => arg, (name) => forced(STATE_OF[name]));
  return twin === inPlace ? [inPlace] : [inPlace, twin];
};

// A media query of width conditions only -> the container condition with the same conditions, or
// null when the query has anything else (print, prefers-reduced-motion, hover, orientation ...).
const WIDTH_FEATURE = /^\(\s*(?:(?:min-|max-)width\s*:[^()]+|[^()<>=]*(?:<=?|>=?|=)[^()]*)\)$/i;
const isWidthFeature = (feature) => {
  if (!WIDTH_FEATURE.test(feature)) return false;
  if (/^\(\s*(?:min-|max-)width\s*:/i.test(feature)) return true;
  // range syntax: exactly one side is the feature name "width"
  const names = feature.slice(1, -1).split(/<=?|>=?|=/).map((part) => part.trim());
  return names.length >= 2 && names.filter((part) => part.toLowerCase() === 'width').length === 1;
};

const containerCondition = (query) => {
  const conditions = query
    .trim()
    .replace(/^(?:only\s+)?(?:screen|all)\s+and\s+/i, '')
    .split(/\s+and\s+/i)
    .map((part) => part.trim());
  if (!conditions.length || !conditions.every(isWidthFeature)) return null;
  return conditions.join(' and ');
};

export const widthMediaToContainer = (params) => {
  const queries = splitList(params);
  const conditions = queries.map(containerCondition);
  if (!conditions.length || conditions.some((condition) => condition === null)) return null;
  if (conditions.length === 1) return conditions[0];
  // a media query list is an "or" of queries; container conditions cannot mix and / or unwrapped
  return conditions.map((condition) => (/\sand\s/i.test(condition) ? `(${condition})` : condition)).join(' or ');
};

/** Rewrites the widget CSS for Storybook; returns the input unchanged when nothing applies. */
export const rewriteWebCss = (css, from) => {
  const root = postcss.parse(css, { from });
  let changed = false;
  root.walkRules((rule) => {
    if (rule.parent?.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return;
    const selectors = rule.selectors.flatMap(expandSelector);
    if (selectors.join(',') !== rule.selectors.join(',')) {
      rule.selectors = selectors;
      changed = true;
    }
  });
  root.walkAtRules('media', (atRule) => {
    const condition = widthMediaToContainer(atRule.params);
    if (condition === null) return;
    atRule.name = 'container';
    atRule.params = `sb-view ${condition}`;
    changed = true;
  });
  return changed ? root.toString() : css;
};

// Widget CSS only; queries Vite adds on its own (direct, inline, used, t, v) are fine, any other
// query (?raw for the Koda tab, ?url ...) leaves the module untouched.
const WIDGET_CSS = /[\\/]web[\\/]components[\\/].+\.css$/i;
const HARMLESS_QUERY = new Set(['direct', 'inline', 'used', 'import', 't', 'v']);

export const isWidgetCss = (id) => {
  const [path, query = ''] = id.split('?');
  if (!WIDGET_CSS.test(path)) return false;
  if (!query) return true;
  return [...new URLSearchParams(query).keys()].every((key) => HARMLESS_QUERY.has(key));
};

export default function webStorybookCss() {
  return {
    name: 'web-storybook-css',
    enforce: 'pre',
    transform(code, id) {
      if (!isWidgetCss(id)) return null;
      const out = rewriteWebCss(code, id.split('?')[0]);
      return out === code ? null : { code: out, map: null };
    },
  };
}
