import React, { useId } from 'react';
import PropTypes from 'prop-types';

import './text-field.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const textFieldDefaults = {
  required: false,
  validation: 'none',
  disabled: false,
  type: 'text',
};

/**
 * Vnosno polje: a label, a single-line text input and an optional message below it.
 * Figma: "FINAL / Form / Text field". The states Hover, Focus and Filled of the Figma component
 * are the input's own (pointer, focus, a value); Valid, Error and Disabled are props.
 */
export function TextField({
  label,
  required = textFieldDefaults.required,
  placeholder,
  value,
  defaultValue,
  onChange,
  message,
  validation = textFieldDefaults.validation,
  disabled = textFieldDefaults.disabled,
  type = textFieldDefaults.type,
  id,
  name,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const generatedId = `ms-text-field-${useId().replace(/:/g, '')}`;
  const inputId = id ?? generatedId;
  const messageId = message ? `${inputId}-message` : undefined;
  const classes = [
    'ms-text-field',
    validation !== 'none' && `ms-text-field--${validation}`,
    disabled && 'ms-text-field--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <label className="ms-text-field__label" htmlFor={inputId}>
        <span className="ms-text-field__label-text">{label}</span>
        {required && (
          <span className="ms-text-field__required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        {...rest}
        className="ms-text-field__control"
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        required={required || undefined}
        disabled={disabled || undefined}
        aria-invalid={validation === 'error' ? 'true' : undefined}
        aria-describedby={messageId}
      />
      {message && (
        <p className="ms-text-field__message" id={messageId}>
          {message}
        </p>
      )}
    </div>
  );
}

TextField.propTypes = {
  /** Oznaka nad poljem; vedno vidna. */
  label: PropTypes.string.isRequired,
  /** Obvezno polje: zvezdica ob oznaki in atribut `required`. */
  required: PropTypes.bool,
  /** Namig v praznem polju. */
  placeholder: PropTypes.string,
  /** Vrednost (nadzorovano polje, skupaj z `onChange`). */
  value: PropTypes.string,
  /** Začetna vrednost (nenadzorovano polje). */
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  /** Sporočilo pod poljem: pojasnilo, zahtevan format ali besedilo napake. */
  message: PropTypes.string,
  /** Rezultat preverjanja: obroba polja in barva sporočila. */
  validation: PropTypes.oneOf(['none', 'valid', 'error']),
  disabled: PropTypes.bool,
  /** Vrsta vnosa (`text`, `email`, `tel` …). */
  type: PropTypes.string,
  id: PropTypes.string,
  name: PropTypes.string,
  className: PropTypes.string,
};
