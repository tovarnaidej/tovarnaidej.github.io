import React, { useId, useState } from 'react';
import PropTypes from 'prop-types';

import './textarea.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const textareaDefaults = {
  required: false,
  validation: 'none',
  disabled: false,
};

/**
 * Večvrstično vnosno polje: a label, a multi-line text input, and below it an optional message
 * and the character count. Figma: "FINAL / Form / Textarea". The states Hover, Focus and Filled of
 * the Figma component are the textarea's own (pointer, focus, a value); Valid, Error and Disabled
 * are props.
 */
export function Textarea({
  label,
  required = textareaDefaults.required,
  placeholder,
  value,
  defaultValue,
  onChange,
  message,
  maxLength,
  validation = textareaDefaults.validation,
  disabled = textareaDefaults.disabled,
  id,
  name,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const generatedId = `ms-textarea-${useId().replace(/:/g, '')}`;
  const controlId = id ?? generatedId;
  // The count follows the text: a controlled field has it in `value`; an uncontrolled one keeps
  // its own text, so its length is tracked here.
  const [ownLength, setOwnLength] = useState((defaultValue ?? '').length);
  const length = value !== undefined ? value.length : ownLength;
  const hasCount = maxLength !== undefined && maxLength !== null;
  const messageId = message ? `${controlId}-message` : undefined;
  const countId = hasCount ? `${controlId}-count` : undefined;
  const describedBy = [messageId, countId].filter(Boolean).join(' ') || undefined;
  const classes = [
    'ms-textarea',
    validation !== 'none' && `ms-textarea--${validation}`,
    disabled && 'ms-textarea--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleChange = (event) => {
    if (value === undefined) setOwnLength(event.target.value.length);
    onChange?.(event);
  };

  return (
    <div className={classes}>
      <label className="ms-textarea__label" htmlFor={controlId}>
        {label}
        {required && (
          <>
            {' '}
            <span className="ms-textarea__required" aria-hidden="true">
              *
            </span>
          </>
        )}
      </label>
      <textarea
        {...rest}
        className="ms-textarea__control"
        id={controlId}
        name={name}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        maxLength={hasCount ? maxLength : undefined}
        required={required || undefined}
        disabled={disabled || undefined}
        aria-invalid={validation === 'error' ? 'true' : undefined}
        aria-describedby={describedBy}
      />
      {(message || hasCount) && (
        <div className="ms-textarea__message-row">
          {message && (
            <p className="ms-textarea__message" id={messageId}>
              {message}
            </p>
          )}
          {hasCount && (
            <p className="ms-textarea__count" id={countId}>
              {`${length} / ${maxLength}`}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

Textarea.propTypes = {
  /** Oznaka nad poljem; vedno vidna. */
  label: PropTypes.string.isRequired,
  /** Obvezno polje: zvezdica v oznaki in atribut `required`. */
  required: PropTypes.bool,
  /** Namig v praznem polju. */
  placeholder: PropTypes.string,
  /** Vrednost (nadzorovano polje, skupaj z `onChange`). */
  value: PropTypes.string,
  /** Začetna vrednost (nenadzorovano polje). */
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  /** Sporočilo pod poljem: pojasnilo, omejitev ali besedilo napake. */
  message: PropTypes.string,
  /** Največje število znakov: atribut `maxlength` in števec »vneseno / največ« desno pod poljem. */
  maxLength: PropTypes.number,
  /** Rezultat preverjanja: obroba polja; ob napaki tudi barva sporočila. */
  validation: PropTypes.oneOf(['none', 'valid', 'error']),
  disabled: PropTypes.bool,
  id: PropTypes.string,
  name: PropTypes.string,
  className: PropTypes.string,
};
