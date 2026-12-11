"use client";

import { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { Modal } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { courseResults, studentProfile, type CourseResult } from "@/lib/mock-data";

function gradeTone(score: number) {
  if (score >= 90) return "success" as const;
  if (score >= 80) return "info" as const;
  if (score >= 70) return "warning" as const;
  return "error" as const;
}

export default function AcademicResultsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [selected, setSelected] = useState<CourseResult | null>(null);

  const average = courseResults.reduce((sum, item) => sum + item.total, 0) / courseResults.length;
  const best = [...courseResults].sort((a, b) => b.total - a.total)[0];

  const columns: DataTableColumn<CourseResult>[] = [
    {
      key: "course",
      header: t("common.course"),
      sortable: true,
      sortValue: (row) => row.title,
      render: (row) => (
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-foreground">{row.title}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            {row.code} · {row.instructor}
          </p>
        </div>
      ),
    },
    {
      key: "credits",
      header: t("common.credits"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.credits,
      render: (row) => <span className="numeric text-xs text-muted-foreground">{row.credits}</span>,
    },
    {
      key: "assessments",
      header: t("ui.assessments"),
      render: (row) => (
        <span className="text-[11px] text-muted-foreground">
          {row.components.length} ·{" "}
          {row.components.map((item) => `${item.weight}%`).join(" / ")}
        </span>
      ),
    },
    {
      key: "total",
      header: t("common.total"),
      sortable: true,
      sortValue: (row) => row.total,
      render: (row) => (
        <div className="flex min-w-[100px] items-center gap-2">
          <span className="numeric w-12 text-[13px] font-semibold text-foreground">
            {row.total}
            <span className="text-[10px] font-normal text-muted-foreground">/100</span>
          </span>
          <Progress value={row.total} tone={gradeTone(row.total)} size="sm" className="w-14" />
        </div>
      ),
    },
    {
      key: "grade",
      header: t("common.grade"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.total,
      render: (row) => <Badge tone={gradeTone(row.total)}>{row.letter}</Badge>,
    },
    {
      key: "points",
      header: t("common.points"),
      align: "center",
      render: (row) => <span className="numeric text-xs text-muted-foreground">{row.points.toFixed(1)}</span>,
    },
    {
      key: "actions",
      header: "",
      align: "end",
      render: (row) => (
        <Button variant="ghost" size="sm" onClick={() => setSelected(row)}>
          {t("common.details")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("ui.currentSemester")} · Fall 2026`}
        title={t("page.student.results.title")}
        description={t("page.student.results.desc")}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  variant: "success",
                  title: t("ui.exportCsv"),
                  description: "results_fall2026.csv (demo)",
                })
              }
            >
              <Icon name="download" size={15} />
              {t("ui.exportCsv")}
            </Button>
            <Button
              onClick={() =>
                toast({
                  variant: "success",
                  title: t("ui.downloadTranscript"),
                  description: "Official transcript prepared (demo).",
                })
              }
            >
              <Icon name="file-text" size={15} />
              {t("ui.downloadTranscript")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("ui.semesterGpa")}
          value={studentProfile.semesterGpa.toFixed(2)}
          unit="/ 4.00"
          icon="trending-up"
          tone="success"
          trend={{ value: "+0.06", positive: true }}
          hint={t("ui.lastMonth")}
        />
        <StatCard
          label={t("common.creditHours")}
          value={15}
          unit={t("ui.currentSemester")}
          icon="layers"
          tone="primary"
          hint="5 courses"
        />
        <StatCard
          label={t("common.average")}
          value={average.toFixed(1)}
          unit="/ 100"
          icon="bar-chart"
          tone="info"
          trend={{ value: "+3.2", positive: true }}
          hint="across 5 courses"
        />
        <StatCard
          label={t("common.high")}
          value={best.total}
          unit="/ 100"
          icon="award"
          tone="gold"
          hint={best.code}
        />
      </div>

      <DataTable
        data={courseResults}
        columns={columns}
        getRowKey={(row) => row.code}
        getSearchText={(row) => `${row.code} ${row.title} ${row.instructor}`}
        searchPlaceholder={t("common.searchPlaceholder")}
        caption={t("page.student.results.title")}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-card border border-border bg-surface p-5 shadow-card">
          <div className="flex items-center gap-2">
            <Icon name="info" size={16} className="text-muted-foreground" />
            <p className="text-sm font-semibold text-foreground">{t("ui.gradingScale")}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-3">
            {[
              ["A / A-", "90–100"],
              ["B+ / B / B-", "80–89"],
              ["C+ / C", "70–79"],
              ["D+ / D", "60–69"],
              ["F", "Below 60"],
            ].map(([letter, range]) => (
              <div key={letter} className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2">
                <p className="font-medium text-foreground">{letter}</p>
                <p className="numeric mt-0.5 text-[10px] text-muted-foreground">{range}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-card border border-border bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">{t("ui.creditSummary")}</p>
            <Badge tone="primary">{studentProfile.creditsEarned} / {studentProfile.creditsRequired}</Badge>
          </div>
          <div className="mt-4 space-y-3">
            <Progress
              label={t("common.creditsCompleted")}
              value={(studentProfile.creditsEarned / studentProfile.creditsRequired) * 100}
              showValue
              tone="primary"
            />
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{studentProfile.creditsRequired - studentProfile.creditsEarned} {t("common.creditsRemaining").toLowerCase()}</span>
              <span>{t("common.academicStanding")}: <span className="font-medium text-success">{t("common.goodStanding")}</span></span>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected ? `${selected.code} · ${selected.title}` : ""}
        description={
          selected
            ? `${selected.instructor} · ${selected.credits} ${t("common.credits").toLowerCase()}`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              {t("common.close")}
            </Button>
            <Button
              onClick={() => {
                toast({
                  variant: "success",
                  title: t("ui.downloaded"),
                  description: selected ? `${selected.code}-breakdown.pdf (demo)` : undefined,
                });
                setSelected(null);
              }}
            >
              <Icon name="download" size={15} />
              {t("common.download")}
            </Button>
          </>
        }
      >
        {selected ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-xl border border-border bg-surface-muted/50 px-4 py-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                  {t("common.total")}
                </p>
                <p className="numeric mt-1 text-2xl font-semibold text-foreground">
                  {selected.total}
                  <span className="text-xs font-normal text-muted-foreground"> / 100</span>
                </p>
              </div>
              <div className="text-end">
                <Badge tone={gradeTone(selected.total)}>{selected.letter}</Badge>
                <p className="mt-1.5 text-[10px] text-muted-foreground">
                  {selected.points.toFixed(1)} {t("common.gradePoints").toLowerCase()}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {selected.components.map((component) => (
                <div key={component.label}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-foreground">{component.label}</span>
                    <span className="numeric text-muted-foreground">
                      {component.score} / {component.max}
                      <span className="ms-2 text-[10px]">· {component.weight}%</span>
                    </span>
                  </div>
                  <Progress value={(component.score / component.max) * 100} tone={gradeTone((component.score / component.max) * 100)} size="md" />
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
