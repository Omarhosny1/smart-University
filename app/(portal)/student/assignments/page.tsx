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

const NOW = new Date("2026-12-12T12:00:00");

function isOpen(status: StudentAssignment["status"]) {
  return status === "notStarted" || status === "inProgress";
}

function dueMeta(due: string) {
  const diff = new Date(due).getTime() - NOW.getTime();
  const hours = Math.round(diff / 3_600_000);
  const days = Math.round(diff / 86_400_000);
  return { diff, hours, days };
}

function dueLabel(due: string, locale: string) {
  const { diff, hours, days } = dueMeta(due);
  const ar = locale === "ar";
  if (diff < 0) {
    const lateDays = Math.max(1, Math.abs(days));
    return ar ? `متأخر بـ ${lateDays} يوم` : `${lateDays}d overdue`;
  }
  if (hours < 24) return ar ? `خلال ${Math.max(1, hours)} ساعة` : `Due in ${Math.max(1, hours)}h`;
  return ar ? `خلال ${days} يوم` : `Due in ${days}d`;
}

function scoreFor(assignment: StudentAssignment, answers: Record<string, number>) {
  let earned = 0;
  for (const question of assignment.questions) {
    if (answers[question.id] === question.answer) earned += question.points;
  }
  return earned;
}

const statusOrder: Record<StudentAssignment["status"], number> = {
  inProgress: 0,
  notStarted: 1,
  overdue: 2,
  submitted: 3,
  graded: 4,
};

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
    return items
      .filter((item) => {
        const matchesCourse = course === "all" || item.code === course;
        const matchesFilter =
          filter === "all" ||
          (filter === "open" && isOpen(item.status)) ||
          (filter === "submitted" && item.status === "submitted") ||
          (filter === "graded" && item.status === "graded") ||
          (filter === "overdue" && item.status === "overdue");
        return matchesCourse && matchesFilter;
      })
      .slice()
      .sort((a, b) => {
        const byStatus = statusOrder[a.status] - statusOrder[b.status];
        if (byStatus !== 0) return byStatus;
        return new Date(a.due).getTime() - new Date(b.due).getTime();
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
    const completion = Math.round((items.filter((i) => i.status === "submitted" || i.status === "graded").length / Math.max(1, items.length)) * 100);
    return { open, submitted, avg, dueSoon, completion };
  }, [items]);

  const openAttempt = (assignment: StudentAssignment) => {
    setReviewId(null);
    setActiveId(assignment.id);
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
    if (assignment.status === "graded" || assignment.status === "submitted") return locale === "ar" ? "عرض النتيجة" : "View result";
    if (assignment.status === "inProgress") return locale === "ar" ? "متابعة العمل" : "Continue work";
    if (assignment.status === "overdue") return locale === "ar" ? "عرض التفاصيل" : "View details";
    return locale === "ar" ? "ابدأ الواجب" : "Start assignment";
  };

  const nextUp = useMemo(
    () =>
      items
        .filter((item) => isOpen(item.status))
        .slice()
        .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())[0] ?? null,
    [items],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t("group.learning")}
        title={locale === "ar" ? "الواجبات" : "Assignments"}
        description={
          locale === "ar"
            ? "اطّلع على ما هو مطلوب، وأكمل المهام المفتوحة، وراجِع نتائجك."
            : "See what's due, keep working on open tasks, and check your results."
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatBlock icon="clipboard-list" label={t("common.open")} value={stats.open} hint={t("common.inProgress")} />
        <StatBlock icon="clock" label={t("ui.dueSoon")} value={stats.dueSoon} hint="72h" tone="warning" />
        <StatBlock icon="check-circle" label={t("common.submitted")} value={stats.submitted} hint={t("common.completed")} tone="info" />
        <StatBlock icon="award" label={t("common.average")} value={`${stats.avg}%`} hint={t("common.graded")} tone="success" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardContent className="flex flex-col gap-4 p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("common.progress")}</p>
              <p className="mt-1 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                {locale === "ar" ? `${stats.completion}% من مهامك مكتملة` : `${stats.completion}% of your work is complete`}
              </p>
              <p className="mt-1 text-[12px] text-muted-foreground">
                {locale === "ar"
                  ? `${stats.submitted} من ${items.length} تم تسليمها · ${stats.open} ما زالت مفتوحة`
                  : `${stats.submitted} of ${items.length} submitted · ${stats.open} still open`}
              </p>
            </div>
            <div className="w-full md:max-w-xs">
              <Progress value={stats.completion} tone={stats.completion === 100 ? "success" : "secondary"} size="lg" showValue />
            </div>
          </CardContent>
        </Card>

        <Card className={nextUp ? "border-secondary/25 bg-secondary/[0.03]" : ""}>
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
            <div className="flex min-w-0 items-start gap-4">
              <span className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", nextUp ? "bg-secondary/10 text-secondary" : "bg-success-soft text-success")}>
                <Icon name={nextUp ? "timer" : "check-circle"} size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {locale === "ar" ? "المهمة التالية" : "Up next"}
                </p>
                {nextUp ? (
                  <>
                    <p className="mt-1 break-words text-[13px] font-semibold text-foreground sm:truncate">{nextUp.title}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {nextUp.code} · <span className={cn("font-medium", dueMeta(nextUp.due).hours <= 24 ? "text-warning" : "text-foreground")}>{dueLabel(nextUp.due, locale)}</span>
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-[13px] font-medium text-foreground">{locale === "ar" ? "أنت على موعد مع كل شيء" : "You're all caught up"}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{locale === "ar" ? "لا توجد مهام مفتوحة في الوقت الحالي." : "No open assignments right now."}</p>
                  </>
                )}
              </div>
            </div>
            {nextUp ? (
              <Button size="sm" className="w-full shrink-0 sm:ms-auto sm:w-auto" onClick={() => openAttempt(nextUp)}>
                {nextUp.status === "inProgress" ? (locale === "ar" ? "متابعة الحل" : "Continue work") : (locale === "ar" ? "ابدأ التكليف" : "Start assignment")}
              </Button>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-3 shadow-card sm:p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label={t("common.filter")}>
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
                  "shrink-0 whitespace-nowrap rounded-full border px-3 py-2 text-[11px] font-medium transition-colors sm:px-3.5 sm:py-1.5 sm:text-xs",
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
            const pastDue = assignment.status === "overdue" || (meta.diff < 0 && isOpen(assignment.status));
            const progress =
              assignment.status === "graded" || assignment.status === "submitted"
                ? 100
                : assignment.status === "inProgress"
                  ? Math.round((assignment.questions.filter((q) => answers[q.id] !== undefined).length / Math.max(1, assignment.questions.length)) * 100)
                  : 0;
            const scorePct = assignment.score !== undefined ? Math.round((assignment.score / assignment.totalPoints) * 100) : null;
            return (
              <Card key={assignment.id} className={cn("overflow-hidden", urgent && "ring-1 ring-warning/20")}>
                <div className={cn("h-1 w-full", pastDue ? "bg-error" : urgent ? "bg-warning" : isOpen(assignment.status) ? "bg-secondary" : assignment.status === "graded" ? "bg-success" : "bg-border")} aria-hidden="true" />
                <CardHeader className="flex-col items-stretch gap-3 sm:flex-row sm:items-start sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={assignment.kind === "quiz" ? "info" : "accent"}>
                        {assignment.kind === "quiz" ? (locale === "ar" ? "?????? ????" : "Quiz") : locale === "ar" ? "?????" : "Assignment"}
                      </Badge>
                      <StatusBadge status={assignment.status} />
                      {urgent ? <Badge tone="warning" dot>{t("ui.dueSoon")}</Badge> : null}
                    </div>
                    <CardTitle className="mt-3 text-[15px] leading-snug sm:text-base">{assignment.title}</CardTitle>
                    <CardDescription className="mt-1 break-words">
                      {assignment.code} ? {assignment.course}
                    </CardDescription>
                  </div>
                  <div className="flex shrink-0 items-center justify-between gap-3 rounded-lg border border-border bg-surface-muted/60 px-3 py-2 sm:block sm:text-end">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                        {assignment.status === "graded" && assignment.score !== undefined ? t("ui.assignmentScore") : t("ui.totalPoints")}
                      </p>
                      <p className="numeric mt-0.5 text-lg font-semibold leading-none text-foreground">
                        {assignment.status === "graded" && assignment.score !== undefined ? `${assignment.score}/${assignment.totalPoints}` : assignment.totalPoints}
                      </p>
                    </div>
                    {scorePct !== null ? <p className="numeric text-[11px] font-medium text-muted-foreground sm:mt-0.5 sm:text-[10px]">{scorePct}%</p> : null}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-2 text-[11px] text-muted-foreground min-[420px]:grid-cols-3 sm:gap-3">
                    <Meta icon="calendar" label={t("ui.dueDate")} value={formatDateTime(assignment.due, locale)} />
                    <Meta icon="clock" label={t("ui.timeLimit")} value={`${assignment.durationMinutes} ${t("common.minutes")}`} />
                    <Meta icon="clipboard-list" label={t("ui.questionsCount")} value={String(assignment.questions.length)} />
                  </div>

                  <div className="flex flex-col gap-1.5 rounded-lg bg-surface-muted/40 px-3 py-2 text-[11px] sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <span className={cn("font-medium", pastDue ? "text-error" : urgent ? "text-warning" : "text-muted-foreground")}>
                      {isOpen(assignment.status) || assignment.status === "overdue" ? dueLabel(assignment.due, locale) : t(`common.${assignment.status}`)}
                    </span>
                    <span className="text-muted-foreground">
                      {t("common.doctor")}: <span className="font-medium text-foreground">{assignment.instructor}</span>
                    </span>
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
                      tone={assignment.status === "graded" ? "success" : pastDue ? "error" : urgent ? "warning" : "secondary"}
                      size="sm"
                    />
                  </div>

                  <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-end">
                    {isOpen(assignment.status) ? (
                      <p className="text-[10px] text-muted-foreground sm:me-auto">
                        {assignment.questions.filter((q) => answers[q.id] !== undefined).length}/{assignment.questions.length} {t("common.completed").toLowerCase()}
                      </p>
                    ) : null}
                    <Button
                      variant={isOpen(assignment.status) ? "primary" : "secondary"}
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => {
                        if (assignment.status === "graded" || assignment.status === "submitted" || assignment.status === "overdue") {
                          setReviewId(assignment.id);
                        } else {
                          openAttempt(assignment);
                        }
                      }}
                    >
                      <Icon
                        name={assignment.status === "graded" || assignment.status === "submitted" ? "eye" : isOpen(assignment.status) ? "play-circle" : "file-text"}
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
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
              <div className="text-[11px] text-muted-foreground sm:me-auto">
                <span className="numeric font-medium text-foreground">
                  {active.questions.filter((q) => answers[q.id] !== undefined).length}
                </span>
                /{active.questions.length} {t("common.completed").toLowerCase()}
              </div>
              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <Button variant="secondary" className="w-full sm:w-auto" onClick={() => setActiveId(null)}>
                  {t("common.cancel")}
                </Button>
                <Button className="w-full sm:w-auto" onClick={submitAttempt}>
                  <Icon name="check-circle" size={15} />
                  {t("common.submit")}
                </Button>
              </div>
            </div>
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
              <span className="text-border-strong">·</span>
              <span>{locale === "ar" ? "أجب عن كل الأسئلة قبل الإرسال." : "Answer every question before submitting."}</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>{t("common.progress")}</span>
                <span className="numeric">{Math.round((active.questions.filter((q) => answers[q.id] !== undefined).length / Math.max(1, active.questions.length)) * 100)}%</span>
              </div>
              <Progress value={(active.questions.filter((q) => answers[q.id] !== undefined).length / Math.max(1, active.questions.length)) * 100} tone="secondary" size="sm" />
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
            {locale === "ar" ? "إغلاق" : "Close"}
          </Button>
        }
      >
        {review ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3 sm:gap-3">
              <ResultPill label={t("common.status")} value={t(`common.${review.status}`)} />
              <ResultPill
                label={t("ui.assignmentScore")}
                value={review.score !== undefined ? `${review.score} / ${review.totalPoints}` : t("ui.pendingReview")}
              />
              <ResultPill label={t("ui.dueDate")} value={formatDateTime(review.due, locale)} />
            </div>

            {(() => {
              const hasAnyAnswer = review.questions.some((q) => answers[q.id] !== undefined);
              if (!hasAnyAnswer) {
                return (
                  <div className="rounded-lg border border-border bg-surface-muted/50 px-3 py-2.5 text-[11px] text-muted-foreground">
                    {locale === "ar" ? "لا توجد إجابات مسجلة في هذه الجلسة. يتم عرض الإجابات الصحيحة أدناه." : "No answers recorded in this session. Correct answers are shown below."}
                  </div>
                );
              }
              return null;
            })()}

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
                    {review.status === "graded" && wasAnswered ? (
                      <Badge tone={isCorrect ? "success" : "error"}>
                        {isCorrect ? t("ui.correct") : t("ui.wrong")}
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
      <CardContent className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
        <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11", tones[tone])}>
          <Icon name={icon} size={20} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-[11px]">{label}</p>
          <p className="numeric mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{value}</p>
          <p className="truncate text-[10px] text-muted-foreground">{hint}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function Meta({ icon, label, value }: { icon: "calendar" | "clock" | "clipboard-list"; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-muted/40 px-2.5 py-2 sm:px-3 sm:py-2.5">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
        <Icon name={icon} size={12} className="shrink-0" />
        <span className="truncate">{label}</span>
      </div>
      <p className="mt-1 break-words text-[11px] font-medium text-foreground sm:text-[12px]">{value}</p>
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
