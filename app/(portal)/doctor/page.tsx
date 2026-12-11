"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { BarChart } from "@/components/ui/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import {
  doctorAttendanceSessions,
  doctorCourses,
  doctorSections,
  doctorStudents,
  studentVideoReviews,
} from "@/lib/mock-data";
import { roleProfiles } from "@/lib/nav";
import { formatDate } from "@/lib/format";

export default function DoctorDashboardPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();

  const totalStudents = doctorCourses.reduce((sum, course) => sum + course.enrolled, 0);
  const averageAttendance = Math.round(
    doctorCourses.reduce((sum, course) => sum + course.attendance, 0) / doctorCourses.length,
  );
  const atRisk = doctorStudents.filter((student) => student.status !== "active");
  const pendingReviews = studentVideoReviews.filter((review) => review.status === "pending");
  const live = doctorAttendanceSessions.find((session) => session.status === "live");
  const todaySections = doctorSections.filter((section) => section.day === "Tuesday");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("topbar.week")}`}
        title={t("page.doctor.dashboard.title")}
        description={t("page.doctor.dashboard.desc")}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  variant: "success",
                  title: t("ui.createAssignment"),
                  description: "Assignment draft created (demo).",
                })
              }
            >
              <Icon name="plus" size={15} />
              {t("common.create")}
            </Button>
            <ButtonLink href="/doctor/attendance">
              <Icon name="check-square" size={15} />
              {t("ui.recordAttendance")}
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("nav.myCourses")}
          value={doctorCourses.length}
          icon="graduation-cap"
          tone="primary"
          hint={t("ui.currentSemester")}
        />
        <StatCard
          label={t("common.students")}
          value={totalStudents}
          icon="users"
          tone="info"
          trend={{ value: "+8", positive: true }}
          hint={t("ui.lastMonth")}
        />
        <StatCard
          label={t("common.attendance")}
          value={averageAttendance}
          unit="%"
          icon="check-circle"
          tone="success"
          trend={{ value: "+1.4%", positive: true }}
          hint={t("ui.lastMonth")}
        />
        <StatCard
          label={t("ui.pendingReview")}
          value={pendingReviews.length}
          icon="video"
          tone="gold"
          hint={t("nav.videoAssignments")}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          {live ? (
            <div className="relative overflow-hidden rounded-card border border-success/30 bg-gradient-to-br from-[#0f3d33] via-[#10453a] to-[#0a2c26] p-5 text-white shadow-card">
              <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7ee2c4]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7ee2c4] opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7ee2c4]" />
                    </span>
                    {t("common.live")} · {t("ui.session")}
                  </div>
                  <p className="mt-2 text-[15px] font-semibold text-white">
                    {live.code} · {live.course}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/60">
                    {formatDate(live.date, locale)} · {live.time} · {live.room}
                  </p>
                </div>
                <div className="flex gap-2">
                  <ButtonLink
                    href="/doctor/qr"
                    className="border border-white/15 bg-white/10 text-white hover:bg-white/15"
                  >
                    <Icon name="qr-code" size={15} />
                    {t("nav.qrAttendance")}
                  </ButtonLink>
                  <ButtonLink
                    href="/doctor/attendance"
                    variant="secondary"
                    className="bg-white text-[#0f3d33] hover:bg-white/90"
                  >
                    {t("common.manage")}
                  </ButtonLink>
                </div>
              </div>
            </div>
          ) : null}

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.courses")}</CardTitle>
                <CardDescription>{t("page.doctor.courses.desc")}</CardDescription>
              </div>
              <ButtonLink href="/doctor/courses" variant="ghost" size="sm">
                {t("common.viewAll")}
              </ButtonLink>
            </CardHeader>
            <CardContent className="space-y-3">
              {doctorCourses.map((course) => (
                <div key={course.id} className="rounded-lg border border-border p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-foreground">
                        {course.code} · {course.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">
                        {course.sections} {t("common.sections").toLowerCase()} · {course.lectures}{" "}
                        {t("common.lectures").toLowerCase()} · {course.room}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge tone={course.attendance >= 92 ? "success" : "info"}>
                        {course.attendance}% {t("common.attendance").toLowerCase()}
                      </Badge>
                      <Badge tone="neutral">{course.average.toFixed(1)}</Badge>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <Progress value={(course.enrolled / course.capacity) * 100} tone="secondary" size="sm" className="flex-1" />
                    <span className="numeric text-[9px] text-muted-foreground">
                      {course.enrolled} / {course.capacity}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.overview")}</CardTitle>
                <CardDescription>Average score per course this semester.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <BarChart
                labels={doctorCourses.map((course) => course.code)}
                values={doctorCourses.map((course) => course.average)}
                height={190}
                suffix="%"
                colors={doctorCourses.map((_, index) =>
                  index === 0 ? "var(--gold)" : "var(--secondary)",
                )}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.today")}</CardTitle>
                <CardDescription>{formatDate("2026-12-12", locale)} · {todaySections.length} sessions</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {todaySections.map((section) => (
                <div key={section.id} className="flex items-center gap-3 rounded-lg border border-border p-2.5">
                  <div className="flex w-14 shrink-0 flex-col items-center rounded-md bg-surface-muted/70 py-1.5">
                    <span className="numeric text-[10px] font-semibold text-foreground">
                      {section.time.split("–")[0]}
                    </span>
                    <span className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">
                      {section.time.split("–")[1]}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-foreground">
                      {section.code} · {section.name}
                    </p>
                    <p className="truncate text-[10px] text-muted-foreground">
                      {section.room} · {section.students} {t("common.students").toLowerCase()}
                    </p>
                  </div>
                  <Badge tone="neutral">{section.attendance}%</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.attention")}</CardTitle>
                <CardDescription>Students below the attendance threshold.</CardDescription>
              </div>
              <Badge tone="warning">{atRisk.length}</Badge>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {atRisk.map((student) => (
                <div key={student.id} className="flex items-center gap-2.5">
                  <Avatar name={student.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-foreground">{student.name}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {student.course} · {student.attendance}% {t("common.attendance").toLowerCase()}
                    </p>
                  </div>
                  <StatusBadge status={student.status} />
                </div>
              ))}
              <ButtonLink href="/doctor/courses" variant="ghost" size="sm" className="w-full">
                {t("common.viewAll")}
              </ButtonLink>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("nav.videoAssignments")}</CardTitle>
                <CardDescription>{pendingReviews.length} {t("ui.pendingReview").toLowerCase()}</CardDescription>
              </div>
              <ButtonLink href="/doctor/video-assignments" variant="ghost" size="sm">
                {t("common.review")}
              </ButtonLink>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {pendingReviews.map((review) => (
                <div key={review.id} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent-soft text-accent-strong">
                    <Icon name="video" size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-foreground">{review.student}</p>
                    <p className="truncate text-[10px] text-muted-foreground">
                      {review.assignment} · {review.duration}
                    </p>
                  </div>
                  <span className="text-[10px] text-muted-foreground">{review.submitted}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
