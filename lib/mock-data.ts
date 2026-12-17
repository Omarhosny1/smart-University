export const academicTerm = "Fall 2026";

export interface StudentCourse {
  id: string;
  code: string;
  title: string;
  credits: number;
  instructor: string;
  schedule: string;
  room: string;
  attendance: number;
  grade: string;
  points: number;
  progress: number;
  nextAssessment: string;
}

export const studentCourses: StudentCourse[] = [
  {
    id: "cs431",
    code: "CS 431",
    title: "Machine Learning",
    credits: 4,
    instructor: "Dr. Layla Al-Mansoori",
    schedule: "Sun · Tue 10:00–11:30",
    room: "Hall B-204",
    attendance: 94,
    grade: "A-",
    points: 3.7,
    progress: 72,
    nextAssessment: "Problem Set 5 · Nov 24",
  },
  {
    id: "cs342",
    code: "CS 342",
    title: "Database Systems",
    credits: 3,
    instructor: "Dr. Omar Khalid",
    schedule: "Mon · Wed 09:00–10:30",
    room: "Lab C-110",
    attendance: 88,
    grade: "B+",
    points: 3.3,
    progress: 68,
    nextAssessment: "SQL Project · Dec 18",
  },
  {
    id: "cs355",
    code: "CS 355",
    title: "Operating Systems",
    credits: 3,
    instructor: "Dr. Hana Yousef",
    schedule: "Sun · Tue 13:00–14:30",
    room: "Hall B-301",
    attendance: 91,
    grade: "A-",
    points: 3.7,
    progress: 65,
    nextAssessment: "Lab 6 · Dec 21",
  },
  {
    id: "ma241",
    code: "MA 241",
    title: "Discrete Mathematics",
    credits: 3,
    instructor: "Dr. Sami Nasser",
    schedule: "Mon · Wed 11:00–12:30",
    room: "Hall A-105",
    attendance: 96,
    grade: "A",
    points: 4,
    progress: 70,
    nextAssessment: "Quiz 4 · Dec 16",
  },
  {
    id: "cs390",
    code: "CS 390",
    title: "Software Engineering Lab",
    credits: 2,
    instructor: "Eng. Nour Adel",
    schedule: "Thu 14:00–17:00",
    room: "Lab C-220",
    attendance: 100,
    grade: "A",
    points: 4,
    progress: 74,
    nextAssessment: "Sprint Review · Dec 19",
  },
];

export const studentProfile = {
  studentId: "SU-2022-0184",
  major: "Computer Science",
  minor: "Data Science",
  level: 4,
  advisor: "Dr. Layla Al-Mansoori",
  faculty: "Faculty of Computing & Information",
  semesterGpa: 3.72,
  cgpa: 3.62,
  creditsEarned: 112,
  creditsRequired: 132,
  rank: "Top 8%",
  standing: "Dean's List",
};

export const gpaHistory = [
  { term: "Fall 2023", gpa: 3.21, credits: 15 },
  { term: "Spring 2024", gpa: 3.35, credits: 16 },
  { term: "Fall 2024", gpa: 3.48, credits: 15 },
  { term: "Spring 2025", gpa: 3.56, credits: 18 },
  { term: "Fall 2025", gpa: 3.62, credits: 15 },
  { term: "Spring 2026", gpa: 3.71, credits: 16 },
  { term: "Fall 2026", gpa: 3.72, credits: 15 },
];

export interface CourseResult {
  code: string;
  title: string;
  credits: number;
  instructor: string;
  total: number;
  letter: string;
  points: number;
  components: { label: string; score: number; max: number; weight: number }[];
}

export const courseResults: CourseResult[] = [
  {
    code: "CS 431",
    title: "Machine Learning",
    credits: 4,
    instructor: "Dr. Layla Al-Mansoori",
    total: 91,
    letter: "A-",
    points: 3.7,
    components: [
      { label: "Assignments", score: 28, max: 30, weight: 30 },
      { label: "Midterm", score: 31, max: 35, weight: 35 },
      { label: "Project", score: 32, max: 35, weight: 35 },
    ],
  },
  {
    code: "CS 342",
    title: "Database Systems",
    credits: 3,
    instructor: "Dr. Omar Khalid",
    total: 87,
    letter: "B+",
    points: 3.3,
    components: [
      { label: "Assignments", score: 26, max: 30, weight: 30 },
      { label: "Midterm", score: 29, max: 35, weight: 35 },
      { label: "Project", score: 32, max: 35, weight: 35 },
    ],
  },
  {
    code: "CS 355",
    title: "Operating Systems",
    credits: 3,
    instructor: "Dr. Hana Yousef",
    total: 90,
    letter: "A-",
    points: 3.7,
    components: [
      { label: "Labs", score: 27, max: 30, weight: 30 },
      { label: "Midterm", score: 32, max: 35, weight: 35 },
      { label: "Project", score: 31, max: 35, weight: 35 },
    ],
  },
  {
    code: "MA 241",
    title: "Discrete Mathematics",
    credits: 3,
    instructor: "Dr. Sami Nasser",
    total: 95,
    letter: "A",
    points: 4,
    components: [
      { label: "Quizzes", score: 29, max: 30, weight: 30 },
      { label: "Midterm", score: 33, max: 35, weight: 35 },
      { label: "Final project", score: 33, max: 35, weight: 35 },
    ],
  },
  {
    code: "CS 390",
    title: "Software Engineering Lab",
    credits: 2,
    instructor: "Eng. Nour Adel",
    total: 98,
    letter: "A",
    points: 4,
    components: [
      { label: "Sprints", score: 38, max: 40, weight: 40 },
      { label: "Peer review", score: 30, max: 30, weight: 30 },
      { label: "Final demo", score: 30, max: 30, weight: 30 },
    ],
  },
];

export type ScheduleDay =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

export interface ScheduleEntry {
  id: string;
  course: string;
  code: string;
  day: ScheduleDay;
  start: string;
  end: string;
  type: "lecture" | "section" | "lab";
  room: string;
  instructor: string;
}

export const weeklySchedule: ScheduleEntry[] = [
  { id: "s1", course: "Machine Learning", code: "CS 431", day: "sunday", start: "10:00", end: "11:30", type: "lecture", room: "Hall B-204", instructor: "Dr. Layla Al-Mansoori" },
  { id: "s2", course: "Operating Systems", code: "CS 355", day: "sunday", start: "13:00", end: "14:30", type: "lecture", room: "Hall B-301", instructor: "Dr. Hana Yousef" },
  { id: "s3", course: "Database Systems", code: "CS 342", day: "monday", start: "09:00", end: "10:30", type: "lecture", room: "Lab C-110", instructor: "Dr. Omar Khalid" },
  { id: "s4", course: "Discrete Mathematics", code: "MA 241", day: "monday", start: "11:00", end: "12:30", type: "lecture", room: "Hall A-105", instructor: "Dr. Sami Nasser" },
  { id: "s5", course: "Machine Learning", code: "CS 431", day: "tuesday", start: "10:00", end: "11:30", type: "section", room: "Seminar B-112", instructor: "Eng. Nour Adel" },
  { id: "s6", course: "Operating Systems", code: "CS 355", day: "tuesday", start: "13:00", end: "14:30", type: "section", room: "Lab C-105", instructor: "Eng. Tariq Saleh" },
  { id: "s7", course: "Database Systems", code: "CS 342", day: "wednesday", start: "09:00", end: "10:30", type: "lab", room: "Lab C-110", instructor: "Eng. Nour Adel" },
  { id: "s8", course: "Discrete Mathematics", code: "MA 241", day: "wednesday", start: "11:00", end: "12:30", type: "section", room: "Hall A-107", instructor: "Eng. Maha Fahmy" },
  { id: "s9", course: "Software Engineering Lab", code: "CS 390", day: "thursday", start: "14:00", end: "17:00", type: "lab", room: "Lab C-220", instructor: "Eng. Nour Adel" },
];

export interface ExamEntry {
  id: string;
  course: string;
  code: string;
  type: "final" | "midterm";
  date: string;
  time: string;
  duration: string;
  hall: string;
  seat: string;
  status: "scheduled" | "graded" | "completed";
}

export const examSchedule: ExamEntry[] = [
  { id: "e1", course: "Machine Learning", code: "CS 431", type: "final", date: "2027-01-10", time: "09:00–11:00", duration: "120 min", hall: "Hall A-200", seat: "B-14", status: "scheduled" },
  { id: "e2", course: "Database Systems", code: "CS 342", type: "final", date: "2027-01-12", time: "09:00–11:00", duration: "120 min", hall: "Hall B-105", seat: "C-22", status: "scheduled" },
  { id: "e3", course: "Operating Systems", code: "CS 355", type: "final", date: "2027-01-14", time: "13:00–15:00", duration: "120 min", hall: "Hall A-201", seat: "A-08", status: "scheduled" },
  { id: "e4", course: "Discrete Mathematics", code: "MA 241", type: "final", date: "2027-01-17", time: "09:00–11:00", duration: "120 min", hall: "Hall C-010", seat: "D-31", status: "scheduled" },
  { id: "e5", course: "Software Engineering Lab", code: "CS 390", type: "final", date: "2027-01-19", time: "11:00–13:00", duration: "120 min", hall: "Lab C-220", seat: "L-12", status: "scheduled" },
  { id: "e6", course: "Machine Learning", code: "CS 431", type: "midterm", date: "2026-10-28", time: "10:00–11:30", duration: "90 min", hall: "Hall B-204", seat: "B-14", status: "graded" },
  { id: "e7", course: "Database Systems", code: "CS 342", type: "midterm", date: "2026-10-26", time: "09:00–10:30", duration: "90 min", hall: "Hall B-105", seat: "C-22", status: "completed" },
  { id: "e8", course: "Operating Systems", code: "CS 355", type: "midterm", date: "2026-10-27", time: "13:00–14:30", duration: "90 min", hall: "Hall A-201", seat: "A-08", status: "graded" },
  { id: "e9", course: "Discrete Mathematics", code: "MA 241", type: "midterm", date: "2026-10-25", time: "11:00–12:30", duration: "90 min", hall: "Hall C-010", seat: "D-31", status: "graded" },
];

export interface Book {
  id: string;
  title: string;
  author: string;
  edition: string;
  type: "textbook" | "reference" | "slides";
  course: string;
  size: string;
  year: number;
  available: boolean;
}

export const books: Book[] = [
  { id: "b1", title: "Introduction to Machine Learning", author: "Ethem Alpaydin", edition: "4th edition", type: "textbook", course: "CS 431", size: "12.4 MB", year: 2020, available: true },
  { id: "b2", title: "Database System Concepts", author: "Silberschatz, Korth & Sudarshan", edition: "7th edition", type: "textbook", course: "CS 342", size: "18.1 MB", year: 2019, available: true },
  { id: "b3", title: "Operating System Concepts", author: "Silberschatz, Galvin & Gagne", edition: "10th edition", type: "textbook", course: "CS 355", size: "21.7 MB", year: 2018, available: true },
  { id: "b4", title: "Discrete Mathematics and Its Applications", author: "Kenneth H. Rosen", edition: "9th edition", type: "textbook", course: "MA 241", size: "16.2 MB", year: 2021, available: true },
  { id: "b5", title: "Software Engineering: A Practitioner's Approach", author: "Roger S. Pressman", edition: "9th edition", type: "textbook", course: "CS 390", size: "14.8 MB", year: 2020, available: true },
  { id: "b6", title: "Clean Code", author: "Robert C. Martin", edition: "1st edition", type: "reference", course: "CS 390", size: "6.3 MB", year: 2008, available: true },
  { id: "b7", title: "CS 431 · Lecture Notes", author: "Dr. Layla Al-Mansoori", edition: "Fall 2026", type: "slides", course: "CS 431", size: "8.9 MB", year: 2026, available: true },
  { id: "b8", title: "Normalization & Indexing Workbook", author: "Department of Computing", edition: "2026", type: "reference", course: "CS 342", size: "3.6 MB", year: 2026, available: false },
];

export interface StudentLecture {
  id: string;
  course: string;
  code: string;
  title: string;
  week: number;
  type: "lecture" | "section" | "lab";
  date: string;
  duration: string;
  resources: number;
}

export const studentLectures: StudentLecture[] = [
  { id: "l1", course: "Machine Learning", code: "CS 431", title: "Ensemble Methods & Random Forests", week: 11, type: "lecture", date: "2026-12-08", duration: "1h 30m", resources: 4 },
  { id: "l2", course: "Database Systems", code: "CS 342", title: "Transaction Isolation Levels", week: 11, type: "lecture", date: "2026-12-07", duration: "1h 30m", resources: 3 },
  { id: "l3", course: "Operating Systems", code: "CS 355", title: "Virtual Memory & Page Replacement", week: 11, type: "lecture", date: "2026-12-06", duration: "1h 30m", resources: 5 },
  { id: "l4", course: "Machine Learning", code: "CS 431", title: "Section 8 · Model Evaluation", week: 10, type: "section", date: "2026-12-01", duration: "1h 30m", resources: 2 },
  { id: "l5", course: "Database Systems", code: "CS 342", title: "Lab 7 · Query Optimization", week: 10, type: "lab", date: "2026-12-02", duration: "1h 30m", resources: 4 },
  { id: "l6", course: "Software Engineering Lab", code: "CS 390", title: "Sprint 3 Review & Retrospective", week: 10, type: "lab", date: "2026-12-03", duration: "3h", resources: 6 },
];

export interface Survey {
  id: string;
  title: string;
  course: string;
  questions: number;
  minutes: number;
  due: string;
  status: "open" | "completed" | "closed";
  responses: string;
}

export const surveys: Survey[] = [
  { id: "sv1", title: "Mid-semester course feedback", course: "CS 431 · Machine Learning", questions: 12, minutes: 5, due: "2026-12-20", status: "open", responses: "42 / 64" },
  { id: "sv2", title: "Library services experience", course: "University-wide", questions: 8, minutes: 3, due: "2026-12-31", status: "open", responses: "1,284 responses" },
  { id: "sv3", title: "Software engineering lab safety", course: "CS 390 · SE Lab", questions: 6, minutes: 2, due: "2026-12-18", status: "open", responses: "31 / 46" },
  { id: "sv4", title: "Spring 2027 course preferences", course: "Faculty of Computing", questions: 10, minutes: 4, due: "2026-12-01", status: "completed", responses: "Submitted Dec 1" },
  { id: "sv5", title: "Advising satisfaction survey", course: "Academic Advising", questions: 9, minutes: 4, due: "2026-11-15", status: "closed", responses: "Closed" },
];

export interface VideoSubmission {
  id: string;
  title: string;
  course: string;
  code: string;
  due: string;
  submitted?: string;
  duration?: string;
  status: "graded" | "submitted" | "pending" | "late";
  score?: number;
  feedback?: string;
}

export const videoSubmissions: VideoSubmission[] = [
  { id: "v1", title: "Design Patterns Presentation", course: "Software Engineering Lab", code: "CS 390", due: "2026-12-15", status: "pending" },
  { id: "v2", title: "ER Diagram Walkthrough", course: "Database Systems", code: "CS 342", due: "2026-12-05", submitted: "2026-12-02", duration: "6:42", status: "submitted" },
  { id: "v3", title: "Scheduling Algorithm Demo", course: "Operating Systems", code: "CS 355", due: "2026-11-20", submitted: "2026-11-18", duration: "8:15", status: "graded", score: 92, feedback: "Clear explanation of round-robin trade-offs. Improve audio levels next time." },
  { id: "v4", title: "Data Normalization Explainer", course: "Database Systems", code: "CS 342", due: "2026-11-12", submitted: "2026-11-10", duration: "5:58", status: "graded", score: 88, feedback: "Strong examples. Add a short summary of 3NF vs BCNF." },
  { id: "v5", title: "Gradient Descent Intuition", course: "Machine Learning", code: "CS 431", due: "2026-11-01", submitted: "2026-11-02", duration: "7:04", status: "late", score: 81 },
];

export interface AssignmentQuestion {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  points: number;
}

export interface StudentAssignment {
  id: string;
  title: string;
  course: string;
  code: string;
  instructor: string;
  kind: "quiz" | "assignment";
  due: string;
  durationMinutes: number;
  totalPoints: number;
  status: "notStarted" | "inProgress" | "submitted" | "graded" | "overdue";
  score?: number;
  questions: AssignmentQuestion[];
}

export const studentAssignments: StudentAssignment[] = [
  {
    id: "sa1",
    title: "Quiz 4 - Normalization & Transactions",
    course: "Database Systems",
    code: "CS 342",
    instructor: "Dr. Omar Khalid",
    kind: "quiz",
    due: "2026-12-14T23:59:00",
    durationMinutes: 20,
    totalPoints: 20,
    status: "notStarted",
    questions: [
      {
        id: "sa1q1",
        prompt: "Which normal form removes partial dependency on a composite key?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        answer: 1,
        points: 5,
      },
      {
        id: "sa1q2",
        prompt: "A transaction that completes all operations successfully should end with:",
        options: ["ROLLBACK", "COMMIT", "SAVEPOINT", "LOCK"],
        answer: 1,
        points: 5,
      },
      {
        id: "sa1q3",
        prompt: "Which isolation issue allows reading uncommitted data?",
        options: ["Dirty read", "Phantom read", "Lost update", "Deadlock"],
        answer: 0,
        points: 5,
      },
      {
        id: "sa1q4",
        prompt: "BCNF is stricter than 3NF.",
        options: ["True", "False"],
        answer: 0,
        points: 5,
      },
    ],
  },
  {
    id: "sa2",
    title: "Quiz 3 - Virtual Memory",
    course: "Operating Systems",
    code: "CS 355",
    instructor: "Dr. Hana Yousef",
    kind: "quiz",
    due: "2026-12-16T18:00:00",
    durationMinutes: 15,
    totalPoints: 15,
    status: "inProgress",
    questions: [
      {
        id: "sa2q1",
        prompt: "Which page replacement algorithm can suffer from Belady's anomaly?",
        options: ["LRU", "FIFO", "Optimal", "Clock"],
        answer: 1,
        points: 5,
      },
      {
        id: "sa2q2",
        prompt: "A page fault occurs when:",
        options: [
          "A page is already in memory",
          "The requested page is not in memory",
          "The CPU cache is full",
          "A process terminates",
        ],
        answer: 1,
        points: 5,
      },
      {
        id: "sa2q3",
        prompt: "Thrashing is caused by excessive paging activity.",
        options: ["True", "False"],
        answer: 0,
        points: 5,
      },
    ],
  },
  {
    id: "sa3",
    title: "Assignment 2 - Model Evaluation",
    course: "Machine Learning",
    code: "CS 431",
    instructor: "Dr. Layla Al-Mansoori",
    kind: "assignment",
    due: "2026-12-18T23:59:00",
    durationMinutes: 30,
    totalPoints: 30,
    status: "notStarted",
    questions: [
      {
        id: "sa3q1",
        prompt: "Precision measures the share of predicted positives that are correct.",
        options: ["True", "False"],
        answer: 0,
        points: 10,
      },
      {
        id: "sa3q2",
        prompt: "Which metric is most useful for imbalanced classification?",
        options: ["Accuracy only", "F1-score", "File size", "Compile time"],
        answer: 1,
        points: 10,
      },
      {
        id: "sa3q3",
        prompt: "A confusion matrix can be used to compute recall.",
        options: ["True", "False"],
        answer: 0,
        points: 10,
      },
    ],
  },
  {
    id: "sa4",
    title: "Quiz 2 - Logic & Proofs",
    course: "Discrete Mathematics",
    code: "MA 241",
    instructor: "Dr. Sami Nasser",
    kind: "quiz",
    due: "2026-12-05T12:00:00",
    durationMinutes: 10,
    totalPoints: 10,
    status: "graded",
    score: 9,
    questions: [
      {
        id: "sa4q1",
        prompt: "The contrapositive of p -> q is:",
        options: ["q -> p", "not q -> not p", "not p -> not q", "p and q"],
        answer: 1,
        points: 5,
      },
      {
        id: "sa4q2",
        prompt: "A proof by contradiction assumes the negation of the statement.",
        options: ["True", "False"],
        answer: 0,
        points: 5,
      },
    ],
  },
  {
    id: "sa5",
    title: "Quiz 1 - Requirements Basics",
    course: "Software Engineering Lab",
    code: "CS 390",
    instructor: "Eng. Nour Adel",
    kind: "quiz",
    due: "2026-12-02T17:00:00",
    durationMinutes: 10,
    totalPoints: 10,
    status: "overdue",
    questions: [
      {
        id: "sa5q1",
        prompt: "A user story should describe value from the user's perspective.",
        options: ["True", "False"],
        answer: 0,
        points: 5,
      },
      {
        id: "sa5q2",
        prompt: "Which is a non-functional requirement?",
        options: ["Login form", "Response time under 2 seconds", "Add to cart button", "Profile page"],
        answer: 1,
        points: 5,
      },
    ],
  },
];

export interface AttendanceRecord {
  id: string;
  course: string;
  code: string;
  date: string;
  time: string;
  status: "present" | "absent" | "late" | "excused";
  room: string;
}

export const attendanceSummary = [
  { code: "CS 431", course: "Machine Learning", present: 15, total: 16, rate: 94 },
  { code: "CS 342", course: "Database Systems", present: 14, total: 16, rate: 88 },
  { code: "CS 355", course: "Operating Systems", present: 14, total: 15, rate: 91 },
  { code: "MA 241", course: "Discrete Mathematics", present: 15, total: 16, rate: 96 },
  { code: "CS 390", course: "Software Engineering Lab", present: 9, total: 9, rate: 100 },
];

export const attendanceRecords: AttendanceRecord[] = [
  { id: "a1", course: "Machine Learning", code: "CS 431", date: "2026-12-08", time: "09:58", status: "present", room: "Hall B-204" },
  { id: "a2", course: "Database Systems", code: "CS 342", date: "2026-12-07", time: "09:07", status: "late", room: "Lab C-110" },
  { id: "a3", course: "Operating Systems", code: "CS 355", date: "2026-12-06", time: "12:55", status: "present", room: "Hall B-301" },
  { id: "a4", course: "Discrete Mathematics", code: "MA 241", date: "2026-12-06", time: "10:56", status: "present", room: "Hall A-105" },
  { id: "a5", course: "Software Engineering Lab", code: "CS 390", date: "2026-12-03", time: "13:58", status: "present", room: "Lab C-220" },
  { id: "a6", course: "Machine Learning", code: "CS 431", date: "2026-12-01", time: "10:02", status: "present", room: "Seminar B-112" },
  { id: "a7", course: "Database Systems", code: "CS 342", date: "2026-11-30", time: "—", status: "absent", room: "Lab C-110" },
  { id: "a8", course: "Operating Systems", code: "CS 355", date: "2026-11-29", time: "13:01", status: "present", room: "Hall B-301" },
  { id: "a9", course: "Discrete Mathematics", code: "MA 241", date: "2026-11-29", time: "11:04", status: "present", room: "Hall A-105" },
  { id: "a10", course: "Database Systems", code: "CS 342", date: "2026-11-23", time: "09:00", status: "excused", room: "Lab C-110" },
];

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: "exam" | "grade" | "announcement" | "assignment" | "attendance";
  time: string;
  read: boolean;
  course?: string;
}

export const notifications: AppNotification[] = [
  { id: "n1", title: "Final exam timetable published", body: "Your Fall 2026 final exam schedule is now available. Check halls and seat numbers.", type: "exam", time: "2 hours ago", read: false },
  { id: "n2", title: "New grade released · CS 431", body: "Problem Set 4 has been graded. Your score is 28 / 30.", type: "grade", time: "5 hours ago", read: false, course: "CS 431" },
  { id: "n3", title: "Video submission due in 3 days", body: "Design Patterns Presentation for CS 390 is due on Dec 15.", type: "assignment", time: "Yesterday", read: false, course: "CS 390" },
  { id: "n4", title: "Attendance warning cleared", body: "Your attendance in CS 342 is back above the 85% threshold.", type: "attendance", time: "Yesterday", read: true, course: "CS 342" },
  { id: "n5", title: "Library extends weekend hours", body: "The main library will remain open until 11 PM through the exam period.", type: "announcement", time: "2 days ago", read: true },
  { id: "n6", title: "Survey available · CS 431", body: "Share feedback on the mid-semester course experience. Closes Dec 20.", type: "announcement", time: "3 days ago", read: true, course: "CS 431" },
  { id: "n7", title: "Spring 2027 registration opens soon", body: "Registration for Spring 2027 begins on December 28. Review your plan.", type: "announcement", time: "4 days ago", read: true },
];

export const announcements = [
  { id: "an1", title: "Final exams start January 10", body: "Review the published timetable and confirm your seat numbers before the break.", date: "Dec 9", category: "Exams" },
  { id: "an2", title: "Spring 2027 registration", body: "Advising appointments open December 18. Registration begins December 28.", date: "Dec 7", category: "Registration" },
  { id: "an3", title: "Lab C-220 maintenance", body: "The software engineering lab will be closed Friday, December 12 for upgrades.", date: "Dec 5", category: "Facilities" },
];

export const upcomingItems = [
  { id: "u1", title: "Machine Learning lecture", time: "Sun · 10:00", meta: "Hall B-204", type: "lecture" as const },
  { id: "u2", title: "SQL Project milestone", time: "Mon · 23:59", meta: "CS 342 · 35%", type: "assignment" as const },
  { id: "u3", title: "Operating Systems lab", time: "Tue · 13:00", meta: "Lab C-105", type: "lab" as const },
  { id: "u4", title: "Discrete Math quiz 4", time: "Wed · 11:00", meta: "Hall A-105", type: "exam" as const },
];

export interface DoctorCourse {
  id: string;
  code: string;
  title: string;
  enrolled: number;
  capacity: number;
  sections: number;
  lectures: number;
  attendance: number;
  average: number;
  progress: number;
  nextLecture: string;
  room: string;
  semester: string;
  credits: number;
  description: string;
}

export const doctorCourses: DoctorCourse[] = [
  {
    id: "cs431",
    code: "CS 431",
    title: "Machine Learning",
    enrolled: 64,
    capacity: 70,
    sections: 3,
    lectures: 12,
    attendance: 92,
    average: 86.4,
    progress: 72,
    nextLecture: "Sun · 10:00",
    room: "Hall B-204",
    semester: academicTerm,
    credits: 4,
    description:
      "Supervised and unsupervised learning, model evaluation, and applied projects using modern Python tooling.",
  },
  {
    id: "cs342",
    code: "CS 342",
    title: "Database Systems",
    enrolled: 58,
    capacity: 60,
    sections: 3,
    lectures: 11,
    attendance: 88,
    average: 81.7,
    progress: 68,
    nextLecture: "Mon · 09:00",
    room: "Lab C-110",
    semester: academicTerm,
    credits: 3,
    description:
      "Relational modeling, SQL, transactions, indexing, and query optimization with a semester project.",
  },
  {
    id: "cs355",
    code: "CS 355",
    title: "Operating Systems",
    enrolled: 52,
    capacity: 60,
    sections: 2,
    lectures: 10,
    attendance: 90,
    average: 83.2,
    progress: 65,
    nextLecture: "Sun · 13:00",
    room: "Hall B-301",
    semester: academicTerm,
    credits: 3,
    description:
      "Processes, scheduling, memory management, file systems, and concurrency with hands-on labs.",
  },
  {
    id: "cs390",
    code: "CS 390",
    title: "Software Engineering Lab",
    enrolled: 46,
    capacity: 48,
    sections: 4,
    lectures: 9,
    attendance: 96,
    average: 89.5,
    progress: 74,
    nextLecture: "Thu · 14:00",
    room: "Lab C-220",
    semester: academicTerm,
    credits: 2,
    description:
      "Team-based agile delivery, requirements, testing, code review, and a working software showcase.",
  },
];

export interface DoctorStudent {
  id: string;
  name: string;
  studentId: string;
  course: string;
  section: string;
  attendance: number;
  grade: number;
  letter: string;
  gpa: number;
  status: "active" | "atRisk" | "probation";
}

export const doctorStudents: DoctorStudent[] = [
  { id: "ds1", name: "Omar Hassan", studentId: "SU-2022-0184", course: "CS 431", section: "S1", attendance: 94, grade: 91, letter: "A-", gpa: 3.62, status: "active" },
  { id: "ds2", name: "Mariam Al-Sayed", studentId: "SU-2022-0216", course: "CS 431", section: "S1", attendance: 97, grade: 95, letter: "A", gpa: 3.84, status: "active" },
  { id: "ds3", name: "Yousef Nabil", studentId: "SU-2021-0093", course: "CS 342", section: "S2", attendance: 72, grade: 64, letter: "D+", gpa: 2.18, status: "atRisk" },
  { id: "ds4", name: "Salma Farouk", studentId: "SU-2023-0311", course: "CS 355", section: "S1", attendance: 88, grade: 82, letter: "B", gpa: 3.12, status: "active" },
  { id: "ds5", name: "Ahmed Zaki", studentId: "SU-2022-0148", course: "CS 342", section: "S1", attendance: 91, grade: 87, letter: "B+", gpa: 3.31, status: "active" },
  { id: "ds6", name: "Nour El-Din", studentId: "SU-2023-0265", course: "CS 431", section: "S2", attendance: 85, grade: 78, letter: "B-", gpa: 2.94, status: "active" },
  { id: "ds7", name: "Lina Haddad", studentId: "SU-2022-0207", course: "CS 390", section: "S3", attendance: 99, grade: 96, letter: "A", gpa: 3.91, status: "active" },
  { id: "ds8", name: "Kareem Fathy", studentId: "SU-2021-0061", course: "CS 355", section: "S2", attendance: 64, grade: 58, letter: "D", gpa: 1.94, status: "probation" },
  { id: "ds9", name: "Dina Mansour", studentId: "SU-2023-0299", course: "CS 342", section: "S3", attendance: 93, grade: 84, letter: "B+", gpa: 3.26, status: "active" },
  { id: "ds10", name: "Tamer Adel", studentId: "SU-2022-0171", course: "CS 431", section: "S3", attendance: 89, grade: 80, letter: "B", gpa: 3.04, status: "active" },
  { id: "ds11", name: "Hana Sherif", studentId: "SU-2023-0302", course: "CS 390", section: "S1", attendance: 98, grade: 93, letter: "A-", gpa: 3.72, status: "active" },
  { id: "ds12", name: "Rami Khaled", studentId: "SU-2021-0118", course: "CS 355", section: "S1", attendance: 79, grade: 71, letter: "C+", gpa: 2.48, status: "atRisk" },
];

export interface LectureMaterial {
  id: string;
  course: string;
  code: string;
  title: string;
  week: number;
  type: "lecture" | "section" | "lab";
  date: string;
  files: { name: string; size: string }[];
  published: boolean;
}

export const lectureMaterials: LectureMaterial[] = [
  { id: "lm1", course: "Machine Learning", code: "CS 431", title: "Ensemble Methods & Random Forests", week: 11, type: "lecture", date: "2026-12-08", files: [{ name: "11-ensembles.pdf", size: "2.4 MB" }, { name: "random-forest-demo.ipynb", size: "486 KB" }], published: true },
  { id: "lm2", course: "Database Systems", code: "CS 342", title: "Transaction Isolation Levels", week: 11, type: "lecture", date: "2026-12-07", files: [{ name: "11-transactions.pdf", size: "1.9 MB" }, { name: "isolation-lab.sql", size: "24 KB" }], published: true },
  { id: "lm3", course: "Operating Systems", code: "CS 355", title: "Virtual Memory & Page Replacement", week: 11, type: "lecture", date: "2026-12-06", files: [{ name: "11-virtual-memory.pdf", size: "3.1 MB" }], published: true },
  { id: "lm4", course: "Software Engineering Lab", code: "CS 390", title: "Sprint 3 Review & Retrospective", week: 10, type: "lab", date: "2026-12-03", files: [{ name: "sprint-3-rubric.pdf", size: "640 KB" }, { name: "retro-template.pptx", size: "1.2 MB" }], published: true },
  { id: "lm5", course: "Machine Learning", code: "CS 431", title: "Section 8 · Model Evaluation", week: 10, type: "section", date: "2026-12-01", files: [{ name: "section-8-handout.pdf", size: "780 KB" }], published: true },
  { id: "lm6", course: "Database Systems", code: "CS 342", title: "Query Optimization", week: 12, type: "lecture", date: "2026-12-14", files: [{ name: "12-optimization-draft.pdf", size: "2.2 MB" }], published: false },
];

export interface DoctorSection {
  id: string;
  course: string;
  code: string;
  name: string;
  ta: string;
  day: string;
  time: string;
  room: string;
  students: number;
  attendance: number;
}

export const doctorSections: DoctorSection[] = [
  { id: "sec1", course: "Machine Learning", code: "CS 431", name: "S1", ta: "Eng. Nour Adel", day: "Tuesday", time: "10:00–11:30", room: "Seminar B-112", students: 22, attendance: 95 },
  { id: "sec2", course: "Machine Learning", code: "CS 431", name: "S2", ta: "Eng. Tariq Saleh", day: "Tuesday", time: "12:00–13:30", room: "Seminar B-114", students: 21, attendance: 91 },
  { id: "sec3", course: "Machine Learning", code: "CS 431", name: "S3", ta: "Eng. Nour Adel", day: "Wednesday", time: "14:00–15:30", room: "Seminar B-112", students: 21, attendance: 88 },
  { id: "sec4", course: "Database Systems", code: "CS 342", name: "S1", ta: "Eng. Maha Fahmy", day: "Wednesday", time: "09:00–10:30", room: "Lab C-110", students: 20, attendance: 90 },
  { id: "sec5", course: "Operating Systems", code: "CS 355", name: "S1", ta: "Eng. Tariq Saleh", day: "Tuesday", time: "13:00–14:30", room: "Lab C-105", students: 26, attendance: 87 },
  { id: "sec6", course: "Software Engineering Lab", code: "CS 390", name: "S3", ta: "Eng. Nour Adel", day: "Thursday", time: "14:00–17:00", room: "Lab C-220", students: 12, attendance: 98 },
];

export interface PreviousExam {
  id: string;
  course: string;
  code: string;
  year: string;
  term: string;
  type: "final" | "midterm";
  duration: string;
  questions: number;
  fileSize: string;
  downloads: number;
}

export const previousExams: PreviousExam[] = [
  { id: "pe1", course: "Machine Learning", code: "CS 431", year: "2025–2026", term: "Spring", type: "final", duration: "120 min", questions: 42, fileSize: "1.8 MB", downloads: 186 },
  { id: "pe2", course: "Machine Learning", code: "CS 431", year: "2025–2026", term: "Fall", type: "midterm", duration: "90 min", questions: 28, fileSize: "1.2 MB", downloads: 241 },
  { id: "pe3", course: "Database Systems", code: "CS 342", year: "2025–2026", term: "Spring", type: "final", duration: "120 min", questions: 36, fileSize: "1.5 MB", downloads: 203 },
  { id: "pe4", course: "Operating Systems", code: "CS 355", year: "2024–2025", term: "Spring", type: "final", duration: "120 min", questions: 40, fileSize: "1.7 MB", downloads: 176 },
  { id: "pe5", course: "Discrete Mathematics", code: "MA 241", year: "2025–2026", term: "Fall", type: "midterm", duration: "90 min", questions: 25, fileSize: "980 KB", downloads: 312 },
];

export interface ExamQuestion {
  id: string;
  type: "mcq" | "truefalse" | "short" | "essay" | "file";
  text: string;
  points: number;
  options?: string[];
}

export const initialExamQuestions: ExamQuestion[] = [
  {
    id: "q1",
    type: "mcq",
    text: "Which technique reduces variance by averaging predictions from multiple decision trees?",
    points: 2,
    options: ["Gradient descent", "Random forest", "Principal component analysis", "Linear regression"],
  },
  {
    id: "q2",
    type: "truefalse",
    text: "A confusion matrix can be used to compute precision and recall for a classifier.",
    points: 1,
    options: ["True", "False"],
  },
  {
    id: "q3",
    type: "short",
    text: "Explain the difference between overfitting and underfitting in one or two sentences.",
    points: 4,
  },
];

export interface ExamResultRow {
  id: string;
  name: string;
  studentId: string;
  exam: string;
  score: number;
  total: number;
  grade: string;
  submitted: string;
  timeSpent: string;
  status: "graded" | "submitted" | "inReview";
}

export const examResults: ExamResultRow[] = [
  { id: "er1", name: "Mariam Al-Sayed", studentId: "SU-2022-0216", exam: "CS 431 · Midterm", score: 96, total: 100, grade: "A", submitted: "Oct 28", timeSpent: "72 min", status: "graded" },
  { id: "er2", name: "Omar Hassan", studentId: "SU-2022-0184", exam: "CS 431 · Midterm", score: 91, total: 100, grade: "A-", submitted: "Oct 28", timeSpent: "68 min", status: "graded" },
  { id: "er3", name: "Lina Haddad", studentId: "SU-2022-0207", exam: "CS 431 · Midterm", score: 88, total: 100, grade: "B+", submitted: "Oct 28", timeSpent: "74 min", status: "graded" },
  { id: "er4", name: "Dina Mansour", studentId: "SU-2023-0299", exam: "CS 431 · Midterm", score: 84, total: 100, grade: "B", submitted: "Oct 28", timeSpent: "81 min", status: "graded" },
  { id: "er5", name: "Ahmed Zaki", studentId: "SU-2022-0148", exam: "CS 342 · Midterm", score: 82, total: 100, grade: "B", submitted: "Oct 26", timeSpent: "79 min", status: "graded" },
  { id: "er6", name: "Tamer Adel", studentId: "SU-2022-0171", exam: "CS 431 · Midterm", score: 79, total: 100, grade: "B-", submitted: "Oct 28", timeSpent: "84 min", status: "graded" },
  { id: "er7", name: "Salma Farouk", studentId: "SU-2023-0311", exam: "CS 355 · Midterm", score: 76, total: 100, grade: "B-", submitted: "Oct 27", timeSpent: "88 min", status: "graded" },
  { id: "er8", name: "Nour El-Din", studentId: "SU-2023-0265", exam: "CS 431 · Midterm", score: 72, total: 100, grade: "C+", submitted: "Oct 28", timeSpent: "90 min", status: "graded" },
  { id: "er9", name: "Yousef Nabil", studentId: "SU-2021-0093", exam: "CS 342 · Midterm", score: 64, total: 100, grade: "D+", submitted: "Oct 26", timeSpent: "90 min", status: "graded" },
  { id: "er10", name: "Rami Khaled", studentId: "SU-2021-0118", exam: "CS 355 · Midterm", score: 58, total: 100, grade: "D", submitted: "Oct 27", timeSpent: "89 min", status: "graded" },
  { id: "er11", name: "Hana Sherif", studentId: "SU-2023-0302", exam: "CS 390 · Sprint Review", score: 95, total: 100, grade: "A", submitted: "Nov 30", timeSpent: "45 min", status: "graded" },
  { id: "er12", name: "Kareem Fathy", studentId: "SU-2021-0061", exam: "CS 355 · Midterm", score: 61, total: 100, grade: "D", submitted: "Oct 27", timeSpent: "90 min", status: "inReview" },
];

export interface AttendanceSession {
  id: string;
  course: string;
  code: string;
  date: string;
  time: string;
  room: string;
  present: number;
  absent: number;
  late: number;
  status: "completed" | "live" | "scheduled";
}

export const doctorAttendanceSessions: AttendanceSession[] = [
  { id: "as1", course: "Machine Learning", code: "CS 431", date: "2026-12-08", time: "10:00–11:30", room: "Hall B-204", present: 59, absent: 3, late: 2, status: "completed" },
  { id: "as2", course: "Database Systems", code: "CS 342", date: "2026-12-07", time: "09:00–10:30", room: "Lab C-110", present: 51, absent: 5, late: 2, status: "completed" },
  { id: "as3", course: "Operating Systems", code: "CS 355", date: "2026-12-06", time: "13:00–14:30", room: "Hall B-301", present: 47, absent: 4, late: 1, status: "completed" },
  { id: "as4", course: "Software Engineering Lab", code: "CS 390", date: "2026-12-03", time: "14:00–17:00", room: "Lab C-220", present: 44, absent: 2, late: 0, status: "completed" },
  { id: "as5", course: "Machine Learning", code: "CS 431", date: "2026-12-13", time: "10:00–11:30", room: "Hall B-204", present: 0, absent: 0, late: 0, status: "scheduled" },
  { id: "as6", course: "Database Systems", code: "CS 342", date: "2026-12-12", time: "09:00–10:30", room: "Lab C-110", present: 0, absent: 0, late: 0, status: "live" },
];

export const qrCheckIns = [
  { id: "qr1", name: "Mariam Al-Sayed", studentId: "SU-2022-0216", time: "09:02", status: "present" as const },
  { id: "qr2", name: "Omar Hassan", studentId: "SU-2022-0184", time: "09:04", status: "present" as const },
  { id: "qr3", name: "Ahmed Zaki", studentId: "SU-2022-0148", time: "09:06", status: "present" as const },
  { id: "qr4", name: "Dina Mansour", studentId: "SU-2023-0299", time: "09:09", status: "late" as const },
  { id: "qr5", name: "Tamer Adel", studentId: "SU-2022-0171", time: "09:11", status: "present" as const },
  { id: "qr6", name: "Nour El-Din", studentId: "SU-2023-0265", time: "09:14", status: "late" as const },
  { id: "qr7", name: "Lina Haddad", studentId: "SU-2022-0207", time: "09:15", status: "present" as const },
  { id: "qr8", name: "Rami Khaled", studentId: "SU-2021-0118", time: "—", status: "absent" as const },
];

export interface VideoAssignment {
  id: string;
  title: string;
  course: string;
  code: string;
  due: string;
  submissions: number;
  reviewed: number;
  maxDuration: string;
  status: "open" | "closed" | "closed" | "draft";
  brief: string;
}

export const videoAssignments: VideoAssignment[] = [
  { id: "va1", title: "Design Patterns Presentation", course: "Software Engineering Lab", code: "CS 390", due: "2026-12-15", submissions: 32, reviewed: 18, maxDuration: "10 min", status: "open", brief: "Record a 6–10 minute walkthrough of a design pattern applied in your sprint project." },
  { id: "va2", title: "Query Optimization Explainer", course: "Database Systems", code: "CS 342", due: "2026-12-12", submissions: 41, reviewed: 40, maxDuration: "8 min", status: "open", brief: "Explain one query optimization technique and demonstrate it on your project schema." },
  { id: "va3", title: "Process Scheduling Demo", course: "Operating Systems", code: "CS 355", due: "2026-11-28", submissions: 50, reviewed: 50, maxDuration: "8 min", status: "closed", brief: "Compare two CPU scheduling algorithms using the provided simulator." },
  { id: "va4", title: "Model Evaluation Walkthrough", course: "Machine Learning", code: "CS 431", due: "2026-12-22", submissions: 0, reviewed: 0, maxDuration: "12 min", status: "draft", brief: "Discuss precision, recall, and ROC curves for your final project model." },
];

export interface StudentVideoReview {
  id: string;
  student: string;
  studentId: string;
  assignment: string;
  course: string;
  submitted: string;
  duration: string;
  status: "pending" | "reviewed" | "flagged";
  score?: number;
}

export const studentVideoReviews: StudentVideoReview[] = [
  { id: "sv1", student: "Omar Hassan", studentId: "SU-2022-0184", assignment: "Design Patterns Presentation", course: "CS 390", submitted: "Dec 11", duration: "8:24", status: "pending" },
  { id: "sv2", student: "Mariam Al-Sayed", studentId: "SU-2022-0216", assignment: "Design Patterns Presentation", course: "CS 390", submitted: "Dec 10", duration: "9:12", status: "pending" },
  { id: "sv3", student: "Ahmed Zaki", studentId: "SU-2022-0148", assignment: "Design Patterns Presentation", course: "CS 390", submitted: "Dec 10", duration: "7:03", status: "reviewed", score: 94 },
  { id: "sv4", student: "Dina Mansour", studentId: "SU-2023-0299", assignment: "Query Optimization Explainer", course: "CS 342", submitted: "Dec 9", duration: "6:41", status: "reviewed", score: 88 },
  { id: "sv5", student: "Rami Khaled", studentId: "SU-2021-0118", assignment: "Query Optimization Explainer", course: "CS 342", submitted: "Dec 9", duration: "8:00", status: "flagged" },
  { id: "sv6", student: "Lina Haddad", studentId: "SU-2022-0207", assignment: "Design Patterns Presentation", course: "CS 390", submitted: "Dec 8", duration: "10:00", status: "reviewed", score: 97 },
];

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "doctor" | "assistant" | "admin";
  department: string;
  status: "active" | "inactive" | "pending";
  lastActive: string;
  joined: string;
}

export const adminUsers: AdminUser[] = [
  { id: "au1", name: "Omar Hassan", email: "omar.hassan@smartuni.edu", role: "student", department: "Computer Science", status: "active", lastActive: "Today · 09:42", joined: "Sep 1, 2022" },
  { id: "au2", name: "Mariam Al-Sayed", email: "mariam.alsayed@smartuni.edu", role: "student", department: "Computer Science", status: "active", lastActive: "Today · 08:15", joined: "Sep 1, 2022" },
  { id: "au3", name: "Dr. Layla Al-Mansoori", email: "l.almansoori@smartuni.edu", role: "doctor", department: "Computer Science", status: "active", lastActive: "Today · 07:58", joined: "Feb 12, 2014" },
  { id: "au4", name: "Dr. Omar Khalid", email: "o.khalid@smartuni.edu", role: "doctor", department: "Computer Science", status: "active", lastActive: "Yesterday · 18:21", joined: "Sep 3, 2016" },
  { id: "au5", name: "Eng. Nour Adel", email: "n.adel@smartuni.edu", role: "assistant", department: "Computer Science", status: "active", lastActive: "Today · 10:02", joined: "Oct 4, 2021" },
  { id: "au6", name: "Eng. Tariq Saleh", email: "t.saleh@smartuni.edu", role: "assistant", department: "Computer Science", status: "inactive", lastActive: "Nov 28 · 14:10", joined: "Feb 2, 2020" },
  { id: "au7", name: "Sara Al-Rashid", email: "sara.alrashid@smartuni.edu", role: "admin", department: "Registrar", status: "active", lastActive: "Today · 10:30", joined: "Mar 1, 2018" },
  { id: "au8", name: "Dr. Hana Yousef", email: "h.yousef@smartuni.edu", role: "doctor", department: "Computer Science", status: "active", lastActive: "Today · 09:20", joined: "Sep 1, 2019" },
  { id: "au9", name: "Dr. Sami Nasser", email: "s.nasser@smartuni.edu", role: "doctor", department: "Mathematics", status: "active", lastActive: "Yesterday · 16:45", joined: "Sep 6, 2015" },
  { id: "au10", name: "Yousef Nabil", email: "yousef.nabil@smartuni.edu", role: "student", department: "Computer Science", status: "pending", lastActive: "Invitation sent", joined: "Dec 8, 2026" },
  { id: "au11", name: "Eng. Maha Fahmy", email: "m.fahmy@smartuni.edu", role: "assistant", department: "Computer Science", status: "active", lastActive: "Today · 08:47", joined: "Jan 15, 2023" },
  { id: "au12", name: "Dr. Rania Fouad", email: "r.fouad@smartuni.edu", role: "doctor", department: "Information Systems", status: "inactive", lastActive: "Oct 30 · 11:05", joined: "Sep 1, 2012" },
];

export interface AdminStudent {
  id: string;
  name: string;
  studentId: string;
  department: string;
  level: number;
  gpa: number;
  credits: number;
  status: "active" | "probation" | "graduated";
  email: string;
  advisor: string;
}

export const adminStudents: AdminStudent[] = [
  { id: "ast1", name: "Omar Hassan", studentId: "SU-2022-0184", department: "Computer Science", level: 4, gpa: 3.62, credits: 112, status: "active", email: "omar.hassan@smartuni.edu", advisor: "Dr. Layla Al-Mansoori" },
  { id: "ast2", name: "Mariam Al-Sayed", studentId: "SU-2022-0216", department: "Computer Science", level: 4, gpa: 3.84, credits: 114, status: "active", email: "mariam.alsayed@smartuni.edu", advisor: "Dr. Layla Al-Mansoori" },
  { id: "ast3", name: "Lina Haddad", studentId: "SU-2022-0207", department: "Computer Science", level: 4, gpa: 3.91, credits: 116, status: "active", email: "lina.haddad@smartuni.edu", advisor: "Dr. Hana Yousef" },
  { id: "ast4", name: "Ahmed Zaki", studentId: "SU-2022-0148", department: "Computer Science", level: 4, gpa: 3.31, credits: 104, status: "active", email: "ahmed.zaki@smartuni.edu", advisor: "Dr. Omar Khalid" },
  { id: "ast5", name: "Yousef Nabil", studentId: "SU-2021-0093", department: "Information Systems", level: 4, gpa: 2.18, credits: 92, status: "probation", email: "yousef.nabil@smartuni.edu", advisor: "Dr. Rania Fouad" },
  { id: "ast6", name: "Rami Khaled", studentId: "SU-2021-0118", department: "Computer Science", level: 4, gpa: 2.48, credits: 96, status: "probation", email: "rami.khaled@smartuni.edu", advisor: "Dr. Hana Yousef" },
  { id: "ast7", name: "Salma Farouk", studentId: "SU-2023-0311", department: "Data Science", level: 3, gpa: 3.12, credits: 78, status: "active", email: "salma.farouk@smartuni.edu", advisor: "Dr. Layla Al-Mansoori" },
  { id: "ast8", name: "Tamer Adel", studentId: "SU-2022-0171", department: "Computer Science", level: 4, gpa: 3.04, credits: 101, status: "active", email: "tamer.adel@smartuni.edu", advisor: "Dr. Omar Khalid" },
  { id: "ast9", name: "Dina Mansour", studentId: "SU-2023-0299", department: "Information Systems", level: 3, gpa: 3.26, credits: 76, status: "active", email: "dina.mansour@smartuni.edu", advisor: "Dr. Rania Fouad" },
  { id: "ast10", name: "Hana Sherif", studentId: "SU-2023-0302", department: "Data Science", level: 3, gpa: 3.72, credits: 79, status: "active", email: "hana.sherif@smartuni.edu", advisor: "Dr. Layla Al-Mansoori" },
  { id: "ast11", name: "Nour El-Din", studentId: "SU-2023-0265", department: "Computer Science", level: 3, gpa: 2.94, credits: 74, status: "active", email: "nour.eldin@smartuni.edu", advisor: "Dr. Hana Yousef" },
  { id: "ast12", name: "Kareem Fathy", studentId: "SU-2021-0061", department: "Cybersecurity", level: 4, gpa: 1.94, credits: 88, status: "probation", email: "kareem.fathy@smartuni.edu", advisor: "Dr. Sami Nasser" },
];

export interface AdminDoctor {
  id: string;
  name: string;
  email: string;
  department: string;
  title: string;
  courses: number;
  students: number;
  status: "active" | "inactive";
}

export const adminDoctors: AdminDoctor[] = [
  { id: "ad1", name: "Dr. Layla Al-Mansoori", email: "l.almansoori@smartuni.edu", department: "Computer Science", title: "Associate Professor", courses: 2, students: 122, status: "active" },
  { id: "ad2", name: "Dr. Omar Khalid", email: "o.khalid@smartuni.edu", department: "Computer Science", title: "Professor", courses: 2, students: 116, status: "active" },
  { id: "ad3", name: "Dr. Hana Yousef", email: "h.yousef@smartuni.edu", department: "Computer Science", title: "Assistant Professor", courses: 2, students: 104, status: "active" },
  { id: "ad4", name: "Dr. Sami Nasser", email: "s.nasser@smartuni.edu", department: "Mathematics", title: "Professor", courses: 3, students: 168, status: "active" },
  { id: "ad5", name: "Dr. Rania Fouad", email: "r.fouad@smartuni.edu", department: "Information Systems", title: "Associate Professor", courses: 1, students: 58, status: "inactive" },
  { id: "ad6", name: "Dr. Karim Mostafa", email: "k.mostafa@smartuni.edu", department: "Data Science", title: "Assistant Professor", courses: 2, students: 92, status: "active" },
  { id: "ad7", name: "Dr. Nadia Salem", email: "n.salem@smartuni.edu", department: "Cybersecurity", title: "Associate Professor", courses: 2, students: 86, status: "active" },
];

export interface AdminAssistant {
  id: string;
  name: string;
  email: string;
  department: string;
  supervisor: string;
  courses: number;
  sections: number;
  status: "active" | "inactive";
}

export const adminAssistants: AdminAssistant[] = [
  { id: "aa1", name: "Eng. Nour Adel", email: "n.adel@smartuni.edu", department: "Computer Science", supervisor: "Dr. Layla Al-Mansoori", courses: 2, sections: 4, status: "active" },
  { id: "aa2", name: "Eng. Tariq Saleh", email: "t.saleh@smartuni.edu", department: "Computer Science", supervisor: "Dr. Hana Yousef", courses: 2, sections: 3, status: "inactive" },
  { id: "aa3", name: "Eng. Maha Fahmy", email: "m.fahmy@smartuni.edu", department: "Computer Science", supervisor: "Dr. Omar Khalid", courses: 1, sections: 3, status: "active" },
  { id: "aa4", name: "Eng. Farah Younis", email: "f.younis@smartuni.edu", department: "Data Science", supervisor: "Dr. Karim Mostafa", courses: 1, sections: 2, status: "active" },
  { id: "aa5", name: "Eng. Ali Gamal", email: "a.gamal@smartuni.edu", department: "Mathematics", supervisor: "Dr. Sami Nasser", courses: 2, sections: 5, status: "active" },
];

export interface Department {
  id: string;
  name: string;
  code: string;
  head: string;
  programs: number;
  students: number;
  faculty: number;
  courses: number;
  established: number;
}

export const departments: Department[] = [
  { id: "d1", name: "Computer Science", code: "CS", head: "Dr. Omar Khalid", programs: 3, students: 842, faculty: 38, courses: 46, established: 1998 },
  { id: "d2", name: "Information Systems", code: "IS", head: "Dr. Rania Fouad", programs: 2, students: 516, faculty: 24, courses: 31, established: 2003 },
  { id: "d3", name: "Data Science", code: "DS", head: "Dr. Karim Mostafa", programs: 2, students: 388, faculty: 19, courses: 26, established: 2018 },
  { id: "d4", name: "Cybersecurity", code: "CY", head: "Dr. Nadia Salem", programs: 2, students: 294, faculty: 16, courses: 22, established: 2020 },
  { id: "d5", name: "Mathematics", code: "MA", head: "Dr. Sami Nasser", programs: 2, students: 356, faculty: 27, courses: 34, established: 1995 },
  { id: "d6", name: "Software Engineering", code: "SE", head: "Dr. Layla Al-Mansoori", programs: 2, students: 468, faculty: 21, courses: 28, established: 2010 },
];

export interface AdminCourse {
  id: string;
  code: string;
  title: string;
  department: string;
  doctor: string;
  credits: number;
  enrolled: number;
  capacity: number;
  semester: string;
  status: "active" | "draft" | "archived";
}

export const adminCourses: AdminCourse[] = [
  { id: "ac1", code: "CS 431", title: "Machine Learning", department: "Computer Science", doctor: "Dr. Layla Al-Mansoori", credits: 4, enrolled: 64, capacity: 70, semester: academicTerm, status: "active" },
  { id: "ac2", code: "CS 342", title: "Database Systems", department: "Computer Science", doctor: "Dr. Omar Khalid", credits: 3, enrolled: 58, capacity: 60, semester: academicTerm, status: "active" },
  { id: "ac3", code: "CS 355", title: "Operating Systems", department: "Computer Science", doctor: "Dr. Hana Yousef", credits: 3, enrolled: 52, capacity: 60, semester: academicTerm, status: "active" },
  { id: "ac4", code: "CS 390", title: "Software Engineering Lab", department: "Software Engineering", doctor: "Dr. Layla Al-Mansoori", credits: 2, enrolled: 46, capacity: 48, semester: academicTerm, status: "active" },
  { id: "ac5", code: "MA 241", title: "Discrete Mathematics", department: "Mathematics", doctor: "Dr. Sami Nasser", credits: 3, enrolled: 68, capacity: 75, semester: academicTerm, status: "active" },
  { id: "ac6", code: "DS 310", title: "Data Visualization", department: "Data Science", doctor: "Dr. Karim Mostafa", credits: 3, enrolled: 44, capacity: 50, semester: academicTerm, status: "active" },
  { id: "ac7", code: "IS 322", title: "Enterprise Systems", department: "Information Systems", doctor: "Dr. Rania Fouad", credits: 3, enrolled: 39, capacity: 45, semester: academicTerm, status: "active" },
  { id: "ac8", code: "CY 405", title: "Network Security", department: "Cybersecurity", doctor: "Dr. Nadia Salem", credits: 3, enrolled: 41, capacity: 45, semester: academicTerm, status: "active" },
  { id: "ac9", code: "CS 470", title: "Deep Learning", department: "Computer Science", doctor: "Dr. Layla Al-Mansoori", credits: 3, enrolled: 0, capacity: 40, semester: "Spring 2027", status: "draft" },
  { id: "ac10", code: "SE 220", title: "Requirements Engineering", department: "Software Engineering", doctor: "Dr. Layla Al-Mansoori", credits: 3, enrolled: 47, capacity: 55, semester: academicTerm, status: "active" },
  { id: "ac11", code: "CS 101", title: "Introduction to Programming", department: "Computer Science", doctor: "Dr. Omar Khalid", credits: 4, enrolled: 0, capacity: 90, semester: "Fall 2025", status: "archived" },
];

export interface AdminSchedule {
  id: string;
  department: string;
  level: number;
  semester: string;
  courses: number;
  lectures: number;
  sections: number;
  published: boolean;
  updated: string;
}

export const adminSchedules: AdminSchedule[] = [
  { id: "sch1", department: "Computer Science", level: 4, semester: academicTerm, courses: 6, lectures: 18, sections: 12, published: true, updated: "Dec 2, 2026" },
  { id: "sch2", department: "Computer Science", level: 3, semester: academicTerm, courses: 6, lectures: 16, sections: 11, published: true, updated: "Nov 28, 2026" },
  { id: "sch3", department: "Information Systems", level: 4, semester: academicTerm, courses: 5, lectures: 14, sections: 8, published: true, updated: "Nov 24, 2026" },
  { id: "sch4", department: "Data Science", level: 3, semester: academicTerm, courses: 5, lectures: 13, sections: 7, published: false, updated: "Dec 9, 2026" },
  { id: "sch5", department: "Cybersecurity", level: 4, semester: academicTerm, courses: 4, lectures: 12, sections: 6, published: false, updated: "Dec 10, 2026" },
];

export const enrollmentTrend = [
  { label: "2020", value: 2140 },
  { label: "2021", value: 2380 },
  { label: "2022", value: 2650 },
  { label: "2023", value: 2890 },
  { label: "2024", value: 3120 },
  { label: "2025", value: 3380 },
  { label: "2026", value: 3640 },
];

export const attendanceByDepartment = [
  { label: "Computer Science", value: 92, tone: "primary" as const },
  { label: "Software Engineering", value: 89, tone: "primary" as const },
  { label: "Data Science", value: 87, tone: "secondary" as const },
  { label: "Information Systems", value: 84, tone: "secondary" as const },
  { label: "Cybersecurity", value: 81, tone: "warning" as const },
  { label: "Mathematics", value: 78, tone: "warning" as const },
];

export const roleDistribution = [
  { label: "Students", value: 2864 },
  { label: "Faculty", value: 145 },
  { label: "Teaching assistants", value: 78 },
  { label: "Administrators", value: 26 },
];

export const gradeDistribution = [
  { label: "A", value: 184 },
  { label: "A-", value: 156 },
  { label: "B+", value: 203 },
  { label: "B", value: 172 },
  { label: "B-", value: 118 },
  { label: "C+", value: 86 },
  { label: "C", value: 61 },
  { label: "D", value: 34 },
  { label: "F", value: 18 },
];

export const platformActivity = [
  { label: "Mon", value: 1240 },
  { label: "Tue", value: 1680 },
  { label: "Wed", value: 1540 },
  { label: "Thu", value: 1820 },
  { label: "Fri", value: 1320 },
  { label: "Sat", value: 640 },
  { label: "Sun", value: 980 },
];

export const systemHealth = [
  { label: "API uptime", value: 99.98, detail: "30-day average", tone: "success" as const },
  { label: "Average response", value: 182, detail: "milliseconds", tone: "info" as const },
  { label: "Storage used", value: 68, detail: "of 4 TB provisioned", tone: "warning" as const },
  { label: "Open incidents", value: 2, detail: "both low priority", tone: "gold" as const },
];

export const auditLog = [
  { id: "log1", actor: "Sara Al-Rashid", action: "Published schedule", target: "CS · Level 4 · Fall 2026", time: "Today · 10:12", type: "schedule" as const },
  { id: "log2", actor: "Dr. Layla Al-Mansoori", action: "Published lecture materials", target: "CS 431 · Week 11", time: "Today · 09:48", type: "content" as const },
  { id: "log3", actor: "System", action: "Nightly backup completed", target: "All academic records", time: "Today · 02:00", type: "system" as const },
  { id: "log4", actor: "Sara Al-Rashid", action: "Updated user role", target: "Eng. Maha Fahmy → Teaching Assistant", time: "Yesterday · 16:34", type: "user" as const },
  { id: "log5", actor: "Dr. Omar Khalid", action: "Submitted final grades", target: "CS 342 · Section S1", time: "Yesterday · 14:02", type: "grade" as const },
  { id: "log6", actor: "System", action: "Security scan passed", target: "Student portal", time: "Yesterday · 03:00", type: "system" as const },
];

export const adminPinnedActions = [
  { id: "pa1", labelKey: "Add user", icon: "user-check" as const, href: "/admin/users" },
  { id: "pa2", labelKey: "Create course", icon: "library" as const, href: "/admin/courses" },
  { id: "pa3", labelKey: "Publish schedule", icon: "calendar" as const, href: "/admin/schedules" },
  { id: "pa4", labelKey: "View analytics", icon: "activity" as const, href: "/admin/analytics" },
];
