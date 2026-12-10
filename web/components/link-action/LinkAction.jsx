import React from 'react';
import PropTypes from 'prop-types';

import './link-action.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const linkActionDefaults = {
  disabled: false,
};

/**
 * Povezava z dejanjem: a link that stands on its own ("Preberi več"), 40 px high. Figma: "FINAL /
 * Link / Action" (Type=Link). Hover, Focus, Pressed and Visited are the link's own states;
 * Disabled is `disabled` (a link without href). Every other prop goes to the <a>.
 */
export function LinkAction({ href, disabled = linkActionDefaults.disabled, className, children, ...rest }) {
  const classes = ['ms-link-action', className].filter(Boolean).join(' ');
  const label = <span className="ms-link-action__label">{children}</span>;
  // A link cannot be disabled: without href it is not focusable and does nothing.
  return disabled ? (
    <a {...rest} className={classes} role="link" aria-disabled="true">
      {label}
    </a>
  ) : (
    <a {...rest} className={classes} href={href}>
      {label}
    </a>
  );
}

LinkAction.propTypes = {
  /** Cilj povezave. */
  href: PropTypes.string.isRequired,
  /** Figma State=Disabled: povezava brez `href`, ni je mogoče izbrati. */
  disabled: PropTypes.bool,
  className: PropTypes.string,
  /** Besedilo povezave. */
  children: PropTypes.node.isRequired,
};
