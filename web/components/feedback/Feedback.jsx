import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

import checkSvg from './assets/check-filters.svg?raw';
import './feedback.css';

/** Figma State, in Figma's order, and the state after sending (not in Figma: FIGMA.md, Predpostavke). */
export const FEEDBACK_STATES = ['prompt', 'form', 'sent'];

/** The texts of the Figma variants (and of the state after sending, which Figma does not draw). */
export const FEEDBACK_TEXTS = {
  question: 'Je bila ta vsebina uporabna?',
  hint: 'Vaš odziv nam pomaga izboljševati spletne vsebine.',
  yes: 'Da, bila je',
  no: 'Ne povsem',
  formTitle: 'Kaj bi lahko izboljšali?',
  formDescription:
    'Opišite, kaj ste iskali ali kaj ni bilo jasno. Ne vključujte imen, številk dokumentov ali drugih osebnih podatkov.',
  fieldLabel: 'Vaš odziv',
  placeholder: 'Vnesite komentar …',
  countUnit: 'znakov',
  reply: 'Želim odgovor po e-pošti',
  cancel: 'Prekliči',
  submit: 'Pošlji odziv',
  sentTitle: 'Hvala za vaš odziv.',
  sentDescription: 'Upoštevali ga bomo pri urejanju spletnih vsebin.',
};

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const feedbackDefaults = {
  defaultState: 'prompt',
  headingLevel: 2,
  maxLength: 1000,
  defaultText: '',
  defaultReply: false,
};

// The path of the original Figma icon (assets/check-filters.svg); its colour is the CSS colour.
const CHECK_PATH = /<path d="([^"]+)"/.exec(checkSvg)[1];

/** State that follows a prop when it is given (controlled) and keeps its own value otherwise. */
function useMaybeControlled(value, initial) {
  const [own, setOwn] = useState(initial);
  return [value !== undefined ? value : own, setOwn];
}

/**
 * Odziv uporabnika: the question "Je bila ta vsebina uporabna?" at the end of a page, a short form
 * after "Ne povsem" and a thank-you after sending. Figma: "FINAL / Feedback / Page"; its buttons,
 * field and checkbox are parts of this widget. A <section> named by the heading of its state.
 * `state` given: the page leads the state (callbacks); left out: the widget leads it itself
 * (yes → sent, no → form, cancel → prompt, submit → sent). Every other prop goes to the <section>.
 */
export function Feedback({
  state,
  defaultState = feedbackDefaults.defaultState,
  texts,
  headingLevel = feedbackDefaults.headingLevel,
  maxLength = feedbackDefaults.maxLength,
  text,
  defaultText = feedbackDefaults.defaultText,
  onTextChange,
  reply,
  defaultReply = feedbackDefaults.defaultReply,
  onReplyChange,
  onYes,
  onNo,
  onCancel,
  onSubmit,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const id = `ms-feedback-${useId().replace(/:/g, '')}`;
  const [current, setOwnState] = useMaybeControlled(state, defaultState);
  const [value, setOwnText] = useMaybeControlled(text, defaultText);
  const [checked, setOwnReply] = useMaybeControlled(reply, defaultReply);
  const t = { ...FEEDBACK_TEXTS, ...texts };
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const rootRef = useRef(null);
  const titleRef = useRef(null);
  const shownState = useRef(null);
  // set by the widget's own buttons: the change of state they ask for moves the focus
  const fromWidget = useRef(false);

  // When the state changes while the focus is in the widget, or after one of its buttons (the pressed
  // button went with the old state: the focus would be lost on <body>), the focus goes to the
  // heading of the new state. A change from outside with the focus elsewhere leaves the focus alone.
  useLayoutEffect(() => {
    const before = shownState.current;
    shownState.current = current;
    const asked = fromWidget.current;
    fromWidget.current = false;
    if (before === null || before === current) return;
    if (asked || rootRef.current.contains(document.activeElement)) titleRef.current?.focus();
  }, [current]);

  const go = (next) => {
    fromWidget.current = true;
    if (state === undefined) setOwnState(next);
  };
  const changeText = (event) => {
    setOwnText(event.target.value);
    onTextChange?.(event.target.value, event);
  };
  const changeReply = (event) => {
    setOwnReply(event.target.checked);
    onReplyChange?.(event.target.checked, event);
  };
  const submit = (event) => {
    event.preventDefault();
    go('sent');
    onSubmit?.({ text: value, reply: checked }, event);
    if (text === undefined) setOwnText(defaultText);
    if (reply === undefined) setOwnReply(defaultReply);
  };
  const cancel = (event) => {
    go('prompt');
    onCancel?.(event);
  };

  const button = (appearance, key, props) => (
    <button
      type="button"
      {...props}
      className={`ms-feedback__button ms-feedback__button--${appearance} ms-feedback__button--${key}`}
    >
      <span className="ms-feedback__button-label">{t[key]}</span>
    </button>
  );
  const title = (cls, children) => (
    <Heading className={cls} id={`${id}-title`} ref={titleRef} tabIndex={-1}>
      {children}
    </Heading>
  );

  const classes = ['ms-feedback', `ms-feedback--${current}`, className].filter(Boolean).join(' ');
  const hasCount = maxLength !== undefined && maxLength !== null;

  return (
    <section {...rest} ref={rootRef} className={classes} aria-labelledby={`${id}-title`}>
      {current === 'prompt' && (
        <div className="ms-feedback__prompt">
          <div className="ms-feedback__question">
            {title('ms-feedback__title', <span className="ms-feedback__title-text">{t.question}</span>)}
            <p className="ms-feedback__hint">{t.hint}</p>
          </div>
          <div className="ms-feedback__answers">
            {button('light', 'yes', {
              onClick: (event) => {
                go('sent');
                onYes?.(event);
              },
            })}
            {button('light', 'no', {
              onClick: (event) => {
                go('form');
                onNo?.(event);
              },
            })}
          </div>
        </div>
      )}
      {current === 'form' && (
        <form className="ms-feedback__form" aria-labelledby={`${id}-title`} onSubmit={submit}>
          {title('ms-feedback__form-title', t.formTitle)}
          <p className="ms-feedback__description" id={`${id}-description`}>
            {t.formDescription}
          </p>
          <div className="ms-feedback__field">
            <label className="ms-feedback__label" htmlFor={`${id}-text`}>
              {t.fieldLabel}
            </label>
            <textarea
              className="ms-feedback__textarea"
              id={`${id}-text`}
              name="feedback"
              placeholder={t.placeholder}
              value={value}
              onChange={changeText}
              maxLength={hasCount ? maxLength : undefined}
              aria-describedby={[`${id}-description`, hasCount && `${id}-count`].filter(Boolean).join(' ')}
            />
          </div>
          {hasCount && (
            <p className="ms-feedback__count" id={`${id}-count`}>
              {`${value.length} / ${maxLength} ${t.countUnit}`}
            </p>
          )}
          <label className="ms-feedback__reply">
            <span className="ms-feedback__checkbox">
              <input
                className="ms-feedback__checkbox-input"
                type="checkbox"
                name="reply"
                checked={checked}
                onChange={changeReply}
              />
              {/* 13 x 20 in the middle of the 22 px box is at x 4.5; Chromium draws an svg at a whole
                  CSS px, so the svg is 14 wide (x 4) with the half px in its viewBox */}
              <svg className="ms-feedback__check" width="14" height="20" viewBox="-0.5 0 14 20" aria-hidden="true" focusable="false">
                <path d={CHECK_PATH} fill="currentColor" />
              </svg>
            </span>
            <span className="ms-feedback__reply-text">{t.reply}</span>
          </label>
          <div className="ms-feedback__actions">
            {button('light', 'cancel', { onClick: cancel })}
            {button('filled', 'submit', { type: 'submit' })}
          </div>
        </form>
      )}
      <div className="ms-feedback__status" role="status">
        {current === 'sent' && (
          <div className="ms-feedback__sent">
            {title('ms-feedback__title', <span className="ms-feedback__title-text">{t.sentTitle}</span>)}
            <p className="ms-feedback__hint">{t.sentDescription}</p>
          </div>
        )}
      </div>
    </section>
  );
}

Feedback.propTypes = {
  /** Stanje, ki ga vodi stran: `prompt` (vprašanje), `form` (obrazec), `sent` (zahvala, ni v Figmi). Brez njega ga gradnik vodi sam. */
  state: PropTypes.oneOf(FEEDBACK_STATES),
  /** Začetno stanje, ko ga gradnik vodi sam. */
  defaultState: PropTypes.oneOf(FEEDBACK_STATES),
  /** Besedila (question, hint, yes, no, formTitle, formDescription, fieldLabel, placeholder, countUnit, reply, cancel, submit, sentTitle, sentDescription); manjkajoča so iz Figme. */
  texts: PropTypes.shape(Object.fromEntries(Object.keys(FEEDBACK_TEXTS).map((key) => [key, PropTypes.string]))),
  /** Raven naslovov: 2 → `<h2>` … 6 → `<h6>`; videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  /** Največ znakov odziva: atribut `maxlength` in števec pod poljem; `null` brez omejitve in števca. */
  maxLength: PropTypes.number,
  /** Besedilo odziva (nadzorovano, z `onTextChange`). */
  text: PropTypes.string,
  /** Začetno besedilo odziva (nenadzorovano). */
  defaultText: PropTypes.string,
  /** (besedilo, dogodek) ob vnosu v polje. */
  onTextChange: PropTypes.func,
  /** »Želim odgovor po e-pošti« (nadzorovano, z `onReplyChange`). */
  reply: PropTypes.bool,
  /** Začetna izbira »Želim odgovor po e-pošti« (nenadzorovano). */
  defaultReply: PropTypes.bool,
  /** (označeno, dogodek) ob kliku na potrditveno polje. */
  onReplyChange: PropTypes.func,
  /** »Da, bila je«. */
  onYes: PropTypes.func,
  /** »Ne povsem«. */
  onNo: PropTypes.func,
  /** »Prekliči« v obrazcu. */
  onCancel: PropTypes.func,
  /** »Pošlji odziv«: ({ text, reply }, dogodek). */
  onSubmit: PropTypes.func,
  className: PropTypes.string,
};
