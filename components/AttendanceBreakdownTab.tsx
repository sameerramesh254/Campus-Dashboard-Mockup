
import React from 'react';
import { Filters } from './Filters';
import { KPIGrid } from './KPIGrid';
import { MOCK_ATTENDANCE_TABLE } from '../constants';
import { KPIData } from '../types';

export const AttendanceBreakdownTab: React.FC = () => {
  const kpis: KPIData[] = [
    { label: 'Course status', count: 'Live', icon: 'fa-signal' },
    { label: 'Course start date', count: '01/02/26', icon: 'fa-calendar' },
    { label: 'Course end date', count: '01/08/26', icon: 'fa-calendar-alt' },
    { label: 'Enrolled students', count: 540, icon: 'fa-users' },
    { label: 'Total started course', count: 512, icon: 'fa-play-circle' },
    { label: 'Inactive students', count: 28, icon: 'fa-user-slash' },
    { label: 'Graduated students', count: 480, icon: 'fa-graduation-cap' },
    { label: 'Failed students', count: 12, icon: 'fa-times-circle' },
    { label: 'Attendance %', count: '88%', icon: 'fa-calendar-check' },
    { label: 'Average quiz score', count: '76/100', icon: 'fa-vial' },
    { label: 'Avg quizzes / student', count: 4.2, icon: 'fa-tasks' },
    { label: 'Capstone attempted', count: 480, icon: 'fa-project-diagram' },
    { label: 'Avg capstone score', count: '82%', icon: 'fa-award' },
  ];

  const sessionHeaders = Array.from({ length: 16 }).flatMap((_, i) => [
    `Session ${i + 1} Title`,
    `Session ${i + 1} Status`
  ]);

  const headers = [
    'Subscription ID', 'Student Name', 'Email ID', 'Phone Number', 'College Name', 
    'Department', 'Year', 'Course Name', 'Batch Start Date', 'Batch End Date', 
    'Quiz Score 1', 'Quiz Score 2', 'Quiz Score 3', 'Quiz Score 4', ...sessionHeaders
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <Filters />
      <KPIGrid kpis={kpis} />
      
      <div className="bg-white rounded-lg border border-[#ecfdf5] shadow-sm overflow-hidden">
        <div className="p-3 border-b border-[#ecfdf5] flex justify-between items-center bg-white">
          <div className="flex items-center space-x-2 flex-1 max-w-lg">
            <div className="relative w-full">
              <i className="fas fa-search absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-[9px]"></i>
              <input type="text" placeholder="Search student or attendance..." className="w-full pl-7 pr-3 py-1 bg-gray-50 border-none rounded text-[10px] font-semibold text-[#064e3b] focus:ring-1 ring-[#064e3b]/10" />
            </div>
            <button className="px-3 py-1 bg-white border border-[#064e3b] text-[#064e3b] rounded font-bold text-[9px] flex items-center gap-1.5 hover:bg-[#064e3b] hover:text-white transition-all">
              <i className="fas fa-file-excel text-[8px]"></i> Export Report
            </button>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[500px]">
          <table className="w-full text-left border-collapse min-w-[4000px]">
            <thead className="bg-[#f0f9f6] sticky top-0 z-10">
              <tr>
                {headers.map((header, i) => (
                  <th key={header} className={`px-3 py-1.5 text-[8px] font-bold text-[#064e3b] whitespace-nowrap border-b border-[#ecfdf5] ${i < 4 ? 'sticky left-0 bg-[#f0f9f6] z-20 shadow-[1px_0_3px_rgba(0,0,0,0.02)]' : ''}`}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[10px]">
              {MOCK_ATTENDANCE_TABLE.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#f8fcfb] border-b border-gray-50 transition-colors">
                  <td className="px-3 py-1.5 font-bold text-[#064e3b] sticky left-0 bg-white z-10">{row.id}</td>
                  <td className="px-3 py-1.5 font-bold text-gray-900 sticky left-0 bg-white z-10" style={{ left: '95px' }}>{row.studentName}</td>
                  <td className="px-3 py-1.5 text-gray-400 sticky left-0 bg-white z-10" style={{ left: '190px' }}>{row.email}</td>
                  <td className="px-3 py-1.5 text-gray-400 sticky left-0 bg-white z-10" style={{ left: '280px' }}>{row.phone}</td>
                  <td className="px-3 py-1.5 text-gray-500">{row.college}</td>
                  <td className="px-3 py-1.5 text-gray-500">{row.dept}</td>
                  <td className="px-3 py-1.5 text-gray-500">{row.year}</td>
                  <td className="px-3 py-1.5 font-semibold text-[#064e3b]">{row.course}</td>
                  <td className="px-3 py-1.5 text-gray-400">{row.startDate}</td>
                  <td className="px-3 py-1.5 text-gray-400">{row.endDate}</td>
                  {row.quizScores.map((score, sIdx) => (
                    <td key={sIdx} className="px-3 py-1.5 text-center">
                       <span className={`font-black ${score < 70 ? 'text-red-600 bg-red-50 px-1 rounded-sm' : 'text-[#064e3b]'}`}>{score}</span>
                    </td>
                  ))}
                  {row.sessions.map((session, sIdx) => (
                    <React.Fragment key={sIdx}>
                      <td className="px-3 py-1.5 text-[8px] text-gray-400 font-medium italic whitespace-nowrap">Session Assessment {sIdx + 1}</td>
                      <td className="px-3 py-1.5">
                         <div className={`px-1.5 py-0.5 rounded-sm text-[8px] font-bold inline-flex items-center gap-1 border ${session.status === 'Attended' ? 'bg-[#ecfdf5] text-[#10b981] border-[#d1fae5]' : 'bg-red-50 text-red-600 border-red-100'}`}>
                           {session.status}
                         </div>
                      </td>
                    </React.Fragment>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
