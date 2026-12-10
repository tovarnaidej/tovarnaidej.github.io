import React, { useEffect } from 'react';

import { addons } from 'storybook/preview-api';

import { EVENT_HTML, EVENT_REQUEST, PARAM_KEY } from './code.js';

// As parameters.html.transform in .storybook/preview.jsx (+ removeEmptyComments): no data-*
// attributes (data-force, data-code-root, the widget's own state hooks), no empty comments, and
// no empty style attribute (a screenshot tool leaves one on an input after hiding its caret).
const cleanHtml = (html) =>
  html
    .replace(/\s+data-[a-zA-Z0-9_-]+="[^"]*"/g, '')
    .replace(/\s+data-[a-zA-Z0-9_-]+='[^']*'/g, '')
    .replace(/\s+style=""/g, '')
    .replace(/<!--\s*-->/g, '');

const parseProps = (root) => {
  try {
    return root.dataset.codeProps ? JSON.parse(root.dataset.codeProps) : null;
  } catch {
    return null;
  }
};

// Every outermost [data-code-root] of the story (StoryFrame): its markup, and the props its widget
// is rendered with when the story gave them (StoryFrame's props). null without such an element.
const readCode = (canvas) => {
  const roots = [...canvas.querySelectorAll('[data-code-root]')].filter(
    (root) => !root.parentElement?.closest('[data-code-root]'),
  );
  if (!roots.length) return null;
  return {
    html: roots.map((root) => cleanHtml(root.innerHTML)).join('\n'),
    props: roots.map(parseProps).filter(Boolean),
  };
};

// Sends the story's HTML to the Koda panel after the render and after every DOM change (coalesced
// to one message per frame), and again when the panel asks for it (it may mount later).
function WebCodeReporter({ canvas, storyId, children }) {
  useEffect(() => {
    if (!canvas) return undefined;
    const channel = addons.getChannel();
    let frame = 0;
    let last;
    const emit = (always) => {
      const code = readCode(canvas);
      const key = JSON.stringify(code);
      if (!always && key === last) return;
      last = key;
      channel.emit(EVENT_HTML, { storyId, html: code?.html ?? null, props: code?.props ?? [] });
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        emit(false);
      });
    };
    const onRequest = (request) => {
      if (!request?.storyId || request.storyId === storyId) emit(true);
    };
    const observer = new MutationObserver(schedule);
    observer.observe(canvas, { childList: true, subtree: true, attributes: true, characterData: true });
    channel.on(EVENT_REQUEST, onRequest);
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      channel.off(EVENT_REQUEST, onRequest);
    };
  }, [canvas, storyId]);
  return children;
}

/** Global decorator of the web Storybook: only stories with parameters.webCode.component report. */
export const withWebCode = (Story, context) => {
  if (!context.parameters?.[PARAM_KEY]?.component) return <Story />;
  return (
    <WebCodeReporter canvas={context.canvasElement} storyId={context.id}>
      <Story />
    </WebCodeReporter>
  );
};
