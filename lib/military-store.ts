"use client";

import { useCallback, useSyncExternalStore } from "react";

export type MilitaryStatus = "passed" | "failed" | "notRegistered";

export interface MilitaryRecord {
  studentId: string;
  name: string;
  academicYear: string;
  status: MilitaryStatus;
  courseBatch: string;
  announcementDate: string;
  notes: string;
  updatedAt: string;
}

const KEY = "su-military-records";

const seed: MilitaryRecord[] = [
  { studentId: "SU-2022-0184", name: "Omar Hassan", academicYear: "2025-2026", status: "passed", courseBatch: "Batch 43 - Sep 2025", announcementDate: "2025-10-12", notes: "Completed successfully. Certificate issued.", updatedAt: "2025-10-12T10:00:00Z" },
  { studentId: "SU-2022-0216", name: "Mariam Al-Sayed", academicYear: "2025-2026", status: "notRegistered", courseBatch: "", announcementDate: "", notes: "Submit registration at Student Affairs before the next batch.", updatedAt: "2026-09-01T08:00:00Z" },
  { studentId: "SU-2021-0093", name: "Yousef Nabil", academicYear: "2024-2025", status: "failed", courseBatch: "Batch 41 - Mar 2025", announcementDate: "2025-04-20", notes: "Absent from final drill. Re-register for the next available batch.", updatedAt: "2025-04-20T09:00:00Z" },
  { studentId: "SU-2023-0311", name: "Salma Farouk", academicYear: "2025-2026", status: "notRegistered", courseBatch: "", announcementDate: "", notes: "", updatedAt: "2026-09-01T08:00:00Z" },
  { studentId: "SU-2022-0148", name: "Ahmed Zaki", academicYear: "2025-2026", status: "passed", courseBatch: "Batch 42 - Jun 2025", announcementDate: "2025-07-05", notes: "", updatedAt: "2025-07-05T09:00:00Z" },
  { studentId: "SU-2023-0265", name: "Nour El-Din", academicYear: "2025-2026", status: "notRegistered", courseBatch: "", announcementDate: "", notes: "", updatedAt: "2026-09-01T08:00:00Z" },
  { studentId: "SU-2022-0207", name: "Lina Haddad", academicYear: "2025-2026", status: "passed", courseBatch: "Batch 43 - Sep 2025", announcementDate: "2025-10-12", notes: "", updatedAt: "2025-10-12T10:00:00Z" },
  { studentId: "SU-2021-0061", name: "Kareem Fathy", academicYear: "2024-2025", status: "failed", courseBatch: "Batch 40 - Dec 2024", announcementDate: "2025-01-15", notes: "Incomplete attendance.", updatedAt: "2025-01-15T09:00:00Z" },
  { studentId: "SU-2023-0299", name: "Dina Mansour", academicYear: "2025-2026", status: "notRegistered", courseBatch: "", announcementDate: "", notes: "", updatedAt: "2026-09-01T08:00:00Z" },
  { studentId: "SU-2022-0171", name: "Tamer Adel", academicYear: "2025-2026", status: "passed", courseBatch: "Batch 42 - Jun 2025", announcementDate: "2025-07-05", notes: "", updatedAt: "2025-07-05T09:00:00Z" },
  { studentId: "SU-2023-0302", name: "Hana Sherif", academicYear: "2025-2026", status: "notRegistered", courseBatch: "", announcementDate: "", notes: "", updatedAt: "2026-09-01T08:00:00Z" },
  { studentId: "SU-2021-0118", name: "Rami Khaled", academicYear: "2024-2025", status: "notRegistered", courseBatch: "", announcementDate: "", notes: "Must register before graduation clearance.", updatedAt: "2026-09-01T08:00:00Z" }
];

let snapshot: MilitaryRecord[] = seed;
const listeners = new Set<() => void>();
function emit() { listeners.forEach((l) => l()); }
function read(): MilitaryRecord[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) { window.localStorage.setItem(KEY, JSON.stringify(seed)); return seed; }
    return JSON.parse(raw) as MilitaryRecord[];
  } catch { return seed; }
}
function write(next: MilitaryRecord[]) {
  snapshot = next;
  if (typeof window !== "undefined") {
    try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }
  emit();
}
function subscribe(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  listeners.add(listener);
  snapshot = read();
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { snapshot = read(); emit(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}
export function useMilitaryRecords() {
  const records = useSyncExternalStore(subscribe, () => snapshot, () => seed);
  const upsert = useCallback((record: MilitaryRecord) => {
    const next = read();
    const idx = next.findIndex((r) => r.studentId === record.studentId);
    const value = { ...record, updatedAt: new Date().toISOString() };
    if (idx >= 0) next[idx] = value; else next.unshift(value);
    write(next);
  }, []);
  const replaceAll = useCallback((next: MilitaryRecord[]) => write(next), []);
  return { records, upsert, replaceAll };
}
export function getMilitaryRecordFor(studentId: string, records: MilitaryRecord[]) {
  return records.find((r) => r.studentId === studentId) ?? null;
}
