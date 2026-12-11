"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DonutChart, HBarList } from "@/components/ui/charts";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { attendanceRecords, attendanceSummary, type AttendanceRecord } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";

export default function AttendancePage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [course, setCourse] = useState("all");

  const filtered = useMemo(
    () => (course === "all" ? attendanceRecords : attendanceRecords.filter((row) => row.code === course)),
    [course],
  );

  const presentTotal = attendanceSummary.reduce((sum, item) => sum + item.present, 0);
  const sessionTotal = attendanceSummary.reduce((sum, item) => sum + item.total, 0);
  const rate = Math.round((presentTotal / sessionTotal) * 100);
  const count = (status: AttendanceRecord["status"]) =>
    attendanceRecords.filter((row) => row.status === status).length;

  const columns: DataTableColumn<AttendanceRecord>[] = [
    {
      key: "course",
      header: t("common.course"),
      sortable: true,
      sortValue: (row) => row.course,
      render: (row) => (
        <div>
          <p className="text-[13px] font-medium text-foreground">{row.course}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">{row.code} · {row.room}</p>
        </div>
      ),
    },
    {
      key: "date",
      header: t("common.date"),
      sortable: true,
      sortValue: (row) => row.date,
      render: (row) => (
        <div>
          <p className="text-xs text-foreground">{formatDate(row.date, locale)}</p>
          <p className="numeric mt-0.5 text-[10px] text-muted-foreground">{row.time}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: t("common.status"),
      align: "center",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "room",
      header: t("common.location"),
      render: (row) => <span className="text-xs text-muted-foreground">{row.room}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fall 2026 · Attendance"
        title={t("page.student.attendance.title")}
        description={t("page.student.attendance.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                variant: "success",
                title: t("ui.exportCsv"),
                description: "attendance-fall2026.pdf (demo)",
              })
            }
          >
            <Icon name="download" size={15} />
            {t("common.export")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("common.attendance")}
          value={rate}
          unit="%"
          icon="check-square"
          tone="success"
          trend={{ value: "+2%", positive: true }}
          hint={t("common.thisSemester")}
        />
        <StatCard label={t("common.present")} value={presentTotal} unit={`/ ${sessionTotal}`} icon="check-circle" tone="primary" hint={t("ui.session") + "s"} />
        <StatCard label={t("common.absent")} value={sessionTotal - presentTotal} unit={t("ui.session") + "s"} icon="x-circle" tone="error" hint="Within policy limit" />
        <StatCard label={t("common.late")} value={count("late")} unit={t("ui.session") + "s"} icon="clock" tone="gold" hint="Arrival after 10 minutes" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.attendance")}</CardTitle>
              <CardDescription>Rate per course against the 85% requirement.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <HBarList
              items={attendanceSummary.map((item) => ({
                label: `${item.code} · ${item.course}`,
                value: item.rate,
                hint: `${item.present}/${item.total} · ${item.rate}%`,
                tone: item.rate >= 90 ? "success" : item.rate >= 85 ? "secondary" : "warning",
              }))}
              max={100}
            />
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-warning/25 bg-warning-soft p-3">
              <Icon name="info" size={15} className="mt-0.5 shrink-0 text-warning" />
              <p className="text-[10px] leading-relaxed text-muted-foreground">
                Students below 85% are placed on attendance probation and may be barred from the final
                exam. Excused absences require documentation within five days.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.overview")}</CardTitle>
              <CardDescription>Distribution across recorded sessions.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <DonutChart
              segments={[
                { label: t("common.present"), value: 67, color: "var(--success)" },
                { label: t("common.absent"), value: 3, color: "var(--error)" },
                { label: t("common.late"), value: 2, color: "var(--warning)" },
                { label: t("common.excused"), value: 1, color: "var(--info)" },
              ]}
              centerValue={`${rate}%`}
              centerLabel={t("common.attendance")}
              size={156}
            />
          </CardContent>
        </Card>
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.code} ${row.course} ${row.room}`}
        searchPlaceholder={t("common.searchPlaceholder")}
        initialSort={{ key: "date", dir: "desc" }}
        caption={t("page.student.attendance.title")}
        toolbar={
          <Select
            value={course}
            onChange={(event) => setCourse(event.target.value)}
            aria-label={t("common.course")}
            className="w-full sm:w-56"
          >
            <option value="all">{t("ui.allCourses")}</option>
            {attendanceSummary.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code}
              </option>
            ))}
          </Select>
        }
      />
    </div>
  );
}
