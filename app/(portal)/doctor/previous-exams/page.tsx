"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { doctorCourses, previousExams, type PreviousExam } from "@/lib/mock-data";

export default function PreviousExamsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [exams, setExams] = useState<PreviousExam[]>(previousExams);
  const [course, setCourse] = useState("all");
  const [type, setType] = useState("all");
  const [selected, setSelected] = useState<PreviousExam | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    course: doctorCourses[0]?.code ?? "",
    year: "2025â€“2026",
    term: "Fall",
    type: "final" as PreviousExam["type"],
    duration: "120 min",
    questions: "40",
  });

  const filtered = useMemo(
    () =>
      exams.filter((exam) => {
        const matchesCourse = course === "all" || exam.code === course;
        const matchesType = type === "all" || exam.type === type;
        return matchesCourse && matchesType;
      }),
    [exams, course, type],
  );

  const totalDownloads = exams.reduce((sum, exam) => sum + exam.downloads, 0);

  const addExam = () => {
    const found = doctorCourses.find((item) => item.code === form.course);
    if (!found) return;
    const exam: PreviousExam = {
      id: `pe-${Date.now()}`,
      course: found.title,
      code: found.code,
      year: form.year,
      term: form.term,
      type: form.type,
      duration: form.duration,
      questions: Number(form.questions) || 0,
      fileSize: "â€”",
      downloads: 0,
    };
    setExams((current) => [exam, ...current]);
    setOpen(false);
    toast({ variant: "success", title: t("ui.updated"), description: `${exam.code} Â· ${exam.year}` });
  };

  const download = (exam: PreviousExam) => {
    toast({
      variant: "success",
      title: t("common.download"),
      description: `${exam.code} Â· ${exam.year} ${exam.term} (demo)`,
    });
  };

  const columns: DataTableColumn<PreviousExam>[] = [
    {
      key: "course",
      header: t("common.course"),
      sortable: true,
      sortValue: (row) => row.course,
      render: (row) => (
        <div className="min-w-0">
          <p className="truncate text-[12px] font-medium text-foreground">{row.course}</p>
          <p className="text-[9px] text-muted-foreground">{row.code}</p>
        </div>
      ),
    },
    {
      key: "year",
      header: t("ui.academicYear"),
      render: (row) => (
        <div className="text-[11px] text-muted-foreground">
          {row.year}
          <span className="block text-[9px]">{row.term}</span>
        </div>
      ),
    },
    {
      key: "type",
      header: t("common.type"),
      align: "center",
      render: (row) => (
        <Badge tone={row.type === "final" ? "primary" : "info"}>
          {row.type === "final" ? t("common.finalExam") : t("common.midterm")}
        </Badge>
      ),
    },
    {
      key: "meta",
      header: t("common.details"),
      render: (row) => (
        <span className="text-[10px] text-muted-foreground">
          {row.questions} {t("common.questions").toLowerCase()} Â· {row.duration}
        </span>
      ),
    },
    {
      key: "downloads",
      header: t("common.download"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.downloads,
      render: (row) => <span className="numeric text-[11px] text-muted-foreground">{row.downloads}</span>,
    },
    {
      key: "actions",
      header: t("common.actions"),
      align: "end",
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <Button variant="ghost" size="sm" onClick={() => setSelected(row)}>
            <Icon name="eye" size={13} />
            {t("common.preview")}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => download(row)} aria-label={t("common.download")}>
            <Icon name="download" size={13} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} Â· ${t("ui.academicYear")} 2025â€“2026`}
        title={t("page.doctor.previousExams.title")}
        description={t("page.doctor.previousExams.desc")}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Icon name="file-plus" size={15} />
            {t("common.upload")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("page.doctor.previousExams.title")} value={exams.length} icon="archive" tone="primary" />
        <StatCard label={t("common.finalExam")} value={exams.filter((exam) => exam.type === "final").length} icon="file-text" tone="info" />
        <StatCard label={t("common.midterm")} value={exams.filter((exam) => exam.type === "midterm").length} icon="clipboard-list" tone="gold" />
        <StatCard label={t("common.download")} value={totalDownloads} icon="download" tone="success" />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.course} ${row.code} ${row.year} ${row.term}`}
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select value={course} onChange={(event) => setCourse(event.target.value)} className="sm:w-40" aria-label={t("common.course")}>
              <option value="all">{t("ui.allCourses")}</option>
              {doctorCourses.map((item) => (
                <option key={item.id} value={item.code}>
                  {item.code}
                </option>
              ))}
            </Select>
            <Select value={type} onChange={(event) => setType(event.target.value)} className="sm:w-32" aria-label={t("common.type")}>
              <option value="all">{t("common.all")}</option>
              <option value="final">{t("common.finalExam")}</option>
              <option value="midterm">{t("common.midterm")}</option>
            </Select>
          </div>
        }
      />

      <Modal
        open={Boolean(selected)}
        onOpenChange={(next) => !next && setSelected(null)}
        title={selected ? `${selected.code} Â· ${selected.year}` : ""}
        description={selected ? `${selected.course} Â· ${selected.term}` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              {t("common.close")}
            </Button>
            {selected ? (
              <Button onClick={() => download(selected)}>
                <Icon name="download" size={15} />
                {t("common.download")}
              </Button>
            ) : null}
          </>
        }
      >
        {selected ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: t("common.type"), value: selected.type === "final" ? t("common.finalExam") : t("common.midterm") },
              { label: t("common.duration"), value: selected.duration },
              { label: t("common.questions"), value: String(selected.questions) },
              { label: t("ui.size"), value: selected.fileSize },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-border p-3">
                <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-[12px] font-medium text-foreground">{item.value}</p>
              </div>
            ))}
            <div className="sm:col-span-2 rounded-lg border border-dashed border-border-strong bg-surface-muted/40 p-4">
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {t("common.demoNote")}
              </p>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("common.upload")}
        description={t("page.doctor.previousExams.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={addExam}>{t("common.save")}</Button>
          </>
        }
      >
        <div className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.course")} required>
              <Select value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}>
                {doctorCourses.map((item) => (
                  <option key={item.id} value={item.code}>
                    {item.code}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("ui.academicYear")}>
              <Input value={form.year} onChange={(event) => setForm({ ...form, year: event.target.value })} />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label={t("common.semester")}>
              <Select value={form.term} onChange={(event) => setForm({ ...form, term: event.target.value })}>
                {["Fall", "Spring", "Summer"].map((term) => (
                  <option key={term} value={term}>
                    {term}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label={t("common.type")}>
              <Select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value as PreviousExam["type"] })}>
                <option value="final">{t("common.finalExam")}</option>
                <option value="midterm">{t("common.midterm")}</option>
              </Select>
            </Field>
            <Field label={t("common.duration")}>
              <Input value={form.duration} onChange={(event) => setForm({ ...form, duration: event.target.value })} />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.questions")}>
              <Input type="number" min={1} value={form.questions} onChange={(event) => setForm({ ...form, questions: event.target.value })} />
            </Field>
            <Field label={t("common.file")}>
              <Input type="file" />
            </Field>
          </div>
        </div>
      </Modal>
    </div>
  );
}

