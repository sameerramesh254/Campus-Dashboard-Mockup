
import React from 'react';
import { DashboardTab } from '../types';

interface SidebarProps {
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = Object.values(DashboardTab);

  return (
    <aside className="w-56 bg-[#064e3b] h-screen flex flex-col text-white fixed left-0 top-0 z-40">
      <div className="p-5 mt-2">
        <div className="flex flex-col items-center mb-4">
          <div className="w-9 h-9 bg-white rounded flex items-center justify-center text-[#064e3b] mb-3">
            <i className="fas fa-university text-lg"></i>
          </div>
          <h1 className="font-black text-lg tracking-wider text-center">CAMPUS</h1>
          <p className="text-[9px] text-green-100 opacity-80 mt-1 font-medium italic">by Imarticus Learning</p>
        </div>
      </div>

      <div className="px-5 mb-4 opacity-20">
        <div className="h-[0.5px] bg-white w-full"></div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center px-4 py-2 rounded-lg transition-all duration-200 group ${
                isActive 
                  ? 'bg-white text-[#064e3b] font-bold shadow-md' 
                  : 'text-white/70 hover:bg-white/5 hover:text-white font-medium'
              }`}
            >
              <i className={`fas ${
                tab === DashboardTab.OVERVIEW ? 'fa-th-large' : 
                tab === DashboardTab.COURSES ? 'fa-book-open' : 'fa-chart-bar'
              } mr-3 text-sm`}></i>
              <span className="text-[11px]">{tab}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-5 mt-auto">
        <div className="h-[0.5px] bg-white/10 w-full mb-3"></div>
        <button className="w-full flex items-center space-x-2 text-white/70 hover:text-white transition-colors px-3 py-2">
          <i className="fas fa-sign-out-alt text-xs"></i>
          <span className="text-xs font-semibold">Log out</span>
        </button>
      </div>
    </aside>
  );
};
