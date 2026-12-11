"use client";

import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DonutChart, HBarList, LineChart } from "@/components/ui/charts";
import { Icon, type IconName } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import {
  adminCourses,
  adminDoctors,
  adminUsers,
  attendanceByDepartment,
  auditLog,
  departments,
  enrollmentTrend,
  roleDistribution,
  systemHealth,
} from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const auditIcon: Record<string, IconName> = {
  schedule: "calendar",
  content: "folder",
  system: "settings",
  user: "users",
  grade: "award",
};

export default function AdminDashboardPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const totalUsers = roleDistribution.reduce((sum, item) => sum + item.value, 0);
  const activeCourses = adminCourses.filter((course) => course.status === "active").length;
  const activeUsers = adminUsers.filter((user) => user.status === "active").length;
  const publishedSchedules = departments.length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("ui.overview")}`}
        title={t("page.admin.dashboard.title")}
        description={t("page.admin.dashboard.desc")}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => toast({ variant: "success", title: t("ui.published"), description: t("ui.publishSchedule") })}
            >
              <Icon name="calendar" size={15} />
              {t("ui.publishSchedule")}
            </Button>
            <ButtonLink href="/admin/users">
              <Icon name="user-plus" size={15} />
              {t("ui.addUser")}
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("ui.totalUsers")}
          value={totalUsers.toLocaleString("en-US")}
          icon="users"
          tone="primary"
          trend={{ value: "+4.2%", positive: true }}
          hint={t("ui.lastMonth")}
        />
        <StatCard
          label={t("ui.totalEnrollment")}
          value={enrollmentTrend.at(-1)?.value.toLocaleString("en-US") ?? "—"}
          icon="graduation-cap"
          tone="info"
          trend={{ value: "+7.7%", positive: true }}
          hint={t("ui.enrollmentTrend")}
        />
        <StatCard label={t("ui.activeCourses")} value={activeCourses} icon="library" tone="gold" hint={`${publishedSchedules} ${t("common.departments").toLowerCase()}`} />
        <StatCard label={t("ui.activeUsers")} value={activeUsers} icon="activity" tone="success" hint={`${adminDoctors.length} ${t("common.doctors").toLowerCase()}`} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.enrollmentTrend")}</CardTitle>
                <CardDescription>{t("ui.platformActivity")} · 2020–2026</CardDescription>
              </div>
              <Badge tone="success" dot>
                +7.7%
              </Badge>
            </CardHeader>
            <CardContent>
              <LineChart
                labels={enrollmentTrend.map((item) => item.label)}
                series={[{ name: t("ui.totalEnrollment"), values: enrollmentTrend.map((item) => item.value) }]}
                height={220}
              />
            </CardContent>
          </Card>

          <div className="grid gap-5 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{t("ui.attendanceByDepartment")}</CardTitle>
                  <CardDescription>{t("common.attendanceRate")}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <HBarList
                  items={attendanceByDepartment.map((item) => ({
                    label: item.label,
                    value: item.value,
                    hint: `${item.value}%`,
                    tone: item.value >= 88 ? "success" : item.value >= 82 ? "secondary" : "warning",
                  }))}
                  max={100}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>{t("ui.roleDistribution")}</CardTitle>
                  <CardDescription>{t("ui.totalUsers")} · {totalUsers.toLocaleString("en-US")}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <DonutChart
                  segments={roleDistribution.map((item, index) => ({
                    label: item.label,
                    value: item.value,
                    color: ["var(--secondary)", "var(--gold)", "var(--success)", "var(--info)"][index],
                  }))}
                  centerValue={totalUsers.toLocaleString("en-US")}
                  centerLabel={t("ui.totalUsers")}
                  size={140}
                />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.auditLog")}</CardTitle>
                <CardDescription>{t("ui.recentActivity")}</CardDescription>
              </div>
              <Badge tone="neutral">{auditLog.length}</Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {auditLog.map((entry) => (
                <div key={entry.id} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                    <Icon name={auditIcon[entry.type] ?? "activity"} size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] leading-snug text-foreground">
                      <span className="font-medium">{entry.actor}</span> · {entry.action}
                    </p>
                    <p className="truncate text-[10px] text-muted-foreground">{entry.target}</p>
                  </div>
                  <span className="shrink-0 text-[9px] text-muted-foreground">{entry.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.systemHealth")}</CardTitle>
                <CardDescription>{t("common.systemHealth")}</CardDescription>
              </div>
              <Badge tone="success" dot>
                {t("common.active")}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {systemHealth.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-foreground">{item.label}</span>
                    <span className="numeric text-muted-foreground">
                      {item.value}
                      {item.label === "API uptime" ? "%" : ""}
                    </span>
                  </div>
                  <Progress
                    value={item.label === "Average response" ? 82 : item.value}
                    size="sm"
                    tone={item.tone}
                  />
                  <p className="text-[9px] text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.departmentOverview")}</CardTitle>
                <CardDescription>{t("common.departments")} · {departments.length}</CardDescription>
              </div>
              <ButtonLink href="/admin/departments" variant="ghost" size="sm">
                {t("common.viewAll")}
              </ButtonLink>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {departments.slice(0, 5).map((department) => (
                <Link
                  key={department.id}
                  href="/admin/departments"
                  className="flex items-center gap-2.5 rounded-lg border border-transparent p-1 transition-colors hover:border-border hover:bg-surface-muted/50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[10px] font-semibold text-primary">
                    {department.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-foreground">{department.name}</p>
                    <p className="text-[9px] text-muted-foreground">
                      {department.students} {t("common.students").toLowerCase()} · {department.faculty} {t("common.doctors").toLowerCase()}
                    </p>
                  </div>
                  <Icon name="chevron-right" size={13} className="text-muted-foreground rtl:rotate-180" />
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-primary/20 bg-primary/[0.04] dark:border-secondary/25 dark:bg-secondary/[0.06]">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary dark:text-secondary">
                <Icon name="sparkles" size={14} />
                {t("common.term")} · Fall 2026
              </div>
              <p className="mt-2 text-[13px] font-semibold text-foreground">{t("ui.pendingApprovals")}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                12 items need your review before the registration window closes.
              </p>
              <div className="mt-4 flex gap-2">
                <ButtonLink href="/admin/users" size="sm">
                  {t("common.review")}
                </ButtonLink>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toast({ variant: "info", title: t("common.demo"), description: t("common.demoNote") })}
                >
                  {t("common.details")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
