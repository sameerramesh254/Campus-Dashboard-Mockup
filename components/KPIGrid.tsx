
import React from 'react';
import { KPIData } from '../types';

interface KPIGridProps {
  kpis: KPIData[];
}

export const KPIGrid: React.FC<KPIGridProps> = ({ kpis }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 lg:grid-cols-13 gap-1.5 mb-2.5">
      {kpis.map((kpi, idx) => (
        <div key={idx} className="bg-white p-2 rounded border border-[#ecfdf5] shadow-sm flex flex-col justify-center hover:border-[#10b981] transition-all min-w-0 aspect-auto h-[54px]">
          <div className="flex items-center space-x-1 mb-1 overflow-hidden">
            <i className={`fas ${kpi.icon} text-[7px] text-[#10b981] opacity-70 shrink-0`}></i>
            <p className="text-[7px] font-bold text-gray-400 uppercase truncate leading-none tracking-tighter">{kpi.label}</p>
          </div>
          <div className="flex items-center justify-between overflow-hidden">
            <p className="text-[10px] font-black text-[#064e3b] truncate leading-none">{kpi.count}</p>
            {kpi.subtext && (
               <p className="text-[6px] font-black text-[#10b981] bg-[#ecfdf5] px-1 py-0.5 rounded-sm truncate shrink-0 ml-1">{kpi.subtext}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
