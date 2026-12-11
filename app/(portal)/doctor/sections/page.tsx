"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { doctorCourses, doctorSections, type DoctorSection } from "@/lib/mock-data";

export default function DoctorSectionsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [sections, setSections] = useState<DoctorSection[]>(doctorSections);
  const [course, setCourse] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    course: doctorCourses[0]?.code ?? "",
    ta: "",
    day: "Tuesday",
    time: "10:00–11:30",
    room: "",
    students: "20",
  });

  const filtered = useMemo(
    () => sections.filter((section) => course === "all" || section.code === course),
    [sections, course],
  );
  const totalStudents = sections.reduce((sum, section) => sum + section.students, 0);
  const averageAttendance = Math.round(
    sections.reduce((sum, section) => sum + section.attendance, 0) / sections.length,
  );
  const assistants = new Set(sections.map((section) => section.ta)).size;

  const addSection = () => {
    const selected = doctorCourses.find((item) => item.code === form.course);
    if (!form.name.trim() || !selected) return;
    const section: DoctorSection = {
      id: `sec-${Date.now()}`,
      course: selected.title,
      code: selected.code,
      name: form.name.trim(),
      ta: form.ta.trim() || t("common.unavailable"),
      day: form.day,
      time: form.time,
      room: form.room.trim() || selected.room,
      students: Number(form.students) || 0,
      attendance: 100,
    };
    setSections((current) => [...current, section]);
    setOpen(false);
    setForm({ name: "", course: doctorCourses[0]?.code ?? "", ta: "", day: "Tuesday", time: "10:00–11:30", room: "", students: "20" });
    toast({ variant: "success", title: t("ui.updated"), description: `${section.code} · ${section.name}` });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("ui.currentSemester")}`}
        title={t("page.doctor.sections.title")}
        description={t("page.doctor.sections.desc")}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Icon name="plus" size={15} />
            {t("common.add")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.sections")} value={sections.length} icon="layers" tone="primary" />
        <StatCard label={t("common.students")} value={totalStudents} icon="users" tone="info" />
        <StatCard label={t("common.attendance")} value={averageAttendance} unit="%" icon="check-circle" tone="success" />
        <StatCard label={t("common.assistants")} value={assistants} icon="user-check" tone="gold" />
      </div>

      <Select
        value={course}
        onChange={(event) => setCourse(event.target.value)}
        className="max-w-xs"
        aria-label={t("common.course")}
      >
        <option value="all">{t("ui.allCourses")}</option>
        {doctorCourses.map((item) => (
          <option key={item.id} value={item.code}>
            {item.code} · {item.title}
          </option>
        ))}
      </Select>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="layers" title={t("common.noResults")} description={t("common.noResultsDesc")} />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((section) => {
            const parent = doctorCourses.find((item) => item.code === section.code);
            return (
              <Card key={section.id} className="flex flex-col">
                <CardHeader>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-[12px] font-semibold text-primary">
                        {section.name}
                      </span>
                      <div className="min-w-0">
                        <CardTitle className="truncate text-[13px]">{section.code}</CardTitle>
                        <p className="truncate text-[10px] text-muted-foreground">{section.course}</p>
                      </div>
                    </div>
                  </div>
                  <Badge tone={section.attendance >= 90 ? "success" : "warning"}>
                    {section.attendance}%
                  </Badge>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-3">
                  <div className="flex items-center gap-2.5 rounded-lg border border-border p-2.5">
                    <Avatar name={section.ta.replace("Eng. ", "")} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-foreground">{section.ta}</p>
                      <p className="text-[9px] text-muted-foreground">{t("common.assistant")}</p>
                    </div>
                    <Icon name="user-check" size={14} className="text-success" />
                  </div>

                  <div className="space-y-1.5 text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Icon name="calendar" size={12} className="text-secondary" />
                      {t(`common.${section.day.toLowerCase()}`)} · {section.time}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Icon name="map-pin" size={12} className="text-secondary" />
                      {section.room}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Icon name="users" size={12} className="text-secondary" />
                      {section.students} {t("common.students").toLowerCase()}
                    </div>
                  </div>

                  <div className="mt-auto space-y-1.5">
                    <div className="flex items-center justify-between text-[9px] text-muted-foreground">
                      <span>{t("common.attendance")}</span>
                      <span className="numeric">{section.attendance}%</span>
                    </div>
                    <Progress
                      value={section.attendance}
                      size="sm"
                      tone={section.attendance >= 90 ? "success" : "warning"}
                    />
                  </div>

                  <div className="flex gap-2 border-t border-border pt-3">
                    <ButtonLink
                      href={parent ? `/doctor/courses/${parent.id}` : "/doctor/courses"}
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                    >
                      <Icon name="users" size={13} />
                      {t("ui.roster")}
                    </ButtonLink>
                    <ButtonLink href="/doctor/attendance" variant="ghost" size="sm" className="flex-1">
                      <Icon name="check-square" size={13} />
                      {t("common.attendance")}
                    </ButtonLink>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("common.add")}
        description={t("page.doctor.sections.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={addSection}>{t("common.save")}</Button>
          </>
        }
      >
        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.section")} required>
              <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="S4" />
            </Field>
            <Field label={t("common.course")} required>
              <Select value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}>
                {doctorCourses.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.code}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <Field label={t("common.assistant")}>
            <Input value={form.ta} onChange={(event) => setForm({ ...form, ta: event.target.value })} placeholder="Eng. Name" />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.day")}>
              <Select value={form.day} onChange={(event) => setForm({ ...form, day: event.target.value })}>
                {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"].map((day) => (
                  <option key={day} value={day}>
                    {t(`common.${day.toLowerCase()}`)}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("common.time")}>
              <Input value={form.time} onChange={(event) => setForm({ ...form, time: event.target.value })} />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.room")}>
              <Input value={form.room} onChange={(event) => setForm({ ...form, room: event.target.value })} placeholder="Lab C-220" />
            </Field>
            <Field label={t("common.students")}>
              <Input type="number" min={0} value={form.students} onChange={(event) => setForm({ ...form, students: event.target.value })} />
            </Field>
          </div>
        </div>
      </Modal>
    </div>
  );
}
