import React from 'react';

import './showcase.css';

/**
 * Storybook only: the layout of "Vse različice" (every variant of a Figma component set, one
 * below the other, each with its name). data-variant carries the Figma variant name, so the
 * comparison with Figma (tools/web-figma) can find the widget of a variant.
 */
export function Showcase({ children }) {
  return <div className="sb-showcase">{children}</div>;
}

export function ShowcaseItem({ label, note, variant, children }) {
  return (
    <section className="sb-showcase__item" data-variant={variant}>
      <header className="sb-showcase__caption">
        <span className="sb-showcase__label">{label}</span>
        {note && <span className="sb-showcase__note">{note}</span>}
      </header>
      {children}
    </section>
  );
}
