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
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Card className="relative overflow-hidden">
          <span
            className="absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-primary via-secondary to-gold"
            aria-hidden="true"
          />
          <CardContent className="p-0">
            <div className="border-b border-border px-6 py-5 sm:px-7">
              <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-strong">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                {t("topbar.term")} · {t("topbar.week")}
              </p>
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="font-display text-[28px] font-medium leading-tight tracking-tight text-foreground sm:text-[34px]">
                    {t("common.welcome")}, {firstName}.
                  </h1>
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
                    {t("page.student.dashboard.desc")}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-[10px] font-medium text-accent-strong">
                  <Icon name="award" size={12} />
                  {t("common.deansList")}
                </span>
              </div>
            </div>
            <div className="grid gap-5 px-6 py-5 sm:px-7 md:grid-cols-[minmax(0,1fr)_220px] md:items-end">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-border bg-surface-muted px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground">
                    {studentProfile.major}
                  </span>
                  <span className="rounded-md border border-border bg-surface-muted px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground">
                    {t("common.level")} {studentProfile.level}
                  </span>
                  <span className="rounded-md border border-border bg-surface-muted px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground">
                    {studentProfile.studentId}
                  </span>
                </div>
                <div className="mt-5 max-w-md">
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>{t("common.termProgress")}</span>
                    <span className="numeric font-medium text-foreground">{termProgress}%</span>
                  </div>
                  <Progress value={termProgress} tone="gold" size="sm" className="mt-1.5" />
                </div>
              </div>
              <div className="rounded-xl border border-border bg-surface-muted/50 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {t("common.thisSemester")}
                </p>
                <div className="mt-3 space-y-2 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{t("common.cgpa")}</span>
                    <span className="numeric font-semibold text-foreground">{studentProfile.cgpa.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{t("common.attendanceRate")}</span>
                    <span className="numeric font-semibold text-foreground">94%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{t("common.credits")}</span>
                    <span className="numeric font-semibold text-foreground">{studentProfile.creditsEarned}/{studentProfile.creditsRequired}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {t("common.upNext")}
              </p>
              <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[9px] font-medium text-muted-foreground">
                {t("common.today")}
              </span>
            </div>
            <p className="mt-4 text-lg font-semibold tracking-tight text-foreground">Machine Learning</p>
            <p className="mt-1 text-[11px] text-muted-foreground">CS 431 · {t("common.lecture")}</p>

            <div className="mt-5 space-y-3 text-[11px] text-muted-foreground">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                  <Icon name="clock" size={14} />
                </span>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.time")}</p>
                  <p className="text-foreground">Sun · 10:00-11:30</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                  <Icon name="map-pin" size={14} />
                </span>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.location")}</p>
                  <p className="text-foreground">Hall B-204</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                  <Icon name="user" size={14} />
                </span>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.instructor")}</p>
                  <p className="text-foreground">Dr. Ahmed Hassan</p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <Link
                href="/student/schedule"
                className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-muted text-[11px] font-medium text-foreground transition-colors hover:bg-surface-strong"
              >
                {t("common.viewSchedule")}
                <Icon name="arrow-right" size={13} className="rtl:rotate-180" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.cgpa")} value={studentProfile.cgpa.toFixed(2)} icon="award" tone="primary" trend={{ value: "+0.09", positive: true }} hint={t("common.thisSemester")} />
        <StatCard label={t("common.gpa")} value={studentProfile.semesterGpa.toFixed(2)} unit="/ 4.00" icon="trending-up" tone="success" trend={{ value: "+0.06", positive: true }} hint="Fall 2026" />
        <StatCard label={t("common.attendanceRate")} value={94} unit="%" icon="check-square" tone="info" trend={{ value: "+2%", positive: true }} hint={t("common.thisSemester")} />
        <StatCard
          label={t("common.creditsCompleted")}
          value={`${studentProfile.creditsEarned}`}
          unit={`/ ${studentProfile.creditsRequired}`}
          icon="graduation-cap"
          tone="gold"
          hint={`${studentProfile.creditsRequired - studentProfile.creditsEarned} ${t("common.creditsRemaining").toLowerCase()}`}
          footer={<Progress value={(studentProfile.creditsEarned / studentProfile.creditsRequired) * 100} tone="gold" size="sm" />}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card>
            <CardHeader className="items-center pb-2">
              <div>
                <CardTitle>{t("common.gpaTrend")}</CardTitle>
                <CardDescription>Semester GPA across the last seven terms.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="success" dot>+0.11</Badge>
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
                  },
                ]}
                height={240}
                yMax={4}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.courses")}</CardTitle>
                <CardDescription>Fall 2026 · 15 {t("common.creditHours").toLowerCase()}</CardDescription>
              </div>
              <ButtonLink href="/student/results" variant="ghost" size="sm">
                {t("common.viewAll")}
                <Icon name="arrow-right" size={13} className="rtl:rotate-180" />
              </ButtonLink>
            </CardHeader>
            <CardContent className="divide-y divide-border p-0">
              {studentCourses.map((course) => (
                <div key={course.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-[12px] font-semibold text-foreground">{course.title}</p>
                      <Badge tone={course.points >= 3.7 ? "success" : course.points >= 3 ? "info" : "warning"}>{course.grade}</Badge>
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {course.code} · {course.instructor} · {course.credits} {t("common.credits").toLowerCase()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 sm:w-44">
                    <Progress value={course.progress} tone={course.points >= 3.7 ? "success" : "secondary"} size="sm" className="flex-1" />
                    <span className="numeric w-8 text-end text-[10px] text-muted-foreground">{course.progress}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.attendanceByCourse")}</CardTitle>
                <CardDescription>Current semester rate per course.</CardDescription>
              </div>
              <ButtonLink href="/student/attendance" variant="ghost" size="sm">
                {t("common.viewAll")}
                <Icon name="arrow-right" size={13} className="rtl:rotate-180" />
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
                <div key={item.id} className="border-b border-border pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold text-foreground">{item.title}</p>
                    <span className="shrink-0 text-[9px] uppercase tracking-wide text-muted-foreground">{item.date}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-muted-foreground">{item.body}</p>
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
                <Link key={item.href} href={item.href} className="group flex flex-col gap-2 rounded-lg border border-border bg-surface-muted/40 p-3 transition-colors hover:border-border-strong hover:bg-surface-muted">
                  <span className="icon-tile flex h-8 w-8 items-center justify-center rounded-md bg-surface text-muted-foreground shadow-xs group-hover:text-primary">
                    <Icon name={item.icon} size={15} />
                  </span>
                  <span className="text-[11px] font-medium leading-snug text-foreground">{item.label}</span>
                </Link>
              ))}
            </CardContent>
            <div className="border-t border-border px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
                  <Icon name="download" size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-foreground">{t("nav.academicResults")}</p>
                  <p className="text-[10px] text-muted-foreground">PDF · updated Dec 9, 2026</p>
                </div>
                <Button variant="secondary" size="sm" onClick={() => toast({ variant: "success", title: t("common.download"), description: "Transcript request prepared (demo)." })}>
                  {t("common.download")}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
