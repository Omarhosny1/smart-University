"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/portal/status-badge";
import { surveys, type Survey } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

const scale = [
  "ui.stronglyDisagree",
  "ui.disagree",
  "ui.neutral",
  "ui.agree",
  "ui.stronglyAgree",
] as const;

const questionKeys = ["ui.sq1", "ui.sq2", "ui.sq3"] as const;

export default function SurveysPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [filter, setFilter] = useState<"all" | "open" | "completed" | "closed">("all");
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<Survey | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const list = useMemo(() => {
    return surveys
      .map((survey) => ({
        ...survey,
        status: completed.has(survey.id) ? ("completed" as const) : survey.status,
      }))
      .filter((survey) => filter === "all" || survey.status === filter);
  }, [completed, filter]);

  const openCount = surveys.filter((survey) => survey.status === "open" && !completed.has(survey.id)).length;

  const openSurvey = (survey: Survey) => {
    setActive(survey);
    setStep(0);
    setAnswers({});
  };

  const submitSurvey = () => {
    if (!active) return;
    setCompleted((current) => new Set(current).add(active.id));
    toast({ variant: "success", title: t("common.submitted"), description: t("ui.surveyThanks") });
    setActive(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fall 2026 · Feedback"
        title={t("page.student.surveys.title")}
        description={t("page.student.surveys.desc")}
        actions={
          <Badge tone={openCount > 0 ? "success" : "neutral"} dot>
            {openCount} {t("common.open").toLowerCase()}
          </Badge>
        }
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label={t("common.filter")}>
        {(["all", "open", "completed", "closed"] as const).map((item) => {
          const count = surveys.filter(
            (survey) =>
              (completed.has(survey.id) ? "completed" : survey.status) === item || item === "all",
          ).length;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                filter === item
                  ? "border-primary bg-primary text-on-primary"
                  : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
              aria-pressed={filter === item}
            >
              {t(`common.${item}`)}
              <span className="numeric ms-1.5 text-[10px] opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((survey) => {
          const isOpen = survey.status === "open";
          return (
            <Card key={survey.id}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Badge tone="neutral">{survey.course}</Badge>
                    <p className="mt-2 text-[14px] font-semibold leading-snug text-foreground">
                      {survey.title}
                    </p>
                  </div>
                  <StatusBadge status={survey.status} />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Icon name="clipboard-list" size={11} />
                    {survey.questions} {t("common.questions").toLowerCase()}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Icon name="clock" size={11} />
                    {survey.minutes} {t("ui.minutesShort")}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Icon name="calendar" size={11} />
                    {t("ui.dueDate")} {formatDate(survey.due, locale)}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
                  <p className="text-[10px] text-muted-foreground">
                    {t("ui.respondents")}: <span className="font-medium text-foreground">{survey.responses}</span>
                  </p>
                  {isOpen ? (
                    <Button size="sm" onClick={() => openSurvey(survey)}>
                      {t("ui.startSurvey")}
                      <Icon name="arrow-right" size={13} className="rtl:rotate-180" />
                    </Button>
                  ) : survey.status === "completed" ? (
                    <Badge tone="success" dot>
                      {t("common.completed")}
                    </Badge>
                  ) : (
                    <Badge tone="neutral">{t("common.closed")}</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardContent className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
            <Icon name="message-square" size={19} />
          </span>
          <div className="flex-1">
            <p className="text-[13px] font-semibold text-foreground">Your feedback shapes next semester</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
              Responses are anonymized and shared with departments as aggregated reports only.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                variant: "info",
                title: t("common.help"),
                description: "Survey support: surveys@smartuni.edu (demo)",
              })
            }
          >
            {t("common.help")}
          </Button>
        </CardContent>
      </Card>

      <Modal
        open={Boolean(active)}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
        title={active?.title ?? ""}
        description={active ? `${active.course} · ${active.questions} ${t("common.questions").toLowerCase()}` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setActive(null)}>
              {t("common.close")}
            </Button>
            {step > 0 ? (
              <Button variant="ghost" onClick={() => setStep((value) => value - 1)}>
                {t("common.previous")}
              </Button>
            ) : null}
            {step < questionKeys.length - 1 ? (
              <Button
                disabled={answers[step] === undefined}
                onClick={() => setStep((value) => value + 1)}
              >
                {t("common.next")}
              </Button>
            ) : (
              <Button disabled={Object.keys(answers).length < questionKeys.length} onClick={submitSurvey}>
                {t("common.submit")}
              </Button>
            )}
          </>
        }
      >
        {active ? (
          <div className="space-y-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-[10px] text-muted-foreground">
                <span>
                  {t("common.questions")} {step + 1} / {questionKeys.length}
                </span>
                <span className="numeric">{Math.round(((step + 1) / questionKeys.length) * 100)}%</span>
              </div>
              <Progress value={((step + 1) / questionKeys.length) * 100} tone="secondary" size="sm" />
            </div>
            <p className="text-sm font-medium leading-relaxed text-foreground">{t(questionKeys[step])}</p>
            <div className="space-y-2">
              {scale.map((label, index) => {
                const checked = answers[step] === index;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setAnswers((current) => ({ ...current, [step]: index }))}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-start text-xs transition-[color,border-color,background-color,scale] active:scale-[0.99]",
                      checked
                        ? "border-primary bg-primary/[0.06] text-foreground"
                        : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full border",
                        checked ? "border-primary" : "border-border-strong",
                      )}
                    >
                      {checked ? (
                        <motion.span
                          className="h-2 w-2 rounded-full bg-primary"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 600, damping: 18 }}
                        />
                      ) : null}
                    </span>
                    {t(label)}
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-muted-foreground">
              {t("common.demo")} — {t("common.questions")} 4–{active.questions} are mocked in this prototype.
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
