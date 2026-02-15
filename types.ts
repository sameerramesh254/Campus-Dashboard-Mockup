
export enum DashboardTab {
  OVERVIEW = 'College Overview',
  COURSES = 'Courses Overview',
  BREAKDOWN = 'Quiz and Live Class Breakdown'
}

export interface KPIData {
  label: string;
  count: number | string;
  trend?: string;
  trendUp?: boolean;
  icon: string;
  type?: 'enrolled' | 'active' | 'graduated' | 'inactive';
  subtext?: string;
}

export interface CourseOverviewData {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  college: string;
  dept: string;
  year: string;
  course: string;
  startDate: string;
  endDate: string;
  classesAttended: number;
  totalClasses: number;
  attendancePct: number;
  quizzesAttempted: number;
  totalQuizzes: number;
  quizScorePct: number;
  capstoneStatus: 'Completed' | 'Pending' | 'Rejected';
  capstonePct: number;
  weightedAttendance: number;
  weightedQuiz: number;
  weightedCapstone: number;
  finalScore: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
}

export interface AttendanceBreakdownData {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  college: string;
  dept: string;
  year: string;
  course: string;
  startDate: string;
  endDate: string;
  quizScores: number[]; 
  sessions: { title: string; status: 'Attended' | 'Absent' }[]; 
}
