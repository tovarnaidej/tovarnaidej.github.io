import React, { useId, useState } from 'react';
import PropTypes from 'prop-types';

import expandSvg from './assets/expand-faq--state-collapsed.svg?raw';
import collapseSvg from './assets/collapse-faq.svg?raw';
import './accordion.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const accordionDefaults = {
  headingLevel: 3,
  multiple: true,
};

// The chevron of the original Figma icon (assets/*.svg, 32 × 32): its path, not the circle (the
// circle's colour depends on the state, accordion.css draws it). The chevron is the 20 × 20 frame
// at 6, 6 of the icon, hence the viewBox.
const chevronPath = (svg) => [...svg.matchAll(/<path d="([^"]+)"/g)].map((match) => match[1]).find((d) => !d.startsWith('M0 16'));
const EXPAND = chevronPath(expandSvg);
const COLLAPSE = chevronPath(collapseSvg);

/**
 * Harmonika (pogosta vprašanja): questions that open their answers. Figma: "FINAL / Accordion /
 * FAQ". Every item is a disclosure: the question is a button in a heading, the answer a region that
 * is hidden while closed. Viewport Desktop / Mobile follows the available width (accordion.css);
 * Hover and Focused are the button's own states, Expanded and Disabled come from the props.
 *
 * Open items: `open` (controlled, with `onOpenChange`) or `defaultOpen`; both are lists of item ids
 * (an item without `id` has its index as a string).
 */
export function Accordion({
  items = [],
  headingLevel = accordionDefaults.headingLevel,
  multiple = accordionDefaults.multiple,
  open,
  defaultOpen = [],
  onOpenChange,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const baseId = `ms-accordion-${useId().replace(/:/g, '')}`;
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const opened = open ?? ownOpen;
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const idOf = (item, index) => item.id ?? String(index);

  const toggle = (id) => {
    const isOpen = opened.includes(id);
    let next;
    if (isOpen) next = opened.filter((x) => x !== id);
    else next = multiple ? [...opened, id] : [id];
    if (open === undefined) setOwnOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div {...rest} className={['ms-accordion', className].filter(Boolean).join(' ')}>
      {items.map((item, index) => {
        const id = idOf(item, index);
        const isOpen = opened.includes(id) && !item.disabled;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        const classes = [
          'ms-accordion__item',
          isOpen && 'ms-accordion__item--open',
          item.disabled && 'ms-accordion__item--disabled',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <div className={classes} key={id}>
            <Heading className="ms-accordion__heading">
              <button
                type="button"
                className="ms-accordion__trigger"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled || undefined}
                onClick={() => toggle(id)}
              >
                <span className="ms-accordion__question">
                  <span className="ms-accordion__question-text">{item.question}</span>
                </span>
                <span className="ms-accordion__icon" aria-hidden="true">
                  <svg className="ms-accordion__chevron" viewBox="6 6 20 20" focusable="false">
                    <path d={isOpen ? COLLAPSE : EXPAND} />
                  </svg>
                </span>
              </button>
            </Heading>
            <div className="ms-accordion__panel" id={panelId} role="region" aria-labelledby={triggerId} hidden={!isOpen}>
              <div className="ms-accordion__divider" />
              <div className="ms-accordion__answer">
                <div className="ms-accordion__content">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

Accordion.propTypes = {
  /**
   * Vprašanja: `question` (besedilo gumba), `answer` (vsebina: `p`, samostojna `a`, samostojen
   * `strong`, `ul` / `ol`), `id` (za `open`; privzeto indeks) in `disabled`.
   */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      question: PropTypes.node.isRequired,
      answer: PropTypes.node,
      disabled: PropTypes.bool,
    }),
  ).isRequired,
  /** Raven naslova vprašanj: 2 → `<h2>` … 6 → `<h6>`; videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  /** Več odprtih hkrati; `false`: odprtje enega zapre ostale. */
  multiple: PropTypes.bool,
  /** Odprta vprašanja (id-ji), nadzorovano skupaj z `onOpenChange`. */
  open: PropTypes.arrayOf(PropTypes.string),
  /** Odprta vprašanja ob prvem izrisu (nenadzorovano). */
  defaultOpen: PropTypes.arrayOf(PropTypes.string),
  /** Klic z novim seznamom odprtih id-jev. */
  onOpenChange: PropTypes.func,
  className: PropTypes.string,
};
