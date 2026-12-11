"use client";

import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HBarList, LineChart } from "@/components/ui/charts";
import { Icon } from "@/components/ui/icon";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import {
  announcements,
  attendanceSummary,
  gpaHistory,
  studentCourses,
  studentProfile,
} from "@/lib/mock-data";

export default function StudentDashboardPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firstName = "Omar";
  const termProgress = 72;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-card border border-white/5 bg-sidebar text-white shadow-card">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div
          className="absolute -end-20 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-6 p-6 sm:p-7 lg:grid-cols-[minmax(0,1fr)_286px] lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              {t("topbar.term")} · {t("topbar.week")}
            </div>
            <h1 className="mt-2 font-display text-[26px] font-medium leading-tight tracking-tight text-white sm:text-[32px]">
              {t("common.welcome")}, {firstName}.
            </h1>
            <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-sidebar-muted sm:text-[13px]">
              You are on track this semester with a 3.72 GPA. Three assessments are due in the next ten
              days.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[10px] font-medium text-gold">
                <Icon name="award" size={12} />
                {t("common.deansList")}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-sidebar-foreground/85">
                {studentProfile.major} · {t("common.level")} {studentProfile.level}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-sidebar-foreground/85">
                {studentProfile.studentId}
              </span>
            </div>
            <div className="mt-5 max-w-sm">
              <div className="flex items-center justify-between text-[10px] text-sidebar-muted">
                <span>{t("common.termProgress")}</span>
                <span className="numeric font-medium text-sidebar-foreground">{termProgress}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#c79a43] to-[#f0c977]"
                  style={{ width: `${termProgress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-sidebar-muted">
                {t("common.upNext")}
              </p>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-medium text-sidebar-foreground">
                {t("common.today")}
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold text-white">Machine Learning</p>
            <p className="mt-0.5 text-[11px] text-sidebar-muted">CS 431 · {t("common.lecture")}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] text-sidebar-muted">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="clock" size={12} />
                Sun · 10:00–11:30
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="map-pin" size={12} />
                Hall B-204
              </span>
            </div>
            <Link
              href="/student/schedule"
              className="mt-3 flex h-9 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/10 text-[11px] font-medium text-white transition-colors hover:bg-white/15"
            >
              {t("common.viewSchedule")}
              <Icon name="arrow-right" size={13} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("common.cgpa")}
          value={studentProfile.cgpa.toFixed(2)}
          icon="award"
          tone="primary"
          trend={{ value: "+0.09", positive: true }}
          hint={t("common.thisSemester")}
        />
        <StatCard
          label={t("common.gpa")}
          value={studentProfile.semesterGpa.toFixed(2)}
          unit="/ 4.00"
          icon="trending-up"
          tone="success"
          trend={{ value: "+0.06", positive: true }}
          hint="Fall 2026"
        />
        <StatCard
          label={t("common.attendanceRate")}
          value={94}
          unit="%"
          icon="check-square"
          tone="info"
          trend={{ value: "+2%", positive: true }}
          hint={t("common.thisSemester")}
        />
        <StatCard
          label={t("common.creditsCompleted")}
          value={`${studentProfile.creditsEarned}`}
          unit={`/ ${studentProfile.creditsRequired}`}
          icon="graduation-cap"
          tone="gold"
          hint={`${studentProfile.creditsRequired - studentProfile.creditsEarned} ${t("common.creditsRemaining").toLowerCase()}`}
          footer={
            <Progress
              value={(studentProfile.creditsEarned / studentProfile.creditsRequired) * 100}
              tone="gold"
              size="sm"
            />
          }
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card>
            <CardHeader className="items-center pb-2">
              <div>
                <CardTitle>{t("common.gpaTrend")}</CardTitle>
                <CardDescription>Semester GPA across the last seven terms.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="success" dot>
                  +0.11
                </Badge>
                <Badge tone="neutral">3.72</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <LineChart
                labels={gpaHistory.map((item) => item.term.replace("20", "'"))}
                series={[
                  {
                    name: t("common.gpa"),
                    values: gpaHistory.map((item) => item.gpa),
                    color: "var(--secondary)",
                  },
                ]}
                height={206}
                yMax={4}
              />
            </CardContent>
          </Card>

          <div className="grid gap-5 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{t("common.attendanceByCourse")}</CardTitle>
                  <CardDescription>Current semester rate per course.</CardDescription>
                </div>
                <ButtonLink href="/student/attendance" variant="ghost" size="sm">
                  {t("common.viewAll")}
                </ButtonLink>
              </CardHeader>
              <CardContent>
                <HBarList
                  items={attendanceSummary.map((item) => ({
                    label: `${item.code} · ${item.course}`,
                    value: item.rate,
                    hint: `${item.rate}%`,
                    tone: item.rate >= 90 ? "secondary" : item.rate >= 85 ? "primary" : "warning",
                  }))}
                  max={100}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{t("common.announcements")}</CardTitle>
                  <CardDescription>University and faculty updates.</CardDescription>
                </div>
                <Icon name="megaphone" size={17} className="text-muted-foreground" />
              </CardHeader>
              <CardContent className="space-y-3">
                {announcements.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-border bg-surface-muted/40 p-3 transition-colors hover:border-border-strong"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold text-foreground">{item.title}</p>
                      <span className="shrink-0 text-[9px] uppercase tracking-wide text-muted-foreground">
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.courses")}</CardTitle>
                <CardDescription>Fall 2026 · 15 {t("common.creditHours").toLowerCase()}</CardDescription>
              </div>
              <ButtonLink href="/student/results" variant="ghost" size="sm">
                {t("common.viewAll")}
              </ButtonLink>
            </CardHeader>
            <CardContent className="space-y-3">
              {studentCourses.map((course) => (
                <div key={course.id} className="rounded-lg border border-border p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-foreground">
                        {course.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">
                        {course.code} · {course.credits} {t("common.credits").toLowerCase()}
                      </p>
                    </div>
                    <Badge
                      tone={
                        course.points >= 3.7 ? "success" : course.points >= 3 ? "info" : "warning"
                      }
                    >
                      {course.grade}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Progress
                      value={course.progress}
                      tone={course.points >= 3.7 ? "success" : "secondary"}
                      size="sm"
                      className="flex-1"
                    />
                    <span className="numeric text-[9px] text-muted-foreground">{course.progress}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("common.quickActions")}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              {[
                { href: "/student/results", label: t("nav.academicResults"), icon: "award" as const },
                { href: "/student/library", label: t("nav.books"), icon: "book-open" as const },
                { href: "/student/schedule", label: t("nav.weeklySchedule"), icon: "calendar" as const },
                { href: "/student/videos", label: t("nav.videoSubmissions"), icon: "video" as const },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col gap-2 rounded-lg border border-border bg-surface-muted/40 p-3 transition-colors hover:border-border-strong hover:bg-surface-muted"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface text-muted-foreground shadow-xs">
                    <Icon name={item.icon} size={15} />
                  </span>
                  <span className="text-[11px] font-medium leading-snug text-foreground">
                    {item.label}
                  </span>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
                <Icon name="download" size={16} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold text-foreground">
                  {t("nav.academicResults")}
                </p>
                <p className="text-[10px] text-muted-foreground">PDF · updated Dec 9, 2026</p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast({
                    variant: "success",
                    title: t("common.download"),
                    description: "Transcript request prepared (demo).",
                  })
                }
              >
                {t("common.download")}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
