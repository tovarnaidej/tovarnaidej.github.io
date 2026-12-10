import React from 'react';
import PropTypes from 'prop-types';

import './button.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const buttonDefaults = {
  hierarchy: 'primary',
  size: 'medium',
  theme: 'light',
  fullWidth: false,
  disabled: false,
  type: 'button',
};

/** The Figma component sets, in Figma's order: FINAL / Button / Primary … Text. */
export const BUTTON_HIERARCHIES = ['primary', 'secondary', 'outline', 'text'];
/** Figma Size: Small 40, Medium 48, Large 56. */
export const BUTTON_SIZES = ['small', 'medium', 'large'];
/** The surface the button stands on: light (the Gumbi sets), blue (the header's Theme=Blue). */
export const BUTTON_THEMES = ['light', 'blue'];

/**
 * Gumb: a <button>, or an <a> when it has `href` (it looks the same). Figma: "FINAL / Button /
 * Primary | Secondary | Outline | Text", one widget with the four sets as its hierarchy. The
 * states Hover, Focus and Pressed are the element's own (pointer, keyboard focus, press);
 * Disabled is `disabled`. Every other prop goes to the element (onClick, name, aria-*, ref …).
 * `theme="blue"` is the primary button on a blue surface (Figma: the instance in the header,
 * Theme=Blue); the other hierarchies have no such look in Figma and stay as they are.
 */
export function Button({
  hierarchy = buttonDefaults.hierarchy,
  size = buttonDefaults.size,
  theme = buttonDefaults.theme,
  fullWidth = buttonDefaults.fullWidth,
  disabled = buttonDefaults.disabled,
  type = buttonDefaults.type,
  href,
  className,
  children,
  ...rest
}) {
  const classes = [
    'ms-button',
    `ms-button--${hierarchy}`,
    `ms-button--${size}`,
    theme === 'blue' && 'ms-button--theme-blue',
    fullWidth && 'ms-button--full-width',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const label = <span className="ms-button__label">{children}</span>;

  if (href !== undefined) {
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
  return (
    // eslint-disable-next-line react/button-has-type
    <button {...rest} className={classes} type={type} disabled={disabled}>
      {label}
    </button>
  );
}

Button.propTypes = {
  /** Figma component set: Primary (največ enkrat na vsebinsko območje), Secondary, Outline, Text. */
  hierarchy: PropTypes.oneOf(BUTTON_HIERARCHIES),
  /** Figma Size: small 40 px, medium 48 px, large 56 px visok. */
  size: PropTypes.oneOf(BUTTON_SIZES),
  /** Podlaga: light (privzeto) ali blue, primarni gumb na modri podlagi (Figma: primerek v glavi, Theme=Blue). */
  theme: PropTypes.oneOf(BUTTON_THEMES),
  /** Zapolni širino stolpca (mobilni obrazci); sicer se širina prilagodi besedilu. */
  fullWidth: PropTypes.bool,
  /** Figma State=Disabled. */
  disabled: PropTypes.bool,
  /** Atribut type gumba (ne velja za povezavo). */
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  /** S `href` je gumb povezava (`<a>`) z enakim videzom. */
  href: PropTypes.string,
  className: PropTypes.string,
  /** Besedilo gumba. */
  children: PropTypes.node.isRequired,
};
