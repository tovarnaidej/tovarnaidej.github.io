import React, { useId } from 'react';
import PropTypes from 'prop-types';

import './review.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const reviewDefaults = {
  headingLevel: 2,
  actionLabel: 'Uredi',
};

/**
 * Pregled pred oddajo: the data a person entered, before the form is submitted, each part with a
 * link or button to edit it. Figma: "FINAL / Form / Review". Layout Desktop / Mobile follows the
 * available width (review.css); State Missing follows the data (a row with `missing`).
 */
export function Review({
  heading,
  headingLevel = reviewDefaults.headingLevel,
  rows = [],
  actionLabel = reviewDefaults.actionLabel,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const baseId = `ms-review-${useId().replace(/:/g, '')}`;
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const classes = ['ms-review', rows.some((row) => row.missing) && 'ms-review--missing', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} className={classes}>
      <Heading className="ms-review__heading">
        <span className="ms-review__heading-text">{heading}</span>
      </Heading>
      <dl className="ms-review__list">
        {rows.map((row, index) => {
          const titleId = `${baseId}-title-${index}`;
          const actionId = `${baseId}-action-${index}`;
          // the accessible name says what it edits: "Uredi Osebni podatki"
          const action = {
            className: 'ms-review__action',
            id: actionId,
            'aria-labelledby': `${actionId} ${titleId}`,
          };
          return (
            <div className="ms-review__row" key={row.id ?? index}>
              <dt className="ms-review__title" id={titleId}>
                {row.title}
              </dt>
              <dd className={row.missing ? 'ms-review__value ms-review__value--missing' : 'ms-review__value'}>
                <span className="ms-review__value-text">{row.value}</span>
              </dd>
              {(row.href || row.onEdit) && (
                <dd className="ms-review__actions">
                  {row.href ? (
                    <a {...action} href={row.href} onClick={row.onEdit}>
                      {actionLabel}
                    </a>
                  ) : (
                    <button {...action} type="button" onClick={row.onEdit}>
                      {actionLabel}
                    </button>
                  )}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </div>
  );
}

Review.propTypes = {
  /** Naslov pregleda (»Pregled podatkov«). */
  heading: PropTypes.node.isRequired,
  /** Raven naslova: 2 → `<h2>` … 6 → `<h6>`; videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  /**
   * Vrstice pregleda: naslov, vnesena vrednost, `missing` (vrednost manjka: rdeče besedilo,
   * stanje Missing) in cilj dejanja: `href` (povezava) ali `onEdit` (gumb).
   */
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.node.isRequired,
      value: PropTypes.node.isRequired,
      missing: PropTypes.bool,
      href: PropTypes.string,
      onEdit: PropTypes.func,
    }),
  ).isRequired,
  /** Besedilo dejanja v vsaki vrstici; dostopno ime mu doda naslov vrstice. */
  actionLabel: PropTypes.string,
  className: PropTypes.string,
};
