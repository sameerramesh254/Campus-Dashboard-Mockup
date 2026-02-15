
import React from 'react';
import { Filters } from './Filters';
import { KPIGrid } from './KPIGrid';
import { MOCK_COURSE_OVERVIEW_TABLE } from '../constants';
import { KPIData } from '../types';

export const CoursesOverviewTab: React.FC = () => {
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

  const headers = [
    'Subscription ID', 'Student Name', 'Email ID', 'Phone Number', 'College Name', 
    'Department', 'Year', 'Course Name', 'Batch Start Date', 'Batch End Date', 
    'Classes Attended', 'Total Classes', 'Attendance Percentage', 'Quizzes Attempted', 
    'Total Quizzes', 'Quiz Score Percentage', 'Capstone Project Status', 'Capstone Project Percentage', 
    'Attendance % (Weighted)', 'Quiz Score % (Weighted)', 'Capstone % (Weighted)', 
    'Final Score (Weighted)', 'Grade'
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
              <input type="text" placeholder="Search student name or ID..." className="w-full pl-7 pr-3 py-1 bg-gray-50 border-none rounded text-[10px] font-semibold text-[#064e3b] focus:ring-1 ring-[#064e3b]/10" />
            </div>
            <div className="relative group">
              <button className="px-3 py-1 bg-white border border-[#064e3b] text-[#064e3b] rounded font-bold text-[9px] flex items-center gap-1.5 hover:bg-[#064e3b] hover:text-white transition-all">
                <i className="fas fa-download text-[8px]"></i> Export
              </button>
              <div className="absolute top-full left-0 mt-1 w-28 bg-white shadow-xl rounded-md border border-gray-100 hidden group-hover:block z-20 overflow-hidden">
                <button className="w-full text-left px-3 py-2 text-[9px] font-bold text-[#064e3b] hover:bg-[#ecfdf5]">Excel</button>
                <button className="w-full text-left px-3 py-2 text-[9px] font-bold text-[#064e3b] hover:bg-[#ecfdf5]">CSV</button>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[500px]">
          <table className="w-full text-left border-collapse min-w-[2400px]">
            <thead className="bg-[#f0f9f6] sticky top-0 z-10">
              <tr>
                {headers.map((header, i) => (
                  <th key={header} className={`px-3 py-1.5 text-[8px] font-bold text-[#064e3b] whitespace-nowrap border-b border-[#ecfdf5] ${i < 3 ? 'sticky left-0 bg-[#f0f9f6] z-20 shadow-[1px_0_3px_rgba(0,0,0,0.02)]' : ''}`}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[10px]">
              {MOCK_COURSE_OVERVIEW_TABLE.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#f8fcfb] border-b border-gray-50 transition-colors">
                  <td className="px-3 py-1.5 font-bold text-[#064e3b] sticky left-0 bg-white z-10">{row.id}</td>
                  <td className="px-3 py-1.5 font-bold text-gray-900 sticky left-0 bg-white z-10" style={{ left: '95px' }}>{row.studentName}</td>
                  <td className="px-3 py-1.5 text-gray-400 sticky left-0 bg-white z-10" style={{ left: '190px' }}>{row.email}</td>
                  <td className="px-3 py-1.5 text-gray-500">{row.phone}</td>
                  <td className="px-3 py-1.5 text-gray-500">{row.college}</td>
                  <td className="px-3 py-1.5 text-gray-500">{row.dept}</td>
                  <td className="px-3 py-1.5 text-gray-500">{row.year}</td>
                  <td className="px-3 py-1.5 font-semibold text-[#064e3b]">{row.course}</td>
                  <td className="px-3 py-1.5 text-gray-400">{row.startDate}</td>
                  <td className="px-3 py-1.5 text-gray-400">{row.endDate}</td>
                  <td className="px-3 py-1.5 font-bold text-center">{row.classesAttended}</td>
                  <td className="px-3 py-1.5 font-bold text-center text-gray-300">{row.totalClasses}</td>
                  <td className="px-3 py-1.5">
                    <span className={`px-1.5 py-0.5 rounded-sm text-[8px] font-black ${row.attendancePct < 75 ? 'bg-red-50 text-red-600' : 'bg-[#ecfdf5] text-[#10b981]'}`}>
                      {row.attendancePct}%
                    </span>
                  </td>
                  <td className="px-3 py-1.5 text-center">{row.quizzesAttempted}</td>
                  <td className="px-3 py-1.5 text-gray-300 text-center">{row.totalQuizzes}</td>
                  <td className="px-3 py-1.5 font-bold text-[#064e3b] text-center">{row.quizScorePct}%</td>
                  <td className="px-3 py-1.5">
                    <span className={`px-1.5 py-0.5 rounded-sm text-[8px] font-bold ${row.capstoneStatus === 'Completed' ? 'bg-[#064e3b] text-white' : row.capstoneStatus === 'Rejected' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'}`}>
                      {row.capstoneStatus}
                    </span>
                  </td>
                  <td className="px-3 py-1.5 font-bold text-[#064e3b] text-center">{row.capstonePct}%</td>
                  <td className="px-3 py-1.5 text-center text-gray-400">{row.weightedAttendance}</td>
                  <td className="px-3 py-1.5 text-center text-gray-400">{row.weightedQuiz}</td>
                  <td className="px-3 py-1.5 text-center text-gray-400">{row.weightedCapstone}</td>
                  <td className="px-3 py-1.5 font-black text-[#064e3b] text-center bg-gray-50">{row.finalScore}</td>
                  <td className="px-3 py-1.5">
                    <span className="w-5 h-5 rounded flex items-center justify-center font-black text-[9px] border border-[#064e3b] text-[#064e3b] mx-auto">{row.grade}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
