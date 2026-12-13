"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { doctorCourses } from "@/lib/mock-data";

export default function DoctorCoursesPage() {
  const { t } = useLocale();
  const [query, setQuery] = useState("");

  const courses = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return doctorCourses;
    return doctorCourses.filter((course) =>
      `${course.code} ${course.title} ${course.room}`.toLowerCase().includes(needle),
    );
  }, [query]);

  const totalStudents = doctorCourses.reduce((sum, course) => sum + course.enrolled, 0);
  const averageScore =
    doctorCourses.reduce((sum, course) => sum + course.average, 0) / doctorCourses.length;
  const averageAttendance = Math.round(
    doctorCourses.reduce((sum, course) => sum + course.attendance, 0) / doctorCourses.length,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} Â· ${t("ui.currentSemester")}`}
        title={t("page.doctor.courses.title")}
        description={t("page.doctor.courses.desc")}
        actions={
          <ButtonLink href="/doctor/lectures" variant="secondary">
            <Icon name="folder" size={15} />
            {t("nav.manageLectures")}
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("nav.myCourses")} value={doctorCourses.length} icon="graduation-cap" tone="primary" />
        <StatCard label={t("common.students")} value={totalStudents} icon="users" tone="info" />
        <StatCard
          label={t("common.average")}
          value={averageScore.toFixed(1)}
          icon="award"
          tone="gold"
          
        />
        <StatCard
          label={t("common.attendance")}
          value={averageAttendance}
          unit="%"
          icon="check-circle"
          tone="success"
        />
      </div>

      <SearchInput
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t("common.searchPlaceholder")}
        wrapperClassName="max-w-sm"
        aria-label={t("common.search")}
      />

      {courses.length === 0 ? (
        <Card>
          <EmptyState icon="search" title={t("common.noResults")} description={t("common.noResultsDesc")} />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/doctor/courses/${course.id}`}
              className="group flex flex-col rounded-card border border-border bg-surface p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-secondary/40 hover:shadow-pop focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-primary">
                    {course.code}
                  </span>
                  <h3 className="mt-2 text-[15px] font-semibold leading-snug text-foreground group-hover:text-secondary">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {course.semester} Â· {course.credits} {t("common.credits").toLowerCase()}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface-muted text-muted-foreground transition-colors group-hover:bg-secondary group-hover:text-on-secondary">
                  <Icon name="arrow-up-right" size={15} />
                </span>
              </div>

              <p className="mt-3 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                {course.description}
              </p>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">{t("common.enrolled")}</span>
                  <span className="numeric font-semibold text-foreground">
                    {course.enrolled} / {course.capacity}
                  </span>
                </div>
                <Progress value={(course.enrolled / course.capacity) * 100} size="sm" tone="secondary" />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
                <Badge tone="success">{course.attendance}%</Badge>
                <Badge tone="neutral">{t("common.average")} {course.average.toFixed(1)}</Badge>
                <span className="ms-auto text-[9px] text-muted-foreground">
                  {course.sections} {t("common.sections").toLowerCase()} Â· {course.room}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <Icon name="calendar-clock" size={12} className="text-secondary" />
                {t("ui.nextLecture")}: <span className="font-medium text-foreground">{course.nextLecture}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("ui.teachingTeam")}</CardTitle>
            <CardDescription>Assistants assigned across your sections.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { name: "Eng. Nour Adel", role: "CS 431 Â· CS 390", sections: 3 },
            { name: "Eng. Tariq Saleh", role: "CS 431 Â· CS 355", sections: 2 },
            { name: "Eng. Maha Fahmy", role: "CS 342", sections: 1 },
            { name: "Eng. Yasmin Ali", role: "CS 390", sections: 1 },
          ].map((member) => (
            <div key={member.name} className="flex items-center gap-2.5 rounded-lg border border-border p-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-[10px] font-semibold text-accent-strong">
                {member.name.split(" ").at(-2)?.[0]}
                {member.name.split(" ").at(-1)?.[0]}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-medium text-foreground">{member.name}</p>
                <p className="truncate text-[9px] text-muted-foreground">
                  {member.role} Â· {member.sections} {t("common.sections").toLowerCase()}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

