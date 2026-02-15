
import { DashboardTab, KPIData, CourseOverviewData, AttendanceBreakdownData } from './types';

export const COLORS = {
  DARK_GREEN: '#064e3b',
  WHITE: '#ffffff',
  LIGHT_GREEN: '#ecfdf5',
  SOFT_GREEN: '#14532d'
};

export const KPI_CARDS: KPIData[] = [
  { label: 'Enrolled Learners', count: 3245, trend: '12%', trendUp: true, icon: 'fa-users', type: 'enrolled' },
  { label: 'Active Learners', count: 2840, trend: '5%', trendUp: true, icon: 'fa-user-check', type: 'active' },
  { label: 'Graduated Learners', count: 580, trend: '8%', trendUp: true, icon: 'fa-graduation-cap', type: 'graduated' },
  { label: 'Inactive Learners', count: 42, trend: '2%', trendUp: false, icon: 'fa-user-slash', type: 'inactive' }
];

export const PROGRAM_QUALITY_METRICS = [
  { label: 'TRAINER RATING', value: '4.8/5.0', subtext: 'Coming soon', icon: 'fa-star' },
  { label: 'NPS SCORE', value: '72', subtext: 'Coming soon', icon: 'fa-bullseye' },
  { label: 'AVG ATTENDANCE %', value: '88%', subtext: 'Coming soon', icon: 'fa-users' },
  { label: 'AVG QUIZ SCORE', value: '76/100', subtext: 'Coming soon', icon: 'fa-clipboard-list' }
];

export const COURSE_STATUS_LIST = [
  { label: 'Upcoming courses', count: 8, color: 'bg-[#ecfdf5] text-[#064e3b]' },
  { label: 'Live courses', count: 14, color: 'bg-[#10b981] text-white' },
  { label: 'Completed courses', count: 32, color: 'bg-[#064e3b] text-white' }
];

export const CURRENT_ACTIVITY_DATA = [
  { name: 'Jan', value: 45 }, { name: 'Feb', value: 52 }, { name: 'Mar', value: 48 },
  { name: 'Apr', value: 60 }, { name: 'May', value: 58 }, { name: 'Jun', value: 75 },
  { name: 'Jul', value: 85 }
];

// Complex data split for Bar Charts (Dept, Year, Course)
export const MODAL_SPLIT_DATA = [
  { category: 'CS Dept', value: 1200, completed: 850, active: 1100, graduated: 420, inactive: 15 },
  { category: 'IT Dept', value: 1000, completed: 780, active: 920, graduated: 380, inactive: 12 },
  { category: 'First Year', value: 1150, completed: 900, active: 1050, graduated: 450, inactive: 10 },
  { category: 'Second Year', value: 980, completed: 750, active: 890, graduated: 390, inactive: 14 },
  { category: 'Third Year', value: 850, completed: 620, active: 780, graduated: 320, inactive: 18 },
  { category: 'Data Science', value: 1500, completed: 1100, active: 1400, graduated: 600, inactive: 8 },
  { category: 'Full Stack', value: 1300, completed: 950, active: 1200, graduated: 550, inactive: 11 }
];

export const FILTER_OPTIONS = {
  courses: ['Data Science Pro', 'Full Stack Development', 'Cyber Security', 'Digital Marketing'],
  departments: ['Computer Science', 'Information Technology', 'Business Admin', 'Engineering'],
  academicYears: ['First Year', 'Second Year', 'Third Year'],
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};

export const MOCK_COURSE_OVERVIEW_TABLE: CourseOverviewData[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `SUB-${10203 + i}`,
  studentName: ['John Doe', 'Jane Smith', 'Alice Cooper', 'Bob Martin', 'Charlie Brown'][i % 5],
  email: `student${i}@college.edu`,
  phone: `+91 98765 4321${i % 10}`,
  college: 'Imperial College',
  dept: 'CS',
  year: 'Third Year',
  course: 'Data Science Pro',
  startDate: '01/02/2026',
  endDate: '01/08/2026',
  classesAttended: 14 + (i % 2),
  totalClasses: 16,
  attendancePct: Math.round(((14 + (i % 2)) / 16) * 100),
  quizzesAttempted: 4,
  totalQuizzes: 4,
  quizScorePct: 70 + (i * 2) % 30,
  capstoneStatus: i % 3 === 0 ? 'Completed' : (i % 3 === 1 ? 'Pending' : 'Rejected'),
  capstonePct: i % 3 === 0 ? 85 : 0,
  weightedAttendance: 15 + (i % 5),
  weightedQuiz: 25 + (i % 5),
  weightedCapstone: i % 3 === 0 ? 35 : 0,
  finalScore: 75 + (i % 20),
  grade: i % 3 === 0 ? 'A' : 'B'
}));

export const MOCK_ATTENDANCE_TABLE: AttendanceBreakdownData[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `SUB-${10203 + i}`,
  studentName: ['John Doe', 'Jane Smith', 'Alice Cooper', 'Bob Martin', 'Charlie Brown'][i % 5],
  email: `student${i}@college.edu`,
  phone: `+91 98765 4321${i % 10}`,
  college: 'Imperial College',
  dept: 'IT',
  year: 'Second Year',
  course: 'Cyber Security',
  startDate: '01/02/2026',
  endDate: '01/08/2026',
  quizScores: [80, 75, 90, 85].map(s => s - (i % 10)),
  sessions: Array.from({ length: 16 }).map((_, sIdx) => ({
    title: `Module ${sIdx + 1} Assessment`,
    status: (sIdx + i) % 10 === 0 ? 'Absent' : 'Attended'
  }))
}));
