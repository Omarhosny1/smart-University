"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, DonutChart, LineChart } from "@/components/ui/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress, ProgressRing } from "@/components/ui/progress";
import { courseResults, gpaHistory, studentProfile } from "@/lib/mock-data";

export default function GpaPage() {
  const { t } = useLocale();

  const gradeCounts = [
    {
      label: "A / A-",
      value: courseResults.filter((row) => row.letter.startsWith("A")).length,
      color: "var(--success)",
    },
    {
      label: "B+ / B / B-",
      value: courseResults.filter((row) => row.letter.startsWith("B")).length,
      color: "var(--secondary)",
    },
    {
      label: "C+ / C",
      value: courseResults.filter((row) => row.letter.startsWith("C")).length,
      color: "var(--warning)",
    },
  ];

  const standingFor = (gpa: number) => {
    if (gpa >= 3.6) return { label: t("ui.excellent"), tone: "success" as const };
    if (gpa >= 3.2) return { label: t("ui.veryGood"), tone: "info" as const };
    if (gpa >= 2.8) return { label: t("ui.good"), tone: "primary" as const };
    return { label: t("ui.satisfactory"), tone: "warning" as const };
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t("ui.academicYear") + " 2026 / 2027"}
        title={t("page.student.gpa.title")}
        description={t("page.student.gpa.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() => window.print()}
          >
            <Icon name="download" size={15} />
            {t("ui.downloadTranscript")}
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:row-span-2">
          <CardHeader>
            <div>
              <CardTitle>{t("common.cgpa")}</CardTitle>
              <CardDescription>{t("ui.currentSemester")} · {studentProfile.creditsEarned} / {studentProfile.creditsRequired} {t("common.credits").toLowerCase()}</CardDescription>
            </div>
            <Icon name="award" size={18} className="text-accent-strong" />
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 pb-6">
            <ProgressRing
              value={(studentProfile.cgpa / 4) * 100}
              label={studentProfile.cgpa.toFixed(2)}
              sublabel="/ 4.00"
              tone="success"
              size={146}
            />
            <div className="w-full space-y-3">
              <Progress
                label={`${t("ui.semesterGpa")} · ${studentProfile.semesterGpa.toFixed(2)}`}
                value={(studentProfile.semesterGpa / 4) * 100}
                tone="secondary"
                size="sm"
                showValue
              />
              <Progress
                label={`${t("common.creditsCompleted")} · ${studentProfile.creditsEarned}`}
                value={(studentProfile.creditsEarned / studentProfile.creditsRequired) * 100}
                tone="gold"
                size="sm"
                showValue
              />
            </div>
            <div className="grid w-full grid-cols-2 gap-2">
              <div className="rounded-lg border border-border bg-surface-muted/50 p-3">
                <p className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{t("ui.classRank")}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">{studentProfile.rank}</p>
              </div>
              <div className="rounded-lg border border-border bg-surface-muted/50 p-3">
                <p className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.status")}</p>
                <p className="mt-1 text-sm font-semibold text-success">{studentProfile.standing}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>GPA {t("common.trend")}</CardTitle>
              <CardDescription>{t("page.student.gpa.desc")}</CardDescription>
            </div>
            <Badge tone="success" dot>+0.51 {t("ui.lastMonth")}</Badge>
          </CardHeader>
          <CardContent>
            <LineChart
              labels={gpaHistory.map((item) => item.term.replace("20", "'"))}
              series={[{ name: "GPA", values: gpaHistory.map((item) => item.gpa), color: "var(--secondary)" }]}
              height={200}
              yMax={4}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>{t("common.credits")}</CardTitle>
              <CardDescription>Registered credit hours per term.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <BarChart
              labels={gpaHistory.map((item) => item.term.replace("20", "'"))}
              values={gpaHistory.map((item) => item.credits)}
              height={180}
              colors={gpaHistory.map((item) => (item.term === "Fall 2026" ? "var(--gold)" : "var(--secondary)"))}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <Card>
          <CardHeader>
            <CardTitle>{t("common.grade")}</CardTitle>
            <Badge tone="neutral">Fall 2026</Badge>
          </CardHeader>
          <CardContent>
            <DonutChart
              segments={gradeCounts}
              centerValue={averageGrade(courseResults.map((row) => row.total)).toFixed(0)}
              centerLabel={t("common.average")}
              size={150}
            />
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>{t("common.semester")}</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => window.print()}>
              <Icon name="download" size={14} />
              {t("common.export")}
            </Button>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr className="border-y border-border bg-surface-muted/60 text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  <th scope="col" className="px-5 py-2.5 text-start font-semibold">{t("common.term")}</th>
                  <th scope="col" className="px-5 py-2.5 text-center font-semibold">{t("common.credits")}</th>
                  <th scope="col" className="px-5 py-2.5 text-center font-semibold">{t("common.gpa")}</th>
                  <th scope="col" className="px-5 py-2.5 text-end font-semibold">{t("common.status")}</th>
                </tr>
              </thead>
              <tbody>
                {gpaHistory.map((item) => {
                  const standing = standingFor(item.gpa);
                  return (
                    <tr key={item.term} className="border-b border-border/70 last:border-0 hover:bg-surface-muted/50">
                      <td className="px-5 py-3 font-medium text-foreground">{item.term}</td>
                      <td className="numeric px-5 py-3 text-center text-muted-foreground">{item.credits}</td>
                      <td className="numeric px-5 py-3 text-center">
                        <span className="inline-flex items-center gap-2">
                          <span className="h-1.5 w-16 overflow-hidden rounded-full bg-surface-strong">
                            <span
                              className="block h-full rounded-full bg-secondary"
                              style={{ width: `${(item.gpa / 4) * 100}%` }}
                            />
                          </span>
                          <span className="font-semibold text-foreground">{item.gpa.toFixed(2)}</span>
                        </span>
                      </td>
                      <td className="px-5 py-3 text-end">
                        <Badge tone={standing.tone}>{standing.label}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

function averageGrade(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
