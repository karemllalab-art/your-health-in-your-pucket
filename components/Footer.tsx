
import React from 'react';
import { Tab } from '../types';
import { ICONS } from '../constants';

interface FooterProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Footer: React.FC<FooterProps> = ({ activeTab, setActiveTab }) => {
  const navItems: { tab: Tab; label: string }[] = [
    { tab: 'dashboard', label: 'الرئيسية' },
    { tab: 'tracker', label: 'إضافة' },
    { tab: 'recommendations', label: 'نصائح' },
    { tab: 'reminders', label: 'تذكيرات' },
    { tab: 'settings', label: 'الإعدادات' },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.1)]">
      <nav className="flex justify-around items-center max-w-lg mx-auto">
        {navItems.map(({ tab, label }) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
              activeTab === tab ? 'text-sky-500' : 'text-gray-500 hover:text-sky-400'
            }`}
          >
            {ICONS[tab]}
            <span className="text-xs mt-1 font-semibold">{label}</span>
          </button>
        ))}
      </nav>
    </footer>
  );
};

export default Footer;