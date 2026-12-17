"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { usePublishedExam } from "@/lib/exam-store";
import { doctorCourses, initialExamQuestions, type ExamQuestion } from "@/lib/mock-data";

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

export default function ExamBuilderPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const { publishExam } = usePublishedExam();
  const [questions, setQuestions] = useState<ExamQuestion[]>(initialExamQuestions);
  const [published, setPublished] = useState(false);
  const [preview, setPreview] = useState(false);
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState({
    title: "Machine Learning â€” Midterm 2",
    course: "CS 431",
    duration: "90",
    instructions: "Answer all questions. The exam is closed-book. Calculators are not permitted.",
  });
  const [draft, setDraft] = useState({
    type: "mcq" as ExamQuestion["type"],
    text: "",
    points: "2",
    options: ["", "", "", ""],
  });

  const totalPoints = useMemo(
    () => questions.reduce((sum, question) => sum + question.points, 0),
    [questions],
  );

  const updateQuestion = (id: string, patch: Partial<ExamQuestion>) => {
    setQuestions((current) =>
      current.map((question) => (question.id === id ? { ...question, ...patch } : question)),
    );
  };

  const move = (id: string, direction: -1 | 1) => {
    setQuestions((current) => {
      const index = current.findIndex((question) => question.id === id);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= current.length) return current;
      const copy = [...current];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const remove = (id: string) => {
    setQuestions((current) => current.filter((question) => question.id !== id));
  };

  const addQuestion = () => {
    if (!draft.text.trim()) return;
    const options =
      draft.type === "truefalse"
        ? ["True", "False"]
        : draft.type === "mcq"
          ? draft.options.filter((option) => option.trim())
          : undefined;
    const question: ExamQuestion = {
      id: `q-${Date.now()}`,
      type: draft.type,
      text: draft.text.trim(),
      points: Number(draft.points) || 1,
      options,
    };
    setQuestions((current) => [...current, question]);
    setOpen(false);
    setDraft({ type: "mcq", text: "", points: "2", options: ["", "", "", ""] });
    toast({ variant: "success", title: t("ui.updated"), description: t("ui.addQuestion") });
  };

  const publish = () => {
    if (questions.length === 0) return;
    const course = doctorCourses.find((item) => item.code === settings.course)?.title ?? settings.course;
    publishExam({
      id: `exam-${Date.now()}`,
      title: settings.title,
      course,
      code: settings.course,
      instructions: settings.instructions,
      durationMinutes: Number(settings.duration) || 90,
      questions,
      publishedAt: new Date().toISOString(),
    });
    setPublished(true);
    toast({
      variant: "success",
      title: t("ui.publishExam"),
      description: `${settings.title} · ${totalPoints} ${t("common.points").toLowerCase()}`,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} Â· ${settings.course}`}
        title={t("page.doctor.examBuilder.title")}
        description={t("page.doctor.examBuilder.desc")}
        actions={
          <>
            <Button variant="secondary" onClick={() => setPreview(true)}>
              <Icon name="eye" size={15} />
              {t("ui.previewExam")}
            </Button>
            <Button onClick={publish} disabled={published || questions.length === 0}>
              <Icon name={published ? "check-circle" : "upload"} size={15} />
              {published ? t("ui.published") : t("ui.publishExam")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("ui.totalQuestions")} value={questions.length} icon="clipboard-list" tone="primary" />
        <StatCard label={t("ui.totalPoints")} value={totalPoints} icon="award" tone="gold" />
        <StatCard label={t("ui.examDuration")} value={Number(settings.duration) || 0} unit={t("common.minutes").toLowerCase()} icon="timer" tone="info" />
        <StatCard
          label={t("common.status")}
          value={published ? t("ui.published") : t("common.draft")}
          icon="file-text"
          tone={published ? "success" : "warning"}
          hint={published ? t("common.available") : t("ui.unpublished")}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.questions")}</CardTitle>
                <CardDescription>{t("ui.questionType")} Â· {t("common.points")}</CardDescription>
              </div>
              <Button size="sm" onClick={() => setOpen(true)}>
                <Icon name="plus" size={13} />
                {t("ui.addQuestion")}
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {questions.length === 0 ? (
                <EmptyState
                  icon="clipboard-list"
                  title={t("ui.noQuestions")}
                  description={t("page.doctor.examBuilder.desc")}
                  action={
                    <Button size="sm" onClick={() => setOpen(true)}>
                      <Icon name="plus" size={13} />
                      {t("ui.addQuestion")}
                    </Button>
                  }
                />
              ) : (
                questions.map((question, index) => (
                  <div key={question.id} className="rounded-lg border border-border p-3">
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
                        </div>
                        <p className="mt-1.5 text-[12px] leading-relaxed text-foreground">{question.text}</p>
                        {question.options ? (
                          <div className="mt-2 grid gap-1 sm:grid-cols-2">
                            {question.options.map((option, optionIndex) => (
                              <div
                                key={`${question.id}-${optionIndex}`}
                                className="flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-[10px] text-muted-foreground"
                              >
                                <span className="font-semibold text-foreground">
                                  {String.fromCharCode(65 + optionIndex)}.
                                </span>
                                {option || "â€”"}
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 flex-col items-center gap-1">
                        <div className="flex">
                          <Button variant="ghost" size="sm" onClick={() => move(question.id, -1)} disabled={index === 0} aria-label={t("common.previous")}>
                            <Icon name="chevron-up" size={13} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => move(question.id, 1)} disabled={index === questions.length - 1} aria-label={t("common.next")}>
                            <Icon name="chevron-down" size={13} />
                          </Button>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => remove(question.id)} aria-label={t("common.delete")} className="text-error">
                          <Icon name="trash" size={13} />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 border-t border-border pt-2.5">
                      <Label>{t("common.points")}</Label>
                      <Input
                        type="number"
                        min={1}
                        max={20}
                        value={question.points}
                        onChange={(event) => updateQuestion(question.id, { points: Number(event.target.value) || 1 })}
                        className="h-7 w-16 text-[11px]"
                      />
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.examSettings")}</CardTitle>
                <CardDescription>{t("page.doctor.examBuilder.desc")}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Field label={t("ui.examTitle")}>
                <Input value={settings.title} onChange={(event) => setSettings({ ...settings, title: event.target.value })} />
              </Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label={t("common.course")}>
                  <Select value={settings.course} onChange={(event) => setSettings({ ...settings, course: event.target.value })}>
                    {doctorCourses.map((course) => (
                      <option key={course.id} value={course.code}>
                        {course.code}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label={t("ui.examDuration")}>
                  <Input type="number" min={15} max={240} value={settings.duration} onChange={(event) => setSettings({ ...settings, duration: event.target.value })} />
                </Field>
              </div>
              <Field label={t("ui.brief")}>
                <Textarea rows={4} value={settings.instructions} onChange={(event) => setSettings({ ...settings, instructions: event.target.value })} />
              </Field>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.examChecklist")}</CardTitle>
                <CardDescription>{t("ui.examChecklistDesc")}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: t("ui.totalQuestions"), value: `${questions.length}`, done: questions.length > 0 },
                { label: t("ui.totalPoints"), value: `${totalPoints}`, done: totalPoints === 100 },
                { label: t("ui.examDuration"), value: `${settings.duration} ${t("common.minutes").toLowerCase()}`, done: Number(settings.duration) > 0 },
                { label: t("ui.published"), value: published ? t("common.yes") : t("common.no"), done: published },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2.5 rounded-lg border border-border p-2.5">
                  <span className={item.done ? "text-success" : "text-muted-foreground"}>
                    <Icon name={item.done ? "check-circle" : "circle"} size={15} />
                  </span>
                  <span className="flex-1 text-[11px] text-foreground">{item.label}</span>
                  <span className="text-[10px] text-muted-foreground">{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Button variant="secondary" className="w-full" onClick={() => toast({ variant: "info", title: t("ui.savedToast") })}>
            <Icon name="file-text" size={15} />
            {t("ui.saveDraft")}
          </Button>
        </div>
      </div>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("ui.addQuestion")}
        description={t("ui.questionType")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={addQuestion} disabled={!draft.text.trim()}>
              {t("common.add")}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("ui.questionType")}>
              <Select
                value={draft.type}
                onChange={(event) => setDraft({ ...draft, type: event.target.value as ExamQuestion["type"] })}
              >
                <option value="mcq">{t("ui.multipleChoice")}</option>
                <option value="truefalse">{t("ui.trueFalse")}</option>
                <option value="short">{t("ui.shortAnswer")}</option>
                <option value="essay">{t("ui.essay")}</option>
                <option value="file">{t("ui.fileUpload")}</option>
              </Select>
            </Field>
            <Field label={t("common.points")}>
              <Input type="number" min={1} max={20} value={draft.points} onChange={(event) => setDraft({ ...draft, points: event.target.value })} />
            </Field>
          </div>
          <Field label={t("common.questions")} required>
            <Textarea rows={3} value={draft.text} onChange={(event) => setDraft({ ...draft, text: event.target.value })} placeholder="Write the questionâ€¦" />
          </Field>
          {draft.type === "mcq" ? (
            <div className="grid gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                {t("ui.choices")}
              </p>
              {draft.options.map((option, index) => (
                <Input
                  key={index}
                  value={option}
                  onChange={(event) => {
                    const next = [...draft.options];
                    next[index] = event.target.value;
                    setDraft({ ...draft, options: next });
                  }}
                  placeholder={`${t("ui.option")} ${String.fromCharCode(65 + index)}`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </Modal>

      <Modal
        open={preview}
        onOpenChange={setPreview}
        title={settings.title}
        description={`${settings.course} Â· ${settings.duration} ${t("common.minutes").toLowerCase()} Â· ${totalPoints} ${t("common.points").toLowerCase()}`}
        size="lg"
        footer={
          <Button variant="secondary" onClick={() => setPreview(false)}>
            {t("common.close")}
          </Button>
        }
      >
        <div className="space-y-4">
          <p className="rounded-lg border border-border bg-surface-muted/50 p-3 text-[11px] leading-relaxed text-muted-foreground">
            {settings.instructions}
          </p>
          {questions.map((question, index) => (
            <div key={question.id} className="rounded-lg border border-border p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[12px] font-medium text-foreground">
                  {index + 1}. {question.text}
                </p>
                <span className="shrink-0 text-[9px] text-muted-foreground">
                  {question.points} {t("common.points").toLowerCase()}
                </span>
              </div>
              {question.options ? (
                <div className="mt-2 grid gap-1 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="rounded-md border border-border px-2 py-1 text-[10px] text-muted-foreground">
                      {String.fromCharCode(65 + optionIndex)}. {option}
                    </div>
                  ))}
                </div>
              ) : question.type === "file" ? (
                <div className="mt-2 flex items-center gap-2 rounded-md border border-dashed border-border-strong bg-surface-muted/30 px-2 py-2 text-[10px] text-muted-foreground">
                  <Icon name="upload" size={14} />
                  {t("ui.uploadAnswer")}
                </div>
              ) : (
                <div className="mt-2 h-10 rounded-md border border-dashed border-border-strong bg-surface-muted/30" />
              )}
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-[10px] text-muted-foreground">{children}</span>;
}

