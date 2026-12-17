"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ExamQuestion } from "@/lib/mock-data";

export interface PublishedExam {
  id: string;
  title: string;
  course: string;
  code: string;
  instructions: string;
  durationMinutes: number;
  questions: ExamQuestion[];
  publishedAt: string;
}

export interface AnswerFileMeta {
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export type ExamAnswers = Record<string, string | AnswerFileMeta>;

const EXAM_KEY = "su-published-exam";
const ANSWERS_KEY = "su-exam-answers";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const sampleExam: PublishedExam = {
  id: "online-ml-midterm",
  title: "Machine Learning - Midterm 2",
  course: "Machine Learning",
  code: "CS 431",
  instructions: "Answer all questions. Upload a scanned answer sheet for written questions.",
  durationMinutes: 90,
  publishedAt: "2026-12-12T09:00:00",
  questions: [
    {
      id: "oeq1",
      type: "mcq",
      text: "Which metric is most useful for imbalanced classification?",
      points: 5,
      options: ["Accuracy only", "F1-score", "File size", "Compile time"],
    },
    {
      id: "oeq2",
      type: "essay",
      text: "Explain the bias-variance trade-off with one practical example.",
      points: 10,
    },
    {
      id: "oeq3",
      type: "file",
      text: "Upload your handwritten solution to the short-answer questions.",
      points: 5,
    },
  ],
};

const emptyAnswers: ExamAnswers = {};

let examSnapshot: PublishedExam | null = sampleExam;
let answerSnapshot: ExamAnswers = emptyAnswers;
const examListeners = new Set<() => void>();
const answerListeners = new Set<() => void>();

function notifyExam() {
  examListeners.forEach((listener) => listener());
}

function notifyAnswers() {
  answerListeners.forEach((listener) => listener());
}

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

function subscribeExam(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  examListeners.add(listener);
  examSnapshot = readStorage<PublishedExam | null>(EXAM_KEY, sampleExam);
  notifyExam();
  const onStorage = (event: StorageEvent) => {
    if (event.key !== EXAM_KEY) return;
    examSnapshot = readStorage<PublishedExam | null>(EXAM_KEY, sampleExam);
    notifyExam();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    examListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function subscribeAnswers(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  answerListeners.add(listener);
  answerSnapshot = readStorage<ExamAnswers>(ANSWERS_KEY, {});
  notifyAnswers();
  const onStorage = (event: StorageEvent) => {
    if (event.key !== ANSWERS_KEY) return;
    answerSnapshot = readStorage<ExamAnswers>(ANSWERS_KEY, {});
    notifyAnswers();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    answerListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function usePublishedExam() {
  const exam = useSyncExternalStore(
    subscribeExam,
    () => examSnapshot,
    () => sampleExam,
  );

  const publishExam = useCallback((next: PublishedExam) => {
    examSnapshot = next;
    writeStorage(EXAM_KEY, next);
    notifyExam();
  }, []);

  return { exam, publishExam };
}

export function useExamAnswers() {
  const answers = useSyncExternalStore(
    subscribeAnswers,
    () => answerSnapshot,
    () => emptyAnswers,
  );

  const setAnswer = useCallback((questionId: string, answer: string | AnswerFileMeta) => {
    answerSnapshot = { ...answerSnapshot, [questionId]: answer };
    writeStorage(ANSWERS_KEY, answerSnapshot);
    notifyAnswers();
  }, []);

  const clearAnswers = useCallback(() => {
    answerSnapshot = {};
    writeStorage(ANSWERS_KEY, answerSnapshot);
    notifyAnswers();
  }, []);

  return { answers, setAnswer, clearAnswers };
}

export function isFileAnswer(answer: string | AnswerFileMeta | undefined): answer is AnswerFileMeta {
  return typeof answer === "object" && answer !== null;
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function isAcceptedFile(file: File) {
  return file.size <= MAX_FILE_SIZE;
}
