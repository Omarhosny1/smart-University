"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { StatusBadge } from "@/components/portal/status-badge";
import { doctorCourses, lectureMaterials, type LectureMaterial } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";

export default function DoctorLecturesPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [materials, setMaterials] = useState<LectureMaterial[]>(lectureMaterials);
  const [open, setOpen] = useState(false);
  const [course, setCourse] = useState("all");
  const [type, setType] = useState("all");
  const [form, setForm] = useState({
    title: "",
    course: doctorCourses[0]?.code ?? "",
    week: "12",
    type: "lecture" as LectureMaterial["type"],
  });

  const filtered = useMemo(
    () =>
      materials.filter((material) => {
        const matchesCourse = course === "all" || material.code === course;
        const matchesType = type === "all" || material.type === type;
        return matchesCourse && matchesType;
      }),
    [materials, course, type],
  );

  const published = materials.filter((material) => material.published).length;

  const togglePublish = (id: string) => {
    setMaterials((current) =>
      current.map((material) =>
        material.id === id ? { ...material, published: !material.published } : material,
      ),
    );
  };

  const upload = () => {
    const selected = doctorCourses.find((item) => item.code === form.course);
    if (!form.title.trim() || !selected) return;
    const material: LectureMaterial = {
      id: `lm-${Date.now()}`,
      course: selected.title,
      code: selected.code,
      title: form.title.trim(),
      week: Number(form.week) || 1,
      type: form.type,
      date: "2026-12-12",
      files: [{ name: "material.pdf", size: "â€”" }],
      published: false,
    };
    setMaterials((current) => [material, ...current]);
    setOpen(false);
    setForm({ title: "", course: doctorCourses[0]?.code ?? "", week: "12", type: "lecture" });
    toast({ variant: "success", title: t("ui.updated"), description: material.title });
  };

  const columns: DataTableColumn<LectureMaterial>[] = [
    {
      key: "title",
      header: t("common.title"),
      sortable: true,
      sortValue: (row) => row.title,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
            <Icon name={row.type === "lab" ? "flask" : row.type === "section" ? "presentation" : "file-text"} size={14} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-medium text-foreground">{row.title}</p>
            <p className="text-[9px] text-muted-foreground">
              {row.code} Â· {t(`common.${row.type}`)}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "week",
      header: t("common.week"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.week,
      render: (row) => <Badge tone="neutral">{row.week}</Badge>,
    },
    {
      key: "date",
      header: t("common.date"),
      sortable: true,
      sortValue: (row) => row.date,
      render: (row) => <span className="text-[11px] text-muted-foreground">{formatDate(row.date, locale)}</span>,
    },
    {
      key: "files",
      header: t("common.files"),
      align: "center",
      render: (row) => <span className="numeric text-[11px] text-muted-foreground">{row.files.length}</span>,
    },
    {
      key: "status",
      header: t("common.status"),
      align: "center",
      render: (row) => (
        <StatusBadge status={row.published ? "available" : "draft"} />
      ),
    },
    {
      key: "actions",
      header: t("common.actions"),
      align: "end",
      render: (row) => (
        <Button variant="ghost" size="sm" onClick={() => togglePublish(row.id)}>
          <Icon name={row.published ? "eye-off" : "upload"} size={13} />
          {row.published ? t("ui.unpublished") : t("common.publish")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} Â· ${t("ui.weekOf")} 12`}
        title={t("page.doctor.lectures.title")}
        description={t("page.doctor.lectures.desc")}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Icon name="upload" size={15} />
            {t("common.upload")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("ui.courseMaterials")} value={materials.length} icon="file-text" tone="primary" />
        <StatCard label={t("ui.published")} value={published} icon="check-circle" tone="success" />
        <StatCard label={t("ui.unpublished")} value={materials.length - published} icon="file" tone="gold" />
        <StatCard label={t("common.courses")} value={new Set(materials.map((item) => item.code)).size} icon="graduation-cap" tone="info" />
      </div>

      <DataTable
          data={filtered}
          columns={columns}
          getRowKey={(row) => row.id}
          getSearchText={(row) => `${row.title} ${row.code} ${row.type}`}
          initialSort={{ key: "date", dir: "desc" }}
          toolbar={
            <div className="flex flex-col gap-2 sm:flex-row">
              <Select
                value={course}
                onChange={(event) => setCourse(event.target.value)}
                aria-label={t("common.course")}
                className="sm:w-40"
              >
                <option value="all">{t("ui.allCourses")}</option>
                {doctorCourses.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.code}
                  </option>
                ))}
              </Select>
              <Select
                value={type}
                onChange={(event) => setType(event.target.value)}
                aria-label={t("common.type")}
                className="sm:w-32"
              >
                <option value="all">{t("common.all")}</option>
                <option value="lecture">{t("common.lecture")}</option>
                <option value="section">{t("common.section")}</option>
                <option value="lab">{t("common.lab")}</option>
              </Select>
            </div>
          }
        />

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("common.upload")}
        description={t("page.doctor.lectures.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={upload}>
              <Icon name="upload" size={15} />
              {t("common.upload")}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <Field label={t("common.title")} required>
            <Input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Lecture title"
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.course")} required>
              <Select
                value={form.course}
                onChange={(event) => setForm({ ...form, course: event.target.value })}
              >
                {doctorCourses.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.code} Â· {item.title}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("common.week")} required>
              <Input
                type="number"
                min={1}
                max={16}
                value={form.week}
                onChange={(event) => setForm({ ...form, week: event.target.value })}
              />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.type")}>
              <Select
                value={form.type}
                onChange={(event) =>
                  setForm({ ...form, type: event.target.value as LectureMaterial["type"] })
                }
              >
                <option value="lecture">{t("common.lecture")}</option>
                <option value="section">{t("common.section")}</option>
                <option value="lab">{t("common.lab")}</option>
              </Select>
            </Field>
            <Field label={t("common.file")} hint="PDF Â· PPTX Â· DOCX (max 25 MB)">
              <Input type="file" />
            </Field>
          </div>
        </div>
      </Modal>
    </div>
  );
}

