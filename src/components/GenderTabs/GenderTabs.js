import React from 'react';
import './GenderTabs.css';

const TABS = [
  { key: 'all',  label: '✨ All Kids' },
  { key: 'boy',  label: '👦 Boys'     },
  { key: 'girl', label: '👧 Girls'    },
];

function GenderTabs({ active, onChange }) {
  return (
    <div className="gender-tabs">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          className={`gender-tabs__btn gender-tabs__btn--${tab.key} ${active === tab.key ? 'gender-tabs__btn--active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default GenderTabs;
