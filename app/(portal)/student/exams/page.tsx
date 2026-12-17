"use client";

import { useState, type ChangeEvent } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { Field, Input, Textarea } from "@/components/ui/input";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/portal/status-badge";
import {
  formatFileSize,
  isAcceptedFile,
  isFileAnswer,
  useExamAnswers,
  usePublishedExam,
} from "@/lib/exam-store";
import { examSchedule, type ExamEntry, type ExamQuestion } from "@/lib/mock-data";
import { formatDate, formatDateTime } from "@/lib/format";

const finals = examSchedule.filter((entry) => entry.type === "final");

const typeTone = {
  mcq: "primary",
  truefalse: "info",
  short: "gold",
  essay: "neutral",
  file: "accent",
} as const;

const typeLabel: Record<ExamQuestion["type"], string> = {
  mcq: "ui.multipleChoice",
  truefalse: "ui.trueFalse",
  short: "ui.shortAnswer",
  essay: "ui.essay",
  file: "ui.fileUpload",
};

export default function ExamsPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const { exam } = usePublishedExam();
  const { answers, setAnswer, clearAnswers } = useExamAnswers();
  const [examOpen, setExamOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const firstExam = finals[0];
  const daysToFirst = Math.max(
    0,
    Math.ceil(
      (new Date(firstExam.date).getTime() - new Date("2026-12-12").getTime()) / 86_400_000,
    ),
  );

  const questions = exam?.questions ?? [];
  const totalPoints = questions.reduce((sum, question) => sum + question.points, 0);
  const answeredCount = questions.filter((question) => {
    const answer = answers[question.id];
    return isFileAnswer(answer) || (typeof answer === "string" && answer.trim().length > 0);
  }).length;

  const columns: DataTableColumn<ExamEntry>[] = [
    {
      key: "course",
      header: t("common.course"),
      sortable: true,
      sortValue: (row) => row.course,
      render: (row) => (
        <div>
          <p className="text-[13px] font-medium text-foreground">{row.course}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">{row.code}</p>
        </div>
      ),
    },
    {
      key: "date",
      header: t("common.date"),
      sortable: true,
      sortValue: (row) => row.date,
      render: (row) => (
        <div>
          <p className="text-xs font-medium text-foreground">{formatDate(row.date, locale)}</p>
          <p className="numeric mt-0.5 text-[10px] text-muted-foreground">{row.time}</p>
        </div>
      ),
    },
    {
      key: "duration",
      header: t("common.duration"),
      render: (row) => <span className="numeric text-xs text-muted-foreground">{row.duration}</span>,
    },
    {
      key: "hall",
      header: `${t("ui.hall")} / ${t("ui.seat")}`,
      render: (row) => (
        <div>
          <p className="text-xs text-foreground">{row.hall}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            {t("ui.seat")} {row.seat}
          </p>
        </div>
      ),
    },
    {
      key: "status",
      header: t("common.status"),
      align: "center",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      header: "",
      align: "end",
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            toast({
              variant: "info",
              title: row.code,
              description: `${row.hall} · ${t("ui.seat")} ${row.seat}`,
            })
          }
        >
          {t("common.details")}
        </Button>
      ),
    },
  ];

  const handleFileChange = (questionId: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!isAcceptedFile(file)) {
      toast({ variant: "error", title: t("ui.fileTooLarge") });
      event.target.value = "";
      return;
    }
    setAnswer(questionId, {
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
    });
    toast({ variant: "success", title: t("ui.answerSaved"), description: file.name });
  };

  const submitAnswers = () => {
    if (answeredCount === 0) {
      toast({ variant: "warning", title: t("ui.submitAnswers"), description: t("ui.noFile") });
      return;
    }
    if (answeredCount < questions.length) {
      toast({
        variant: "warning",
        title: t("ui.submitAnswers"),
        description: `${answeredCount} / ${questions.length}`,
      });
      return;
    }
    setSubmitted(true);
    setExamOpen(false);
    toast({ variant: "success", title: t("ui.answersSubmitted"), description: exam?.title });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fall 2026 · Final examinations"
        title={t("page.student.exams.title")}
        description={t("page.student.exams.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                variant: "success",
                title: t("ui.exportCsv"),
                description: "final-exams-fall2026.pdf (demo)",
              })
            }
          >
            <Icon name="download" size={15} />
            {t("common.export")}
          </Button>
        }
      />

      {exam ? (
        <Card className="border-primary/20 bg-primary/[0.04]">
          <CardHeader>
            <div>
              <CardTitle>{t("ui.onlineExam")}</CardTitle>
              <CardDescription>{t("ui.examReady")}</CardDescription>
            </div>
            <Badge tone={submitted ? "success" : "info"} dot>
              {submitted ? t("ui.submitted") : t("ui.examAvailable")}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-display text-xl font-medium tracking-tight text-foreground">
                  {exam.title}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {exam.code} · {exam.course} · {t("ui.published")}{" "}
                  {formatDateTime(exam.publishedAt, locale)}
                </p>
              </div>
              <Button onClick={() => setExamOpen(true)}>
                <Icon name="file-text" size={15} />
                {t("ui.openExam")}
              </Button>
            </div>
            <p className="max-w-3xl text-[11px] leading-relaxed text-muted-foreground">
              {exam.instructions}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: t("ui.examQuestions"), value: `${questions.length}` },
                { label: t("common.points"), value: `${totalPoints}` },
                { label: t("ui.examDuration"), value: `${exam.durationMinutes}` },
                { label: t("ui.answersSubmitted"), value: `${answeredCount}/${questions.length}` },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border/70 bg-surface/70 p-3">
                  <p className="numeric text-base font-semibold text-foreground">{item.value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="rounded-card border border-primary/15 bg-primary/[0.06] p-6 shadow-card">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
            <Icon name="calendar-clock" size={13} />
            {t("common.next")} {t("common.finalExam").toLowerCase()}
          </div>
          <p className="mt-3 font-display text-[30px] font-medium leading-none tracking-tight text-foreground">
            {daysToFirst} <span className="text-base font-normal text-muted-foreground">{t("common.days")}</span>
          </p>
          <p className="mt-2 text-sm font-medium text-foreground">{firstExam.course}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {formatDate(firstExam.date, locale)} · {firstExam.time} · {firstExam.hall}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-primary/20 bg-surface px-2.5 py-1 text-[10px] text-muted-foreground">
              {t("ui.seat")} {firstExam.seat}
            </span>
            <span className="rounded-full border border-primary/20 bg-surface px-2.5 py-1 text-[10px] text-muted-foreground">
              {firstExam.duration}
            </span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.overview")}</CardTitle>
              <CardDescription>Five final exams · January 10–19, 2027</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: t("common.finalExam") + "s", value: "5" },
                { label: t("common.duration"), value: "10h" },
                { label: t("ui.hall") + "s", value: "5" },
                { label: t("common.status"), value: t("common.scheduled") },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border bg-surface-muted/50 p-3">
                  <p className="numeric text-base font-semibold text-foreground">{item.value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-info/25 bg-info-soft p-3">
              <Icon name="info" size={15} className="mt-0.5 shrink-0 text-info" />
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {t("ui.arriveNote")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <DataTable
        data={finals}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.code} ${row.course} ${row.hall}`}
        searchPlaceholder={t("common.searchPlaceholder")}
        initialSort={{ key: "date", dir: "asc" }}
        caption={t("page.student.exams.title")}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("ui.examChecklist")}</CardTitle>
              <CardDescription>{t("ui.examChecklistDesc")}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {[t("ui.idCard"), t("ui.calculator"), t("ui.pencilCase"), t("ui.waterBottle")].map((item) => (
              <label key={item} className="flex items-center gap-2.5 text-[11px] text-foreground">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-border text-primary focus:ring-ring"
                />
                {item}
              </label>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.help")}</CardTitle>
              <CardDescription>{t("ui.examOffice")}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-[11px]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                <Icon name="mail" size={14} />
              </span>
              <div>
                <p className="font-medium text-foreground">exams@smartuni.edu</p>
                <p className="text-[10px] text-muted-foreground">{t("ui.responseDay")}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                <Icon name="phone" size={14} />
              </span>
              <div>
                <p className="font-medium text-foreground">+20 2 1234 5678</p>
                <p className="text-[10px] text-muted-foreground">Sun–Thu · 09:00–15:00</p>
              </div>
            </div>
            <Badge tone="info">{t("common.demo")}</Badge>
          </CardContent>
        </Card>
      </div>

      <Modal
        open={examOpen}
        onOpenChange={setExamOpen}
        title={exam?.title ?? t("ui.onlineExam")}
        description={exam ? `${exam.code} · ${exam.course} · ${exam.durationMinutes} ${t("common.minutes").toLowerCase()}` : undefined}
        size="xl"
        footer={
          <>
            <Button variant="secondary" onClick={clearAnswers} disabled={answeredCount === 0}>
              {t("ui.clearAnswers")}
            </Button>
            <Button onClick={submitAnswers} disabled={answeredCount === 0}>
              <Icon name="check-circle" size={15} />
              {t("ui.submitAnswers")}
            </Button>
          </>
        }
      >
        {exam ? (
          <div className="space-y-5">
            <div className="flex items-start gap-2.5 rounded-lg border border-info/25 bg-info-soft p-3">
              <Icon name="info" size={15} className="mt-0.5 shrink-0 text-info" />
              <div>
                <p className="text-[11px] leading-relaxed text-foreground">{exam.instructions}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">{t("ui.uploadHint")}</p>
              </div>
            </div>

            {questions.map((question, index) => {
              const answer = answers[question.id];
              const fileAnswer = isFileAnswer(answer) ? answer : null;
              const answerText = typeof answer === "string" ? answer : "";
              return (
                <div key={question.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[10px] font-semibold text-primary">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge tone={typeTone[question.type]}>{t(typeLabel[question.type])}</Badge>
                        <span className="text-[9px] text-muted-foreground">
                          {question.points} {t("common.points").toLowerCase()}
                        </span>
                        {isFileAnswer(answer) || answerText.trim() ? (
                          <span className="text-[9px] text-success">{t("ui.uploaded")}</span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-foreground">{question.text}</p>
                    </div>
                  </div>

                  <div className="mt-3 ps-9">
                    {question.options ? (
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {question.options.map((option, optionIndex) => (
                          <label
                            key={`${question.id}-${optionIndex}`}
                            className="flex cursor-pointer items-center gap-2 rounded-md border border-border px-2.5 py-2 text-[11px] text-foreground"
                          >
                            <input
                              type="radio"
                              name={`answer-${question.id}`}
                              checked={answerText === option}
                              onChange={() => setAnswer(question.id, option)}
                              className="h-3.5 w-3.5 shrink-0 accent-secondary"
                            />
                            <span className="font-semibold text-muted-foreground">
                              {String.fromCharCode(65 + optionIndex)}.
                            </span>
                            {option}
                          </label>
                        ))}
                      </div>
                    ) : question.type === "file" ? (
                      <div className="space-y-2.5">
                        <Field label={t("ui.answerFile")} hint={t("ui.uploadHint")}>
                          <Input
                            key={fileAnswer ? `${question.id}-${fileAnswer.uploadedAt}` : question.id}
                            type="file"
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            onChange={(event) => handleFileChange(question.id, event)}
                            className="h-auto py-2 text-[11px]"
                          />
                        </Field>
                        {fileAnswer ? (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-success/25 bg-success-soft p-2.5">
                            <div className="flex min-w-0 items-center gap-2">
                              <Icon name="file" size={15} className="shrink-0 text-success" />
                              <div className="min-w-0">
                                <p className="truncate text-[11px] font-medium text-foreground">{fileAnswer.name}</p>
                                <p className="text-[9px] text-muted-foreground">{formatFileSize(fileAnswer.size)}</p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => setAnswer(question.id, "")}>
                              {t("ui.removeFile")}
                            </Button>
                          </div>
                        ) : (
                          <p className="text-[10px] text-muted-foreground">{t("ui.fileAnswerNote")}</p>
                        )}
                      </div>
                    ) : (
                      <Textarea
                        rows={3}
                        value={answerText}
                        onChange={(event) => setAnswer(question.id, event.target.value)}
                        placeholder={t("ui.typeAnswer")}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
