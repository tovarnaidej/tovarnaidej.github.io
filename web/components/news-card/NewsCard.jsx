import React from 'react';
import PropTypes from 'prop-types';

import { CardAction } from '../card-action/CardAction';
import './news-card.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const newsCardDefaults = {
  imageAlt: '',
  headingLevel: 3,
  actionLabel: 'Preberi novico',
  disabled: false,
};

/**
 * Kartica novice: a news item in a list, with or without an image. Figma: "FINAL / Card / News"
 * (Media Image / None follows the `image` prop). The whole card is one link: the title's link
 * covers the card, so the card has one accessible name (the title) and the call to action is not
 * a second link. Hover, Focused and Active are the link's own states; Disabled is a card without
 * a link.
 */
export function NewsCard({
  image,
  imageAlt = newsCardDefaults.imageAlt,
  category,
  date,
  dateTime,
  title,
  excerpt,
  href,
  actionLabel = newsCardDefaults.actionLabel,
  headingLevel = newsCardDefaults.headingLevel,
  disabled = newsCardDefaults.disabled,
  className,
  ...rest
}) {
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const linked = !disabled && href;
  const classes = ['ms-news-card', image && 'ms-news-card--media', disabled && 'ms-news-card--disabled', className]
    .filter(Boolean)
    .join(' ');

  return (
    <article {...rest} className={classes}>
      {image && (
        <div className="ms-news-card__media">
          <img className="ms-news-card__image" src={image} alt={imageAlt} />
        </div>
      )}
      <div className="ms-news-card__content">
        {(category || date) && (
          <p className="ms-news-card__meta">
            {category && <span className="ms-news-card__category">{category}</span>}
            {date && (
              <time className="ms-news-card__date" dateTime={dateTime}>
                {date}
              </time>
            )}
          </p>
        )}
        <Heading className="ms-news-card__title">
          {linked ? (
            <a className="ms-news-card__link" href={href}>
              {title}
            </a>
          ) : (
            title
          )}
        </Heading>
        {excerpt && <p className="ms-news-card__excerpt">{excerpt}</p>}
        <CardAction label={actionLabel} />
      </div>
    </article>
  );
}

NewsCard.propTypes = {
  /** Naslov (URL) slike nad besedilom; brez nje je kartica brez slike (Media=None). */
  image: PropTypes.string,
  /** Alternativni opis slike; prazen, kadar je slika le okras. */
  imageAlt: PropTypes.string,
  /** Kategorija nad naslovom (»Novice«). */
  category: PropTypes.string,
  /** Datum, kot je izpisan (»6. oktober 2026«). */
  date: PropTypes.string,
  /** Datum za stroje (`2026-10-06`), atribut `datetime`. */
  dateTime: PropTypes.string,
  /** Naslov novice; je tudi dostopno ime povezave kartice. */
  title: PropTypes.string.isRequired,
  /** Povzetek (največ tri vrstice, daljši se konča s tremi pikami). */
  excerpt: PropTypes.string,
  /** Cilj kartice (novica). Brez njega ali ob `disabled` kartica ni povezava. */
  href: PropTypes.string,
  /** Besedilo akcije na dnu kartice. */
  actionLabel: PropTypes.string,
  /** Raven naslova: 2 → `<h2>` … 6 → `<h6>`; videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  /** Onemogočena kartica: brez povezave, zbledela. */
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
