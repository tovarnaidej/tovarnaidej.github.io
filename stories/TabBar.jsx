import React, { useState } from 'react';
import PropTypes from 'prop-types';

import './mobile-tokens.css';
import './tab-bar.css';


export const TabBar = ({
  tabCount = 3,
  platform = 'android',
  className = '',
}) => {
  const [selected, setSelected] = useState(0);
  const tabs = Array.from({ length: tabCount }, () => 'Oznaka');

  return (
    <nav
      className={[
        'si-tab-bar',
        `si-tab-bar--${platform}`,
        `si-tab-bar--count-${tabCount}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="tablist"
    >
      {tabs.map((label, index) => (
        <button
          key={index}
          type="button"
          role="tab"
          aria-selected={selected === index}
          className={[
            'si-tab-bar__item',
            selected === index ? 'si-tab-bar__item--selected' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          onClick={() => setSelected(index)}
        >
          <span className="si-tab-bar__icon" aria-hidden="true" />
          <span className="si-tab-bar__label">{label}</span>
        </button>
      ))}
    </nav>
  );
};

TabBar.propTypes = {
  tabCount: PropTypes.oneOf([2, 3, 4, 5]),
  platform: PropTypes.oneOf(['ios', 'android']),
  className: PropTypes.string,
};
