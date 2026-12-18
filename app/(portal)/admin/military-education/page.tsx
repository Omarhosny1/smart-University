"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Modal } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { StatusBadge } from "@/components/portal/status-badge";
import { useMilitaryRecords, type MilitaryRecord, type MilitaryStatus } from "@/lib/military-store";
import { adminStudents } from "@/lib/mock-data";

type Row = MilitaryRecord & { department: string; level: number; email: string };

export default function AdminMilitaryEducationPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const { records, upsert } = useMilitaryRecords();
  const [status, setStatus] = useState("all");
  const [year, setYear] = useState("all");
  const [editing, setEditing] = useState<Row | null>(null);

  const rows = useMemo<Row[]>(() => {
    return adminStudents.map((s) => {
      const rec = records.find((r) => r.studentId === s.studentId);
      return {
        studentId: s.studentId,
        name: s.name,
        academicYear: rec?.academicYear ?? "2025-2026",
        status: rec?.status ?? "notRegistered",
        courseBatch: rec?.courseBatch ?? "",
        announcementDate: rec?.announcementDate ?? "",
        notes: rec?.notes ?? "",
        updatedAt: rec?.updatedAt ?? "",
        department: s.department,
        level: s.level,
        email: s.email,
      };
    });
  }, [records]);

  const years = Array.from(new Set(rows.map((r) => r.academicYear).filter(Boolean)));
  const filtered = rows.filter((r) => (status === "all" || r.status === status) && (year === "all" || r.academicYear === year));

  const save = () => {
    if (!editing) return;
    upsert({ studentId: editing.studentId, name: editing.name, academicYear: editing.academicYear, status: editing.status, courseBatch: editing.courseBatch, announcementDate: editing.announcementDate, notes: editing.notes, updatedAt: editing.updatedAt });
    setEditing(null);
    toast({ variant: "success", title: t("ui.savedToast"), description: `${editing.name} ? ${t(editing.status === 'notRegistered' ? 'military.notRegistered' : editing.status === 'passed' ? 'military.passed' : 'military.failed')}` });
  };

  const columns: DataTableColumn<Row>[] = [
    { key: "name", header: t("common.student"), sortable: true, sortValue: (r) => r.name, render: (r) => (
      <div className="flex items-center gap-2.5"><Avatar name={r.name} size="sm" /><div className="min-w-0"><p className="truncate text-[12px] font-medium text-foreground">{r.name}</p><p className="text-[9px] text-muted-foreground">{r.studentId}</p></div></div>
    )},
    { key: "year", header: t("ui.academicYear"), sortable: true, sortValue: (r) => r.academicYear, render: (r) => <span className="text-[11px] text-muted-foreground">{r.academicYear}</span> },
    { key: "status", header: t("military.status"), align: "center", render: (r) => <StatusBadge status={r.status} /> },
    { key: "batch", header: t("military.courseBatch"), render: (r) => <span className="text-[11px] text-muted-foreground">{r.courseBatch || '?'}</span> },
    { key: "date", header: t("military.announcementDate"), render: (r) => <span className="numeric text-[10px] text-muted-foreground">{r.announcementDate ? new Date(r.announcementDate).toLocaleDateString(locale==='ar'?'ar-EG':'en-US') : '?'}</span> },
    { key: "actions", header: t("common.actions"), align: "end", render: (r) => <Button variant="ghost" size="sm" onClick={() => setEditing({ ...r })}><Icon name="edit" size={13} />{t("common.edit")}</Button> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={t("group.people")} title={t("page.admin.military.title")} description={t("page.admin.military.desc")} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.students")} value={rows.length} icon="users" tone="primary" />
        <StatCard label={t("military.passed")} value={rows.filter(r=>r.status==='passed').length} icon="check-circle" tone="success" />
        <StatCard label={t("military.failed")} value={rows.filter(r=>r.status==='failed').length} icon="x-circle" tone="error" />
        <StatCard label={t("military.notRegistered")} value={rows.filter(r=>r.status==='notRegistered').length} icon="clock" tone="warning" />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(r) => r.studentId}
        getSearchText={(r) => `${r.name} ${r.studentId} ${r.department} ${r.academicYear} ${r.status}`}
        initialSort={{ key: 'name', dir: 'asc' }}
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label={t('military.status')} className="sm:w-44">
              <option value="all">{t('common.all')}</option>
              <option value="passed">{t('military.passed')}</option>
              <option value="failed">{t('military.failed')}</option>
              <option value="notRegistered">{t('military.notRegistered')}</option>
            </Select>
            <Select value={year} onChange={(e) => setYear(e.target.value)} aria-label={t('ui.academicYear')} className="sm:w-40">
              <option value="all">{t('common.all')}</option>
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </Select>
          </div>
        }
      />

      <Card><CardContent className="p-4 text-[11px] text-muted-foreground"><Icon name="info" size={14} className="me-2 inline text-muted-foreground" />{t('military.bulkHint')}</CardContent></Card>

      <Modal open={Boolean(editing)} onOpenChange={(o)=>!o && setEditing(null)} title={t('military.updateStatus')} description={editing ? `${editing.name} ? ${editing.studentId}` : undefined}
        footer={<><Button variant="secondary" onClick={()=>setEditing(null)}>{t('common.cancel')}</Button><Button onClick={save}><Icon name="check" size={15} />{t('military.saveRecord')}</Button></>}>
        {editing ? (
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('military.status')}>
                <Select value={editing.status} onChange={(e)=>setEditing({...editing, status: e.target.value as MilitaryStatus})}>
                  <option value="passed">{t('military.passed')}</option>
                  <option value="failed">{t('military.failed')}</option>
                  <option value="notRegistered">{t('military.notRegistered')}</option>
                </Select>
              </Field>
              <Field label={t('ui.academicYear')}>
                <Input value={editing.academicYear} onChange={(e)=>setEditing({...editing, academicYear: e.target.value})} placeholder="2025-2026" />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('military.courseBatch')}>
                <Input value={editing.courseBatch} onChange={(e)=>setEditing({...editing, courseBatch: e.target.value})} placeholder="Batch 44" />
              </Field>
              <Field label={t('military.announcementDate')}>
                <Input type="date" value={editing.announcementDate} onChange={(e)=>setEditing({...editing, announcementDate: e.target.value})} />
              </Field>
            </div>
            <Field label={t('military.notes')}>
              <Textarea rows={4} value={editing.notes} onChange={(e)=>setEditing({...editing, notes: e.target.value})} />
            </Field>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
