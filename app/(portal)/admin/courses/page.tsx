"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { StatusBadge } from "@/components/portal/status-badge";
import { adminCourses, adminDoctors, departments, type AdminCourse } from "@/lib/mock-data";

export default function AdminCoursesPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [items, setItems] = useState<AdminCourse[]>(adminCourses);
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    code: "",
    title: "",
    department: "Computer Science",
    doctor: adminDoctors[0]?.name ?? "",
    credits: "3",
    capacity: "50",
  });

  const filtered = useMemo(
    () =>
      items.filter((course) => {
        const matchesDepartment = department === "all" || course.department === department;
        const matchesStatus = status === "all" || course.status === status;
        return matchesDepartment && matchesStatus;
      }),
    [items, department, status],
  );

  const totalEnrolled = items.reduce((sum, course) => sum + course.enrolled, 0);

  const createCourse = () => {
    if (!form.code.trim() || !form.title.trim()) return;
    const course: AdminCourse = {
      id: `ac-${Date.now()}`,
      code: form.code.trim().toUpperCase(),
      title: form.title.trim(),
      department: form.department,
      doctor: form.doctor,
      credits: Number(form.credits) || 3,
      enrolled: 0,
      capacity: Number(form.capacity) || 50,
      semester: "Spring 2027",
      status: "draft",
    };
    setItems((current) => [course, ...current]);
    setOpen(false);
    setForm({ code: "", title: "", department: "Computer Science", doctor: adminDoctors[0]?.name ?? "", credits: "3", capacity: "50" });
    toast({ variant: "success", title: t("ui.updated"), description: `${course.code} · ${course.title}` });
  };

  const columns: DataTableColumn<AdminCourse>[] = [
    {
      key: "course",
      header: t("common.course"),
      sortable: true,
      sortValue: (row) => row.code,
      render: (row) => (
        <div className="min-w-0">
          <p className="truncate text-[12px] font-medium text-foreground">{row.title}</p>
          <p className="text-[9px] text-muted-foreground">{row.code} · {row.credits} {t("common.credits").toLowerCase()}</p>
        </div>
      ),
    },
    {
      key: "department",
      header: t("common.department"),
      sortable: true,
      sortValue: (row) => row.department,
      render: (row) => <span className="text-[11px] text-muted-foreground">{row.department}</span>,
    },
    {
      key: "doctor",
      header: t("common.instructor"),
      render: (row) => <span className="text-[11px] text-muted-foreground">{row.doctor}</span>,
    },
    {
      key: "enrolled",
      header: t("common.enrolled"),
      sortable: true,
      sortValue: (row) => row.enrolled,
      render: (row) => (
        <div className="flex min-w-[110px] items-center gap-2">
          <span className="numeric w-12 text-[10px] text-muted-foreground">
            {row.enrolled}/{row.capacity}
          </span>
          <Progress value={(row.enrolled / row.capacity) * 100} size="sm" tone="secondary" className="w-14" />
        </div>
      ),
    },
    {
      key: "semester",
      header: t("common.semester"),
      render: (row) => <span className="text-[10px] text-muted-foreground">{row.semester}</span>,
    },
    {
      key: "status",
      header: t("common.status"),
      align: "center",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      header: t("common.actions"),
      align: "end",
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => toast({ variant: "info", title: t("ui.assignDoctor"), description: `${row.code} · ${row.doctor}` })}
        >
          <Icon name="user-check" size={13} />
          {t("ui.assignDoctor")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("common.courses")}`}
        title={t("page.admin.courses.title")}
        description={t("page.admin.courses.desc")}
        actions={
          <>
            <Button variant="secondary" onClick={() => toast({ variant: "success", title: t("ui.exportCsv"), description: "courses.csv (demo)" })}>
              <Icon name="download" size={15} />
              {t("ui.exportCsv")}
            </Button>
            <Button onClick={() => setOpen(true)}>
              <Icon name="plus" size={15} />
              {t("ui.createCourse")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.courses")} value={items.length} icon="library" tone="primary" />
        <StatCard label={t("ui.activeCourses")} value={items.filter((course) => course.status === "active").length} icon="check-circle" tone="success" />
        <StatCard label={t("common.enrolled")} value={totalEnrolled} icon="users" tone="info" />
        <StatCard label={t("common.department")} value={new Set(items.map((course) => course.department)).size} icon="building" tone="gold" />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.code} ${row.title} ${row.department} ${row.doctor}`}
        initialSort={{ key: "course", dir: "asc" }}
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select value={department} onChange={(event) => setDepartment(event.target.value)} className="sm:w-44" aria-label={t("common.department")}>
              <option value="all">{t("ui.allDepartments")}</option>
              {departments.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </Select>
            <Select value={status} onChange={(event) => setStatus(event.target.value)} className="sm:w-36" aria-label={t("common.status")}>
              <option value="all">{t("ui.allStatuses")}</option>
              <option value="active">{t("common.active")}</option>
              <option value="draft">{t("common.draft")}</option>
              <option value="archived">{t("common.archived")}</option>
            </Select>
          </div>
        }
      />

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("ui.createCourse")}
        description={t("page.admin.courses.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={createCourse} disabled={!form.code.trim() || !form.title.trim()}>
              {t("common.create")}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.code")} required>
              <Input value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value })} placeholder="CS 480" />
            </Field>
            <Field label={t("common.credits")}>
              <Input type="number" min={1} max={6} value={form.credits} onChange={(event) => setForm({ ...form, credits: event.target.value })} />
            </Field>
          </div>
          <Field label={t("common.title")} required>
            <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.department")}>
              <Select value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}>
                {departments.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("common.instructor")}>
              <Select value={form.doctor} onChange={(event) => setForm({ ...form, doctor: event.target.value })}>
                {adminDoctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.name}>
                    {doctor.name}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <Field label={t("common.capacity")}>
            <Input type="number" min={5} max={300} value={form.capacity} onChange={(event) => setForm({ ...form, capacity: event.target.value })} />
          </Field>
        </div>
      </Modal>
    </div>
  );
}
