import React from 'react';
import { useTranslation } from 'react-i18next';

function FilterTabs({ filter, setFilter }) {
  const { t } = useTranslation();

  const tabs = [
    { key: 'all', label: t('app.allTasks') },
    { key: 'active', label: t('app.activeTasks') },
    { key: 'completed', label: t('app.completedTasks') },
  ];

  return (
    <div className="flex glass rounded-xl p-1 gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => setFilter(tab.key)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
            filter === tab.key
              ? 'bg-gradient-to-r from-purple-500/80 to-cyan-500/80 text-white shadow-lg'
              : 'text-white/50 hover:text-white/80 hover:bg-white/5'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
