
import React, { useState, useEffect } from 'react';

export const TopBar: React.FC = () => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 right-0 left-56 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 z-30 shadow-sm">
      {/* Left: College Info */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#ecfdf5] flex items-center justify-center border border-[#064e3b]/5">
          <img src="https://api.dicebear.com/7.x/initials/svg?seed=Imperial&backgroundColor=064e3b" alt="College Logo" className="w-7 h-7 rounded" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#064e3b] leading-tight">Imperial College of Technology</h2>
        </div>
      </div>

      {/* Right: Admin Welcome */}
      <div className="flex items-center space-x-5">
        <div className="text-right">
          <p className="text-gray-900 font-bold text-sm">Welcome, Administrator</p>
          <p className="text-[10px] text-[#10b981] font-medium">
            {dateTime.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}, {dateTime.toLocaleTimeString('en-GB')}
          </p>
        </div>
        <div className="w-9 h-9 rounded-full bg-[#064e3b] flex items-center justify-center text-white border border-[#ecfdf5]">
          <i className="fas fa-user-shield text-xs"></i>
        </div>
      </div>
    </header>
  );
};
