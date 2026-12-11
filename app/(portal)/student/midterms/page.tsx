"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart } from "@/components/ui/charts";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressRing } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { courseResults, examSchedule, studentLectures } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";

const midterms = examSchedule.filter((entry) => entry.type === "midterm");

const rows = midterms.map((exam) => {
  const result = courseResults.find((course) => course.code === exam.code);
  const component = result?.components.find((item) => item.label.toLowerCase().includes("midterm"));
  const score = component ? Math.round((component.score / component.max) * 100) : null;
  return { ...exam, score };
});

const scored = rows.filter((row) => row.score !== null);
const average = scored.reduce((sum, row) => sum + (row.score ?? 0), 0) / scored.length;
const highest = Math.max(...scored.map((row) => row.score ?? 0));

export default function MidtermsPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Fall 2026 · Midterm examinations"
        title={t("page.student.midterms.title")}
        description={t("page.student.midterms.desc")}
        actions={
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                variant: "success",
                title: t("ui.exportCsv"),
                description: "midterm-results-fall2026.pdf (demo)",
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
          label={t("common.average")}
          value={average.toFixed(1)}
          unit="/ 100"
          icon="bar-chart"
          tone="primary"
          hint="4 graded exams"
        />
        <StatCard
          label={t("common.high")}
          value={highest}
          unit="/ 100"
          icon="award"
          tone="gold"
          hint="Discrete Mathematics"
        />
        <StatCard
          label={t("common.graded")}
          value={scored.length}
          unit={`/ ${midterms.length}`}
          icon="clipboard-check"
          tone="success"
          hint="Results published"
        />
        <StatCard
          label={t("common.attendance")}
          value="100"
          unit="%"
          icon="check-circle"
          tone="info"
          hint="No missed midterms"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.feedback")}</CardTitle>
              <CardDescription>Your score compared with the class average per course.</CardDescription>
            </div>
            <Badge tone="success">{average.toFixed(0)}% {t("common.average").toLowerCase()}</Badge>
          </CardHeader>
          <CardContent>
            <LineChart
              labels={rows.map((row) => row.code)}
              series={[
                { name: "You", values: rows.map((row) => row.score ?? 0), color: "var(--secondary)" },
                {
                  name: "Class average",
                  values: [74, 71, 76, 69],
                  color: "var(--gold)",
                },
              ]}
              height={220}
              suffix="%"
              yMax={100}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("common.lectures")}</CardTitle>
              <CardDescription>Revision material from recent lectures.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {studentLectures.slice(0, 4).map((lecture) => (
              <div key={lecture.id} className="flex items-center gap-3 rounded-lg border border-border p-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                  <Icon name="folder-open" size={14} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-foreground">{lecture.title}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {lecture.code} · {lecture.resources} {t("common.files").toLowerCase()}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={t("common.download")}
                  onClick={() =>
                    toast({
                      variant: "info",
                      title: t("common.download"),
                      description: `${lecture.code}-week-${lecture.week}.zip (demo)`,
                    })
                  }
                >
                  <Icon name="download" size={14} />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {rows.map((exam) => {
          const graded = exam.score !== null;
          return (
            <Card key={exam.id}>
              <CardContent className="flex items-center gap-4 p-5">
                <ProgressRing
                  value={exam.score ?? 0}
                  size={82}
                  stroke={7}
                  tone={exam.score === null ? "primary" : exam.score >= 85 ? "success" : exam.score >= 70 ? "info" : "warning"}
                  label={exam.score === null ? "—" : String(exam.score)}
                  sublabel={exam.score === null ? undefined : "/ 100"}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-semibold text-foreground">{exam.course}</p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">
                        {exam.code} · {formatDate(exam.date, locale)}
                      </p>
                    </div>
                    <Badge tone={graded ? "success" : "info"}>
                      {graded ? t("common.graded") : t("common.submitted")}
                    </Badge>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
                    <span>{exam.time}</span>
                    <span>{exam.hall}</span>
                    <span>{t("ui.seat")} {exam.seat}</span>
                  </div>
                  {graded ? (
                    <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                      {exam.score !== null && exam.score >= 85
                        ? "Strong performance. Keep this trajectory for finals."
                        : "Review lecture materials and attend the upcoming revision session."}
                    </p>
                  ) : (
                    <p className="mt-2 text-[10px] text-muted-foreground">
                      Submitted — results will be published by the department.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
