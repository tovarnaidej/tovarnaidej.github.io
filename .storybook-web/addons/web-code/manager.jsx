import React, { useEffect, useMemo, useState } from 'react';

import {
  addons,
  types,
  useAddonState,
  useArgs,
  useChannel,
  useParameter,
  useStorybookState,
} from 'storybook/manager-api';
import * as prettier from 'prettier/standalone';
import * as prettierHtml from 'prettier/plugins/html';

import { CodePanelView } from '../../../.storybook/addons/code-panel-view.jsx';
import { ADDON_ID, EVENT_HTML, EVENT_REQUEST, PARAM_KEY, buildCss, buildJsx } from './code.js';

const PANEL_ID = `${ADDON_ID}/panel`;

// The manager head (.storybook/manager-head.html) translates every text "HTML" in the panel area to
// "Koda" (for the HTML addon's tab); it leaves text inside <code> alone.
const labelStyle = { font: 'inherit', color: 'inherit', background: 'none', padding: 0 };
const label = (text) => <code style={labelStyle}>{text}</code>;

const TABS = [
  { id: 'html', label: label('HTML'), language: 'html' },
  { id: 'css', label: label('CSS'), language: 'css' },
  { id: 'react', label: label('React'), language: 'jsx' },
];

const emptyMessage = 'Za to zgodbo ni kode.';

// Default htmlWhitespaceSensitivity ('css'): the formatted markup renders as the source does.
const formatHtml = (html) => prettier.format(html, { parser: 'html', plugins: [prettierHtml] });

function WebCodePanel({ active }) {
  const [args] = useArgs();
  const webCode = useParameter(PARAM_KEY, null);
  const { storyId } = useStorybookState();
  const [state, setState] = useAddonState(ADDON_ID, { tab: 'html' });
  const [htmlByStory, setHtmlByStory] = useState({});
  const [propsByStory, setPropsByStory] = useState({});
  const [formatted, setFormatted] = useState({ source: null, code: '' });

  const emit = useChannel({
    [EVENT_HTML]: ({ storyId: id, html, props }) => {
      setHtmlByStory((previous) => (previous[id] === html ? previous : { ...previous, [id]: html }));
      setPropsByStory((previous) =>
        JSON.stringify(previous[id]) === JSON.stringify(props) ? previous : { ...previous, [id]: props },
      );
    },
  });

  // the story may have rendered before this panel mounted
  useEffect(() => {
    if (storyId) emit(EVENT_REQUEST, { storyId });
  }, [storyId]);

  const html = htmlByStory[storyId] ?? null;
  useEffect(() => {
    if (html === null) return undefined;
    let current = true;
    formatHtml(html)
      .then((code) => current && setFormatted({ source: html, code: code.trim() }))
      .catch(() => current && setFormatted({ source: html, code: html }));
    return () => {
      current = false;
    };
  }, [html]);

  const component = webCode?.component;
  const tab = TABS.find((item) => item.id === state.tab) ?? TABS[0];

  const code = useMemo(() => {
    if (!component) return '';
    if (tab.id === 'html') return html === null ? '' : formatted.source === html ? formatted.code : html;
    if (tab.id === 'css') return buildCss(webCode.css ?? '', webCode.tokens ?? '', webCode.header ?? '');
    // the props the story rendered the widget with (StoryFrame's props), else the story's args
    const rendered = propsByStory[storyId];
    if (rendered?.length) return rendered.map((props) => buildJsx(component, props, webCode)).join('\n\n');
    return buildJsx(component, args || {}, webCode);
  }, [component, tab.id, html, formatted, webCode, args, propsByStory, storyId]);

  return (
    <CodePanelView
      active={active}
      tabs={component ? TABS : []}
      tabId={tab.id}
      onTab={(id) => setState({ tab: id })}
      code={code}
      language={tab.language}
      emptyMessage={emptyMessage}
      tabsLabel="Vrsta kode"
    />
  );
}

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: 'Koda',
    match: ({ viewMode }) => viewMode === 'story',
    render: ({ active }) => <WebCodePanel active={active} />,
    paramKey: PARAM_KEY,
  });
});
