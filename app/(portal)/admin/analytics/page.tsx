"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, DonutChart, HBarList, LineChart } from "@/components/ui/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import {
  adminCourses,
  attendanceByDepartment,
  enrollmentTrend,
  gradeDistribution,
  platformActivity,
  roleDistribution,
  systemHealth,
} from "@/lib/mock-data";

export default function AdminAnalyticsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const totalUsers = roleDistribution.reduce((sum, item) => sum + item.value, 0);
  const averageAttendance = Math.round(
    attendanceByDepartment.reduce((sum, item) => sum + item.value, 0) / attendanceByDepartment.length,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} Â· ${t("ui.analytics")}`}
        title={t("page.admin.analytics.title")}
        description={t("page.admin.analytics.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() => toast({ variant: "success", title: t("ui.exportReport"), description: "analytics-report.pdf (demo)" })}
          >
            <Icon name="download" size={15} />
            {t("ui.exportReport")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("ui.totalEnrollment")} value={enrollmentTrend.at(-1)?.value.toLocaleString("en-US") ?? "â€”"} icon="graduation-cap" tone="primary" trend={{ value: "+7.7%", positive: true }} hint={t("common.year")} />
        <StatCard label={t("common.attendanceRate")} value={averageAttendance} unit="%" icon="check-circle" tone="success" trend={{ value: "+1.2%", positive: true }} hint={t("ui.lastMonth")} />
        <StatCard label={t("ui.totalUsers")} value={totalUsers.toLocaleString("en-US")} icon="users" tone="info" trend={{ value: "+4.2%", positive: true }} hint={t("ui.lastMonth")} />
        <StatCard label={t("ui.activeCourses")} value={adminCourses.filter((course) => course.status === "active").length} icon="library" tone="gold" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("ui.enrollmentTrend")}</CardTitle>
              <CardDescription>2020â€“2026 Â· {t("ui.totalEnrollment")}</CardDescription>
            </div>
            <Badge tone="success" dot>
              +7.7%
            </Badge>
          </CardHeader>
          <CardContent>
            <LineChart
              labels={enrollmentTrend.map((item) => item.label)}
              series={[{ name: t("ui.totalEnrollment"), values: enrollmentTrend.map((item) => item.value) }]}
              height={250}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("ui.roleDistribution")}</CardTitle>
              <CardDescription>{t("ui.totalUsers")} Â· {totalUsers.toLocaleString("en-US")}</CardDescription>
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
              size={150}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("ui.platformActivity")}</CardTitle>
              <CardDescription>{t("common.thisWeek")} Â· {t("ui.activeUsers")}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BarChart
              labels={platformActivity.map((item) => item.label)}
              values={platformActivity.map((item) => item.value)}
              height={220}
              colors={platformActivity.map((_, index) => (index >= 4 ? "var(--gold)" : "var(--secondary)"))}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.gradeDistribution")}</CardTitle>
              <CardDescription>{t("common.results")} Â· Fall 2026</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BarChart
              labels={gradeDistribution.map((item) => item.label)}
              values={gradeDistribution.map((item) => item.value)}
              height={220}
              colors={gradeDistribution.map((item) =>
                ["A", "A-", "B+"].includes(item.label)
                  ? "var(--success)"
                  : ["B", "B-", "C+"].includes(item.label)
                    ? "var(--secondary)"
                    : "var(--warning)",
              )}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("ui.attendanceByDepartment")}</CardTitle>
              <CardDescription>{t("common.attendanceRate")} Â· {t("ui.currentSemester")}</CardDescription>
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
              <CardTitle>{t("ui.systemHealth")}</CardTitle>
              <CardDescription>{t("common.systemHealth")}</CardDescription>
            </div>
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
                <Progress value={item.label === "Average response" ? 82 : item.value} size="sm" tone={item.tone} />
                <p className="text-[9px] text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

