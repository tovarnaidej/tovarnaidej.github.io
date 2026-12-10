import React, { useMemo } from 'react';

import {
  addons,
  types,
  useArgs,
  useAddonState,
  useParameter,
} from 'storybook/manager-api';

import { CodePanelView } from '../code-panel-view.jsx';

import {
  BUTTON_PLATFORMS,
  buildButtonSnippet,
} from '../../../stories/code-snippets/button.js';
import {
  AVATAR_PLATFORMS,
  buildAvatarSnippet,
} from '../../../stories/code-snippets/avatar.js';
import {
  RANGE_BAR_PLATFORMS,
  buildRangeBarSnippet,
} from '../../../stories/code-snippets/range-bar.js';
import {
  FILTER_PLATFORMS,
  buildFilterSnippet,
} from '../../../stories/code-snippets/filter.js';
import {
  ACCORDION_PLATFORMS,
  buildAccordionSnippet,
} from '../../../stories/code-snippets/accordion.js';
import {
  LOADING_BAR_PLATFORMS,
  buildLoadingBarSnippet,
} from '../../../stories/code-snippets/loading-bar.js';
import {
  SEARCH_BAR_PLATFORMS,
  buildSearchBarSnippet,
} from '../../../stories/code-snippets/search-bar.js';
import {
  RADIO_PLATFORMS,
  buildRadioSnippet,
} from '../../../stories/code-snippets/radio.js';
import {
  CARD_PLATFORMS,
  buildCardSnippet,
} from '../../../stories/code-snippets/card.js';
import {
  CALENDAR_PLATFORMS,
  buildCalendarSnippet,
} from '../../../stories/code-snippets/calendar.js';
import {
  DIVIDER_PLATFORMS,
  buildDividerSnippet,
} from '../../../stories/code-snippets/divider.js';
import {
  APP_BAR_PLATFORMS,
  buildAppBarSnippet,
} from '../../../stories/code-snippets/app-bar.js';
import {
  ACTION_PLATFORMS,
  buildActionSnippet,
} from '../../../stories/code-snippets/action.js';
import {
  ALERT_PLATFORMS,
  buildAlertSnippet,
} from '../../../stories/code-snippets/alert.js';
import {
  POPUP_PLATFORMS,
  buildPopupSnippet,
} from '../../../stories/code-snippets/popup.js';
import {
  CHECKBOX_PLATFORMS,
  buildCheckboxSnippet,
} from '../../../stories/code-snippets/checkbox.js';
import {
  PASS_LOGIN_PLATFORMS,
  buildPassLoginSnippet,
} from '../../../stories/code-snippets/pass-login.js';
import {
  SWITCH_PLATFORMS,
  buildSwitchSnippet,
} from '../../../stories/code-snippets/switch.js';
import {
  PHONE_INPUT_PLATFORMS,
  buildPhoneInputSnippet,
} from '../../../stories/code-snippets/phone-input.js';
import {
  CALENDAR_INPUT_PLATFORMS,
  buildCalendarInputSnippet,
} from '../../../stories/code-snippets/calendar-input.js';
import {
  INPUT_PLATFORMS,
  buildInputSnippet,
} from '../../../stories/code-snippets/input.js';
import {
  PROGRESS_BAR_PLATFORMS,
  buildProgressBarSnippet,
} from '../../../stories/code-snippets/progress-bar.js';
import {
  TAB_BAR_PLATFORMS,
  buildTabBarSnippet,
} from '../../../stories/code-snippets/tab-bar.js';
import {
  STATUS_SCREEN_PLATFORMS,
  buildStatusScreenSnippet,
} from '../../../stories/code-snippets/status-screen.js';
import {
  TABS_PLATFORMS,
  buildTabsSnippet,
} from '../../../stories/code-snippets/tabs.js';

const ADDON_ID = 'mslovenija/platform-code';
const PANEL_ID = `${ADDON_ID}/panel`;
const PARAM_KEY = 'platformCode';

const snippetBuilders = {
  button: buildButtonSnippet,
  avatar: buildAvatarSnippet,
  'range-bar': buildRangeBarSnippet,
  filter: buildFilterSnippet,
  accordion: buildAccordionSnippet,
  'loading-bar': buildLoadingBarSnippet,
  'search-bar': buildSearchBarSnippet,
  radio: buildRadioSnippet,
  card: buildCardSnippet,
  calendar: buildCalendarSnippet,
  divider: buildDividerSnippet,
  'app-bar': buildAppBarSnippet,
  action: buildActionSnippet,
  alert: buildAlertSnippet,
  popup: buildPopupSnippet,
  checkbox: buildCheckboxSnippet,
  'pass-login': buildPassLoginSnippet,
  switch: buildSwitchSnippet,
  'phone-input': buildPhoneInputSnippet,
  'calendar-input': buildCalendarInputSnippet,
  input: buildInputSnippet,
  'progress-bar': buildProgressBarSnippet,
  'tab-bar': buildTabBarSnippet,
  'status-screen': buildStatusScreenSnippet,
  tabs: buildTabsSnippet,
};

const platformsByComponent = {
  button: BUTTON_PLATFORMS,
  avatar: AVATAR_PLATFORMS,
  'range-bar': RANGE_BAR_PLATFORMS,
  filter: FILTER_PLATFORMS,
  accordion: ACCORDION_PLATFORMS,
  'loading-bar': LOADING_BAR_PLATFORMS,
  'search-bar': SEARCH_BAR_PLATFORMS,
  radio: RADIO_PLATFORMS,
  card: CARD_PLATFORMS,
  calendar: CALENDAR_PLATFORMS,
  divider: DIVIDER_PLATFORMS,
  'app-bar': APP_BAR_PLATFORMS,
  action: ACTION_PLATFORMS,
  alert: ALERT_PLATFORMS,
  popup: POPUP_PLATFORMS,
  checkbox: CHECKBOX_PLATFORMS,
  'pass-login': PASS_LOGIN_PLATFORMS,
  switch: SWITCH_PLATFORMS,
  'phone-input': PHONE_INPUT_PLATFORMS,
  'calendar-input': CALENDAR_INPUT_PLATFORMS,
  input: INPUT_PLATFORMS,
  'progress-bar': PROGRESS_BAR_PLATFORMS,
  'tab-bar': TAB_BAR_PLATFORMS,
  'status-screen': STATUS_SCREEN_PLATFORMS,
  tabs: TABS_PLATFORMS,
};

const emptyMessage =
  'Za to zgodbo ni generatorja kode. Odpri mobilni gradnik z konfiguratorjem (npr. Gradniki - mobile / Gumb).';

function PlatformCodePanel({ active }) {
  const [args] = useArgs();
  const platformCode = useParameter(PARAM_KEY, null);
  const component = platformCode?.component;
  const platforms = platformsByComponent[component] || [];
  const [state, setState] = useAddonState(ADDON_ID, {
    platform: 'android',
  });

  const platformId =
    platforms.some((item) => item.id === state.platform)
      ? state.platform
      : platforms[0]?.id || 'android';

  const code = useMemo(() => {
    if (!component || !snippetBuilders[component]) {
      return '';
    }
    return snippetBuilders[component](platformId, args || {});
  }, [args, component, platformId]);

  return (
    <CodePanelView
      active={active}
      tabs={component ? platforms : []}
      tabId={platformId}
      onTab={(platform) => setState({ platform })}
      code={code}
      // Storybook Prism ships jsx/tsx/typescript/… but not
      // kotlin/swift/dart — those fall back to uncolored text.
      language="typescript"
      emptyMessage={emptyMessage}
      tabsLabel="Platforma"
    />
  );
}

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: 'Koda',
    match: ({ viewMode }) => viewMode === 'story',
    render: ({ active }) => <PlatformCodePanel active={active} />,
    paramKey: PARAM_KEY,
  });
});
