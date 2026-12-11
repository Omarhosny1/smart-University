"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Drawer } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { studentLectures, type StudentLecture } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

const filters = ["all", "lecture", "section", "lab"] as const;

const typeIcon = {
  lecture: "presentation",
  section: "users",
  lab: "flask",
} as const;

export default function LecturesPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [selected, setSelected] = useState<StudentLecture | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? studentLectures : studentLectures.filter((item) => item.type === filter)),
    [filter],
  );

  const resources = selected
    ? [
        { name: `${selected.code}-week-${selected.week}-slides.pdf`, type: "slides", size: "2.4 MB", icon: "file-text" as const },
        { name: `${selected.code}-week-${selected.week}-recording.mp4`, type: "recording", size: "184 MB", icon: "play-circle" as const },
        { name: `${selected.code}-week-${selected.week}-reading.pdf`, type: "reading", size: "1.1 MB", icon: "book-open" as const },
        { name: `${selected.code}-week-${selected.week}-transcript.vtt`, type: "transcript", size: "48 KB", icon: "file" as const },
      ].slice(0, Math.max(2, Math.min(4, selected.resources)))
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fall 2026 · Week 11"
        title={t("page.student.lectures.title")}
        description={t("page.student.lectures.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                variant: "success",
                title: t("ui.downloadAll"),
                description: "lectures-fall2026.zip (demo)",
              })
            }
          >
            <Icon name="download" size={15} />
            {t("ui.downloadAll")}
          </Button>
        }
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label={t("common.filter")}>
        {filters.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "border-primary bg-primary text-white dark:border-secondary dark:bg-secondary dark:text-[#0b1420]"
                  : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
              aria-pressed={active}
            >
              {item === "all" ? t("common.all") : t(`common.${item}`)}
              <span className="numeric ms-1.5 text-[10px] opacity-70">
                {item === "all"
                  ? studentLectures.length
                  : studentLectures.filter((entry) => entry.type === item).length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((lecture) => (
          <Card
            key={lecture.id}
            className="group cursor-pointer transition-[border-color,box-shadow] hover:border-border-strong hover:shadow-pop"
            onClick={() => setSelected(lecture)}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    lecture.type === "lecture"
                      ? "bg-primary/8 text-primary dark:bg-secondary/12 dark:text-secondary"
                      : lecture.type === "section"
                        ? "bg-info-soft text-info"
                        : "bg-accent-soft text-accent-strong",
                  )}
                >
                  <Icon name={typeIcon[lecture.type]} size={17} />
                </span>
                <Badge tone="neutral">
                  {t("common.week")} {lecture.week}
                </Badge>
              </div>
              <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                {lecture.code} · {t(`common.${lecture.type}`)}
              </p>
              <p className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug text-foreground">
                {lecture.title}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">{lecture.course}</p>
              <div className="mt-3.5 flex items-center justify-between border-t border-border pt-3 text-[10px] text-muted-foreground">
                <span>{formatDate(lecture.date, locale)}</span>
                <span className="inline-flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1">
                    <Icon name="clock" size={11} />
                    {lecture.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Icon name="folder" size={11} />
                    {lecture.resources}
                  </span>
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("common.thisSemester")}</CardTitle>
            <CardDescription>Recordings and material are available until the end of the term.</CardDescription>
          </div>
          <Badge tone="info">{studentLectures.length} {t("common.lecture")}s</Badge>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: t("ui.resources"), value: studentLectures.reduce((sum, item) => sum + item.resources, 0) },
            { label: t("common.lecture") + "s", value: studentLectures.filter((item) => item.type === "lecture").length },
            { label: t("common.section") + "s", value: studentLectures.filter((item) => item.type === "section").length },
            { label: t("common.lab") + "s", value: studentLectures.filter((item) => item.type === "lab").length },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-border bg-surface-muted/40 p-3">
              <p className="numeric text-lg font-semibold text-foreground">{item.value}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Drawer
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.title ?? ""}
        description={selected ? `${selected.code} · ${selected.course} · ${t("common.week")} ${selected.week}` : undefined}
        footer={
          <Button
            className="w-full"
            onClick={() => {
              toast({ variant: "success", title: t("ui.downloadAll"), description: "Lecture package prepared (demo)." });
              setSelected(null);
            }}
          >
            <Icon name="download" size={15} />
            {t("ui.downloadAll")}
          </Button>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-muted/50 p-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-muted-foreground shadow-xs">
                <Icon name={typeIcon[selected.type]} size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium text-foreground">{selected.course}</p>
                <p className="text-[10px] text-muted-foreground">
                  {formatDate(selected.date, locale)} · {selected.duration}
                </p>
              </div>
              <Badge tone="neutral">{t(`common.${selected.type}`)}</Badge>
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {t("ui.resources")}
              </p>
              <div className="space-y-2">
                {resources.map((resource) => (
                  <div key={resource.name} className="flex items-center gap-3 rounded-lg border border-border p-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                      <Icon name={resource.icon} size={14} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-foreground">{resource.name}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {t(`ui.${resource.type}`)} · {resource.size}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={t("common.download")}
                      onClick={() =>
                        toast({
                          variant: "success",
                          title: t("ui.downloaded"),
                          description: resource.name,
                        })
                      }
                    >
                      <Icon name="download" size={14} />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
