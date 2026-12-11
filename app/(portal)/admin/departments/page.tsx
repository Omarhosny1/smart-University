"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { SearchInput } from "@/components/ui/input";
import { StatCard } from "@/components/ui/stat-card";
import { departments as seed, type Department } from "@/lib/mock-data";

export default function AdminDepartmentsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [items, setItems] = useState<Department[]>(seed);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", code: "", head: "" });

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) => `${item.name} ${item.code} ${item.head}`.toLowerCase().includes(needle));
  }, [items, query]);

  const totalStudents = items.reduce((sum, item) => sum + item.students, 0);
  const totalFaculty = items.reduce((sum, item) => sum + item.faculty, 0);
  const totalPrograms = items.reduce((sum, item) => sum + item.programs, 0);

  const addDepartment = () => {
    if (!form.name.trim() || !form.code.trim()) return;
    const department: Department = {
      id: `d-${Date.now()}`,
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      head: form.head.trim() || t("common.unavailable"),
      programs: 0,
      students: 0,
      faculty: 0,
      courses: 0,
      established: 2026,
    };
    setItems((current) => [...current, department]);
    setOpen(false);
    setForm({ name: "", code: "", head: "" });
    toast({ variant: "success", title: t("ui.updated"), description: department.name });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("common.departments")}`}
        title={t("page.admin.departments.title")}
        description={t("page.admin.departments.desc")}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Icon name="plus" size={15} />
            {t("ui.addDepartment")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.departments")} value={items.length} icon="building" tone="primary" />
        <StatCard label={t("common.students")} value={totalStudents.toLocaleString("en-US")} icon="users" tone="info" />
        <StatCard label={t("common.faculty")} value={totalFaculty} icon="stethoscope" tone="gold" />
        <StatCard label={t("common.programs")} value={totalPrograms} icon="graduation-cap" tone="success" />
      </div>

      <SearchInput
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        wrapperClassName="max-w-sm"
        placeholder={t("common.searchPlaceholder")}
        aria-label={t("common.search")}
      />

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="building" title={t("common.noResults")} description={t("common.noResultsDesc")} />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((department) => (
            <Card key={department.id} className="flex flex-col">
              <CardHeader>
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-[11px] font-semibold text-primary">
                    {department.code}
                  </span>
                  <div className="min-w-0">
                    <CardTitle className="truncate text-[13px]">{department.name}</CardTitle>
                    <p className="truncate text-[9px] text-muted-foreground">
                      {t("common.established")} {department.established}
                    </p>
                  </div>
                </div>
                <ButtonLink href="/admin/courses" variant="ghost" size="sm">
                  <Icon name="arrow-up-right" size={13} />
                </ButtonLink>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-border p-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                    <Icon name="user" size={13} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.head")}</p>
                    <p className="truncate text-[11px] font-medium text-foreground">{department.head}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: t("common.students"), value: department.students, tone: "info" as const },
                    { label: t("common.faculty"), value: department.faculty, tone: "primary" as const },
                    { label: t("common.courses"), value: department.courses, tone: "neutral" as const },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-border p-2 text-center">
                      <p className="numeric text-[13px] font-semibold text-foreground">{item.value}</p>
                      <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[9px] text-muted-foreground">
                    <span>{t("common.programs")}</span>
                    <Badge tone="neutral">{department.programs}</Badge>
                  </div>
                  <Progress
                    value={totalStudents ? (department.students / totalStudents) * 100 : 0}
                    size="sm"
                    tone="secondary"
                  />
                  <p className="text-[9px] text-muted-foreground">
                    {totalStudents ? Math.round((department.students / totalStudents) * 100) : 0}% {t("ui.totalEnrollment").toLowerCase()}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("ui.addDepartment")}
        description={t("page.admin.departments.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={addDepartment} disabled={!form.name.trim() || !form.code.trim()}>
              {t("common.save")}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <Field label={t("common.name")} required>
            <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.code")} required>
              <Input value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value })} placeholder="CS" />
            </Field>
            <Field label={t("common.head")}>
              <Input value={form.head} onChange={(event) => setForm({ ...form, head: event.target.value })} placeholder="Dr. Name" />
            </Field>
          </div>
        </div>
      </Modal>
    </div>
  );
}
