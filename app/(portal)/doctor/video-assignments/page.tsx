"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { doctorCourses, studentVideoReviews, videoAssignments, type StudentVideoReview, type VideoAssignment } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";

export default function DoctorVideoAssignmentsPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [assignments, setAssignments] = useState<VideoAssignment[]>(videoAssignments);
  const [reviews, setReviews] = useState<StudentVideoReview[]>(studentVideoReviews);
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<StudentVideoReview | null>(null);
  const [score, setScore] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    course: doctorCourses[0]?.code ?? "",
    due: "2026-12-22",
    maxDuration: "10",
    brief: "",
  });

  const filtered = useMemo(
    () => assignments.filter((assignment) => status === "all" || assignment.status === status),
    [assignments, status],
  );

  const totalSubmissions = assignments.reduce((sum, assignment) => sum + assignment.submissions, 0);
  const totalReviewed = assignments.reduce((sum, assignment) => sum + assignment.reviewed, 0);
  const pending = reviews.filter((review) => review.status === "pending").length;

  const createAssignment = () => {
    const course = doctorCourses.find((item) => item.code === form.course);
    if (!form.title.trim() || !course) return;
    const assignment: VideoAssignment = {
      id: `va-${Date.now()}`,
      title: form.title.trim(),
      course: course.title,
      code: course.code,
      due: form.due,
      submissions: 0,
      reviewed: 0,
      maxDuration: `${form.maxDuration} min`,
      status: "open",
      brief: form.brief.trim(),
    };
    setAssignments((current) => [assignment, ...current]);
    setOpen(false);
    setForm({ title: "", course: doctorCourses[0]?.code ?? "", due: "2026-12-22", maxDuration: "10", brief: "" });
    toast({ variant: "success", title: t("ui.createAssignment"), description: assignment.title });
  };

  const openReview = (review: StudentVideoReview) => {
    setSelected(review);
    setScore(review.score ? String(review.score) : "");
  };

  const saveReview = () => {
    if (!selected) return;
    const value = Math.min(100, Math.max(0, Number(score) || 0));
    setReviews((current) =>
      current.map((review) =>
        review.id === selected.id ? { ...review, status: "reviewed", score: value } : review,
      ),
    );
    setSelected(null);
    toast({ variant: "success", title: t("ui.updated"), description: `${selected.student} Â· ${value}` });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} Â· ${assignments.length} ${t("common.types")}`}
        title={t("page.doctor.videos.title")}
        description={t("page.doctor.videos.desc")}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Icon name="video" size={15} />
            {t("ui.createAssignment")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("nav.videoAssignments")} value={assignments.filter((item) => item.status === "open").length} icon="video" tone="primary" hint={t("common.open")} />
        <StatCard label={t("ui.submissions")} value={totalSubmissions} icon="upload" tone="info" />
        <StatCard label={t("common.reviewed")} value={totalReviewed} icon="check-circle" tone="success" />
        <StatCard label={t("ui.pendingReview")} value={pending} icon="timer" tone="gold" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Select value={status} onChange={(event) => setStatus(event.target.value)} className="w-40" aria-label={t("common.status")}>
          <option value="all">{t("common.all")}</option>
          <option value="open">{t("common.open")}</option>
          <option value="closed">{t("common.closed")}</option>
          <option value="draft">{t("common.draft")}</option>
        </Select>
        <Badge tone="neutral">{filtered.length} {t("common.results").toLowerCase()}</Badge>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="video" title={t("common.noResults")} description={t("common.noResultsDesc")} />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((assignment) => {
            const percent = assignment.submissions
              ? Math.round((assignment.reviewed / assignment.submissions) * 100)
              : 0;
            return (
              <Card key={assignment.id} className="flex flex-col">
                <CardHeader>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Icon name="video" size={14} />
                      </span>
                      <div className="min-w-0">
                        <CardTitle className="truncate text-[13px]">{assignment.code}</CardTitle>
                        <p className="truncate text-[9px] text-muted-foreground">{assignment.course}</p>
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={assignment.status} />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-3">
                  <div>
                    <p className="text-[12px] font-semibold text-foreground">{assignment.title}</p>
                    <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-muted-foreground">{assignment.brief}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="rounded-lg border border-border p-2">
                      <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("ui.dueDate")}</p>
                      <p className="mt-0.5 font-medium text-foreground">{formatDate(assignment.due, locale)}</p>
                    </div>
                    <div className="rounded-lg border border-border p-2">
                      <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("ui.maxDuration")}</p>
                      <p className="mt-0.5 font-medium text-foreground">{assignment.maxDuration}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] text-muted-foreground">
                      <span>{t("common.reviewed")}</span>
                      <span className="numeric">{assignment.reviewed}/{assignment.submissions}</span>
                    </div>
                    <Progress value={percent} size="sm" tone={percent >= 80 ? "success" : "secondary"} />
                  </div>

                  <div className="mt-auto flex gap-2 border-t border-border pt-3">
                    <Button variant="secondary" size="sm" className="flex-1" onClick={() => setStatus("all")}>
                      <Icon name="users" size={13} />
                      {assignment.submissions} {t("ui.submissions").toLowerCase()}
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1" onClick={() => setOpen(true)}>
                      <Icon name="plus" size={13} />
                      {t("common.add")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("ui.submissions")}</CardTitle>
            <CardDescription>{t("page.doctor.videos.desc")}</CardDescription>
          </div>
          <Badge tone="warning">{pending} {t("common.pending").toLowerCase()}</Badge>
        </CardHeader>
        <CardContent className="space-y-2">
          {reviews.map((review) => (
            <div key={review.id} className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-2.5">
              <Avatar name={review.student} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium text-foreground">{review.student}</p>
                <p className="truncate text-[9px] text-muted-foreground">
                  {review.assignment} Â· {review.duration} Â· {review.submitted}
                </p>
              </div>
              {review.score ? <Badge tone="success">{review.score}</Badge> : null}
              <StatusBadge status={review.status} />
              <Button size="sm" variant={review.status === "pending" ? "primary" : "ghost"} onClick={() => openReview(review)}>
                <Icon name="eye" size={13} />
                {t("common.review")}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Modal
        open={Boolean(selected)}
        onOpenChange={(next) => !next && setSelected(null)}
        title={selected?.student}
        description={selected ? `${selected.assignment} Â· ${selected.course}` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={saveReview}>{t("common.save")}</Button>
          </>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex aspect-video items-center justify-center rounded-lg border border-border bg-surface-muted text-foreground">
              <div className="text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name="play" size={22} />
                </span>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  {selected.duration} Â· {selected.submitted}
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={t("common.score")} hint="0 â€“ 100">
                <Input type="number" min={0} max={100} value={score} onChange={(event) => setScore(event.target.value)} />
              </Field>
              <Field label={t("common.status")}>
                <StatusBadge status={selected.status} />
              </Field>
            </div>
            <Field label={t("common.feedback")}>
              <Textarea rows={3} placeholder={t("common.feedback")} />
            </Field>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("ui.createAssignment")}
        description={t("page.doctor.videos.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={createAssignment} disabled={!form.title.trim()}>
              {t("common.save")}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <Field label={t("common.title")} required>
            <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.course")}>
              <Select value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}>
                {doctorCourses.map((course) => (
                  <option key={course.id} value={course.code}>
                    {course.code}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("ui.dueDate")}>
              <Input type="date" value={form.due} onChange={(event) => setForm({ ...form, due: event.target.value })} />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("ui.maxDuration")} hint={t("common.minutes")}>
              <Input type="number" min={1} max={30} value={form.maxDuration} onChange={(event) => setForm({ ...form, maxDuration: event.target.value })} />
            </Field>
            <Field label={t("common.file")}>
              <Input type="file" />
            </Field>
          </div>
          <Field label={t("ui.brief")}>
            <Textarea rows={3} value={form.brief} onChange={(event) => setForm({ ...form, brief: event.target.value })} />
          </Field>
        </div>
      </Modal>
    </div>
  );
}

