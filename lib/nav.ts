import type { IconName } from "@/components/ui/icon";

export type Role = "student" | "doctor" | "admin";

export interface NavItem {
  href: string;
  labelKey: string;
  icon: IconName;
  badge?: number;
}

export interface NavGroup {
  labelKey: string;
  items: NavItem[];
}

export const navByRole: Record<Role, NavGroup[]> = {
  student: [
    {
      labelKey: "group.overview",
      items: [
        { href: "/student", labelKey: "nav.dashboard", icon: "layout-dashboard" },
        { href: "/student/assistant", labelKey: "nav.assistant", icon: "sparkles" },
      ],
    },
    {
      labelKey: "group.academics",
      items: [
        { href: "/student/results", labelKey: "nav.academicResults", icon: "award" },
        { href: "/student/gpa", labelKey: "nav.gpa", icon: "trending-up" },
        { href: "/student/schedule", labelKey: "nav.weeklySchedule", icon: "calendar" },
        { href: "/student/exams", labelKey: "nav.examSchedule", icon: "clipboard-list" },
        { href: "/student/midterms", labelKey: "nav.midtermSchedule", icon: "timer" },
      ],
    },
    {
      labelKey: "group.learning",
      items: [
        { href: "/student/library", labelKey: "nav.books", icon: "book-open" },
        { href: "/student/lectures", labelKey: "nav.lectures", icon: "play-circle" },
        { href: "/student/assignments", labelKey: "nav.assignments", icon: "clipboard-list" },
        { href: "/student/surveys", labelKey: "nav.surveys", icon: "list-checks" },
        { href: "/student/videos", labelKey: "nav.videoSubmissions", icon: "video" },
      ],
    },
    {
      labelKey: "group.records",
      items: [
        { href: "/student/attendance", labelKey: "nav.attendance", icon: "check-square" },
        { href: "/student/military-education", labelKey: "nav.militaryEducation", icon: "shield" },
      ],
    },
    {
      labelKey: "group.account",
      items: [
        { href: "/student/complaints", labelKey: "nav.complaints", icon: "message-square" },
        { href: "/student/notifications", labelKey: "nav.notifications", icon: "bell", badge: 4 },
        { href: "/student/profile", labelKey: "nav.profile", icon: "user" },
      ],
    },
  ],
  doctor: [
    {
      labelKey: "group.overview",
      items: [
        { href: "/doctor", labelKey: "nav.dashboard", icon: "layout-dashboard" },
        { href: "/doctor/assistant", labelKey: "nav.assistant", icon: "sparkles" },
      ],
    },
    {
      labelKey: "group.teaching",
      items: [
        { href: "/doctor/courses", labelKey: "nav.myCourses", icon: "graduation-cap" },
        { href: "/doctor/lectures", labelKey: "nav.manageLectures", icon: "folder" },
        { href: "/doctor/sections", labelKey: "nav.manageSections", icon: "layers" },
        { href: "/doctor/previous-exams", labelKey: "nav.previousExams", icon: "archive" },
      ],
    },
    {
      labelKey: "group.assessment",
      items: [
        { href: "/doctor/exam-builder", labelKey: "nav.examBuilder", icon: "file-plus" },
        { href: "/doctor/exam-results", labelKey: "nav.examResults", icon: "bar-chart" },
        { href: "/doctor/attendance", labelKey: "nav.attendanceManagement", icon: "check-square" },
        { href: "/doctor/qr", labelKey: "nav.qrAttendance", icon: "qr-code" },
      ],
    },
    {
      labelKey: "group.assignments",
      items: [
        {
          href: "/doctor/video-assignments",
          labelKey: "nav.videoAssignments",
          icon: "video",
          badge: 6,
        },
      ],
    },
    {
      labelKey: "group.account",
      items: [
        { href: "/doctor/notifications", labelKey: "nav.notifications", icon: "bell", badge: 3 },
        { href: "/doctor/profile", labelKey: "nav.profile", icon: "user" },
      ],
    },
  ],
  admin: [
    {
      labelKey: "group.overview",
      items: [
        { href: "/admin", labelKey: "nav.dashboard", icon: "layout-dashboard" },
        { href: "/admin/assistant", labelKey: "nav.assistant", icon: "sparkles" },
      ],
    },
    {
      labelKey: "group.people",
      items: [
        { href: "/admin/users", labelKey: "nav.userManagement", icon: "users" },
        { href: "/admin/students", labelKey: "nav.students", icon: "graduation-cap" },
        { href: "/admin/doctors", labelKey: "nav.doctors", icon: "stethoscope" },
        { href: "/admin/assistants", labelKey: "nav.assistants", icon: "user-check" },
      ],
    },
    {
      labelKey: "group.curriculum",
      items: [
        { href: "/admin/departments", labelKey: "nav.departments", icon: "building" },
        { href: "/admin/courses", labelKey: "nav.courses", icon: "library" },
        { href: "/admin/schedules", labelKey: "nav.schedules", icon: "calendar" },
      ],
    },
    {
      labelKey: "group.insights",
      items: [
        { href: "/admin/analytics", labelKey: "nav.analytics", icon: "activity" },
        { href: "/admin/military-education", labelKey: "nav.militaryEducation", icon: "shield" },
        { href: "/admin/complaints", labelKey: "nav.complaints", icon: "message-square" },
      ],
    },
    {
      labelKey: "group.system",
      items: [{ href: "/admin/settings", labelKey: "nav.systemSettings", icon: "settings" }],
    },
  ],
};

export const roleHome: Record<Role, string> = {
  student: "/student",
  doctor: "/doctor",
  admin: "/admin",
};

export interface RoleProfile {
  name: string;
  email: string;
  initials: string;
  subtitle: string;
  portalKey: string;
}

export const roleProfiles: Record<Role, RoleProfile> = {
  student: {
    name: "Omar Hassan",
    email: "omar.hassan@smartuni.edu",
    initials: "OH",
    subtitle: "Computer Science · Level 4",
    portalKey: "role.studentPortal",
  },
  doctor: {
    name: "Dr. Layla Al-Mansoori",
    email: "l.almansoori@smartuni.edu",
    initials: "LA",
    subtitle: "Associate Professor · Computer Science",
    portalKey: "role.facultyPortal",
  },
  admin: {
    name: "Sara Al-Rashid",
    email: "sara.alrashid@smartuni.edu",
    initials: "SR",
    subtitle: "University Registrar",
    portalKey: "role.adminConsole",
  },
};

export const roleLabelKey: Record<Role, string> = {
  student: "role.student",
  doctor: "role.doctor",
  admin: "role.admin",
};

export function findNavItem(role: Role, pathname: string) {
  const groups = navByRole[role];
  let match: { item: NavItem; group: NavGroup } | null = null;
  for (const group of groups) {
    for (const item of group.items) {
      if (pathname === item.href || pathname.startsWith(`${item.href}/`)) {
        if (!match || item.href.length > match.item.href.length) {
          match = { item, group };
        }
      }
    }
  }
  return match;
}
