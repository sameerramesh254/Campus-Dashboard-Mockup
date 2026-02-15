
import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { KPICard } from './KPICard';
import { DetailsModal } from './DetailsModal';
import { 
  KPI_CARDS, 
  PROGRAM_QUALITY_METRICS, 
  COURSE_STATUS_LIST, 
  CURRENT_ACTIVITY_DATA 
} from '../constants';

export const OverviewTab: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'enrolled' | 'active' | 'graduated' | 'dropout' | null>(null);

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-12">
      
      {/* Student Metrics Section */}
      <section>
        <div className="flex items-center space-x-3 mb-6">
          <i className="fas fa-user-graduate text-[#064e3b] text-xl"></i>
          <h2 className="text-lg font-bold text-[#064e3b]">Student Metrics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {KPI_CARDS.map((kpi) => (
            <KPICard 
              key={kpi.label} 
              data={kpi} 
              onViewDetails={(type) => setActiveModal(type as any)} 
            />
          ))}
        </div>
      </section>

      {/* Program Quality Metrics Section */}
      <section>
        <div className="flex items-center space-x-3 mb-6">
          <i className="fas fa-certificate text-[#064e3b] text-xl"></i>
          <h2 className="text-lg font-bold text-[#064e3b]">Program Quality Metrics</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROGRAM_QUALITY_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#064e3b] text-white p-6 rounded-2xl shadow-lg hover:translate-y-[-2px] transition-transform duration-300">
              <div className="flex items-center space-x-2 mb-4 opacity-80">
                <i className={`fas ${metric.icon} text-sm text-[#ecfdf5]`}></i>
                <p className="text-[10px] font-semibold">{metric.label}</p>
              </div>
              <p className="text-3xl font-bold mb-1 tracking-tight">{metric.value}</p>
              <p className="text-[9px] font-semibold text-[#10b981] opacity-90">{metric.subtext}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course Status & Activity Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Course Status */}
        <section className="lg:col-span-5 space-y-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-2 mb-2">
            <i className="fas fa-stream text-[#064e3b] text-lg"></i>
            <h2 className="text-lg font-bold text-[#064e3b]">Course Status</h2>
          </div>
          
          <div className="w-full bg-gray-100 rounded-full h-3 flex overflow-hidden">
             <div className="bg-[#ecfdf5] w-[15%] transition-all duration-1000"></div>
             <div className="bg-[#10b981] w-[25%] transition-all duration-1000"></div>
             <div className="bg-[#064e3b] w-[60%] transition-all duration-1000"></div>
          </div>
          <div className="flex justify-between text-[9px] font-bold text-[#064e3b] mb-6 opacity-70">
            <span>Mix Breakdown</span>
            <span>Total: 54 Courses</span>
          </div>

          <div className="space-y-3">
            {COURSE_STATUS_LIST.map((status) => (
              <div key={status.label} className={`${status.color} p-5 rounded-xl flex items-center justify-between border border-[#064e3b]/5 hover:scale-[1.01] transition-transform`}>
                <span className="font-bold text-xs">{status.label}</span>
                <span className="font-bold text-2xl">{status.count}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Current Activity Chart */}
        <section className="lg:col-span-7 bg-white p-8 rounded-2xl border border-[#ecfdf5] shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <i className="fas fa-chart-line text-[#064e3b] text-lg"></i>
              <h2 className="text-lg font-bold text-[#064e3b]">Current Activity</h2>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-bold text-[#064e3b] opacity-60">Monthly Completion Progress (%)</p>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CURRENT_ACTIVITY_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#064e3b', fontSize: 12, fontWeight: 'bold' }} dy={8} />
                <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#064e3b', borderRadius: '12px', border: 'none', color: '#fff', padding: '10px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#064e3b" 
                  strokeWidth={3} 
                  dot={{ r: 5, fill: '#064e3b', strokeWidth: 2, stroke: '#fff' }} 
                  activeDot={{ r: 7, strokeWidth: 2, stroke: '#fff', fill: '#10b981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {activeModal && (
        <DetailsModal 
          type={activeModal} 
          onClose={() => setActiveModal(null)} 
        />
      )}
    </div>
  );
};
