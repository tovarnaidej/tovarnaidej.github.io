// Tests of the Vite plugin web-storybook-css (vite-web-css.js).
// Run: node .storybook-web/vite-web-css.test.mjs
import assert from 'node:assert/strict';

import webStorybookCss, { isWidgetCss, rewriteWebCss } from './vite-web-css.js';

const H = ':is([data-force~="hover"] *)';
const A = ':is([data-force~="active"] *)';
const F = ':is([data-force~="focus"] *)';

// whitespace-insensitive comparison of CSS text
const squash = (css) => css.replace(/\s+/g, ' ').replace(/\s*([{};,])\s*/g, '$1').trim();
const same = (actual, expected) => assert.equal(squash(actual), squash(expected));

const tests = {
  'simple hover': () => {
    same(rewriteWebCss('.a:hover { color: red; }'), `.a:hover, .a${H} { color: red; }`);
  },
  'hover with a descendant and a pseudo-element': () => {
    same(
      rewriteWebCss('.card:hover .card__title::after { opacity: 1; }'),
      `.card:hover .card__title::after, .card${H} .card__title::after { opacity: 1; }`,
    );
  },
  'active': () => {
    same(rewriteWebCss('.a:active { top: 1px; }'), `.a:active, .a${A} { top: 1px; }`);
  },
  'selector list': () => {
    same(
      rewriteWebCss('.a:hover, .b, .c:focus { color: red; }'),
      `.a:hover, .a${H}, .b, .c:focus, .c${F} { color: red; }`,
    );
  },
  'focus-visible and focus-within map to focus': () => {
    same(
      rewriteWebCss('.a:focus-visible { outline: 0; } .b:focus-within .c { color: red; }'),
      `.a:focus-visible, .a${F} { outline: 0; } .b:focus-within .c, .b${F} .c { color: red; }`,
    );
  },
  'two states in one selector become one twin': () => {
    same(rewriteWebCss('.a:hover:focus { color: red; }'), `.a:hover:focus, .a${H}${F} { color: red; }`);
  },
  'whole pseudo-class names only': () => {
    const css = '.a:hovered { color: red; } .b[data-x=":hover"] { color: red; } .c::focus-ring { x: 1; }';
    assert.equal(rewriteWebCss(css), css);
  },
  'not(:hover) is replaced in place': () => {
    same(rewriteWebCss('.a:not(:hover) { color: red; }'), `.a:not(:hover, ${H}) { color: red; }`);
  },
  'not(...) inside a selector with a state outside it': () => {
    same(
      rewriteWebCss('.a:focus:not(:focus-visible) { outline: 0; }'),
      `.a:focus:not(:focus-visible, ${F}), .a${F}:not(:focus-visible, ${F}) { outline: 0; }`,
    );
  },
  'hover inside @media (hover: hover)': () => {
    same(
      rewriteWebCss('@media (hover: hover) { .a:hover { color: red; } }'),
      `@media (hover: hover) { .a:hover, .a${H} { color: red; } }`,
    );
  },
  'width media becomes a container query': () => {
    same(
      rewriteWebCss('@media (max-width: 600px) { .a { width: 100%; } }'),
      '@container sb-view (max-width: 600px) { .a { width: 100%; } }',
    );
    same(
      rewriteWebCss('@media screen and (min-width: 600px) and (max-width: 1023px) { .a { x: 1; } }'),
      '@container sb-view (min-width: 600px) and (max-width: 1023px) { .a { x: 1; } }',
    );
    same(
      rewriteWebCss('@media (width >= 1024px) { .a { x: 1; } }'),
      '@container sb-view (width >= 1024px) { .a { x: 1; } }',
    );
    same(
      rewriteWebCss('@media (600px <= width < 1024px) { .a { x: 1; } }'),
      '@container sb-view (600px <= width < 1024px) { .a { x: 1; } }',
    );
  },
  'non-width media stays untouched': () => {
    const css = [
      '@media print { .a { display: none; } }',
      '@media (prefers-reduced-motion: reduce) { .a { transition: none; } }',
      '@media (hover: hover) { .a { color: red; } }',
      '@media (orientation: portrait) and (max-width: 600px) { .a { x: 1; } }',
      '@media screen { .a { x: 1; } }',
      '@media (min-height: 600px) { .a { x: 1; } }',
    ].join('\n');
    assert.equal(rewriteWebCss(css), css);
  },
  'nothing to rewrite returns the input unchanged': () => {
    const css = '/* tokens */\n.a {\n  color: var(--x);\n}\n\n.b > .c { margin: 0 }\n';
    assert.equal(rewriteWebCss(css), css);
  },
  'only widget CSS without other queries is transformed': () => {
    assert.ok(isWidgetCss('D:/repo/web/components/demo/demo.css'));
    assert.ok(isWidgetCss('D:\\repo\\web\\components\\demo\\demo.css'));
    assert.ok(isWidgetCss('/repo/web/components/demo/demo.css?direct'));
    assert.ok(!isWidgetCss('/repo/web/components/demo/demo.css?raw'));
    assert.ok(!isWidgetCss('/repo/web/components/demo/demo.css?url'));
    assert.ok(!isWidgetCss('/repo/web/tokens.css'));
    assert.ok(!isWidgetCss('/repo/web/storybook/story-frame.css'));
    assert.ok(!isWidgetCss('/repo/web/components/demo/Demo.jsx'));
    const plugin = webStorybookCss();
    assert.equal(plugin.enforce, 'pre');
    assert.equal(plugin.transform('.a:hover{}', '/repo/web/components/x/x.css?raw'), null);
    assert.ok(plugin.transform('.a:hover{}', '/repo/web/components/x/x.css').code.includes(H));
  },
};

let failed = 0;
for (const [name, test] of Object.entries(tests)) {
  try {
    test();
    console.log(`ok   ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL ${name}\n${error.message}`);
  }
}
console.log(failed ? `${failed} failed` : `all ${Object.keys(tests).length} passed`);
process.exitCode = failed ? 1 : 0;
