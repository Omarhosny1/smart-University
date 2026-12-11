"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Field, Input, Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { studentCourses, videoSubmissions, type VideoSubmission } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

const filters = ["all", "pending", "submitted", "graded", "late"] as const;

export default function VideosPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [items, setItems] = useState<VideoSubmission[]>(videoSubmissions);
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selected, setSelected] = useState<VideoSubmission | null>(null);
  const [course, setCourse] = useState(studentCourses[0].code);
  const [link, setLink] = useState("");

  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.status === filter)),
    [filter, items],
  );

  const graded = items.filter((item) => item.status === "graded" && item.score !== undefined);
  const average = graded.length
    ? graded.reduce((sum, item) => sum + (item.score ?? 0), 0) / graded.length
    : 0;

  const submit = () => {
    const courseInfo = studentCourses.find((item) => item.code === course) ?? studentCourses[0];
    setItems((current) => [
      {
        id: `v-${Date.now()}`,
        title: link.trim() ? "Video submission" : "Untitled recording",
        course: courseInfo.title,
        code: courseInfo.code,
        due: "2026-12-20",
        submitted: "2026-12-12",
        duration: "0:00",
        status: "pending",
      },
      ...current,
    ]);
    toast({
      variant: "success",
      title: t("common.submitted"),
      description: `${courseInfo.code} · ${t("ui.uploadVideo")} (demo)`,
    });
    setUploadOpen(false);
    setLink("");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fall 2026 · Video assessment"
        title={t("page.student.videos.title")}
        description={t("page.student.videos.desc")}
        actions={
          <Button onClick={() => setUploadOpen(true)}>
            <Icon name="upload" size={15} />
            {t("ui.uploadVideo")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.pending")} value={items.filter((item) => item.status === "pending").length} icon="clock" tone="primary" hint="Awaiting upload" />
        <StatCard label={t("common.submitted")} value={items.filter((item) => item.status === "submitted").length} icon="check-circle" tone="info" hint={t("ui.pendingReview")} />
        <StatCard label={t("common.graded")} value={graded.length} icon="award" tone="success" hint="Feedback available" />
        <StatCard label={t("common.average")} value={average.toFixed(1)} unit="/ 100" icon="bar-chart" tone="gold" hint="Graded videos" />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={t("common.filter")}>
        {filters.map((item) => {
          const count = item === "all" ? items.length : items.filter((entry) => entry.status === item).length;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                filter === item
                  ? "border-primary bg-primary text-white dark:border-secondary dark:bg-secondary dark:text-[#0b1420]"
                  : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
              aria-pressed={filter === item}
            >
              {item === "all" ? t("common.all") : t(`common.${item}`)}
              <span className="numeric ms-1.5 text-[10px] opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {visible.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center">
              <span
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
                  item.status === "graded"
                    ? "bg-success-soft text-success"
                    : item.status === "late"
                      ? "bg-warning-soft text-warning"
                      : item.status === "submitted"
                        ? "bg-info-soft text-info"
                        : "bg-surface-muted text-muted-foreground",
                )}
              >
                <Icon name={item.status === "graded" ? "check-circle" : "video"} size={19} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[13px] font-semibold text-foreground">{item.title}</p>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {item.code} · {item.course}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Icon name="calendar" size={11} />
                    {t("ui.dueDate")} {formatDate(item.due, locale)}
                  </span>
                  {item.submitted ? (
                    <span className="inline-flex items-center gap-1">
                      <Icon name="upload" size={11} />
                      {formatDate(item.submitted, locale)}
                    </span>
                  ) : null}
                  {item.duration ? (
                    <span className="inline-flex items-center gap-1">
                      <Icon name="clock" size={11} />
                      {item.duration}
                    </span>
                  ) : null}
                </div>
              </div>

              {item.status === "graded" && item.score !== undefined ? (
                <div className="flex items-center gap-4 lg:shrink-0">
                  <div className="text-end">
                    <p className="numeric text-xl font-semibold text-foreground">{item.score}</p>
                    <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">/ 100</p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => setSelected(item)}>
                    {t("common.feedback")}
                  </Button>
                </div>
              ) : item.status === "pending" ? (
                <Button
                  size="sm"
                  className="lg:shrink-0"
                  onClick={() => {
                    setCourse(item.code);
                    setUploadOpen(true);
                  }}
                >
                  <Icon name="upload" size={13} />
                  {t("ui.uploadVideo")}
                </Button>
              ) : (
                <Button variant="secondary" size="sm" className="lg:shrink-0" onClick={() => setSelected(item)}>
                  <Icon name="play-circle" size={13} />
                  {t("common.viewDetails")}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        title={t("ui.uploadVideo")}
        description={t("page.student.videos.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setUploadOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={submit} disabled={!link.trim()}>
              <Icon name="upload" size={15} />
              {t("ui.submitWork")}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label={t("common.course")} htmlFor="video-course" required>
            <Select id="video-course" value={course} onChange={(event) => setCourse(event.target.value)}>
              {studentCourses.map((item) => (
                <option key={item.id} value={item.code}>
                  {item.code} · {item.title}
                </option>
              ))}
            </Select>
          </Field>
          <Field label={t("ui.videoLink")} htmlFor="video-link" required hint="Paste a share link from Google Drive, OneDrive, or YouTube.">
            <Input
              id="video-link"
              value={link}
              onChange={(event) => setLink(event.target.value)}
              placeholder="https://drive.google.com/…"
            />
          </Field>
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-muted/40 px-4 py-8 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-muted-foreground shadow-xs">
              <Icon name="upload" size={18} />
            </span>
            <p className="text-xs font-medium text-foreground">Or drop a video file here</p>
            <p className="text-[10px] text-muted-foreground">MP4 or MOV · up to 500 MB</p>
            <Button variant="secondary" size="sm" type="button" onClick={() => setLink("https://drive.google.com/file/d/demo-preview")}>
              {t("common.upload")}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.title ?? ""}
        description={selected ? `${selected.code} · ${selected.course}` : undefined}
        footer={
          <Button variant="secondary" onClick={() => setSelected(null)}>
            {t("common.close")}
          </Button>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#0b1420]">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm">
                <Icon name="play" size={22} />
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-2 text-[11px]">
              {[
                [t("common.status"), t(`common.${selected.status}`)],
                [t("ui.dueDate"), formatDate(selected.due, locale)],
                [t("common.duration"), selected.duration ?? "—"],
                [t("common.score"), selected.score !== undefined ? `${selected.score} / 100` : "—"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-border bg-surface-muted/50 px-3 py-2">
                  <dt className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
            {selected.feedback ? (
              <div className="rounded-lg border border-info/25 bg-info-soft p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-info">
                  {t("common.feedback")}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-foreground">{selected.feedback}</p>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
