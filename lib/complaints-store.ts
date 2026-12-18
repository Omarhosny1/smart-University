"use client";

import { useCallback, useSyncExternalStore } from "react";

export type ComplaintType = "complaint" | "suggestion" | "inquiry";
export type ComplaintCategory = "academic" | "staff" | "lectures" | "exams" | "technical" | "administrative" | "other";
export type ComplaintStatus = "pending" | "underReview" | "resolved" | "rejected";

export interface SubmissionAttachment { name: string; size: number; type: string; dataUrl?: string; }
export interface SubmissionReply { id: string; by: string; role: "admin"; message: string; at: string; }
export interface SubmissionHistory { id: string; action: "created" | "status" | "reply"; by: string; at: string; note: string; }
export interface ComplaintSubmission {
  id: string;
  studentId: string;
  studentName: string;
  type: ComplaintType;
  category: ComplaintCategory;
  subject: string;
  description: string;
  attachments: SubmissionAttachment[];
  status: ComplaintStatus;
  createdAt: string;
  updatedAt: string;
  adminReply: string;
  internalNotes: string;
  history: SubmissionHistory[];
}

const KEY = "su-complaints";
const seed: ComplaintSubmission[] = [
  { id: "c-1001", studentId: "SU-2022-0184", studentName: "Omar Hassan", type: "complaint", category: "exams", subject: "Midterm grade missing on portal", description: "My CS 355 midterm grade is not visible even though results were announced.", attachments: [], status: "resolved", createdAt: "2026-12-01T09:20:00Z", updatedAt: "2026-12-03T11:00:00Z", adminReply: "The grade was republished. Please refresh your results page.", internalNotes: "Checked with registrar. Grade sync issue.", history: [
    { id:"h1", action:"created", by:"Omar Hassan", at:"2026-12-01T09:20:00Z", note:"Submission created" },
    { id:"h2", action:"status", by:"Sara Al-Rashid", at:"2026-12-02T08:30:00Z", note:"Status changed to Under Review" },
    { id:"h3", action:"reply", by:"Sara Al-Rashid", at:"2026-12-03T11:00:00Z", note:"Reply sent" },
    { id:"h4", action:"status", by:"Sara Al-Rashid", at:"2026-12-03T11:00:00Z", note:"Status changed to Resolved" },
  ]},
  { id: "c-1002", studentId: "SU-2022-0216", studentName: "Mariam Al-Sayed", type: "suggestion", category: "lectures", subject: "Record software engineering labs", description: "It would help to record lab sessions for revision before project milestones.", attachments: [], status: "underReview", createdAt: "2026-12-08T13:10:00Z", updatedAt: "2026-12-09T10:00:00Z", adminReply: "Thank you. We are checking lab recording availability with the department.", internalNotes: "Forwarded to CS department.", history: [
    { id:"h1", action:"created", by:"Mariam Al-Sayed", at:"2026-12-08T13:10:00Z", note:"Submission created" },
    { id:"h2", action:"status", by:"Sara Al-Rashid", at:"2026-12-09T10:00:00Z", note:"Status changed to Under Review" },
    { id:"h3", action:"reply", by:"Sara Al-Rashid", at:"2026-12-09T10:00:00Z", note:"Reply sent" },
  ]},
  { id: "c-1003", studentId: "SU-2021-0093", studentName: "Yousef Nabil", type: "inquiry", category: "administrative", subject: "Military education registration window", description: "When is the next military education registration window and where do I submit documents?", attachments: [], status: "pending", createdAt: "2026-12-11T07:45:00Z", updatedAt: "2026-12-11T07:45:00Z", adminReply: "", internalNotes: "", history: [
    { id:"h1", action:"created", by:"Yousef Nabil", at:"2026-12-11T07:45:00Z", note:"Submission created" },
  ]},
];

let snapshot: ComplaintSubmission[] = seed;
const listeners = new Set<() => void>();
function emit(){ listeners.forEach(l=>l()); }
function read(): ComplaintSubmission[] {
  if (typeof window === 'undefined') return seed;
  try { const raw = window.localStorage.getItem(KEY); if(!raw){window.localStorage.setItem(KEY, JSON.stringify(seed)); return seed;} return JSON.parse(raw) as ComplaintSubmission[]; } catch { return seed; }
}
function write(next: ComplaintSubmission[]) {
  snapshot = next;
  if (typeof window !== 'undefined') { try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch {} }
  emit();
}
function subscribe(listener: () => void) {
  if (typeof window === 'undefined') return () => {};
  listeners.add(listener);
  snapshot = read();
  const onStorage = (e: StorageEvent) => { if (e.key===KEY){ snapshot = read(); emit(); } };
  window.addEventListener('storage', onStorage);
  return () => { listeners.delete(listener); window.removeEventListener('storage', onStorage); };
}
export function useComplaints() {
  const submissions = useSyncExternalStore(subscribe, () => snapshot, () => seed);
  const create = useCallback((input: Omit<ComplaintSubmission, 'id'|'createdAt'|'updatedAt'|'status'|'adminReply'|'internalNotes'|'history'> & {status?: ComplaintStatus}) => {
    const now = new Date().toISOString();
    const item: ComplaintSubmission = { ...input, id: `c-${Date.now()}`, status: input.status ?? 'pending', createdAt: now, updatedAt: now, adminReply:'', internalNotes:'', history:[{id:`h-${Date.now()}`, action:'created', by: input.studentName, at: now, note:'Submission created'}] };
    write([item, ...read()]);
    return item;
  }, []);
  const update = useCallback((id: string, patch: Partial<ComplaintSubmission>, actor: string, historyNote?: {action: SubmissionHistory['action']; note: string}) => {
    const next = read().map((s) => {
      if (s.id !== id) return s;
      const now = new Date().toISOString();
      const history = historyNote ? [...s.history, { id:`h-${Date.now()}-${Math.random().toString(36).slice(2,6)}`, action: historyNote.action, by: actor, at: now, note: historyNote.note }] : s.history;
      return { ...s, ...patch, updatedAt: now, history };
    });
    write(next);
  }, []);
  return { submissions, create, update };
}
export function getSubmissionsFor(studentId: string, list: ComplaintSubmission[]) { return list.filter(s => s.studentId === studentId); }
