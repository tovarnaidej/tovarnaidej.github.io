import React, { useEffect, useId, useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';

import checkSvg from './assets/check-modal.svg?raw';
import './modal.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const modalDefaults = {
  type: 'info',
  open: false,
  modal: true,
  closeLabel: 'Zapri okno',
};

/** Figma Type, in Figma's order. */
export const MODAL_TYPES = ['info', 'success', 'error', 'confirm'];

// The path of the original Figma icon (assets/check-modal.svg); its colour is the text colour.
const CHECK = /<path d="([^"]+)"/.exec(checkSvg)[1];

// The glyph of the status icon per type (Figma: a text, or Icon / Check / Modal). Confirm shows
// the Info icon in the Mobile layout only (modal.css).
const GLYPHS = { info: 'i', success: null, error: '!', confirm: 'i' };

/**
 * Modalno okno: a native <dialog>. Figma: "FINAL / Modal / Responsive" (Viewport × Type); the
 * Viewport Desktop / Mobile follows the dialog's own width (modal.css).
 *
 * `open` shows it. With `modal` (default) it is opened with showModal(): the rest of the page is
 * inert (the focus stays in the dialog), Escape closes, the browser focuses the first control
 * (the close button) and, when the dialog closes, the focus goes back to the element that had it
 * before. With `modal={false}` it is open in place (the open attribute: in the flow, no backdrop).
 *
 * Closing is the parent's: Escape, the × and a button without its own callback call `onClose`;
 * the parent sets `open` to false. Error and Confirm are an alertdialog (they need an answer).
 * The title labels the dialog (aria-labelledby), the text describes it (aria-describedby).
 * Every other prop goes to the <dialog>.
 */
export function Modal({
  type = modalDefaults.type,
  open = modalDefaults.open,
  modal = modalDefaults.modal,
  onClose,
  title,
  text,
  note,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  closeLabel = modalDefaults.closeLabel,
  className,
  ...rest
}) {
  const ref = useRef(null);
  const opener = useRef(null);
  const latest = useRef({ open, onClose });
  latest.current = { open, onClose };
  const id = useId();
  const titleId = `${id}-title`;
  const textId = `${id}-text`;

  // showModal() / close() follow `open` (a dialog in place has the attribute from the render).
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || !modal) return undefined;
    if (open && !dialog.open) {
      opener.current = document.activeElement;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [open, modal]);

  // Escape (cancel) and a close from outside React (form method="dialog", close()) go to onClose;
  // when the dialog has closed, the focus goes back to its opener.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    const onCancel = (event) => {
      if (!latest.current.onClose) return;
      event.preventDefault();
      latest.current.onClose(event);
    };
    const onClosed = (event) => {
      const back = opener.current;
      opener.current = null;
      if (back && back.isConnected && typeof back.focus === 'function') back.focus();
      if (latest.current.open && latest.current.onClose) latest.current.onClose(event);
    };
    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('close', onClosed);
    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('close', onClosed);
      // unmounted while open: back to the opener
      const back = opener.current;
      opener.current = null;
      if (back && back.isConnected && typeof back.focus === 'function') back.focus();
    };
  }, []);

  const glyph = type in GLYPHS ? GLYPHS[type] : GLYPHS.info;
  const classes = ['ms-modal', `ms-modal--${type}`, className].filter(Boolean).join(' ');
  const alert = type === 'error' || type === 'confirm';

  return (
    <dialog
      ref={ref}
      role={alert ? 'alertdialog' : undefined}
      aria-labelledby={titleId}
      aria-describedby={text ? textId : undefined}
      open={!modal && open ? true : undefined}
      {...rest}
      className={classes}
    >
      <div className="ms-modal__header">
        <span className="ms-modal__icon" aria-hidden="true">
          {glyph ? (
            <span className="ms-modal__glyph">
              <span className="ms-modal__glyph-text">{glyph}</span>
            </span>
          ) : (
            <svg className="ms-modal__check" width="20" height="33" viewBox="0 0 20 33" focusable="false">
              <path d={CHECK} fill="currentColor" />
            </svg>
          )}
        </span>
        <h2 className="ms-modal__title" id={titleId}>
          {title}
        </h2>
        <button className="ms-modal__close" type="button" aria-label={closeLabel} onClick={onClose}>
          <span className="ms-modal__close-glyph" aria-hidden="true">
            <span className="ms-modal__close-glyph-text">×</span>
          </span>
        </button>
      </div>
      <div className="ms-modal__divider" />
      <div className="ms-modal__content">
        {text && (
          <p className="ms-modal__text" id={textId}>
            {text}
          </p>
        )}
        {note && (
          <p className="ms-modal__note">
            <span className="ms-modal__note-text">{note}</span>
          </p>
        )}
      </div>
      {(primaryLabel || secondaryLabel) && (
        <div className={`ms-modal__actions${primaryLabel && secondaryLabel ? ' ms-modal__actions--pair' : ''}`}>
          {secondaryLabel && (
            <button className="ms-modal__button ms-modal__button--light" type="button" onClick={onSecondary ?? onClose}>
              <span className="ms-modal__button-label">{secondaryLabel}</span>
            </button>
          )}
          {primaryLabel && (
            <button className="ms-modal__button ms-modal__button--filled" type="button" onClick={onPrimary ?? onClose}>
              <span className="ms-modal__button-label">{primaryLabel}</span>
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}

Modal.propTypes = {
  /** Figma Type: info (Informacija), success (Uspeh), error (Napaka), confirm (Potrditev). */
  type: PropTypes.oneOf(MODAL_TYPES),
  /** Okno je odprto. Zapre ga starš (`open` = false), ko dobi `onClose`. */
  open: PropTypes.bool,
  /** Modalno (showModal: ozadje zatemnjeno in nedosegljivo) ali odprto na mestu (brez ozadja). */
  modal: PropTypes.bool,
  /** Zapiranje: Escape, gumb × in gumb brez lastnega klica. */
  onClose: PropTypes.func,
  /** Naslov okna (dostopno ime okna). */
  title: PropTypes.node.isRequired,
  /** Besedilo (opis okna). */
  text: PropTypes.node,
  /** Opomba pod besedilom (Figma: Error note, »Koda napake: E-104«). */
  note: PropTypes.node,
  /** Glavni gumb (poln): »Razumem«, »Zapri«, »Oddaj vlogo«, »Poskusi znova«. */
  primaryLabel: PropTypes.node,
  /** Klik na glavni gumb; brez njega gumb okno zapre (`onClose`). */
  onPrimary: PropTypes.func,
  /** Drugi gumb (obroba), levo od glavnega: »Nazaj«, »Prekliči«. */
  secondaryLabel: PropTypes.node,
  /** Klik na drugi gumb; brez njega gumb okno zapre (`onClose`). */
  onSecondary: PropTypes.func,
  /** Dostopno ime gumba ×. */
  closeLabel: PropTypes.string,
  className: PropTypes.string,
};
