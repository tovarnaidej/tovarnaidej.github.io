import React from 'react';

import './story-frame.css';

/**
 * Storybook only: the frame every web widget story renders in.
 * - `force` ("hover", "focus", "active", several separated by spaces): data-force on the outer
 *   element; the widget CSS shows that state (its selectors get a forced twin in Storybook,
 *   .storybook-web/vite-web-css.js).
 * - `width` (px): the width of the view, the container "sb-view" the widget's width @media rules
 *   are measured against in Storybook (full width when not set).
 * - `surface` (a CSS colour): the surface behind the widget, 16 px around the view (a widget drawn
 *   for a coloured bar: Gumb and Iskalnik with theme="blue").
 * - `props`: the props the widget inside is rendered with, for the React tab of Koda. Without it
 *   the tab shows the story's args (fine when the args are the widget's props one to one).
 * - the element with data-code-root is what the Koda tab shows as HTML (its content only).
 * Nothing of this frame ends up in the Koda tab or in widget CSS.
 */
export function StoryFrame({ force, width, surface, props, children }) {
  const view = (
    <div className="sb-frame__view" style={width ? { width: `${width}px` } : undefined}>
      <div className="sb-frame__code" data-code-root="" data-code-props={props ? JSON.stringify(props) : undefined}>
        {children}
      </div>
    </div>
  );
  return (
    <div className="sb-frame" data-force={force || undefined}>
      {surface ? (
        <div className={`sb-frame__surface${width ? ' sb-frame__surface--fit' : ''}`} style={{ backgroundColor: surface }}>
          {view}
        </div>
      ) : (
        view
      )}
    </div>
  );
}
