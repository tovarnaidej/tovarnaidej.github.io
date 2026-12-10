import React, { useId, useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';

import './cookie-bar.css';

/** Figma Theme and State, in Figma's order. */
export const COOKIE_BAR_THEMES = ['primary', 'light'];
export const COOKIE_BAR_STATES = ['default', 'settings', 'saved', 'error'];

/** The title and description of each Figma State (used when `title` / `description` are left out). */
export const COOKIE_BAR_TEXTS = {
  default: {
    title: 'Piškotki na mSlovenija',
    description: 'Nujni piškotki omogočajo delovanje strani. Za druge piškotke potrebujemo vaše soglasje.',
  },
  settings: {
    title: 'Nastavitve piškotkov',
    description: 'Izberite, katere neobvezne piškotke dovoljujete. Izbiro lahko kadar koli spremenite.',
  },
  saved: { title: 'Nastavitve so shranjene', description: 'Vašo izbiro smo uspešno shranili.' },
  error: { title: 'Nastavitev ni bilo mogoče shraniti', description: 'Preverite povezavo in poskusite znova.' },
};

/** The button labels of the Figma variants. */
export const COOKIE_BAR_LABELS = {
  settings: 'Nastavitve',
  rejectOptional: 'Zavrni neobvezne',
  acceptAll: 'Sprejmi vse',
  cancel: 'Prekliči',
  save: 'Shrani izbiro',
  close: 'Zapri',
  retry: 'Poskusi znova',
};

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const cookieBarDefaults = {
  theme: 'primary',
  state: 'default',
  headingLevel: 2,
  moreLabel: 'Več o piškotkih',
  autoFocus: false,
};

/**
 * Pas za piškotke: the cookie consent bar. Figma: "FINAL / Cookie consent bar / Responsive"; its
 * buttons ("FINAL / Button / Cookies") are a part of this widget. Theme and State are props;
 * Viewport Desktop / Mobile follows the bar's own width (cookie-bar.css). Not modal: a <section>
 * named by its title (a region). Every other prop goes to the <section>.
 */
export function CookieBar({
  theme = cookieBarDefaults.theme,
  state = cookieBarDefaults.state,
  title,
  description,
  headingLevel = cookieBarDefaults.headingLevel,
  moreLabel = cookieBarDefaults.moreLabel,
  moreHref,
  labels,
  autoFocus = cookieBarDefaults.autoFocus,
  onAcceptAll,
  onRejectOptional,
  onSettings,
  onSave,
  onCancel,
  onClose,
  onRetry,
  children,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const titleId = `ms-cookie-bar-${useId().replace(/:/g, '')}-title`;
  const rootRef = useRef(null);
  const titleRef = useRef(null);
  const shownState = useRef(null);
  const text = { ...COOKIE_BAR_TEXTS[state] };
  if (title !== undefined) text.title = title;
  if (description !== undefined) text.description = description;
  const label = { ...COOKIE_BAR_LABELS, ...labels };
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;

  // Focus: into the bar when it opens in Settings (on a change of state, or when it is shown in
  // Settings with autoFocus), and to the new title when the state changes while the focus is in the
  // bar or was lost with it (the focused button went with the old state: the focus is on <body>).
  useLayoutEffect(() => {
    const before = shownState.current;
    shownState.current = state;
    const changed = before !== null && before !== state;
    const active = document.activeElement;
    const lost = !active || active === document.body || rootRef.current.contains(active);
    if ((state === 'settings' && (changed || (before === null && autoFocus))) || (changed && lost)) {
      titleRef.current?.focus();
    }
  }, [state, autoFocus]);

  const button = (role, key, onClick) => (
    <button
      type="button"
      className={`ms-cookie-bar__button ms-cookie-bar__button--${role} ms-cookie-bar__button--${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`}
      onClick={onClick}
    >
      <span className="ms-cookie-bar__button-label">
        <span className="ms-cookie-bar__button-text">{label[key]}</span>
      </span>
    </button>
  );

  let actions;
  if (state === 'default') {
    actions = (
      <>
        <div className="ms-cookie-bar__row">
          {button('secondary', 'settings', onSettings)}
          {button('secondary', 'rejectOptional', onRejectOptional)}
        </div>
        {button('primary', 'acceptAll', onAcceptAll)}
      </>
    );
  } else if (state === 'settings') {
    actions = (
      <>
        {button('secondary', 'cancel', onCancel)}
        {button('primary', 'save', onSave)}
      </>
    );
  } else if (state === 'saved') actions = button('primary', 'close', onClose);
  else actions = button('primary', 'retry', onRetry);

  // Saved is a status, Error an alert: the same element, its role and text change together.
  const live =
    state === 'saved'
      ? { role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }
      : state === 'error'
        ? { role: 'alert', 'aria-live': 'assertive', 'aria-atomic': 'true' }
        : {};

  const classes = ['ms-cookie-bar', `ms-cookie-bar--${theme}`, `ms-cookie-bar--${state}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <section {...rest} ref={rootRef} className={classes} aria-labelledby={titleId}>
      <div className="ms-cookie-bar__bar">
        <div className="ms-cookie-bar__content" {...live}>
          <Heading className="ms-cookie-bar__title" id={titleId} ref={titleRef} tabIndex={-1}>
            {text.title}
          </Heading>
          <p className="ms-cookie-bar__description">{text.description}</p>
          {state === 'settings' && children}
          {state === 'default' && moreHref !== undefined && (
            <a className="ms-cookie-bar__more" href={moreHref}>
              {moreLabel}
            </a>
          )}
        </div>
        <div className="ms-cookie-bar__actions">{actions}</div>
      </div>
    </section>
  );
}

CookieBar.propTypes = {
  /** Figma Theme: `primary` (moder pas) ali `light` (bel pas). */
  theme: PropTypes.oneOf(COOKIE_BAR_THEMES),
  /** Figma State: `default` (soglasje), `settings` (nastavitve), `saved` (shranjeno), `error` (napaka). */
  state: PropTypes.oneOf(COOKIE_BAR_STATES),
  /** Naslov; privzeto besedilo Figma variante stanja. */
  title: PropTypes.node,
  /** Opis pod naslovom; privzeto besedilo Figma variante stanja. */
  description: PropTypes.node,
  /** Raven naslova: 2 → `<h2>` … 6 → `<h6>`; videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  /** Besedilo povezave do pravil o piškotkih (samo stanje Default). */
  moreLabel: PropTypes.node,
  /** Cilj povezave »Več o piškotkih«; brez njega povezave ni. */
  moreHref: PropTypes.string,
  /** Oznake gumbov (settings, rejectOptional, acceptAll, cancel, save, close, retry); manjkajoče so iz Figme. */
  labels: PropTypes.shape(Object.fromEntries(Object.keys(COOKIE_BAR_LABELS).map((key) => [key, PropTypes.node]))),
  /** Fokus na naslov tudi, ko se pas pokaže že v stanju Settings (ob prehodu v Settings vedno). */
  autoFocus: PropTypes.bool,
  /** »Sprejmi vse« (Default). */
  onAcceptAll: PropTypes.func,
  /** »Zavrni neobvezne« (Default). */
  onRejectOptional: PropTypes.func,
  /** »Nastavitve« (Default). */
  onSettings: PropTypes.func,
  /** »Shrani izbiro« (Settings). */
  onSave: PropTypes.func,
  /** »Prekliči« (Settings). */
  onCancel: PropTypes.func,
  /** »Zapri« (Saved). */
  onClose: PropTypes.func,
  /** »Poskusi znova« (Error). */
  onRetry: PropTypes.func,
  /** Vsebina nastavitev (kategorije piškotkov) pod opisom v stanju Settings; Figma je ne riše. */
  children: PropTypes.node,
  className: PropTypes.string,
};
