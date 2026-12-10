import React, { useEffect, useId, useRef, useState } from 'react';
import PropTypes from 'prop-types';

import { Button } from '../button/Button';
import { Search } from '../search/Search';
import closeSvg from './assets/close.svg?raw';
import arrowSvg from './assets/down-arrow.svg?raw';
import govLogoBlue from './assets/gov-si-logo-blue.svg';
import govLogoLight from './assets/gov-si-logo-light.svg';
import menuSvg from './assets/menu.svg?raw';
import search16Svg from './assets/search-16.svg?raw';
import search18Svg from './assets/search-18.svg?raw';
import siPassLogo from './assets/si-pass.svg';
import siteLogoBlue from './assets/spot-logo-blue.svg';
import siteLogoLight from './assets/spot-logo-light.svg';
import './header.css';

/** Values a prop has when it is left out (the Koda tab leaves props with these values out). */
export const headerDefaults = {
  layout: 'inline',
  theme: 'light',
  items: [],
  navLabel: 'Glavna navigacija',
  menuLabel: 'Meni',
  backLabel: 'Nazaj',
  homeHref: '/',
  homeLabel: 'SPOT, Slovenska poslovna točka',
  govHref: 'https://www.gov.si/',
  govLabel: 'Republika Slovenija, gov.si',
  loginLabel: 'Prijava SI-PASS',
  searchLabel: 'Iskanje',
  searchPlaceholder: 'Kaj iščete?',
  helpLabel: 'Pomoč',
  language: 'SI',
  languageName: 'Slovenščina',
  languageLabel: 'Jezik',
};

/** Figma component sets "FINAL / Header / Desktop / Inline | Dropdown | Compact | Two rows". */
export const HEADER_LAYOUTS = ['inline', 'dropdown', 'compact', 'two-rows'];
/** Figma Theme (Two rows: Navigation White | Blue). */
export const HEADER_THEMES = ['light', 'blue'];

// The original Figma icons (assets/*.svg), drawn in currentColor: the paths of the files.
const paths = (raw) => [...raw.matchAll(/<path[^>]*?\sd="([^"]+)"/g)].map((m) => m[1]);
const SEARCH_18 = paths(search18Svg);
const SEARCH_16 = paths(search16Svg);
const MENU = paths(menuSvg);
const CLOSE = paths(closeSvg);
const ARROW = paths(arrowSvg);

const Icon = ({ className, size, viewBox, d, evenOdd }) => (
  <svg className={className} width={size} height={size} viewBox={viewBox ?? `0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
    <g>
      {d.map((path) => (
        <path key={path} d={path} fill="currentColor" fillRule={evenOdd ? 'evenodd' : undefined} clipRule={evenOdd ? 'evenodd' : undefined} />
      ))}
    </g>
  </svg>
);

// "Down_Arrow_3_": a 7 x 4 vector with a 0.3 stroke (the file is 7.3 x 4.3, the vector at 0.15).
// `to`: down (7 x 4), or the same vector as Figma has it in the mobile menu, stretched to 10 x 5
// and turned by a quarter: right (the item's arrow) and left (back). The stroke stays 0.3.
// `half`: Figma has the arrow at half a px (y 71.5 beside a 25 px text centred in the 48 px row).
// Chromium draws an <svg> at a whole CSS px, so the svg is 1 px higher, sits at the whole px
// above and has the half px in its viewBox.
const ARROWS = {
  down: { width: 7, height: 4, viewBox: '0.15 0.15 7 4' },
  downHalf: { width: 7, height: 5, viewBox: '0.15 -0.35 7 5' },
  // x' = (y - 0.15) * 5 / 4, y' = 10 - (x - 0.15) * 10 / 7
  right: { width: 5, height: 10, viewBox: '0 0 5 10', transform: 'matrix(0 -1.428571 1.25 0 -0.1875 10.214286)' },
  // x' = 5 - (y - 0.15) * 5 / 4, y' = (x - 0.15) * 10 / 7
  left: { width: 5, height: 10, viewBox: '0 0 5 10', transform: 'matrix(0 1.428571 -1.25 0 5.1875 -0.214286)' },
};
const Arrow = ({ className, to = 'down', half = false }) => {
  const { width, height, viewBox, transform } = ARROWS[half ? `${to}Half` : to];
  return (
    <svg className={`${className}${half ? ` ${className}--half` : ''}`} width={width} height={height} viewBox={viewBox} aria-hidden="true" focusable="false">
      <path d={ARROW[0]} transform={transform} fill="currentColor" stroke="currentColor" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

// A link when it has an href, a button otherwise.
const Action = ({ href, children, ...rest }) =>
  href !== undefined ? (
    <a {...rest} href={href}>
      {children}
    </a>
  ) : (
    <button {...rest} type="button">
      {children}
    </button>
  );

const isVisible = (element) => !!element && element.getClientRects().length > 0;

/**
 * Glava: the site header. Figma: "FINAL / Header / Desktop / Inline | Dropdown | Compact |
 * Two rows" (the `layout`), "FINAL / Header / Mobile" (the same header when it is narrow) and
 * "FINAL / Header / Menu item" (an item of the Two rows navigation).
 *
 * The desktop layout shows from the width its content needs (Inline and Dropdown 1280 px,
 * Compact 960 px, Two rows 768 px of the header's own width, a container query); below it the
 * header is the mobile one: logos, the menu button and the menu below the bar.
 *
 * Menus are disclosures: an item with `children` is a button (aria-expanded, aria-controls) that
 * opens its submenu, the menu button opens the menu (Compact, mobile). Escape closes the open
 * submenu, then the menu, and returns the focus to its button; a click outside closes a desktop
 * submenu. The open menu is part of the header (the page below moves down), nothing is covered.
 *
 * State: `openItem` (index of the item whose submenu is open, or null) and `menuOpen`, each
 * controlled (with onOpenItemChange / onMenuOpenChange) or left to the header (defaultOpenItem,
 * defaultMenuOpen).
 */
export function Header({
  layout = headerDefaults.layout,
  theme = headerDefaults.theme,
  items = headerDefaults.items,
  navLabel = headerDefaults.navLabel,
  menuLabel = headerDefaults.menuLabel,
  backLabel = headerDefaults.backLabel,
  homeHref = headerDefaults.homeHref,
  homeLabel = headerDefaults.homeLabel,
  govHref = headerDefaults.govHref,
  govLabel = headerDefaults.govLabel,
  actionLabel,
  actionHref,
  onActionClick,
  loginLabel = headerDefaults.loginLabel,
  loginHref,
  onLoginClick,
  searchLabel = headerDefaults.searchLabel,
  searchHref,
  onSearchClick,
  searchPlaceholder = headerDefaults.searchPlaceholder,
  searchAction,
  onSearch,
  helpLabel = headerDefaults.helpLabel,
  helpHref,
  language = headerDefaults.language,
  languageName = headerDefaults.languageName,
  languageLabel = headerDefaults.languageLabel,
  languageHref,
  onLanguageClick,
  openItem,
  defaultOpenItem = null,
  onOpenItemChange,
  menuOpen,
  defaultMenuOpen = false,
  onMenuOpenChange,
  id,
  className,
  ...rest
}) {
  // useId gives ":r0:"; without the colons the id also works in a CSS selector
  const baseId = id ?? `ms-header-${useId().replace(/:/g, '')}`;
  const rootRef = useRef(null);

  const [ownOpenItem, setOwnOpenItem] = useState(defaultOpenItem);
  const [ownMenuOpen, setOwnMenuOpen] = useState(defaultMenuOpen);
  const currentItem = openItem === undefined ? ownOpenItem : openItem;
  const isMenuOpen = menuOpen === undefined ? ownMenuOpen : menuOpen;
  const open = currentItem !== null && items[currentItem]?.children?.length ? currentItem : null;

  // where the focus goes once the new state is rendered (a selector inside the header), set by
  // the user's own action only: a state that comes from the props moves no focus. A controlled
  // header may render before its owner passes the new state: the target is awaited for a moment.
  const focusNext = useRef(null);
  const focusAfter = (selector) => {
    focusNext.current = selector ? { selector, until: Date.now() + 1000 } : null;
  };
  const setItem = (next, focus) => {
    focusAfter(focus);
    if (openItem === undefined) setOwnOpenItem(next);
    onOpenItemChange?.(next);
  };
  const setMenu = (next, focus) => {
    focusAfter(focus);
    // a closed menu has no open submenu the next time it opens
    if (!next && open !== null) {
      if (openItem === undefined) setOwnOpenItem(null);
      onOpenItemChange?.(null);
    }
    if (menuOpen === undefined) setOwnMenuOpen(next);
    onMenuOpenChange?.(next);
  };
  useEffect(() => {
    const pending = focusNext.current;
    if (!pending) return;
    // the same control exists in the desktop and in the mobile part: the visible one
    const target = [...rootRef.current.querySelectorAll(pending.selector)].find(isVisible);
    if (target) target.focus();
    if (target || Date.now() > pending.until) focusNext.current = null;
  });

  // a click outside closes a desktop submenu (the mobile one is a view of the menu, it stays)
  useEffect(() => {
    if (open === null) return undefined;
    const onPointerDown = (event) => {
      const item = rootRef.current?.querySelector('.ms-header__item--open');
      if (isVisible(item) && !item.contains(event.target)) setItem(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  });

  const megaId = `${baseId}-menu`;
  const drawerId = `${baseId}-mobile-menu`;
  const itemId = (index) => `${baseId}-item-${index}`;
  const mobileItemId = (index) => `${baseId}-mobile-item-${index}`;
  const panelId = (index) => `${baseId}-submenu-${index}`;
  const mobilePanelId = (index) => `${baseId}-mobile-submenu-${index}`;
  // the button of an item, in the desktop and in the mobile part
  const trigger = (index) => `#${itemId(index)}, #${mobileItemId(index)}`;
  const onKeyDown = (event) => {
    if (event.key !== 'Escape') return;
    if (open !== null) {
      event.stopPropagation();
      setItem(null, trigger(open));
    } else if (isMenuOpen && isVisible(rootRef.current.querySelector('.ms-header__toggle[aria-expanded="true"]'))) {
      event.stopPropagation();
      setMenu(false, '.ms-header__toggle');
    }
  };
  // the focus leaves an open desktop submenu's item: it closes
  const onItemBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget) setItem(null);
  };

  const blue = theme === 'blue';
  // Two rows: the bar with the logos is white in both themes, only the navigation strip is blue
  const barBlue = blue && layout !== 'two-rows';

  const brand = (light) => (
    <>
      <a className="ms-header__logo ms-header__logo--gov" href={govHref}>
        <img className="ms-header__logo-image" src={light ? govLogoLight : govLogoBlue} alt={govLabel} width="85" height="25" />
      </a>
      <a className="ms-header__logo ms-header__logo--site" href={homeHref}>
        <img className="ms-header__logo-image" src={light ? siteLogoLight : siteLogoBlue} alt={homeLabel} width="200" height="44" />
      </a>
    </>
  );

  const login = (
    <Action className="ms-header__login" href={loginHref} onClick={onLoginClick}>
      <img className="ms-header__login-image" src={siPassLogo} alt={loginLabel} width="127" height="26" />
    </Action>
  );
  // Gumb (Primary); on a blue bar its blue-theme look (Figma overrides the instance)
  const actionOn = (onBlue) =>
    actionLabel ? (
      <Button className="ms-header__action" theme={onBlue ? 'blue' : undefined} href={actionHref} onClick={onActionClick}>
        {actionLabel}
      </Button>
    ) : null;

  // "Iskanje" with the magnifier (Inline: the magnifier alone, the label is its name)
  const searchLink = (iconOnly) => (
    <Action
      className={`ms-header__tool ms-header__tool--search${iconOnly ? ' ms-header__tool--icon' : ''}`}
      href={searchHref}
      onClick={onSearchClick}
      aria-label={iconOnly ? searchLabel : undefined}
    >
      {!iconOnly && <span className="ms-header__tool-label">{searchLabel}</span>}
      {iconOnly ? <Icon className="ms-header__tool-icon" size={18} d={SEARCH_18} /> : <Icon className="ms-header__tool-icon" size={16} d={SEARCH_16} />}
    </Action>
  );
  const helpLink =
    helpHref !== undefined ? (
      <a className="ms-header__tool ms-header__tool--help" href={helpHref}>
        <span className="ms-header__tool-label">{helpLabel}</span>
      </a>
    ) : null;
  // the language switch: the code ("SI") on the desktop, the name in the mobile menu
  const languageSwitch = (text, half = false) => (
    <Action
      className="ms-header__tool ms-header__tool--language"
      href={languageHref}
      onClick={onLanguageClick}
      aria-label={`${languageLabel}: ${languageName}`}
    >
      <span className="ms-header__tool-label">{text}</span>
      <Arrow className="ms-header__arrow" half={half} />
    </Action>
  );

  const toggle = (controls) => (
    <button
      className="ms-header__toggle"
      type="button"
      aria-label={menuLabel}
      aria-expanded={isMenuOpen}
      aria-controls={controls}
      onClick={() => setMenu(!isMenuOpen)}
    >
      {isMenuOpen ? (
        <Icon className="ms-header__toggle-icon ms-header__toggle-icon--close" size={16} viewBox="324 6 16 16" d={CLOSE} evenOdd />
      ) : (
        <Icon className="ms-header__toggle-icon ms-header__toggle-icon--menu" size={18} d={MENU} />
      )}
    </button>
  );

  // The navigation of the desktop layouts: a row of links; an item with children is a button
  // with its submenu.
  const nav = (
    <nav className="ms-header__nav" aria-label={navLabel}>
      <ul className="ms-header__list">
        {items.map((item, index) => {
          const hasChildren = item.children?.length > 0;
          const isOpen = open === index;
          const classes = ['ms-header__item', isOpen && 'ms-header__item--open', item.active && 'ms-header__item--current'].filter(Boolean).join(' ');
          return (
            // eslint-disable-next-line react/no-array-index-key
            <li className={classes} key={index} onBlur={isOpen ? onItemBlur : undefined}>
              {hasChildren ? (
                <button
                  className="ms-header__link"
                  type="button"
                  aria-expanded={isOpen}
                  id={itemId(index)}
                  aria-controls={panelId(index)}
                  onClick={() => setItem(isOpen ? null : index)}
                >
                  <span className="ms-header__label">{item.label}</span>
                  <Arrow className="ms-header__arrow" half />
                </button>
              ) : (
                <a className="ms-header__link" href={item.href} aria-current={item.active ? 'page' : undefined}>
                  <span className="ms-header__label">{item.label}</span>
                </a>
              )}
              {hasChildren && (
                <div className="ms-header__panel" id={panelId(index)} hidden={!isOpen}>
                  <ul className="ms-header__sublist">
                    {item.children.map((child, childIndex) => (
                      // eslint-disable-next-line react/no-array-index-key
                      <li className="ms-header__subitem" key={childIndex}>
                        <a className="ms-header__sublink" href={child.href} aria-current={child.active ? 'page' : undefined}>
                          <span className="ms-header__sublabel">{child.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );

  // Compact: the whole navigation in columns below the bar, opened by the menu button.
  const mega = (
    <nav className="ms-header__mega" id={megaId} aria-label={navLabel} hidden={!isMenuOpen}>
      <ul className="ms-header__columns">
        {items.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <li className="ms-header__column" key={index}>
            {item.href !== undefined ? (
              <a className="ms-header__heading" href={item.href} aria-current={item.active ? 'page' : undefined}>
                <span className="ms-header__heading-text">{item.label}</span>
              </a>
            ) : (
              <span className="ms-header__heading">
                <span className="ms-header__heading-text">{item.label}</span>
              </span>
            )}
            {item.children?.length > 0 && (
              <ul className="ms-header__column-list">
                {item.children.map((child, childIndex) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <li className="ms-header__column-item" key={childIndex}>
                    <a className="ms-header__column-link" href={child.href} aria-current={child.active ? 'page' : undefined}>
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );

  let desktop;
  if (layout === 'inline') {
    desktop = (
      <div className="ms-header__bar">
        <div className="ms-header__brand">{brand(!barBlue)}</div>
        <div className="ms-header__main">
          {nav}
          {actionOn(barBlue)}
          {login}
          {searchLink(true)}
          {languageSwitch(language, true)}
        </div>
      </div>
    );
  } else if (layout === 'compact') {
    desktop = (
      <>
        <div className="ms-header__bar">
          <div className="ms-header__brand">{brand(!barBlue)}</div>
          <div className="ms-header__main">
            {searchLink(false)}
            {login}
            {languageSwitch(language)}
            {toggle(megaId)}
          </div>
        </div>
        {mega}
      </>
    );
  } else {
    // dropdown, two-rows
    const tools = (
      <div className="ms-header__tools">
        {searchLink(false)}
        {helpLink}
        {languageSwitch(language)}
      </div>
    );
    desktop = (
      <>
        <div className="ms-header__bar">
          <div className="ms-header__brand">{brand(!barBlue)}</div>
          <div className="ms-header__side">
            {tools}
            <div className="ms-header__main">
              {layout === 'dropdown' && nav}
              {actionOn(barBlue)}
              {login}
            </div>
          </div>
        </div>
        {layout === 'two-rows' && <div className="ms-header__strip">{nav}</div>}
      </>
    );
  }

  // The mobile header: the bar with the logos and the menu button, and the menu below it. An
  // item with children opens its submenu in place of the menu ("‹ Naslov" goes back).
  const mobile = (
    <>
      <div className="ms-header__mobile-bar">
        {brand(!blue)}
        {toggle(drawerId)}
      </div>
      <div className={`ms-header__drawer${open !== null ? ' ms-header__drawer--submenu' : ''}`} id={drawerId} hidden={!isMenuOpen}>
        <nav className="ms-header__mobile-nav" aria-label={navLabel}>
          <ul className="ms-header__mobile-list">
            {items.map((item, index) => {
              const hasChildren = item.children?.length > 0;
              const isOpen = open === index;
              const classes = ['ms-header__mobile-item', isOpen && 'ms-header__mobile-item--open', item.active && 'ms-header__mobile-item--current']
                .filter(Boolean)
                .join(' ');
              return (
                // eslint-disable-next-line react/no-array-index-key
                <li className={classes} key={index}>
                  {hasChildren ? (
                    <button
                      className="ms-header__mobile-link"
                      type="button"
                      aria-expanded={isOpen}
                      id={mobileItemId(index)}
                      aria-controls={mobilePanelId(index)}
                      onClick={() => setItem(index, `#${mobilePanelId(index)} .ms-header__back`)}
                    >
                      <span className="ms-header__mobile-label">{item.label}</span>
                      <Arrow className="ms-header__chevron" to="right" />
                    </button>
                  ) : (
                    <a className="ms-header__mobile-link" href={item.href} aria-current={item.active ? 'page' : undefined}>
                      <span className="ms-header__mobile-label">{item.label}</span>
                    </a>
                  )}
                  {hasChildren && (
                    <div className="ms-header__submenu" id={mobilePanelId(index)} hidden={!isOpen}>
                      <button className="ms-header__back" type="button" aria-label={`${backLabel}: ${item.label}`} onClick={() => setItem(null, trigger(index))}>
                        <Arrow className="ms-header__chevron" to="left" />
                        <span className="ms-header__back-label">{item.label}</span>
                      </button>
                      <ul className="ms-header__submenu-list">
                        {item.children.map((child, childIndex) => (
                          // eslint-disable-next-line react/no-array-index-key
                          <li className="ms-header__submenu-item" key={childIndex}>
                            <a className="ms-header__submenu-link" href={child.href} aria-current={child.active ? 'page' : undefined}>
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ms-header__mobile-rest">
          <span className="ms-header__divider" role="presentation">
            <span className="ms-header__divider-line" />
          </span>
          <div className="ms-header__mobile-tools">
            {helpLink}
            {languageSwitch(languageName)}
          </div>
          <div className="ms-header__mobile-group">
            <div className="ms-header__mobile-actions">
              {actionOn(blue)}
              {login}
            </div>
            <Search
              className="ms-header__search"
              variant="compact"
              theme={blue ? 'blue' : undefined}
              label={searchLabel}
              actionLabel={searchLabel}
              placeholder={searchPlaceholder}
              formAction={searchAction}
              onSearch={onSearch}
              id={`${baseId}-search`}
            />
          </div>
        </div>
      </div>
    </>
  );

  const classes = ['ms-header', `ms-header--${layout}`, `ms-header--${theme}`, className].filter(Boolean).join(' ');
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <header {...rest} id={id} className={classes} ref={rootRef} onKeyDown={onKeyDown}>
      <div className="ms-header__desktop">{desktop}</div>
      <div className="ms-header__mobile">{mobile}</div>
    </header>
  );
}

const linkShape = {
  /** Besedilo postavke. */
  label: PropTypes.string.isRequired,
  /** Cilj povezave. */
  href: PropTypes.string,
  /** Trenutna stran (`aria-current="page"`). */
  active: PropTypes.bool,
};

Header.propTypes = {
  /** Figma component set namizne glave: inline, dropdown, compact (meni za gumbom), two-rows. */
  layout: PropTypes.oneOf(HEADER_LAYOUTS),
  /** Figma Theme: light (bela) ali blue (modra); pri two-rows barva navigacijskega pasu. */
  theme: PropTypes.oneOf(HEADER_THEMES),
  /** Postavke navigacije; postavka s `children` odpre podmeni. */
  items: PropTypes.arrayOf(PropTypes.shape({ ...linkShape, children: PropTypes.arrayOf(PropTypes.shape(linkShape)) })),
  /** Dostopno ime navigacije. */
  navLabel: PropTypes.string,
  /** Dostopno ime gumba menija (Compact, mobilno). */
  menuLabel: PropTypes.string,
  /** Dostopno ime gumba za vrnitev iz mobilnega podmenija (pred imenom postavke). */
  backLabel: PropTypes.string,
  /** Cilj logotipa strani in njegov opis. */
  homeHref: PropTypes.string,
  homeLabel: PropTypes.string,
  /** Cilj logotipa Republike Slovenije in njegov opis. */
  govHref: PropTypes.string,
  govLabel: PropTypes.string,
  /** Glavni gumb (Gumb, Primary); brez besedila ga ni. */
  actionLabel: PropTypes.string,
  actionHref: PropTypes.string,
  onActionClick: PropTypes.func,
  /** Prijava SI-PASS: opis slike, cilj ali klik. */
  loginLabel: PropTypes.string,
  loginHref: PropTypes.string,
  onLoginClick: PropTypes.func,
  /** Iskanje: besedilo, cilj ali klik (namizje), v mobilnem meniju obrazec (`searchAction`, `onSearch`). */
  searchLabel: PropTypes.string,
  searchHref: PropTypes.string,
  onSearchClick: PropTypes.func,
  searchPlaceholder: PropTypes.string,
  searchAction: PropTypes.string,
  onSearch: PropTypes.func,
  /** Pomoč: besedilo in cilj; brez cilja je ni. */
  helpLabel: PropTypes.string,
  helpHref: PropTypes.string,
  /** Jezik: koda (namizje), ime (mobilni meni), dostopno ime, cilj ali klik. */
  language: PropTypes.string,
  languageName: PropTypes.string,
  languageLabel: PropTypes.string,
  languageHref: PropTypes.string,
  onLanguageClick: PropTypes.func,
  /** Indeks postavke z odprtim podmenijem ali null (nadzorovano). */
  openItem: PropTypes.number,
  defaultOpenItem: PropTypes.number,
  onOpenItemChange: PropTypes.func,
  /** Odprt meni (Compact, mobilno; nadzorovano). */
  menuOpen: PropTypes.bool,
  defaultMenuOpen: PropTypes.bool,
  onMenuOpenChange: PropTypes.func,
  id: PropTypes.string,
  className: PropTypes.string,
};
