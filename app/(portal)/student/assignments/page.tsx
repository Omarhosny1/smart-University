"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/input";
import { StatusBadge } from "@/components/portal/status-badge";
import { studentAssignments, type StudentAssignment } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/cn";

type Filter = "all" | "open" | "submitted" | "graded" | "overdue";

function isOpen(status: StudentAssignment["status"]) {
  return status === "notStarted" || status === "inProgress";
}

function dueMeta(due: string) {
  const diff = new Date(due).getTime() - new Date("2026-12-12T12:00:00").getTime();
  const hours = Math.round(diff / 3_600_000);
  return { diff, hours };
}

function scoreFor(assignment: StudentAssignment, answers: Record<string, number>) {
  let earned = 0;
  for (const question of assignment.questions) {
    if (answers[question.id] === question.answer) earned += question.points;
  }
  return earned;
}

export default function StudentAssignmentsPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [items, setItems] = useState<StudentAssignment[]>(studentAssignments);
  const [filter, setFilter] = useState<Filter>("all");
  const [course, setCourse] = useState("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [reviewId, setReviewId] = useState<string | null>(null);

  const courses = useMemo(() => Array.from(new Set(items.map((item) => item.code))), [items]);
  const active = items.find((item) => item.id === activeId) ?? null;
  const review = items.find((item) => item.id === reviewId) ?? null;

  const visible = useMemo(() => {
    return items.filter((item) => {
      const matchesCourse = course === "all" || item.code === course;
      const matchesFilter =
        filter === "all" ||
        (filter === "open" && isOpen(item.status)) ||
        (filter === "submitted" && item.status === "submitted") ||
        (filter === "graded" && item.status === "graded") ||
        (filter === "overdue" && item.status === "overdue");
      return matchesCourse && matchesFilter;
    });
  }, [course, filter, items]);

  const stats = useMemo(() => {
    const open = items.filter((item) => isOpen(item.status)).length;
    const submitted = items.filter((item) => item.status === "submitted" || item.status === "graded").length;
    const graded = items.filter((item) => item.status === "graded");
    const avg = graded.length
      ? Math.round(graded.reduce((sum, item) => sum + ((item.score ?? 0) / item.totalPoints) * 100, 0) / graded.length)
      : 0;
    const dueSoon = items.filter((item) => isOpen(item.status) && dueMeta(item.due).hours <= 72 && dueMeta(item.due).diff >= 0).length;
    return { open, submitted, avg, dueSoon };
  }, [items]);

  const openAttempt = (assignment: StudentAssignment) => {
    setReviewId(null);
    setActiveId(assignment.id);
    setAnswers((current) => (current[`__init_${assignment.id}`] === undefined ? current : current));
    setItems((current) =>
      current.map((item) =>
        item.id === assignment.id && item.status === "notStarted" ? { ...item, status: "inProgress" } : item,
      ),
    );
  };

  const setAnswer = (questionId: string, option: number) => {
    setAnswers((current) => ({ ...current, [questionId]: option }));
  };

  const submitAttempt = () => {
    if (!active) return;
    const unanswered = active.questions.filter((question) => answers[question.id] === undefined).length;
    if (unanswered > 0) {
      toast({
        variant: "warning",
        title: t("common.warning"),
        description: `${unanswered} ${t("ui.unanswered").toLowerCase()}`,
      });
      return;
    }
    const score = scoreFor(active, answers);
    setItems((current) =>
      current.map((item) =>
        item.id === active.id ? { ...item, status: "graded", score } : item,
      ),
    );
    setActiveId(null);
    setReviewId(active.id);
    toast({
      variant: "success",
      title: t("common.submitted"),
      description: `${active.title} · ${score}/${active.totalPoints}`,
    });
  };

  const actionLabel = (assignment: StudentAssignment) => {
    if (assignment.status === "graded" || assignment.status === "submitted") return t("ui.reviewAnswers");
    if (assignment.status === "inProgress") return t("ui.continueQuiz");
    if (assignment.status === "overdue") return t("common.viewDetails");
    return t("ui.startQuiz");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t("group.learning")}
        title={t("page.student.assignments.title")}
        description={t("page.student.assignments.desc")}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatBlock icon="clipboard-list" label={t("common.open")} value={stats.open} hint={t("common.inProgress")} />
        <StatBlock icon="clock" label={t("ui.dueSoon")} value={stats.dueSoon} hint="72h" tone="warning" />
        <StatBlock icon="check-circle" label={t("common.submitted")} value={stats.submitted} hint={t("common.completed")} tone="info" />
        <StatBlock icon="award" label={t("common.average")} value={`${stats.avg}%`} hint={t("common.graded")} tone="success" />
      </div>

      <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-4 shadow-card lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("common.filter")}>
          {(["all", "open", "submitted", "graded", "overdue"] as const).map((value) => {
            const count =
              value === "all"
                ? items.length
                : value === "open"
                  ? items.filter((item) => isOpen(item.status)).length
                  : items.filter((item) => item.status === value).length;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  filter === value
                    ? "border-primary bg-primary text-on-primary"
                    : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
                aria-pressed={filter === value}
              >
                {value === "all"
                  ? t("common.all")
                  : value === "open"
                    ? t("common.open")
                    : t(`common.${value}`)}
                <span className="numeric ms-1.5 text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="w-full lg:w-64">
          <Select value={course} onChange={(event) => setCourse(event.target.value)} aria-label={t("common.course")}>
            <option value="all">{t("ui.allCourses")}</option>
            {courses.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {visible.length === 0 ? (
        <Card>
          <EmptyState
            icon="clipboard-list"
            title={t("ui.noAssignments")}
            description={t("ui.noAssignmentsDesc")}
          />
        </Card>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {visible.map((assignment) => {
            const meta = dueMeta(assignment.due);
            const urgent = isOpen(assignment.status) && meta.diff >= 0 && meta.hours <= 72;
            const progress =
              assignment.status === "graded" || assignment.status === "submitted"
                ? 100
                : assignment.status === "inProgress"
                  ? 45
                  : 0;
            return (
              <Card key={assignment.id} className="overflow-hidden">
                <div className={cn("h-1 w-full", urgent ? "bg-warning" : isOpen(assignment.status) ? "bg-secondary" : "bg-border")} aria-hidden="true" />
                <CardHeader className="items-start gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={assignment.kind === "quiz" ? "info" : "accent"}>
                        {assignment.kind === "quiz" ? (locale === "ar" ? "اختبار قصير" : "Quiz") : locale === "ar" ? "واجب" : "Assignment"}
                      </Badge>
                      <StatusBadge status={assignment.status} />
                      {urgent ? <Badge tone="warning" dot>{t("ui.dueSoon")}</Badge> : null}
                    </div>
                    <CardTitle className="mt-3 text-base">{assignment.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {assignment.code} · {assignment.course}
                    </CardDescription>
                  </div>
                  <div className="shrink-0 rounded-lg border border-border bg-surface-muted/60 px-3 py-2 text-end">
                    <p className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{t("ui.totalPoints")}</p>
                    <p className="numeric mt-0.5 text-lg font-semibold text-foreground">{assignment.totalPoints}</p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3 text-[11px] text-muted-foreground sm:grid-cols-3">
                    <Meta icon="calendar" label={t("ui.dueDate")} value={formatDateTime(assignment.due, locale)} />
                    <Meta icon="clock" label={t("ui.timeLimit")} value={`${assignment.durationMinutes} ${t("common.minutes")}`} />
                    <Meta icon="clipboard-list" label={t("ui.questionsCount")} value={String(assignment.questions.length)} />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>{t("common.progress")}</span>
                      <span className="numeric">
                        {assignment.status === "graded" && assignment.score !== undefined
                          ? `${assignment.score}/${assignment.totalPoints}`
                          : assignment.status === "submitted"
                            ? t("ui.pendingReview")
                            : `${progress}%`}
                      </span>
                    </div>
                    <Progress
                      value={assignment.status === "graded" && assignment.score !== undefined ? (assignment.score / assignment.totalPoints) * 100 : progress}
                      tone={assignment.status === "graded" ? "success" : urgent ? "warning" : "secondary"}
                      size="sm"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <p className="text-[10px] text-muted-foreground">
                      {t("common.doctor")}: <span className="font-medium text-foreground">{assignment.instructor}</span>
                    </p>
                    <Button
                      variant={isOpen(assignment.status) ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => {
                        if (assignment.status === "graded" || assignment.status === "submitted") {
                          setReviewId(assignment.id);
                        } else if (assignment.status === "overdue") {
                          toast({ variant: "info", title: assignment.title, description: t("ui.noAssignmentsDesc") });
                        } else {
                          openAttempt(assignment);
                        }
                      }}
                    >
                      <Icon
                        name={assignment.status === "graded" || assignment.status === "submitted" ? "eye" : isOpen(assignment.status) ? "play-circle" : "info"}
                        size={14}
                      />
                      {actionLabel(assignment)}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(active)}
        onOpenChange={(open) => {
          if (!open) setActiveId(null);
        }}
        title={active?.title ?? ""}
        description={active ? `${active.code} · ${active.course} · ${active.durationMinutes} ${t("common.minutes")}` : undefined}
        size="lg"
        footer={
          active ? (
            <>
              <div className="me-auto text-[11px] text-muted-foreground">
                <span className="numeric font-medium text-foreground">
                  {active.questions.filter((q) => answers[q.id] !== undefined).length}
                </span>
                /{active.questions.length} {t("common.completed").toLowerCase()}
              </div>
              <Button variant="secondary" onClick={() => setActiveId(null)}>
                {t("common.cancel")}
              </Button>
              <Button onClick={submitAttempt}>
                <Icon name="check-circle" size={15} />
                {t("ui.submitQuiz")}
              </Button>
            </>
          ) : undefined
        }
      >
        {active ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-info/25 bg-info-soft px-3 py-2.5 text-[11px] text-muted-foreground">
              <Icon name="info" size={14} className="shrink-0 text-info" />
              <span>
                {t("common.doctor")}: <span className="font-medium text-foreground">{active.instructor}</span>
              </span>
              <span className="text-border-strong">·</span>
              <span>{t("ui.dueDate")}: <span className="numeric font-medium text-foreground">{formatDateTime(active.due, locale)}</span></span>
            </div>

            {active.questions.map((question, index) => {
              const selected = answers[question.id];
              return (
                <fieldset key={question.id} className="rounded-xl border border-border p-4">
                  <legend className="px-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {t("common.questions")} {index + 1}
                  </legend>
                  <p className="text-[13px] font-medium leading-relaxed text-foreground">{question.prompt}</p>
                  <div className="mt-3 space-y-2">
                    {question.options.map((option, optionIndex) => {
                      const checked = selected === optionIndex;
                      return (
                        <label
                          key={`${question.id}-${optionIndex}`}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 text-[12px] transition-colors",
                            checked
                              ? "border-primary/30 bg-primary/[0.05] text-foreground"
                              : "border-border bg-surface hover:border-border-strong hover:bg-surface-muted/40",
                          )}
                        >
                          <input
                            type="radio"
                            name={question.id}
                            checked={checked}
                            onChange={() => setAnswer(question.id, optionIndex)}
                            className="mt-0.5 h-4 w-4 border-border text-primary focus:ring-ring"
                          />
                          <span className="min-w-0">
                            <span className="me-2 font-semibold text-muted-foreground">{String.fromCharCode(65 + optionIndex)}.</span>
                            {option}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-[10px] text-muted-foreground">
                    {question.points} {t("common.points").toLowerCase()}
                  </p>
                </fieldset>
              );
            })}
          </div>
        ) : null}
      </Modal>

      <Modal
        open={Boolean(review)}
        onOpenChange={(open) => {
          if (!open) setReviewId(null);
        }}
        title={review?.title ?? ""}
        description={review ? `${review.code} · ${review.course}` : undefined}
        size="lg"
        footer={
          <Button variant="secondary" onClick={() => setReviewId(null)}>
            {t("common.close")}
          </Button>
        }
      >
        {review ? (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <ResultPill label={t("common.status")} value={t(`common.${review.status}`)} />
              <ResultPill
                label={t("ui.assignmentScore")}
                value={review.score !== undefined ? `${review.score} / ${review.totalPoints}` : t("ui.pendingReview")}
              />
              <ResultPill label={t("ui.dueDate")} value={formatDateTime(review.due, locale)} />
            </div>

            {review.questions.map((question, index) => {
              const selected = answers[question.id];
              const isCorrect = selected === question.answer;
              const wasAnswered = selected !== undefined;
              return (
                <div key={question.id} className="rounded-xl border border-border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[13px] font-medium leading-relaxed text-foreground">
                      <span className="me-2 text-muted-foreground">{index + 1}.</span>
                      {question.prompt}
                    </p>
                    {review.status === "graded" ? (
                      <Badge tone={isCorrect ? "success" : wasAnswered ? "error" : "warning"}>
                        {isCorrect ? t("ui.correct") : wasAnswered ? t("ui.wrong") : t("ui.unanswered")}
                      </Badge>
                    ) : null}
                  </div>
                  <div className="mt-3 space-y-1.5">
                    {question.options.map((option, optionIndex) => {
                      const correct = optionIndex === question.answer;
                      const chosen = optionIndex === selected;
                      return (
                        <div
                          key={`${question.id}-r-${optionIndex}`}
                          className={cn(
                            "rounded-lg border px-3 py-2 text-[12px]",
                            correct
                              ? "border-success/30 bg-success-soft text-foreground"
                              : chosen
                                ? "border-error/25 bg-error-soft text-foreground"
                                : "border-border bg-surface-muted/30 text-muted-foreground",
                          )}
                        >
                          <span className="me-2 font-semibold">{String.fromCharCode(65 + optionIndex)}.</span>
                          {option}
                          {correct ? <span className="ms-2 text-[10px] font-medium text-success">({t("ui.correctAnswer")})</span> : null}
                          {chosen && !correct ? <span className="ms-2 text-[10px] font-medium text-error">({t("ui.yourAnswer")})</span> : null}
                        </div>
                      );
                    })}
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

function StatBlock({
  icon,
  label,
  value,
  hint,
  tone = "primary",
}: {
  icon: "clipboard-list" | "clock" | "check-circle" | "award";
  label: string;
  value: string | number;
  hint: string;
  tone?: "primary" | "warning" | "info" | "success";
}) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    warning: "bg-warning-soft text-warning",
    info: "bg-info-soft text-info",
    success: "bg-success-soft text-success",
  } as const;
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", tones[tone])}>
          <Icon name={icon} size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">{label}</p>
          <p className="numeric mt-0.5 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
          <p className="text-[10px] text-muted-foreground">{hint}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function Meta({ icon, label, value }: { icon: "calendar" | "clock" | "clipboard-list"; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
        <Icon name={icon} size={12} />
        {label}
      </div>
      <p className="mt-1 font-medium text-foreground">{value}</p>
    </div>
  );
}

function ResultPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2.5">
      <p className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{label}</p>
      <p className="mt-1 text-[12px] font-medium text-foreground">{value}</p>
    </div>
  );
}
