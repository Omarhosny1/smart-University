"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { SearchInput, Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { adminDoctors, adminCourses, departments, type AdminDoctor } from "@/lib/mock-data";

export default function AdminDoctorsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [department, setDepartment] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<AdminDoctor | null>(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return adminDoctors.filter((doctor) => {
      const matchesDepartment = department === "all" || doctor.department === department;
      const matchesQuery = !needle || `${doctor.name} ${doctor.email} ${doctor.title}`.toLowerCase().includes(needle);
      return matchesDepartment && matchesQuery;
    });
  }, [department, query]);

  const totalStudents = adminDoctors.reduce((sum, doctor) => sum + doctor.students, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("common.doctors")}`}
        title={t("page.admin.doctors.title")}
        description={t("page.admin.doctors.desc")}
        actions={
          <Button onClick={() => toast({ variant: "success", title: t("ui.inviteUser"), description: t("ui.inviteSent") })}>
            <Icon name="user-plus" size={15} />
            {t("ui.inviteUser")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.doctors")} value={adminDoctors.length} icon="stethoscope" tone="primary" />
        <StatCard label={t("common.active")} value={adminDoctors.filter((doctor) => doctor.status === "active").length} icon="check-circle" tone="success" />
        <StatCard label={t("common.students")} value={totalStudents} icon="users" tone="info" />
        <StatCard label={t("common.departments")} value={new Set(adminDoctors.map((doctor) => doctor.department)).size} icon="building" tone="gold" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          wrapperClassName="w-full sm:max-w-xs"
          placeholder={t("common.searchPlaceholder")}
          aria-label={t("common.search")}
        />
        <Select value={department} onChange={(event) => setDepartment(event.target.value)} className="sm:w-48" aria-label={t("common.department")}>
          <option value="all">{t("ui.allDepartments")}</option>
          {departments.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="search" title={t("common.noResults")} description={t("common.noResultsDesc")} />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((doctor) => {
            const courses = adminCourses.filter((course) => course.doctor === doctor.name);
            return (
              <Card key={doctor.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar name={doctor.name} size="md" />
                    <div className="min-w-0">
                      <CardTitle className="truncate text-[13px]">{doctor.name}</CardTitle>
                      <p className="truncate text-[9px] text-muted-foreground">{doctor.email}</p>
                    </div>
                  </div>
                  <StatusBadge status={doctor.status} />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge tone="primary">{doctor.title}</Badge>
                    <Badge tone="neutral">{doctor.department}</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-border p-2 text-center">
                      <p className="numeric text-[14px] font-semibold text-foreground">{doctor.courses}</p>
                      <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.courses")}</p>
                    </div>
                    <div className="rounded-lg border border-border p-2 text-center">
                      <p className="numeric text-[14px] font-semibold text-foreground">{doctor.students}</p>
                      <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.students")}</p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {courses.map((course) => (
                      <div key={course.id} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                        <Icon name="library" size={11} className="text-secondary" />
                        {course.code} · {course.title}
                      </div>
                    ))}
                  </div>
                  <Button variant="secondary" size="sm" className="mt-auto w-full" onClick={() => setSelected(doctor)}>
                    <Icon name="eye" size={13} />
                    {t("common.viewDetails")}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onOpenChange={(next) => !next && setSelected(null)}
        title={selected?.name}
        description={selected ? `${selected.title} · ${selected.department}` : undefined}
        footer={
          <Button variant="secondary" onClick={() => setSelected(null)}>
            {t("common.close")}
          </Button>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <Avatar name={selected.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-foreground">{selected.name}</p>
                <p className="text-[10px] text-muted-foreground">{selected.email}</p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: t("common.department"), value: selected.department },
                { label: t("ui.title"), value: selected.title },
                { label: t("common.courses"), value: String(selected.courses) },
                { label: t("common.students"), value: String(selected.students) },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border p-3">
                  <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-[12px] font-medium text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("common.courses")}</p>
              <div className="mt-2 space-y-1.5">
                {adminCourses.filter((course) => course.doctor === selected.name).map((course) => (
                  <div key={course.id} className="flex items-center justify-between text-[11px]">
                    <span className="text-foreground">{course.code} · {course.title}</span>
                    <span className="text-muted-foreground">{course.enrolled}/{course.capacity}</span>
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
