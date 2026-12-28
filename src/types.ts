export type AppView = 'home' | 'faculty' | 'portal' | 'notices';

export type PortalTab = 'attendance' | 'results' | 'scholarships';

export type AcademicStreamId = 'arts' | 'middle';

export type NoticeCategory = 'Admissions' | 'Events' | 'Examinations' | 'Scholarships';

export type FacultyDepartment = 'All' | 'Administration' | 'Science' | 'Commerce' | 'Humanities' | 'Secondary & Sports';

export interface AcademicFeature {
  icon: 'science' | 'computer' | 'calculate' | 'menu_book' | 'public' | 'campaign' | 'sports_cricket' | 'restaurant';
  title: string;
  subtitle: string;
}

export interface AcademicStream {
  id: AcademicStreamId;
  tabLabel: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  subjects: string[];
  features: AcademicFeature[];
}

export interface SchoolNotice {
  id: string;
  date: string;
  category: NoticeCategory;
  title: string;
  summary: string;
  body: string[];
  circularNo: string;
  issuedBy: string;
  deadline?: string;
  ctaLabel?: string;
  ctaAction?: 'admission' | 'portal-results' | 'portal-scholarships' | 'notice';
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  department: Exclude<FacultyDepartment, 'All'>;
  subjects: string[];
  qualification: string;
  experienceYears: number;
  officeHours: string;
  room: string;
  email: string;
  photo?: string;
  initials: string;
  featured?: boolean;
}

export interface TimetablePeriod {
  time: string;
  period: string;
  mon: string;
  tue: string;
  wed: string;
  thu: string;
  fri: string;
  sat: string;
}

export interface StudentResultRecord {
  rollNo: string;
  name: string;
  fatherName: string;
  className: string;
  stream: string;
  session: string;
  attendancePct: number;
  subjects: Array<{
    name: string;
    theory: number;
    practical: number;
    max: number;
  }>;
  resultStatus: 'Passed with Distinction' | 'First Division' | 'Second Division';
}

export interface ScholarshipScheme {
  id: string;
  title: string;
  eligibility: string;
  benefit: string;
  deadline: string;
  status: 'Open' | 'Annual Cycle' | 'Ongoing';
  documents: string[];
}

export interface AdmissionApplication {
  id: string;
  submittedAt: string;
  studentName: string;
  fatherName: string;
  phone: string;
  targetClass: string;
  stream: string;
  previousSchool: string;
  janAadhaar: string;
}

export interface PortalUser {
  role: 'parent' | 'student';
  name: string;
  identifier: string;
  className: string;
}
