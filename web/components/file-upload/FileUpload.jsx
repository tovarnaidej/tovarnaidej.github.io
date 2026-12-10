import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

import uploadIcon from './assets/icon-upload.svg';
import './file-upload.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const fileUploadDefaults = {
  state: 'empty',
  progress: 0,
  progressLabel: 'Napredek nalaganja',
  multiple: false,
  disabled: false,
};

// The dashed stroke (file-upload.css): the corner radius, and one period of the dash pattern.
const CORNER = 12;
const DASH_PERIOD = 8 + 6;
// Figma fits a whole number of periods to every straight side: the nearest one, at least one.
const periodsOf = (side) => Math.max(1, Math.round((side - 2 * CORNER) / DASH_PERIOD));

// Number of dash periods on the horizontal and on the vertical sides of the zone, kept up to date
// with its size. null until measured (and where there is no layout): the dashes are then 8 / 6 px.
function useDashPeriods(zoneRef) {
  const [periods, setPeriods] = useState(null);
  useLayoutEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return undefined;
    const measure = () => {
      const x = periodsOf(zone.offsetWidth);
      const y = periodsOf(zone.offsetHeight);
      setPeriods((current) => (current && current.x === x && current.y === y ? current : { x, y }));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(zone, { box: 'border-box' });
    return () => observer.disconnect();
  }, [zoneRef]);
  return periods;
}

// The `accept` attribute applied to a dropped file, as the file dialog applies it to a chosen one:
// ".pdf" (extension), "image/*" (any subtype), "application/pdf" (exact type).
const accepts = (file, accept) => {
  const rules = (accept ?? '')
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);
  if (!rules.length) return true;
  const name = file.name.toLowerCase();
  const type = (file.type ?? '').toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith('.')) return name.endsWith(rule);
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
};

const carriesFiles = (event) => Array.from(event.dataTransfer?.types ?? []).includes('Files');

/**
 * Nalaganje datoteke: a zone that opens the file dialog and takes dropped files.
 * Figma: "FINAL / Form / File upload". The zone is the label of a real <input type="file">
 * (keyboard, screen reader, form). The component hands the files over (`onFiles`); the upload and
 * its state (`state`, `progress`, the texts) are the caller's. Hover of the Figma component is the
 * pointer's (and a dragged file's); Disabled is a prop.
 */
export function FileUpload({
  heading,
  message,
  state = fileUploadDefaults.state,
  progress = fileUploadDefaults.progress,
  progressLabel = fileUploadDefaults.progressLabel,
  accept,
  multiple = fileUploadDefaults.multiple,
  disabled = fileUploadDefaults.disabled,
  onFiles,
  className,
  ...rest
}) {
  const id = `ms-file-upload-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const headingId = `${id}-heading`;
  const messageId = message ? `${id}-message` : undefined;
  const zoneRef = useRef(null);
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const periods = useDashPeriods(zoneRef);

  const handleChange = (event) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length) onFiles?.(files, []);
  };

  // Without preventDefault on dragover the browser does not let a file be dropped here (and opens
  // it instead). A disabled zone refuses the drop itself.
  const handleDragOver = (event) => {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
    if (!disabled) setDragOver(true);
  };

  const handleDragLeave = (event) => {
    // leaving for a child of the zone is not leaving the zone
    if (!event.currentTarget.contains(event.relatedTarget)) setDragOver(false);
  };

  const handleDrop = (event) => {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    setDragOver(false);
    if (disabled) return;
    const dropped = Array.from(event.dataTransfer.files ?? []);
    const fitting = dropped.filter((file) => accepts(file, accept));
    const accepted = multiple ? fitting : fitting.slice(0, 1);
    const rejected = dropped.filter((file) => !accepted.includes(file));
    if (!dropped.length) return;
    // the input carries the accepted files too, so that a form submits them as chosen ones
    if (accepted.length && inputRef.current && typeof DataTransfer !== 'undefined') {
      try {
        const transfer = new DataTransfer();
        accepted.forEach((file) => transfer.items.add(file));
        inputRef.current.files = transfer.files;
      } catch {
        // a browser that cannot build a file list: the callback still gets the files
      }
    }
    onFiles?.(accepted, rejected);
  };

  const value = Math.min(100, Math.max(0, Number(progress) || 0));
  const classes = [
    'ms-file-upload',
    `ms-file-upload--${disabled ? 'disabled' : state}`,
    dragOver && !disabled && 'ms-file-upload--dragover',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label
      ref={zoneRef}
      className={classes}
      onDragEnter={handleDragOver}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        {...rest}
        ref={inputRef}
        className="ms-file-upload__input"
        type="file"
        accept={accept}
        multiple={multiple || undefined}
        disabled={disabled || undefined}
        onChange={handleChange}
        aria-labelledby={headingId}
        aria-describedby={messageId}
        aria-invalid={state === 'error' && !disabled ? 'true' : undefined}
      />
      {!disabled && (
        <span className="ms-file-upload__dashes" aria-hidden="true">
          <span className="ms-file-upload__dash-arcs" />
          <svg className="ms-file-upload__dash-lines ms-file-upload__dash-lines--x">
            <line x2="100%" pathLength={periods ? periods.x * DASH_PERIOD : undefined} />
            <line y1="100%" x2="100%" y2="100%" pathLength={periods ? periods.x * DASH_PERIOD : undefined} />
          </svg>
          <svg className="ms-file-upload__dash-lines ms-file-upload__dash-lines--y">
            <line y2="100%" pathLength={periods ? periods.y * DASH_PERIOD : undefined} />
            <line x1="100%" x2="100%" y2="100%" pathLength={periods ? periods.y * DASH_PERIOD : undefined} />
          </svg>
        </span>
      )}
      <img className="ms-file-upload__icon" src={uploadIcon} alt="" width="32" height="32" />
      <span className="ms-file-upload__text" aria-live="polite" aria-atomic="true">
        <span className="ms-file-upload__heading" id={headingId}>
          {heading}
        </span>
        {message && (
          <span className="ms-file-upload__message" id={messageId}>
            {message}
          </span>
        )}
      </span>
      {state === 'uploading' && (
        <span
          className="ms-file-upload__progress"
          role="progressbar"
          aria-label={progressLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(value)}
        >
          <span className="ms-file-upload__bar" style={{ width: `${value}%` }} />
        </span>
      )}
    </label>
  );
}

FileUpload.propTypes = {
  /** Naslov cone: kaj uporabnik naredi ali kaj se je zgodilo. Dostopno ime vnosa. */
  heading: PropTypes.string.isRequired,
  /** Sporočilo pod naslovom: dovoljene vrste in velikost, ime datoteke ali besedilo napake. */
  message: PropTypes.string,
  /** Stanje nalaganja; določi ga klicatelj. */
  state: PropTypes.oneOf(['empty', 'uploading', 'uploaded', 'error']),
  /** Napredek nalaganja v odstotkih (0–100), viden v stanju `uploading`. */
  progress: PropTypes.number,
  /** Dostopno ime vrstice napredka. */
  progressLabel: PropTypes.string,
  /** Dovoljene vrste datotek (atribut `accept`); velja tudi za spuščene datoteke. */
  accept: PropTypes.string,
  /** Več datotek hkrati. */
  multiple: PropTypes.bool,
  disabled: PropTypes.bool,
  /**
   * Izbrane ali spuščene datoteke: `onFiles(sprejete, zavrnjene)`. Zavrnjene so spuščene datoteke,
   * ki ne ustrezajo `accept`, in odvečne, kadar `multiple` ni vklopljen.
   */
  onFiles: PropTypes.func,
  className: PropTypes.string,
};
