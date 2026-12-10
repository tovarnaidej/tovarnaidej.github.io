import React, { useId } from 'react';
import PropTypes from 'prop-types';

import arrowUpRightSvg from './assets/arrow-up-right-contact.svg?raw';
import arrowRightSvg from './assets/arrow-right-contact.svg?raw';
import './contact-block.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const contactBlockDefaults = {
  headingLevel: 2,
};

/** Figma "FINAL / Link / Contact" Type, in Figma's order. */
export const CONTACT_TYPES = ['phone', 'email', 'viber', 'whatsapp'];

// The paths of the original Figma icons (assets/*.svg); the colour is set in contact-block.css.
const pathOf = (svg) => /<path d="([^"]+)"/.exec(svg)[1];
const ARROW_UP_RIGHT = pathOf(arrowUpRightSvg);
const ARROW_RIGHT = pathOf(arrowRightSvg);

// Per type: what the link opens (said to a screen reader after the visible label; the "↗" icon
// does not say it) and whether it is a messenger (external, rel and, for http(s), a new tab).
const TYPES = {
  phone: { opens: 'odpre aplikacijo za klic', messenger: false },
  email: { opens: 'odpre program za e-pošto', messenger: false },
  viber: { opens: 'odpre klepet v aplikaciji Viber', messenger: true },
  whatsapp: { opens: 'odpre klepet v aplikaciji WhatsApp', messenger: true },
};

const isHttp = (href) => /^https?:/i.test(href ?? '');

function Icon({ className, path }) {
  return (
    <svg className={className} width="15" height="22" viewBox="0 0 15 22" aria-hidden="true" focusable="false">
      <path d={path} fill="currentColor" />
    </svg>
  );
}

function ContactLink({ type, label, href, description }) {
  const kind = TYPES[type] ?? TYPES.phone;
  const newTab = kind.messenger && isHttp(href);
  const opens = description ?? `${kind.opens}${newTab ? ', v novem zavihku' : ''}`;
  return (
    <li className={`ms-contact-block__contact${kind.messenger ? ' ms-contact-block__contact--messenger' : ''}`}>
      <a
        className="ms-contact-block__link"
        href={href}
        rel={kind.messenger ? 'external noopener noreferrer' : undefined}
        target={newTab ? '_blank' : undefined}
      >
        <span className="ms-contact-block__link-label">{label}</span>
        {opens && <span className="ms-contact-block__hidden">{` (${opens})`}</span>}
        <Icon className="ms-contact-block__link-icon" path={ARROW_UP_RIGHT} />
      </a>
    </li>
  );
}

// a value with line breaks ("ponedeljek–petek\n8.00–22.00") keeps them
const withBreaks = (text) =>
  typeof text === 'string' && text.includes('\n')
    ? text.split('\n').flatMap((line, i) => (i ? [<br key={i} />, line] : [line]))
    : text;

/**
 * Kontaktni in podporni blok (contact and support block): a badge, a title, a text, the opening
 * hours, the contact centre with its contact links (phone, e-mail, messengers) and the content
 * support with a link with an arrow. Figma: "FINAL / Support / Contact block" (Viewport Mobile,
 * Desktop) with its parts "FINAL / Badge / Support", "FINAL / Link / Contact" and "FINAL / Link /
 * With arrow / Contact". Viewport follows the available width (contact-block.css).
 *
 * An <aside> named by its title. Every part but the title is optional (an empty part is not
 * drawn). Every other prop goes to the <aside>.
 */
export function ContactBlock({
  badge,
  title,
  text,
  hoursLabel,
  hours,
  contactTitle,
  contacts,
  supportTitle,
  supportText,
  linkLabel,
  linkHref,
  headingLevel = contactBlockDefaults.headingLevel,
  className,
  ...rest
}) {
  const titleId = `${useId()}-title`;
  const level = Math.min(Math.max(headingLevel, 1), 5);
  const Heading = `h${level}`;
  const Subheading = `h${level + 1}`;
  const classes = ['ms-contact-block', className].filter(Boolean).join(' ');
  const hasContacts = Boolean(contactTitle || contacts?.length);
  const hasSupport = Boolean(supportTitle || supportText || linkLabel);

  return (
    <aside aria-labelledby={titleId} {...rest} className={classes}>
      <div className="ms-contact-block__body">
        <div className="ms-contact-block__intro">
          {badge && (
            <p className="ms-contact-block__badge">
              <span className="ms-contact-block__badge-text">{badge}</span>
            </p>
          )}
          <Heading className="ms-contact-block__title" id={titleId}>
            {title}
          </Heading>
          {text && <p className="ms-contact-block__text">{text}</p>}
          {(hoursLabel || hours) && (
            <div className="ms-contact-block__hours">
              {hoursLabel && <p className="ms-contact-block__hours-label">{hoursLabel}</p>}
              {hours && <p className="ms-contact-block__hours-value">{withBreaks(hours)}</p>}
            </div>
          )}
        </div>
        {(hasContacts || hasSupport) && (
          <div className="ms-contact-block__details">
            {contactTitle && <Subheading className="ms-contact-block__center">{contactTitle}</Subheading>}
            {contacts?.length > 0 && (
              <ul className="ms-contact-block__contacts">
                {contacts.map((contact, i) => (
                  <ContactLink key={`${contact.type}-${i}`} {...contact} />
                ))}
              </ul>
            )}
            {hasContacts && hasSupport && <hr className="ms-contact-block__divider" />}
            {hasSupport && (
              <div className="ms-contact-block__support">
                {supportTitle && <Subheading className="ms-contact-block__support-title">{supportTitle}</Subheading>}
                {supportText && <p className="ms-contact-block__support-text">{supportText}</p>}
                {linkLabel && (
                  <a className="ms-contact-block__more" href={linkHref}>
                    <span className="ms-contact-block__more-label">{linkLabel}</span>
                    <Icon className="ms-contact-block__more-icon" path={ARROW_RIGHT} />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}

ContactBlock.propTypes = {
  /** Besedilo značke nad naslovom (Figma: Badge / Support, »POMOČ IN PODPORA«); prazno: brez značke. */
  badge: PropTypes.node,
  /** Naslov bloka; je tudi ime orientirja `<aside>`. */
  title: PropTypes.node.isRequired,
  /** Opis pod naslovom. */
  text: PropTypes.node,
  /** Oznaka odzivnega časa (»Odzivni čas«). */
  hoursLabel: PropTypes.node,
  /** Odzivni čas (»ponedeljek–petek, 8.00–22.00«); `\n` je prelom vrstice. */
  hours: PropTypes.node,
  /** Naslov kontaktnega centra (»Enotni kontaktni center državne uprave«). */
  contactTitle: PropTypes.node,
  /**
   * Kontaktne povezave (Figma: Link / Contact). `type`: phone (`tel:`), email (`mailto:`), viber,
   * whatsapp; `label`: vidno besedilo; `href`; `description`: kaj se odpre (bralnik zaslona; privzeto
   * po vrsti). Zaporedne povezave viber / whatsapp stojijo v isti vrstici.
   */
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.oneOf(CONTACT_TYPES).isRequired,
      label: PropTypes.node.isRequired,
      href: PropTypes.string.isRequired,
      description: PropTypes.string,
    }),
  ),
  /** Naslov vsebinske pomoči (»Vsebinska pomoč«). */
  supportTitle: PropTypes.node,
  /** Besedilo vsebinske pomoči. */
  supportText: PropTypes.node,
  /** Besedilo povezave s puščico (Figma: Link / With arrow / Contact); prazno: brez povezave. */
  linkLabel: PropTypes.node,
  /** Cilj povezave s puščico. */
  linkHref: PropTypes.string,
  /** Raven naslova (2 = `<h2>`); naslova centra in vsebinske pomoči sta raven nižje. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5]),
  className: PropTypes.string,
};
