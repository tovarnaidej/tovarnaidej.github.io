import React from 'react';
import PropTypes from 'prop-types';

import './breadcrumbs.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const breadcrumbsDefaults = {
  label: 'Drobtinice',
  backLabel: 'Nazaj',
  disabled: false,
};

/**
 * Drobtinice (breadcrumbs): where the page is in the site, with links to the levels above it.
 * Figma: "FINAL / Navigation / Breadcrumbs". The last item is the current page (not a link,
 * aria-current="page"). Viewport Desktop / Mobile follows the available width (breadcrumbs.css):
 * narrow, only the parent level shows, as "‹ Nazaj", before the current page.
 */
export function Breadcrumbs({
  items = [],
  label = breadcrumbsDefaults.label,
  backLabel = breadcrumbsDefaults.backLabel,
  disabled = breadcrumbsDefaults.disabled,
  className,
  ...rest
}) {
  const classes = ['ms-breadcrumbs', disabled && 'ms-breadcrumbs--disabled', className].filter(Boolean).join(' ');
  const last = items.length - 1;

  return (
    <nav {...rest} className={classes} aria-label={label}>
      <ol className="ms-breadcrumbs__list">
        {items.map((item, index) => (
          <li className="ms-breadcrumbs__item" key={item.id ?? index}>
            {index > 0 && (
              <span className="ms-breadcrumbs__separator" aria-hidden="true">
                ›
              </span>
            )}
            {index === last ? (
              <span className="ms-breadcrumbs__current" aria-current="page">
                <span className="ms-breadcrumbs__current-text">{item.label}</span>
              </span>
            ) : (
              // disabled: no href, so the link is plain text (not focusable, no link role)
              <a className="ms-breadcrumbs__link" href={disabled ? undefined : item.href}>
                <span className="ms-breadcrumbs__label">{item.label}</span>
                {index === last - 1 && (
                  // the parent level when the width is narrow (Figma Viewport=Mobile): "‹ Nazaj"
                  <span className="ms-breadcrumbs__back">
                    <span aria-hidden="true">‹ </span>
                    {backLabel}
                  </span>
                )}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

Breadcrumbs.propTypes = {
  /**
   * Ravni od začetne strani do trenutne: oznaka in povezava (`href`). Zadnja je trenutna stran
   * (ni povezava, `aria-current="page"`).
   */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.node.isRequired,
      href: PropTypes.string,
    }),
  ).isRequired,
  /** Dostopno ime navigacije (`aria-label`). */
  label: PropTypes.string,
  /** Besedilo povezave na nadrejeno raven v ozki postavitvi (»‹ Nazaj«). */
  backLabel: PropTypes.string,
  /** Onemogočeno: povezave so navadno besedilo, sivo, prosojnost 72 %. */
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
