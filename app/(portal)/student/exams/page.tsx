"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/portal/status-badge";
import { examSchedule, type ExamEntry } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";

const finals = examSchedule.filter((entry) => entry.type === "final");

export default function ExamsPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();

  const firstExam = finals[0];
  const daysToFirst = Math.max(
    0,
    Math.ceil(
      (new Date(firstExam.date).getTime() - new Date("2026-12-12").getTime()) / 86_400_000,
    ),
  );

  const columns: DataTableColumn<ExamEntry>[] = [
    {
      key: "course",
      header: t("common.course"),
      sortable: true,
      sortValue: (row) => row.course,
      render: (row) => (
        <div>
          <p className="text-[13px] font-medium text-foreground">{row.course}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">{row.code}</p>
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
          <p className="text-xs font-medium text-foreground">{formatDate(row.date, locale)}</p>
          <p className="numeric mt-0.5 text-[10px] text-muted-foreground">{row.time}</p>
        </div>
      ),
    },
    {
      key: "duration",
      header: t("common.duration"),
      render: (row) => <span className="numeric text-xs text-muted-foreground">{row.duration}</span>,
    },
    {
      key: "hall",
      header: `${t("ui.hall")} / ${t("ui.seat")}`,
      render: (row) => (
        <div>
          <p className="text-xs text-foreground">{row.hall}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            {t("ui.seat")} {row.seat}
          </p>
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
      key: "actions",
      header: "",
      align: "end",
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            toast({
              variant: "info",
              title: row.code,
              description: `${row.hall} · ${t("ui.seat")} ${row.seat}`,
            })
          }
        >
          {t("common.details")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fall 2026 · Final examinations"
        title={t("page.student.exams.title")}
        description={t("page.student.exams.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                variant: "success",
                title: t("ui.exportCsv"),
                description: "final-exams-fall2026.pdf (demo)",
              })
            }
          >
            <Icon name="download" size={15} />
            {t("common.export")}
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="relative overflow-hidden rounded-card bg-sidebar p-6 text-white shadow-card">
          <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
              <Icon name="calendar-clock" size={13} />
              {t("common.next")} {t("common.finalExam").toLowerCase()}
            </div>
            <p className="mt-3 font-display text-[30px] font-medium leading-none tracking-tight text-white">
              {daysToFirst} <span className="text-base font-normal text-sidebar-muted">{t("common.days")}</span>
            </p>
            <p className="mt-2 text-sm font-medium text-white">{firstExam.course}</p>
            <p className="mt-1 text-[11px] text-sidebar-muted">
              {formatDate(firstExam.date, locale)} · {firstExam.time} · {firstExam.hall}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-sidebar-foreground">
                {t("ui.seat")} {firstExam.seat}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-sidebar-foreground">
                {firstExam.duration}
              </span>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.overview")}</CardTitle>
              <CardDescription>Five final exams · January 10–19, 2027</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: t("common.finalExam") + "s", value: "5" },
                { label: t("common.duration"), value: "10h" },
                { label: t("ui.hall") + "s", value: "5" },
                { label: t("common.status"), value: t("common.scheduled") },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border bg-surface-muted/50 p-3">
                  <p className="numeric text-base font-semibold text-foreground">{item.value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-info/25 bg-info-soft p-3">
              <Icon name="info" size={15} className="mt-0.5 shrink-0 text-info" />
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {t("ui.arriveNote")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <DataTable
        data={finals}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.code} ${row.course} ${row.hall}`}
        searchPlaceholder={t("common.searchPlaceholder")}
        initialSort={{ key: "date", dir: "asc" }}
        caption={t("page.student.exams.title")}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("ui.examChecklist")}</CardTitle>
              <CardDescription>{t("ui.examChecklistDesc")}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {[t("ui.idCard"), t("ui.calculator"), t("ui.pencilCase"), t("ui.waterBottle")].map((item) => (
              <label key={item} className="flex items-center gap-2.5 text-[11px] text-foreground">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-border text-primary focus:ring-ring"
                />
                {item}
              </label>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.help")}</CardTitle>
              <CardDescription>{t("ui.examOffice")}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-[11px]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                <Icon name="mail" size={14} />
              </span>
              <div>
                <p className="font-medium text-foreground">exams@smartuni.edu</p>
                <p className="text-[10px] text-muted-foreground">{t("ui.responseDay")}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                <Icon name="phone" size={14} />
              </span>
              <div>
                <p className="font-medium text-foreground">+20 2 1234 5678</p>
                <p className="text-[10px] text-muted-foreground">Sun–Thu · 09:00–15:00</p>
              </div>
            </div>
            <Badge tone="info">{t("common.demo")}</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
