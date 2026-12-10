import React, { useId } from 'react';
import PropTypes from 'prop-types';

import checkSvg from './assets/check-stepper.svg?raw';
import './stepper.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const stepperDefaults = {
  current: 1,
  state: 'in-progress',
  orientation: 'auto',
};

// The check of the original Figma icon (assets/check-stepper.svg, 13 x 20): its path, drawn in a
// 36 x 36 box (the marker inside its stroke) with the icon centred: viewBox -11.5 -8 (stepper.css).
const CHECK_PATH = /<path d="([^"]+)"/.exec(checkSvg)[1];

// Texts of the Figma variants (FIGMA.md, Besedila).
const STATUS_TEXT = { current: 'Trenutni korak', error: 'Potrebna je dopolnitev' };
// What a screen reader hears after the step's name (the current step has aria-current).
const SR_TEXT = { complete: 'zaključeno', error: 'napaka', upcoming: 'ni še opravljeno' };

/** The state of step `index` (0-based): complete | current | error | upcoming. */
function stepState(index, current, state) {
  if (state === 'completed' || index < current - 1) return 'complete';
  if (index === current - 1) return state === 'error' ? 'error' : 'current';
  return 'upcoming';
}

/**
 * Koračnik: where a person is in a process of several steps. Figma: "FINAL / Process navigation /
 * Stepper / Blue". Orientation Horizontal / Vertical: `orientation`, by default by the widget's
 * own width (stepper.css); State and Active step: `state` and `current`.
 */
export function Stepper({
  steps = [],
  current = stepperDefaults.current,
  state = stepperDefaults.state,
  orientation = stepperDefaults.orientation,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const titleId = `ms-stepper-${useId().replace(/:/g, '')}-title`;
  const count = steps.length;
  const active = Math.min(Math.max(1, current), Math.max(1, count));

  const title =
    state === 'completed' ? 'Postopek zaključen' : state === 'error' ? `Napaka v ${active}. koraku` : `Korak ${active} od ${count}`;
  const summaryHorizontal =
    state === 'completed'
      ? `${count} od ${count} opravljenih`
      : state === 'error'
        ? 'Potrebna je dopolnitev'
        : `${Math.round((active / Math.max(1, count)) * 100)} % postopka`;
  const summaryVertical =
    state === 'completed' ? (
      'Vsi koraki so opravljeni.'
    ) : state === 'error' ? (
      'Odpravite napako in nadaljujte.'
    ) : active < count ? (
      // one text node when the name is a string: two shape differently (kerning at the seam)
      typeof steps[active].label === 'string' ? (
        `Naslednji korak: ${steps[active].label}`
      ) : (
        <>Naslednji korak: {steps[active].label}</>
      )
    ) : (
      'Zadnji korak'
    );

  const classes = ['ms-stepper', `ms-stepper--${orientation}`, `ms-stepper--${state}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} className={classes}>
      <div className="ms-stepper__body">
        <div className="ms-stepper__header">
          <p className="ms-stepper__title" id={titleId}>
            {title}
          </p>
          {orientation !== 'vertical' && (
            <p className="ms-stepper__summary ms-stepper__summary--horizontal">{summaryHorizontal}</p>
          )}
          {orientation !== 'horizontal' && (
            <p className="ms-stepper__summary ms-stepper__summary--vertical">{summaryVertical}</p>
          )}
        </div>
        <ol className="ms-stepper__list" aria-labelledby={titleId}>
          {steps.map((step, index) => {
            const stepClass = stepState(index, active, state);
            const description =
              stepClass === 'current' || stepClass === 'error' ? (step.description ?? STATUS_TEXT[stepClass]) : null;
            return (
              <li
                key={step.id ?? index}
                className={`ms-stepper__step ms-stepper__step--${stepClass}`}
                aria-current={stepClass === 'current' || stepClass === 'error' ? 'step' : undefined}
              >
                <span className="ms-stepper__marker" aria-hidden="true">
                  {stepClass === 'complete' ? (
                    <svg className="ms-stepper__check" viewBox="-11.5 -8 36 36" width="36" height="36" focusable="false">
                      <path d={CHECK_PATH} />
                    </svg>
                  ) : (
                    <span className="ms-stepper__number">
                      <span className="ms-stepper__number-text">{stepClass === 'error' ? '!' : index + 1}</span>
                    </span>
                  )}
                </span>
                <span className="ms-stepper__text">
                  <span className="ms-stepper__label">
                    <span className="ms-stepper__label-text">{step.label}</span>
                  </span>
                  {description && <span className="ms-stepper__description">{description}</span>}
                  {SR_TEXT[stepClass] && <span className="ms-stepper__status">{SR_TEXT[stepClass]}</span>}
                </span>
                {index < count - 1 && <span className="ms-stepper__connector" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

Stepper.propTypes = {
  /**
   * Koraki postopka po vrsti: naziv in neobvezen opis, ki se v navpični postavitvi pokaže pod
   * nazivom trenutnega koraka ali koraka z napako (privzeto »Trenutni korak« / »Potrebna je
   * dopolnitev«).
   */
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.node.isRequired,
      description: PropTypes.node,
    }),
  ).isRequired,
  /** Trenutni korak (od 1); pri stanju `error` korak z napako. Pri `completed` nima učinka. */
  current: PropTypes.number,
  /** Stanje postopka: v teku, zaključen ali napaka v koraku `current`. */
  state: PropTypes.oneOf(['in-progress', 'completed', 'error']),
  /** Postavitev: `auto` po širini gradnika (vodoravna od 768 px), ali stalno vodoravna / navpična. */
  orientation: PropTypes.oneOf(['auto', 'horizontal', 'vertical']),
  className: PropTypes.string,
};
