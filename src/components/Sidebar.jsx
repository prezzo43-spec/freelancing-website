import React from 'react';

export default function Sidebar({ activeTab, setActiveTab, setSelectedJob }) {
  const tabs = [
    { id: 'dashboard', label: 'Overview', icon: '📊' },
    { id: 'jobs', label: 'Find Work', icon: '🔍' },
    { id: 'deposit', label: 'Add Funds & Bids', icon: '💳' },
  ];

  return (
    <aside className="lg:w-64 flex-shrink-0">
      <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSelectedJob(null);
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}