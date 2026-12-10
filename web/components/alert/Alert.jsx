import React from 'react';
import PropTypes from 'prop-types';

import checkSvg from './assets/check-alerts--appearance-primary-viewport-desktop.svg?raw';
import arrowSvg from './assets/arrow-right-alerts.svg?raw';
import './alert.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const alertDefaults = {
  type: 'information',
  theme: 'primary',
  linkArrow: false,
  closeLabel: 'Zapri obvestilo',
};

/** Figma Type, in Figma's order. */
export const ALERT_TYPES = ['success', 'warning', 'error', 'information'];
/** Figma Theme: Primary (the component set) and Light (the separate Light components). */
export const ALERT_THEMES = ['primary', 'light'];

// The paths of the original Figma icons (assets/*.svg); the colour is the text colour (alert.css).
const pathOf = (svg) => /<path d="([^"]+)"/.exec(svg)[1];
const CHECK = pathOf(checkSvg);
const ARROW = pathOf(arrowSvg);

// Per type: the glyph of the status icon (Figma: a text, or the check icon), the word a screen
// reader hears before the title (the icon and the colour do not say it), and the live region role.
const TYPES = {
  success: { glyph: null, label: 'Uspešno', role: 'status' },
  warning: { glyph: '!', label: 'Opozorilo', role: 'alert' },
  error: { glyph: '×', label: 'Napaka', role: 'alert' },
  information: { glyph: 'i', label: 'Obvestilo', role: 'status' },
};

/**
 * Obvestilo (alert): a status icon, a title, a message, an optional link and an optional close
 * button. Figma: "FINAL / Alert / Responsive" (Theme=Primary) and "FINAL / Alert / Responsive /
 * Light / <Type> / <Viewport>". Viewport Desktop / Mobile follows the available width (alert.css).
 *
 * Success and Information are a polite live region (role="status"), Warning and Error an assertive
 * one (role="alert"); `role` overrides it. The icon is decorative: the type is read as a word
 * before the title (`typeLabel`). The link is an <a> with `linkHref`, else a <button> with
 * `onLinkClick`; the close button is there when `onClose` is given. Every other prop goes to the
 * outer <div>.
 */
export function Alert({
  type = alertDefaults.type,
  theme = alertDefaults.theme,
  title,
  message,
  linkLabel,
  linkHref,
  onLinkClick,
  linkArrow = alertDefaults.linkArrow,
  onClose,
  closeLabel = alertDefaults.closeLabel,
  typeLabel,
  className,
  ...rest
}) {
  const kind = TYPES[type] ?? TYPES.information;
  const classes = ['ms-alert', `ms-alert--${theme}`, `ms-alert--${type}`, className].filter(Boolean).join(' ');

  const linkContent = (
    <>
      <span className="ms-alert__link-label">{linkLabel}</span>
      {linkArrow && (
        <svg className="ms-alert__link-arrow" width="14" height="21" viewBox="0 0 14 21" aria-hidden="true" focusable="false">
          <path d={ARROW} fill="currentColor" />
        </svg>
      )}
    </>
  );

  return (
    <div role={kind.role} {...rest} className={classes}>
      <div className="ms-alert__body">
        <span className="ms-alert__icon">
          {kind.glyph ? (
            <span className="ms-alert__glyph" aria-hidden="true">
              <span className="ms-alert__glyph-text">{kind.glyph}</span>
            </span>
          ) : (
            <svg className="ms-alert__check" width="16" height="27" viewBox="0 0 16 27" aria-hidden="true" focusable="false">
              <path d={CHECK} fill="currentColor" />
            </svg>
          )}
          <span className="ms-alert__type">{`${typeLabel ?? kind.label}: `}</span>
        </span>
        <div className="ms-alert__content">
          <p className="ms-alert__title">{title}</p>
          {message && <p className="ms-alert__message">{message}</p>}
          {linkLabel &&
            (linkHref ? (
              <a className="ms-alert__link" href={linkHref} onClick={onLinkClick}>
                {linkContent}
              </a>
            ) : (
              <button className="ms-alert__link" type="button" onClick={onLinkClick}>
                {linkContent}
              </button>
            ))}
        </div>
        {onClose && (
          <button className="ms-alert__close" type="button" aria-label={closeLabel} onClick={onClose}>
            <span className="ms-alert__close-glyph" aria-hidden="true">
              <span className="ms-alert__close-glyph-text">×</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

Alert.propTypes = {
  /** Figma Type: success (Uspešno), warning (Opozorilo), error (Napaka), information (Obvestilo). */
  type: PropTypes.oneOf(ALERT_TYPES),
  /** Figma Theme: primary (modra podlaga) ali light (bela podlaga, barvni rob). */
  theme: PropTypes.oneOf(ALERT_THEMES),
  /** Naslov: kratek, najprej pove bistvo. */
  title: PropTypes.node.isRequired,
  /** Razlaga z naslednjim korakom. */
  message: PropTypes.node,
  /** Besedilo povezave (»Poglej podrobnosti«, »Poskusi znova«); brez njega povezave ni. */
  linkLabel: PropTypes.node,
  /** Cilj povezave; brez njega je povezava gumb (`onLinkClick`). */
  linkHref: PropTypes.string,
  /** Klik na povezavo ali gumb povezave. */
  onLinkClick: PropTypes.func,
  /** Puščica za besedilom povezave (Figma: Link / With arrow / Alerts). */
  linkArrow: PropTypes.bool,
  /** Zapiranje: z njim je v obvestilu gumb ×; obvestilo skrije starš. */
  onClose: PropTypes.func,
  /** Dostopno ime gumba za zapiranje. */
  closeLabel: PropTypes.string,
  /** Beseda, ki jo bralnik zaslona prebere pred naslovom (privzeto po vrsti: »Napaka« …). */
  typeLabel: PropTypes.string,
  className: PropTypes.string,
};
