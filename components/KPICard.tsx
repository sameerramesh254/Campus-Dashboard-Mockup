
import React from 'react';
import { KPIData } from '../types';

interface KPICardProps {
  data: KPIData;
  onViewDetails: (type: KPIData['type']) => void;
}

export const KPICard: React.FC<KPICardProps> = ({ data, onViewDetails }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-[#ecfdf5] shadow-sm flex flex-col justify-between group hover:border-[#10b981] transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="bg-[#ecfdf5] w-10 h-10 rounded-xl flex items-center justify-center text-[#10b981]">
          <i className={`fas ${data.icon} text-lg`}></i>
        </div>
        <div className={`text-xs font-bold flex items-center ${data.trendUp ? 'text-[#10b981]' : 'text-red-500'}`}>
           {data.trendUp && <i className="fas fa-arrow-up-right mr-1"></i>}
           {data.trend}
        </div>
      </div>
      
      <div>
        <p className="text-3xl font-bold text-gray-900 mb-1">{data.count}</p>
        <h3 className="text-[#10b981] text-sm font-semibold">{data.label}</h3>
      </div>

      <button 
        onClick={() => onViewDetails(data.type)}
        className="mt-4 text-[#064e3b] text-xs font-bold flex items-center hover:underline"
      >
        View details <i className="fas fa-arrow-right ml-2 text-[8px]"></i>
      </button>
    </div>
  );
};
