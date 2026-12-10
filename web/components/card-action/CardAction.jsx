import React from 'react';
import PropTypes from 'prop-types';

import './card-action.css';

/**
 * Akcija kartice: the call to action at the bottom of a card (a label and an arrow). Figma:
 * "FINAL / Link / Card action" (5272:655). It is not a link of its own: the card is one link (its
 * title), so this row only shows where the card leads and is hidden from assistive technology.
 * Used by Kartica storitve and Kartica novice.
 */
export function CardAction({ label, className }) {
  return (
    <span className={['ms-card-action', className].filter(Boolean).join(' ')} aria-hidden="true">
      <span className="ms-card-action__label">{label}</span>
      <svg className="ms-card-action__icon" width="18" height="20" viewBox="0 0 18 20" focusable="false">
        <path
          d="M9.20455 17.473L7.88778 16.169L11.8317 12.2251H2.25V10.3203H11.8317L7.88778 6.38281L9.20455 5.07244L15.4048 11.2727L9.20455 17.473Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

CardAction.propTypes = {
  /** Besedilo akcije (»Odpri storitev«, »Preberi novico«). */
  label: PropTypes.string.isRequired,
  className: PropTypes.string,
};
