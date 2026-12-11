"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { adminSchedules, departments, type AdminSchedule } from "@/lib/mock-data";

const weekDays = ["sunday", "monday", "tuesday", "wednesday", "thursday"];

export default function AdminSchedulesPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [items, setItems] = useState<AdminSchedule[]>(adminSchedules);
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");
  const [preview, setPreview] = useState<AdminSchedule | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    department: "Computer Science",
    level: "4",
    semester: "Fall 2026",
    courses: "6",
  });

  const filtered = useMemo(
    () =>
      items.filter((schedule) => {
        const matchesDepartment = department === "all" || schedule.department === department;
        const matchesStatus =
          status === "all" || (status === "published" ? schedule.published : !schedule.published);
        return matchesDepartment && matchesStatus;
      }),
    [items, department, status],
  );

  const togglePublish = (schedule: AdminSchedule) => {
    setItems((current) =>
      current.map((item) => (item.id === schedule.id ? { ...item, published: !item.published } : item)),
    );
    toast({
      variant: "success",
      title: schedule.published ? t("ui.unpublished") : t("ui.published"),
      description: `${schedule.department} · ${t("common.level")} ${schedule.level}`,
    });
  };

  const publishAll = () => {
    setItems((current) => current.map((item) => ({ ...item, published: true })));
    toast({ variant: "success", title: t("ui.publishAll"), description: `${items.length} ${t("common.schedules").toLowerCase()}` });
  };

  const createSchedule = () => {
    const schedule: AdminSchedule = {
      id: `sch-${Date.now()}`,
      department: form.department,
      level: Number(form.level) || 1,
      semester: form.semester,
      courses: Number(form.courses) || 0,
      lectures: Number(form.courses) * 3,
      sections: Number(form.courses) * 2,
      published: false,
      updated: "Dec 12, 2026",
    };
    setItems((current) => [schedule, ...current]);
    setOpen(false);
    toast({ variant: "success", title: t("ui.updated"), description: `${schedule.department} · ${schedule.level}` });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("ui.academicCalendar")}`}
        title={t("page.admin.schedules.title")}
        description={t("page.admin.schedules.desc")}
        actions={
          <>
            <Button variant="secondary" onClick={publishAll}>
              <Icon name="upload" size={15} />
              {t("ui.publishAll")}
            </Button>
            <Button onClick={() => setOpen(true)}>
              <Icon name="plus" size={15} />
              {t("common.add")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("ui.published")} value={items.filter((item) => item.published).length} icon="check-circle" tone="success" />
        <StatCard label={t("ui.unpublished")} value={items.filter((item) => !item.published).length} icon="timer" tone="gold" />
        <StatCard label={t("common.lectures")} value={items.reduce((sum, item) => sum + item.lectures, 0)} icon="presentation" tone="primary" />
        <StatCard label={t("common.sections")} value={items.reduce((sum, item) => sum + item.sections, 0)} icon="layers" tone="info" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Select value={department} onChange={(event) => setDepartment(event.target.value)} className="sm:w-48" aria-label={t("common.department")}>
          <option value="all">{t("ui.allDepartments")}</option>
          {departments.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </Select>
        <Select value={status} onChange={(event) => setStatus(event.target.value)} className="sm:w-40" aria-label={t("common.status")}>
          <option value="all">{t("ui.allStatuses")}</option>
          <option value="published">{t("ui.published")}</option>
          <option value="draft">{t("ui.unpublished")}</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="calendar" title={t("common.noResults")} description={t("common.noResultsDesc")} />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((schedule) => (
            <Card key={schedule.id} className="flex flex-col">
              <CardHeader>
                <div className="min-w-0">
                  <CardTitle className="truncate text-[13px]">{schedule.department}</CardTitle>
                  <CardDescription>
                    {t("common.level")} {schedule.level} · {schedule.semester}
                  </CardDescription>
                </div>
                <StatusBadge status={schedule.published ? "available" : "draft"} />
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: t("common.courses"), value: schedule.courses },
                    { label: t("common.lectures"), value: schedule.lectures },
                    { label: t("common.sections"), value: schedule.sections },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-border p-2 text-center">
                      <p className="numeric text-[13px] font-semibold text-foreground">{item.value}</p>
                      <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-[9px] text-muted-foreground">
                  <Icon name="clock" size={11} />
                  {t("ui.updated")}: {schedule.updated}
                </div>
                <div className="mt-auto flex gap-2 border-t border-border pt-3">
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => setPreview(schedule)}>
                    <Icon name="eye" size={13} />
                    {t("common.preview")}
                  </Button>
                  <Button
                    variant={schedule.published ? "ghost" : "primary"}
                    size="sm"
                    className="flex-1"
                    onClick={() => togglePublish(schedule)}
                  >
                    <Icon name={schedule.published ? "eye-off" : "upload"} size={13} />
                    {schedule.published ? t("ui.unpublished") : t("ui.publishSchedule")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(preview)}
        onOpenChange={(next) => !next && setPreview(null)}
        title={preview ? `${preview.department} · ${t("common.level")} ${preview.level}` : ""}
        description={preview?.semester}
        size="xl"
        footer={
          <Button variant="secondary" onClick={() => setPreview(null)}>
            {t("common.close")}
          </Button>
        }
      >
        {preview ? (
          <div className="overflow-x-auto">
            <div className="grid min-w-[640px] grid-cols-5 gap-2">
              {weekDays.map((day) => (
                <div key={day} className="space-y-2">
                  <p className="rounded-md bg-surface-muted px-2 py-1.5 text-center text-[10px] font-semibold text-foreground">
                    {t(`common.${day}`)}
                  </p>
                  {[0, 1, 2].map((slot) => (
                    <div
                      key={slot}
                      className="rounded-lg border border-border p-2 text-[9px]"
                    >
                      <p className="font-medium text-foreground">
                        {["08:00", "10:00", "12:00"][slot]} – {["09:30", "11:30", "13:30"][slot]}
                      </p>
                      <p className="mt-1 truncate text-muted-foreground">
                        {slot === 2 ? "—" : `${preview.department.split(" ").map((word) => word[0]).join("")} ${preview.level}0${slot + 1}`}
                      </p>
                      {slot < 2 ? (
                        <Badge tone={slot === 0 ? "primary" : "info"} className="mt-1.5">
                          {slot === 0 ? t("common.lecture") : t("common.section")}
                        </Badge>
                      ) : null}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("common.add")}
        description={t("page.admin.schedules.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={createSchedule}>{t("common.save")}</Button>
          </>
        }
      >
        <div className="grid gap-3">
          <Field label={t("common.department")}>
            <Select value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}>
              {departments.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </Select>
          </Field>
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label={t("common.level")}>
              <Select value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value })}>
                {[1, 2, 3, 4].map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("common.semester")}>
              <Input value={form.semester} onChange={(event) => setForm({ ...form, semester: event.target.value })} />
            </Field>
            <Field label={t("common.courses")}>
              <Input type="number" min={1} max={10} value={form.courses} onChange={(event) => setForm({ ...form, courses: event.target.value })} />
            </Field>
          </div>
        </div>
      </Modal>
    </div>
  );
}
