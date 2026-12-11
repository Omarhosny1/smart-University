"use client";

import Link from "next/link";
import { use, useMemo } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { BarChart } from "@/components/ui/charts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import {
  doctorCourses,
  doctorSections,
  doctorStudents,
  lectureMaterials,
  type DoctorStudent,
} from "@/lib/mock-data";

const assessmentPlan = [
  { key: "common.midterm", weight: 25 },
  { key: "common.finalExam", weight: 40 },
  { key: "common.lab", weight: 20 },
  { key: "ui.submissions", weight: 15 },
];

export default function DoctorCourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t } = useLocale();
  const { toast } = useToast();
  const course = doctorCourses.find((item) => item.id === id || item.code === id);

  const roster = useMemo(
    () => (course ? doctorStudents.filter((student) => student.course === course.code) : []),
    [course],
  );
  const sections = useMemo(
    () => (course ? doctorSections.filter((section) => section.code === course.code) : []),
    [course],
  );
  const materials = useMemo(
    () => (course ? lectureMaterials.filter((material) => material.code === course.code) : []),
    [course],
  );

  if (!course) {
    return (
      <EmptyState
        icon="search"
        title={t("common.noResults")}
        description={t("common.noResultsDesc")}
        action={
          <ButtonLink href="/doctor/courses" variant="secondary">
            <Icon name="arrow-left" size={15} />
            {t("common.back")}
          </ButtonLink>
        }
      />
    );
  }

  const distribution = [
    { label: "90â€“100", value: roster.filter((student) => student.grade >= 90).length },
    { label: "80â€“89", value: roster.filter((student) => student.grade >= 80 && student.grade < 90).length },
    { label: "70â€“79", value: roster.filter((student) => student.grade >= 70 && student.grade < 80).length },
    { label: "60â€“69", value: roster.filter((student) => student.grade >= 60 && student.grade < 70).length },
    { label: "< 60", value: roster.filter((student) => student.grade < 60).length },
  ];

  const columns: DataTableColumn<DoctorStudent>[] = [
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
      key: "section",
      header: t("common.section"),
      align: "center",
      render: (row) => <Badge tone="neutral">{row.section}</Badge>,
    },
    {
      key: "attendance",
      header: t("common.attendance"),
      sortable: true,
      sortValue: (row) => row.attendance,
      render: (row) => (
        <div className="flex items-center gap-2">
          <Progress
            value={row.attendance}
            size="sm"
            tone={row.attendance >= 85 ? "success" : row.attendance >= 70 ? "warning" : "error"}
            className="w-14"
          />
          <span className="numeric text-[11px] text-muted-foreground">{row.attendance}%</span>
        </div>
      ),
    },
    {
      key: "grade",
      header: t("common.grade"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.grade,
      render: (row) => (
        <span className="numeric text-[12px] font-semibold text-foreground">
          {row.grade}
          <span className="ms-1 text-[9px] font-normal text-muted-foreground">{row.letter}</span>
        </span>
      ),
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
      <Link
        href="/doctor/courses"
        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <Icon name="arrow-left" size={13} />
        {t("page.doctor.courses.title")}
      </Link>

      <PageHeader
        eyebrow={`${course.code} Â· ${course.semester}`}
        title={course.title}
        description={course.description}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  variant: "success",
                  title: t("ui.updated"),
                  description: `${course.code} Â· ${t("common.saveChanges")} (demo)`,
                })
              }
            >
              <Icon name="check" size={15} />
              {t("common.saveChanges")}
            </Button>
            <ButtonLink href="/doctor/lectures">
              <Icon name="folder" size={15} />
              {t("nav.manageLectures")}
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.enrolled")} value={course.enrolled} icon="users" tone="primary" hint={`${t("common.capacity")} ${course.capacity}`} />
        <StatCard label={t("common.average")} value={course.average.toFixed(1)} icon="award" tone="gold" />
        <StatCard label={t("common.attendance")} value={course.attendance} unit="%" icon="check-circle" tone="success" />
        <StatCard label={t("common.sections")} value={sections.length} icon="layers" tone="info" hint={`${course.credits} ${t("common.credits").toLowerCase()}`} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.roster")}</CardTitle>
                <CardDescription>
                  {roster.length} {t("common.students").toLowerCase()} Â· {sections.length}{" "}
                  {t("common.sections").toLowerCase()}
                </CardDescription>
              </div>
              <Badge tone="info">{t("common.active")}</Badge>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="[&>div]:rounded-none [&>div]:border-0 [&>div]:shadow-none">
                <DataTable
                  data={roster}
                  columns={columns}
                  getRowKey={(row) => row.id}
                  getSearchText={(row) => `${row.name} ${row.studentId} ${row.status}`}
                  pageSize={5}
                  initialSort={{ key: "grade", dir: "desc" }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("common.gradeDistribution")}</CardTitle>
                <CardDescription>{t("common.performance")} Â· {course.code}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <BarChart
                labels={distribution.map((item) => item.label)}
                values={distribution.map((item) => item.value)}
                height={180}
                colors={["var(--success)", "var(--secondary)", "var(--secondary)", "var(--warning)", "var(--error)"]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.courseDescription")}</CardTitle>
                <CardDescription>{t("ui.syllabus")} Â· {course.semester}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs leading-relaxed text-muted-foreground">{course.description}</p>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {t("ui.learningOutcomes")}
                </p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {[
                    "Analyze and design scalable solutions.",
                    "Apply theoretical concepts in guided labs.",
                    "Evaluate results using industry metrics.",
                    "Communicate findings through written reports.",
                  ].map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-[11px] text-muted-foreground">
                      <Icon name="check-circle" size={13} className="mt-0.5 shrink-0 text-success" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.nextLecture")}</CardTitle>
                <CardDescription>{course.room}</CardDescription>
              </div>
              <Badge tone="gold">{course.nextLecture.split(" ").slice(0, 2).join(" ")}</Badge>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-secondary/25 bg-secondary/5 p-3">
                <p className="text-[12px] font-semibold text-foreground">{course.nextLecture}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {course.room} Â· {course.lectures} {t("common.lectures").toLowerCase()}
                </p>
                <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                  <Icon name="clock" size={12} />
                  {t("common.duration")}: 90 {t("common.minutes").toLowerCase()}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.assessmentPlan")}</CardTitle>
                <CardDescription>{t("ui.breakdown")}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {assessmentPlan.map((item) => (
                <div key={item.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-foreground">{t(item.key)}</span>
                    <span className="numeric text-muted-foreground">{item.weight}%</span>
                  </div>
                  <Progress value={item.weight} size="sm" tone="secondary" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.courseMaterials")}</CardTitle>
                <CardDescription>{materials.length} {t("common.files").toLowerCase()}</CardDescription>
              </div>
              <ButtonLink href="/doctor/lectures" variant="ghost" size="sm">
                {t("common.manage")}
              </ButtonLink>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {materials.map((material) => (
                <div key={material.id} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                    <Icon name="file" size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-foreground">{material.title}</p>
                    <p className="text-[9px] text-muted-foreground">
                      {t("common.week")} {material.week} Â· {material.files.length} {t("common.files").toLowerCase()}
                    </p>
                  </div>
                  <StatusBadge status={material.published ? "available" : "draft"} dot={false} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.teachingTeam")}</CardTitle>
                <CardDescription>{t("common.sections")} Â· {course.code}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {sections.map((section) => (
                <div key={section.id} className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent-soft text-[9px] font-semibold text-accent-strong">
                    {section.name}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-foreground">{section.ta}</p>
                    <p className="text-[9px] text-muted-foreground">
                      {section.day} Â· {section.time} Â· {section.room}
                    </p>
                  </div>
                  <span className="numeric text-[10px] text-muted-foreground">{section.students}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

