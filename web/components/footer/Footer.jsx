import React, { useId, useState } from 'react';
import PropTypes from 'prop-types';

import arrowSvg from './assets/arrow-right-footer.svg?raw';
import './footer.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const footerDefaults = {
  theme: 'light',
  size: 'extended',
  headingLevel: 2,
  legalLabel: 'Pravna obvestila',
  partnersLabel: 'Partnerji',
};

/** Figma Theme, in Figma's order. */
export const FOOTER_THEMES = ['light', 'dark'];
/** Figma Size, in Figma's order. */
export const FOOTER_SIZES = ['extended', 'standard', 'compact'];

// The path of the original Figma icon (assets/arrow-right-footer.svg, 15 × 22); its colour is the
// colour of the link's text (footer.css).
const ARROW = /<path d="([^"]+)"/.exec(arrowSvg)[1];

/**
 * Noga strani (page footer). Figma: "FINAL / Footer / Responsive". Viewport Desktop / Mobile
 * follows the footer's own width (footer.css: Desktop from 890 px).
 *
 * `size` decides what is shown: compact = the organization and the site name; standard = also the
 * description, the help link and the link groups (at the right end); extended = the link groups
 * after the brand and the partners. Every group is a <nav> named by its heading (`headingLevel`);
 * in the Mobile layout its heading is a button that opens it (`defaultOpen`: indexes of the groups
 * open at first). The legal links are a <nav> named `legalLabel`. Every other prop goes to the
 * <footer>.
 */
export function Footer({
  theme = footerDefaults.theme,
  size = footerDefaults.size,
  organization,
  site,
  description,
  help,
  groups = [],
  partners = [],
  copyright,
  legalLinks = [],
  headingLevel = footerDefaults.headingLevel,
  legalLabel = footerDefaults.legalLabel,
  partnersLabel = footerDefaults.partnersLabel,
  defaultOpen = [],
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const baseId = `ms-footer-${useId().replace(/:/g, '')}`;
  const [open, setOpen] = useState(defaultOpen);
  const Heading = `h${Math.min(6, Math.max(1, headingLevel))}`;
  const compact = size === 'compact';
  const classes = ['ms-footer', `ms-footer--${theme}`, `ms-footer--${size}`, className].filter(Boolean).join(' ');
  const toggle = (index) => setOpen((now) => (now.includes(index) ? now.filter((x) => x !== index) : [...now, index]));

  return (
    <footer {...rest} className={classes}>
      <div className="ms-footer__body">
        <div className="ms-footer__main">
          <div className="ms-footer__columns">
            <div className="ms-footer__brand">
              {organization && <p className="ms-footer__organization">{organization}</p>}
              {site && (
                <p className="ms-footer__site">
                  <span className="ms-footer__site-text">{site}</span>
                </p>
              )}
              {!compact && description && <p className="ms-footer__description">{description}</p>}
              {!compact && help?.label && (
                <a className="ms-footer__help" href={help.href}>
                  <span className="ms-footer__help-label">{help.label}</span>
                  <svg className="ms-footer__help-arrow" width="15" height="22" viewBox="0 0 15 22" aria-hidden="true" focusable="false">
                    <path d={ARROW} fill="currentColor" />
                  </svg>
                </a>
              )}
            </div>
            {!compact && groups.length > 0 && (
              <div className="ms-footer__groups">
                {groups.map((group, index) => {
                  const isOpen = open.includes(index);
                  const headingId = `${baseId}-heading-${index}`;
                  const listId = `${baseId}-links-${index}`;
                  return (
                    <nav
                      key={index}
                      className={['ms-footer__group', isOpen && 'ms-footer__group--open'].filter(Boolean).join(' ')}
                      aria-labelledby={headingId}
                    >
                      <Heading className="ms-footer__group-heading" id={headingId}>
                        <span className="ms-footer__group-title">{group.title}</span>
                        <button
                          type="button"
                          className="ms-footer__group-toggle"
                          aria-expanded={isOpen}
                          aria-controls={listId}
                          onClick={() => toggle(index)}
                        >
                          <span className="ms-footer__group-toggle-text">{group.title}</span>
                          <span className="ms-footer__group-icon" aria-hidden="true">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>
                      </Heading>
                      <ul className="ms-footer__links" id={listId}>
                        {(group.links ?? []).map((link, linkIndex) => (
                          <li className="ms-footer__item" key={linkIndex}>
                            <a className="ms-footer__link" href={link.href}>
                              <span className="ms-footer__link-marker" aria-hidden="true">
                                {'›  '}
                              </span>
                              <span className="ms-footer__link-label">{link.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  );
                })}
              </div>
            )}
          </div>
          {size === 'extended' && partners.length > 0 && (
            <ul className="ms-footer__partners" aria-label={partnersLabel}>
              {partners.map((partner, index) => {
                const Box = partner.href ? 'a' : 'span';
                return (
                  <li className="ms-footer__partner" key={index}>
                    <Box className="ms-footer__partner-box" href={partner.href}>
                      <span className="ms-footer__partner-label">
                        <span className="ms-footer__partner-text">{partner.label}</span>
                      </span>
                    </Box>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <div className="ms-footer__legal">
          {copyright && <p className="ms-footer__copyright">{copyright}</p>}
          {legalLinks.length > 0 && (
            <nav className="ms-footer__legal-nav" aria-label={legalLabel}>
              <ul className="ms-footer__legal-links">
                {legalLinks.map((link, index) => (
                  <li className="ms-footer__legal-item" key={index}>
                    <a className="ms-footer__legal-link" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}

const linkShape = PropTypes.shape({
  label: PropTypes.node.isRequired,
  href: PropTypes.string,
});

Footer.propTypes = {
  /** Figma Theme: light (bela podlaga) ali dark (modra podlaga). */
  theme: PropTypes.oneOf(FOOTER_THEMES),
  /** Figma Size: extended (skupine levo in partnerji), standard (skupine desno), compact (samo ime). */
  size: PropTypes.oneOf(FOOTER_SIZES),
  /** Ime organizacije (Bold 18). */
  organization: PropTypes.node,
  /** Ime spletnega mesta (pod imenom organizacije). */
  site: PropTypes.node,
  /** Kratek opis (ne pri compact). */
  description: PropTypes.node,
  /** Povezava s puščico pod opisom, npr. »Pomoč uporabnikom« (ne pri compact). */
  help: linkShape,
  /** Skupine povezav: naslov in povezave (ne pri compact). */
  groups: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.node.isRequired,
      links: PropTypes.arrayOf(linkShape),
    }),
  ),
  /** Partnerji (samo extended): besedilo v okvirju, s `href` povezava. */
  partners: PropTypes.arrayOf(linkShape),
  /** Besedilo v spodnjem pasu, npr. »© 2026 Ime organizacije«. */
  copyright: PropTypes.node,
  /** Pravne povezave v spodnjem pasu. */
  legalLinks: PropTypes.arrayOf(linkShape),
  /** Raven naslovov skupin: 2 → `<h2>` … 6 → `<h6>`; videz ostane enak. */
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  /** Dostopno ime navigacije pravnih povezav. */
  legalLabel: PropTypes.string,
  /** Dostopno ime seznama partnerjev. */
  partnersLabel: PropTypes.string,
  /** Mobilna postavitev: indeksi skupin, odprtih ob prvem izrisu. */
  defaultOpen: PropTypes.arrayOf(PropTypes.number),
  className: PropTypes.string,
};
