"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart } from "@/components/ui/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { StatusBadge } from "@/components/portal/status-badge";
import { examResults, type ExamResultRow } from "@/lib/mock-data";

export default function ExamResultsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [exam, setExam] = useState("all");
  const [selected, setSelected] = useState<ExamResultRow | null>(null);

  const exams = useMemo(() => Array.from(new Set(examResults.map((row) => row.exam))), []);
  const filtered = useMemo(
    () => examResults.filter((row) => exam === "all" || row.exam === exam),
    [exam],
  );

  const average = filtered.reduce((sum, row) => sum + row.score, 0) / filtered.length;
  const passRate = Math.round(
    (filtered.filter((row) => row.score >= 60).length / filtered.length) * 100,
  );
  const highest = Math.max(...filtered.map((row) => row.score));
  const lowest = Math.min(...filtered.map((row) => row.score));
  const distribution = [
    { label: "90–100", value: filtered.filter((row) => row.score >= 90).length },
    { label: "80–89", value: filtered.filter((row) => row.score >= 80 && row.score < 90).length },
    { label: "70–79", value: filtered.filter((row) => row.score >= 70 && row.score < 80).length },
    { label: "60–69", value: filtered.filter((row) => row.score >= 60 && row.score < 70).length },
    { label: "< 60", value: filtered.filter((row) => row.score < 60).length },
  ];

  const columns: DataTableColumn<ExamResultRow>[] = [
    {
      key: "name",
      header: t("common.student"),
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-medium text-foreground">{row.name}</p>
            <p className="text-[9px] text-muted-foreground">{row.studentId}</p>
          </div>
        </div>
      ),
    },
    {
      key: "exam",
      header: t("common.exam"),
      render: (row) => <span className="text-[11px] text-muted-foreground">{row.exam}</span>,
    },
    {
      key: "score",
      header: t("common.score"),
      sortable: true,
      sortValue: (row) => row.score,
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="numeric w-10 text-[12px] font-semibold text-foreground">{row.score}</span>
          <Progress value={row.score} size="sm" tone={row.score >= 80 ? "success" : row.score >= 60 ? "warning" : "error"} className="w-14" />
        </div>
      ),
    },
    {
      key: "grade",
      header: t("common.grade"),
      align: "center",
      render: (row) => <Badge tone={row.score >= 90 ? "success" : row.score >= 80 ? "info" : row.score >= 70 ? "warning" : "error"}>{row.grade}</Badge>,
    },
    {
      key: "time",
      header: t("common.timeSpent"),
      align: "center",
      sortable: true,
      sortValue: (row) => Number(row.timeSpent.split(" ")[0]),
      render: (row) => <span className="text-[10px] text-muted-foreground">{row.timeSpent}</span>,
    },
    {
      key: "status",
      header: t("common.status"),
      align: "end",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${filtered.length} ${t("common.results").toLowerCase()}`}
        title={t("page.doctor.examResults.title")}
        description={t("page.doctor.examResults.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() => toast({ variant: "success", title: t("ui.exportCsv"), description: "exam-results.csv (demo)" })}
          >
            <Icon name="download" size={15} />
            {t("ui.exportCsv")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.average")} value={average.toFixed(1)} icon="award" tone="primary" />
        <StatCard label={t("common.passRate")} value={passRate} unit="%" icon="check-circle" tone="success" />
        <StatCard label={t("ui.highest")} value={highest} icon="trending-up" tone="gold" hint={`${t("ui.lowest")} ${lowest}`} />
        <StatCard label={t("common.submitted")} value={filtered.length} icon="clipboard-check" tone="info" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.gradeDistribution")}</CardTitle>
              <CardDescription>{t("common.performance")}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BarChart
              labels={distribution.map((item) => item.label)}
              values={distribution.map((item) => item.value)}
              height={200}
              colors={["var(--success)", "var(--secondary)", "var(--secondary)", "var(--warning)", "var(--error)"]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.overview")}</CardTitle>
              <CardDescription>{t("page.doctor.examResults.desc")}</CardDescription>
            </div>
            <Select value={exam} onChange={(event) => setExam(event.target.value)} className="w-44" aria-label={t("common.exam")}>
              <option value="all">{t("common.all")}</option>
              {exams.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </CardHeader>
          <CardContent className="space-y-2">
            {exams.map((item) => {
              const rows = examResults.filter((row) => row.exam === item);
              const avg = Math.round(rows.reduce((sum, row) => sum + row.score, 0) / rows.length);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setExam(item)}
                  className="flex w-full items-center gap-3 rounded-lg border border-border p-2.5 text-start transition-colors hover:bg-surface-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon name="clipboard-list" size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-foreground">{item}</p>
                    <p className="text-[9px] text-muted-foreground">{rows.length} {t("common.submitted").toLowerCase()}</p>
                  </div>
                  <div className="w-24">
                    <Progress value={avg} size="sm" tone="secondary" />
                  </div>
                  <span className="numeric w-8 text-end text-[11px] font-semibold text-foreground">{avg}</span>
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.name} ${row.studentId} ${row.exam}`}
        initialSort={{ key: "score", dir: "desc" }}
        onRowClick={(row) => setSelected(row)}
      />

      <Modal
        open={Boolean(selected)}
        onOpenChange={(next) => !next && setSelected(null)}
        title={selected?.name}
        description={selected ? `${selected.exam} · ${selected.submitted}` : undefined}
        footer={
          <Button variant="secondary" onClick={() => setSelected(null)}>
            {t("common.close")}
          </Button>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center justify-center">
              <div className="relative flex h-24 w-24 items-center justify-center">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--surface-3)" strokeWidth="8" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke={selected.score >= 60 ? "var(--success)" : "var(--error)"}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${(selected.score / selected.total) * 264} 264`}
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="numeric text-xl font-semibold text-foreground">{selected.score}</span>
                  <span className="text-[9px] text-muted-foreground">/ {selected.total}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: t("common.grade"), value: selected.grade },
                { label: t("common.status"), value: <StatusBadge status={selected.status} /> },
                { label: t("common.timeSpent"), value: selected.timeSpent },
                { label: t("common.student"), value: selected.studentId },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border p-3">
                  <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{item.label}</p>
                  <div className="mt-1 text-[12px] font-medium text-foreground">{item.value}</div>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                {t("common.performance")}
              </p>
              <div className="mt-2 space-y-2">
                {[
                  { label: t("ui.multipleChoice"), value: Math.min(100, selected.score + 2) },
                  { label: t("ui.shortAnswer"), value: Math.max(0, selected.score - 6) },
                  { label: t("ui.essay"), value: Math.max(0, selected.score - 10) },
                ].map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>{item.label}</span>
                      <span className="numeric">{item.value}%</span>
                    </div>
                    <Progress value={item.value} size="sm" tone="secondary" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
