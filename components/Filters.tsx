
import React from 'react';
import { FILTER_OPTIONS } from '../constants';

export const Filters: React.FC = () => {
  return (
    <div className="bg-white p-1.5 rounded-lg border border-gray-100 shadow-sm flex flex-nowrap items-center gap-2 mb-2.5 overflow-hidden">
      {/* Course Name */}
      <div className="w-[125px] min-w-0">
        <label className="block text-[7px] font-bold text-[#064e3b] mb-0.5 ml-0.5 uppercase tracking-tighter opacity-70">Course Name</label>
        <select className="w-full bg-[#f0f9f6] border-none rounded px-1.5 py-0.5 text-[9px] font-bold text-[#064e3b] focus:ring-0 truncate appearance-none cursor-pointer leading-tight">
          {FILTER_OPTIONS.courses.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      
      {/* Department */}
      <div className="w-[125px] min-w-0">
        <label className="block text-[7px] font-bold text-[#064e3b] mb-0.5 ml-0.5 uppercase tracking-tighter opacity-70">Department</label>
        <select className="w-full bg-[#f0f9f6] border-none rounded px-1.5 py-0.5 text-[9px] font-bold text-[#064e3b] focus:ring-0 truncate appearance-none cursor-pointer leading-tight">
          {FILTER_OPTIONS.departments.map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Academic Year */}
      <div className="w-[125px] min-w-0">
        <label className="block text-[7px] font-bold text-[#064e3b] mb-0.5 ml-0.5 uppercase tracking-tighter opacity-70">Academic Year</label>
        <select className="w-full bg-[#f0f9f6] border-none rounded px-1.5 py-0.5 text-[9px] font-bold text-[#064e3b] focus:ring-0 truncate appearance-none cursor-pointer leading-tight">
          {FILTER_OPTIONS.academicYears.map(y => <option key={y}>{y}</option>)}
        </select>
      </div>

      {/* Starting Month */}
      <div className="w-[125px] min-w-0">
        <label className="block text-[7px] font-bold text-[#064e3b] mb-0.5 ml-0.5 uppercase tracking-tighter opacity-70">Starting Month</label>
        <select className="w-full bg-[#f0f9f6] border-none rounded px-1.5 py-0.5 text-[9px] font-bold text-[#064e3b] focus:ring-0 truncate appearance-none cursor-pointer leading-tight">
          {FILTER_OPTIONS.months.map(m => <option key={m}>{m}</option>)}
        </select>
      </div>

      {/* Apply Button */}
      <div className="flex items-end">
        <button className="h-5 px-3 bg-[#064e3b] text-white rounded font-bold text-[8px] hover:opacity-90 transition-opacity whitespace-nowrap flex items-center justify-center uppercase tracking-wider mb-0.5 ml-1">
          Apply
        </button>
      </div>
    </div>
  );
};
