"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { studentCourses, weeklySchedule, type ScheduleDay } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const days: ScheduleDay[] = ["sunday", "monday", "tuesday", "wednesday", "thursday"];
const startHour = 9;
const endHour = 18;
const hourHeight = 64;

const typeStyles = {
  lecture: {
    card: "border-primary/20 bg-primary/[0.07] hover:border-primary/40",
    text: "text-primary",
  },
  section: {
    card: "border-info/25 bg-info-soft hover:border-info/45",
    text: "text-info",
  },
  lab: {
    card: "border-gold/30 bg-accent-soft hover:border-gold/50",
    text: "text-accent-strong",
  },
};

function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export default function SchedulePage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [week, setWeek] = useState(11);

  const totalHours = useMemo(
    () =>
      weeklySchedule.reduce((sum, entry) => sum + (toMinutes(entry.end) - toMinutes(entry.start)) / 60, 0),
    [],
  );

  const weekDates = useMemo(() => {
    const firstDay = new Date(Date.UTC(2026, 11, 6));
    firstDay.setUTCDate(firstDay.getUTCDate() + (week - 11) * 7);
    const formatter = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });

    return days.map((_, index) => {
      const date = new Date(firstDay);
      date.setUTCDate(firstDay.getUTCDate() + index);
      return formatter.format(date);
    });
  }, [locale, week]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("ui.weekOf")} · ${weekDates[0]} – ${weekDates[4]}`}
        title={t("page.student.schedule.title")}
        description={t("page.student.schedule.desc")}
        actions={
          <>
            <div className="flex items-center rounded-lg border border-border bg-surface shadow-xs">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setWeek((value) => Math.max(1, value - 1))}
                aria-label={t("common.previous")}
              >
                <Icon name="chevron-left" size={16} className="rtl:rotate-180" />
              </Button>
              <span className="min-w-[92px] px-1 text-center text-xs font-medium text-foreground">
                {t("common.week")} <span className="numeric">{week}</span>
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setWeek((value) => Math.min(16, value + 1))}
                aria-label={t("common.next")}
              >
                <Icon name="chevron-right" size={16} className="rtl:rotate-180" />
              </Button>
            </div>
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  variant: "success",
                  title: t("ui.exportCsv"),
                  description: `schedule-week-${week}.ics (demo)`,
                })
              }
            >
              <Icon name="download" size={15} />
              {t("common.export")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ScheduleStat label={t("common.courses")} value="5" icon="book-open" />
        <ScheduleStat label={t("common.lecture") + "s"} value="4" icon="presentation" />
        <ScheduleStat label={t("common.section") + "s / " + t("common.lab") + "s"} value="5" icon="users" />
        <ScheduleStat label={t("common.hours")} value={totalHours.toFixed(1)} icon="clock" />
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="items-center">
          <div>
            <CardTitle>Fall 2026 · {t("common.week")} {week}</CardTitle>
            <CardDescription>{t("page.student.schedule.desc")}</CardDescription>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            {(["lecture", "section", "lab"] as const).map((type) => (
              <span key={type} className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    type === "lecture" ? "bg-primary" : type === "section" ? "bg-info" : "bg-gold",
                  )}
                />
                {t(`common.${type}`)}
              </span>
            ))}
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <div className="max-h-[640px] overflow-auto" role="region" aria-label={t("page.student.schedule.title")}>
            <div className="min-w-[880px]">
              <div className="sticky top-0 z-20 grid grid-cols-[56px_repeat(5,minmax(0,1fr))] border-y border-border bg-surface">
                <div className="sticky start-0 z-30 bg-surface px-2 py-2.5" />
                {days.map((day, index) => (
                  <div
                    key={day}
                    className={cn(
                      "border-s border-border px-3 py-2 text-center",
                      day === "sunday" && "bg-primary/[0.04]",
                    )}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-foreground">
                      {t(`common.${day}`)}
                    </p>
                    <p className="mt-0.5 text-[9px] font-medium text-muted-foreground">
                      {weekDates[index]}
                    </p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-[56px_repeat(5,minmax(0,1fr))]">
                <div
                  className="sticky start-0 z-10 bg-surface"
                  style={{ height: (endHour - startHour) * hourHeight }}
                >
                  {Array.from({ length: endHour - startHour + 1 }, (_, index) => (
                    <div
                      key={index}
                      className={cn(
                        "absolute end-2 text-[9px] tabular-nums text-muted-foreground",
                        index === 0 ? "top-1" : index === endHour - startHour ? "bottom-1" : "-translate-y-1/2",
                      )}
                      style={index > 0 && index < endHour - startHour ? { top: index * hourHeight } : undefined}
                    >
                      {String(startHour + index).padStart(2, "0")}:00
                    </div>
                  ))}
                </div>
                {days.map((day) => (
                  <div
                    key={day}
                    className="relative border-s border-border bg-surface"
                    style={{ height: (endHour - startHour) * hourHeight }}
                  >
                    {Array.from({ length: (endHour - startHour) * 2 + 1 }, (_, index) => (
                      <div
                        key={index}
                        className={cn(
                          "absolute inset-x-0 border-t",
                          index % 2 === 0 ? "border-border/70" : "border-border/35",
                        )}
                        style={{ top: index * (hourHeight / 2) }}
                      />
                    ))}
                    {weeklySchedule
                      .filter((entry) => entry.day === day)
                      .map((entry) => {
                        const start = ((toMinutes(entry.start) - startHour * 60) / 60) * hourHeight;
                        const duration = ((toMinutes(entry.end) - toMinutes(entry.start)) / 60) * hourHeight;
                        const style = typeStyles[entry.type];
                        return (
                          <button
                            key={entry.id}
                            type="button"
                            className={cn(
                              "absolute inset-x-1.5 overflow-hidden rounded-md border px-2 py-1.5 text-start shadow-xs transition-[border-color,background-color,transform] hover:-translate-y-px focus-visible:z-10",
                              style.card,
                            )}
                            style={{ top: start + 2, height: duration - 4 }}
                            onClick={() =>
                              toast({
                                variant: "info",
                                title: `${entry.code} · ${entry.course}`,
                                description: `${t(`common.${entry.day}`)} · ${entry.start}–${entry.end} · ${entry.room}`,
                              })
                            }
                            aria-label={`${entry.course}, ${entry.code}, ${entry.start}–${entry.end}, ${entry.room}, ${entry.instructor}`}
                          >
                            <p className={cn("truncate text-[10px] font-semibold", style.text)}>
                              {entry.code}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] font-medium leading-tight text-foreground">
                              {entry.course}
                            </p>
                            <p className="numeric mt-1 text-[9px] text-muted-foreground">
                              {entry.start}–{entry.end}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 truncate text-[9px] text-muted-foreground">
                              <Icon name="map-pin" size={9} className="shrink-0" />
                              {entry.room}
                            </p>
                          </button>
                        );
                      })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.courses")}</CardTitle>
              <CardDescription>{t("ui.currentSemester")} · Fall 2026</CardDescription>
            </div>
            <Badge tone="neutral">{studentCourses.length}</Badge>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {studentCourses.map((course) => (
              <div
                key={course.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-border bg-surface-muted/40 p-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-foreground">
                    {course.code} · {course.title}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Icon name="clock" size={11} />
                      {course.schedule}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Icon name="map-pin" size={11} />
                      {course.room}
                    </span>
                  </div>
                </div>
                <Badge tone="neutral" className="shrink-0">
                  {course.credits} {t("common.credits").toLowerCase()}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.lecture")}s & Sections</CardTitle>
              <CardDescription>Weekly sessions by type.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {weeklySchedule.map((entry) => (
              <div key={entry.id} className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                    entry.type === "lecture"
                      ? "bg-primary/10 text-primary"
                      : entry.type === "section"
                        ? "bg-info-soft text-info"
                        : "bg-accent-soft text-accent-strong",
                  )}
                >
                  <Icon name={entry.type === "lab" ? "flask" : entry.type === "section" ? "users" : "presentation"} size={14} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-foreground">
                    {entry.course} · {entry.code}
                  </p>
                  <p className="truncate text-[10px] text-muted-foreground">
                    {t(`common.${entry.day}`)} · {entry.start}–{entry.end} · {entry.instructor}
                  </p>
                </div>
                <Badge tone="neutral" className="shrink-0">
                  {t(`common.${entry.type}`)}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ScheduleStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: "book-open" | "presentation" | "users" | "clock";
}) {
  return (
    <div className="flex items-center gap-3 rounded-card border border-border bg-surface p-4 shadow-card">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/8 text-primary">
        <Icon name={icon} size={16} />
      </span>
      <div>
        <p className="numeric text-lg font-semibold leading-none text-foreground">{value}</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
