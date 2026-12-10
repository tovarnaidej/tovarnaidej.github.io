import React from 'react';
import PropTypes from 'prop-types';

import './download-button.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const downloadButtonDefaults = {
  size: 'medium',
  fullWidth: false,
  disabled: false,
  type: 'button',
};

/** Figma Size: Small 40, Medium 48, Large 56. */
export const DOWNLOAD_BUTTON_SIZES = ['small', 'medium', 'large'];

/** The icon of the Figma instance "Download icon" (assets/download.svg), in the text colour. */
function DownloadIcon() {
  return (
    <svg className="ms-download-button__icon" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path d="M10 3V13M14 9L10 13L6 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 16H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Gumb za prenos: a download icon and a label. Figma: "FINAL / Button / Download". With `href` it
 * is a link to the file (<a>, `download` passes through: the file name or true); without, a
 * <button> (a download the page starts itself). The states Hover, Focus and Pressed are the
 * element's own; Disabled is `disabled`. Every other prop goes to the element.
 */
export function DownloadButton({
  size = downloadButtonDefaults.size,
  fullWidth = downloadButtonDefaults.fullWidth,
  disabled = downloadButtonDefaults.disabled,
  type = downloadButtonDefaults.type,
  href,
  className,
  children,
  ...rest
}) {
  const classes = [
    'ms-download-button',
    `ms-download-button--${size}`,
    fullWidth && 'ms-download-button--full-width',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      <DownloadIcon />
      <span className="ms-download-button__label">{children}</span>
    </>
  );

  if (href !== undefined) {
    // A link cannot be disabled: without href (and download) it is not focusable and does nothing.
    if (disabled) {
      const { download, ...other } = rest;
      return (
        <a {...other} className={classes} role="link" aria-disabled="true">
          {content}
        </a>
      );
    }
    return (
      <a {...rest} className={classes} href={href}>
        {content}
      </a>
    );
  }
  return (
    // eslint-disable-next-line react/button-has-type
    <button {...rest} className={classes} type={type} disabled={disabled}>
      {content}
    </button>
  );
}

DownloadButton.propTypes = {
  /** Figma Size: small 40 px, medium 48 px, large 56 px visok. */
  size: PropTypes.oneOf(DOWNLOAD_BUTTON_SIZES),
  /** Zapolni širino stolpca (mobilni obrazci); sicer se širina prilagodi vsebini. */
  fullWidth: PropTypes.bool,
  /** Figma State=Disabled. */
  disabled: PropTypes.bool,
  /** Atribut type gumba (ne velja za povezavo). */
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  /** Naslov datoteke: gumb je povezava (`<a>`); `download` (ime datoteke) se prenese. */
  href: PropTypes.string,
  className: PropTypes.string,
  /** Besedilo gumba (»Prenesi«, lahko z vrsto in velikostjo datoteke). */
  children: PropTypes.node.isRequired,
};
