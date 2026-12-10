import React, { useState } from 'react';

import { AddonPanel, SyntaxHighlighter } from 'storybook/internal/components';

/**
 * The look of a "Koda" panel, shared by the mobile panel (platform-code: Android / iOS / Flutter)
 * and the web panel (.storybook-web/addons/web-code: HTML / CSS / React): the tab buttons, the
 * "Kopiraj" button and the code. With no tabs it shows `emptyMessage` instead.
 */
export function CodePanelView({
  active,
  tabs = [],
  tabId,
  onTab,
  code = '',
  language = 'typescript',
  emptyMessage = '',
  tabsLabel,
}) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  if (!active) {
    return null;
  }

  if (!tabs.length) {
    return (
      <AddonPanel active={active}>
        <div style={styles.empty}>{emptyMessage}</div>
      </AddonPanel>
    );
  }

  return (
    <AddonPanel active={active}>
      <div style={styles.root}>
        <div style={styles.toolbar}>
          <div style={styles.tabs} role="tablist" aria-label={tabsLabel}>
            {tabs.map((tab) => {
              const isSelected = tab.id === tabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTab(tab.id)}
                  style={{
                    ...styles.tab,
                    ...(isSelected ? styles.tabActive : null),
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={copyCode}
            disabled={!code}
            style={{
              ...styles.copy,
              ...(copied ? styles.copyDone : null),
            }}
          >
            {copied ? 'Kopirano' : 'Kopiraj'}
          </button>
        </div>
        <div style={styles.codeWrap}>
          <SyntaxHighlighter
            language={language}
            copyable={false}
            padded
            format={false}
            showLineNumbers={false}
            wrapLongLines
          >
            {code}
          </SyntaxHighlighter>
        </div>
      </div>
    </AddonPanel>
  );
}

const styles = {
  root: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    minHeight: 0,
    background: '#ffffff',
    color: '#0b3a4a',
    fontFamily: "'Republika', Arial, sans-serif",
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: '10px 12px',
    borderBottom: '1px solid #d9e2e6',
    flex: '0 0 auto',
  },
  tabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  tab: {
    appearance: 'none',
    border: '1px solid #c5d4da',
    borderRadius: 6,
    background: '#ffffff',
    color: '#0b3a4a',
    padding: '6px 12px',
    font: "600 13px 'Republika', Arial, sans-serif",
    cursor: 'pointer',
  },
  tabActive: {
    background: '#0b3a4a',
    borderColor: '#0b3a4a',
    color: '#ffffff',
  },
  copy: {
    appearance: 'none',
    flex: '0 0 auto',
    border: 0,
    borderRadius: 6,
    background: '#3c7b94',
    color: '#ffffff',
    padding: '8px 14px',
    font: "700 13px 'Republika', Arial, sans-serif",
    cursor: 'pointer',
  },
  copyDone: {
    background: '#447972',
  },
  codeWrap: {
    flex: '1 1 auto',
    minHeight: 0,
    overflow: 'auto',
  },
  empty: {
    padding: 16,
    color: '#45636d',
    font: "15px/1.45 'Republika', Arial, sans-serif",
  },
};
