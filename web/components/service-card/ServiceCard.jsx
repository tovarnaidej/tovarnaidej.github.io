import React from 'react';
import PropTypes from 'prop-types';

import { CardAction } from '../card-action/CardAction';
import './service-card.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const serviceCardDefaults = {
  headingLevel: 3,
  actionLabel: 'Odpri storitev',
  disabled: false,
};

/**
 * Kartica storitve: the way into one service or procedure. Figma: "FINAL / Card / Service".
 * The whole card is one link: the title's link covers the card, so the card has one accessible
 * name (the title) and the call to action is not a second link. Hover, Focused and Active are the
 * link's own states; Disabled is a card without a link.
 */
export function ServiceCard({
  eyebrow,
  title,
  description,
  href,
  actionLabel = serviceCardDefaults.actionLabel,
  headingLevel = serviceCardDefaults.headingLevel,
  disabled = serviceCardDefaults.disabled,
  className,
  ...rest
}) {
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const linked = !disabled && href;
  const classes = ['ms-service-card', disabled && 'ms-service-card--disabled', className].filter(Boolean).join(' ');

  return (
    <div {...rest} className={classes}>
      {eyebrow && (
        <p className="ms-service-card__type">
          <span className="ms-service-card__eyebrow">{eyebrow}</span>
        </p>
      )}
      <Heading className="ms-service-card__title">
        {linked ? (
          <a className="ms-service-card__link" href={href}>
            {title}
          </a>
        ) : (
          title
        )}
      </Heading>
      {description && <p className="ms-service-card__description">{description}</p>}
      <CardAction label={actionLabel} />
    </div>
  );
}

ServiceCard.propTypes = {
  /** Vrsta storitve v oznaki nad naslovom (»E-storitev«). */
  eyebrow: PropTypes.string,
  /** Naslov storitve; je tudi dostopno ime povezave kartice. */
  title: PropTypes.string.isRequired,
  /** Kratek opis (največ tri vrstice, daljši se konča s tremi pikami). */
  description: PropTypes.string,
  /** Cilj kartice (storitev). Brez njega ali ob `disabled` kartica ni povezava. */
  href: PropTypes.string,
  /** Besedilo akcije na dnu kartice. */
  actionLabel: PropTypes.string,
  /** Raven naslova: 2 → `<h2>` … 6 → `<h6>`; videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  /** Onemogočena kartica: brez povezave, zbledela. */
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
