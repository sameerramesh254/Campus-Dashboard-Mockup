
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { OverviewTab } from './components/OverviewTab';
import { CoursesOverviewTab } from './components/CoursesOverviewTab';
import { AttendanceBreakdownTab } from './components/AttendanceBreakdownTab';
import { DashboardTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.OVERVIEW);

  const renderTabContent = () => {
    switch (activeTab) {
      case DashboardTab.OVERVIEW:
        return <OverviewTab />;
      case DashboardTab.COURSES:
        return <CoursesOverviewTab />;
      case DashboardTab.BREAKDOWN:
        return <AttendanceBreakdownTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-56 min-h-screen pt-24 pb-8 px-6">
        <TopBar />
        
        <div className="max-w-[1600px] mx-auto">
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
