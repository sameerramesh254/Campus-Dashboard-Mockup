
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { MODAL_SPLIT_DATA } from '../constants';

interface DetailsModalProps {
  type: 'enrolled' | 'active' | 'graduated' | 'inactive' | null;
  onClose: () => void;
}

export const DetailsModal: React.FC<DetailsModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const getModalConfig = () => {
    switch (type) {
      case 'enrolled':
        return {
          title: 'Enrolled vs Completed Split',
          metrics: [
            { label: 'Total Enrollments', value: '3,245' },
            { label: 'Avg Enrollments / Batch', value: '811' }
          ],
          bars: [
            { dataKey: 'value', name: 'Enrolled', fill: '#064e3b' },
            { dataKey: 'completed', name: 'Completed', fill: '#10b981' }
          ]
        };
      case 'active':
        return {
          title: 'Active Learners Monthly Split',
          metrics: [
            { label: 'Total Active', value: '2,840' },
            { label: 'Activity Score', value: '91%' }
          ],
          bars: [{ dataKey: 'active', name: 'Active Users', fill: '#064e3b' }]
        };
      case 'graduated':
        return {
          title: 'Graduated Learners Split',
          metrics: [
            { label: 'Graduated', value: '580' },
            { label: 'Completion Rate', value: '84%' }
          ],
          bars: [{ dataKey: 'graduated', name: 'Graduated', fill: '#064e3b' }]
        };
      case 'inactive':
        return {
          title: 'Inactive Learners (0% Completion)',
          metrics: [
            { label: 'Inactive Total', value: '42' },
            { label: 'Dropout Rate', value: '2.1%' }
          ],
          bars: [{ dataKey: 'inactive', name: 'Inactive Students', fill: '#ef4444' }]
        };
      default: return null;
    }
  };

  const config = getModalConfig();
  if (!config) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064e3b]/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="text-sm font-bold text-[#064e3b]">{config.title}</h2>
            <p className="text-[9px] text-gray-400 font-medium">Split by Department, Year and Course</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="p-6">
          {/* Summary Strip */}
          <div className="flex gap-4 mb-6">
            {config.metrics.map((m, i) => (
              <div key={i} className="bg-[#ecfdf5] px-4 py-2 rounded-lg border border-[#064e3b]/10">
                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">{m.label}</p>
                <p className="text-xl font-black text-[#064e3b]">{m.value}</p>
              </div>
            ))}
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MODAL_SPLIT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="category" tick={{fill: '#064e3b', fontSize: 10, fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#064e3b', fontSize: 10}} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
                <Legend wrapperStyle={{fontSize: '10px', fontWeight: 'bold'}} />
                {config.bars.map((bar, idx) => (
                  <Bar key={idx} {...bar} radius={[4, 4, 0, 0]} barSize={30} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-end">
          <button 
            onClick={onClose} 
            className="px-6 py-2 bg-[#064e3b] text-white rounded-lg font-bold text-[10px] hover:opacity-90 transition-opacity uppercase tracking-widest shadow-lg shadow-[#064e3b]/20"
          >
            Close analytics
          </button>
        </div>
      </div>
    </div>
  );
};
