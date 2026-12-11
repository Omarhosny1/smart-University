"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { StatusBadge } from "@/components/portal/status-badge";
import { adminStudents, departments, type AdminStudent } from "@/lib/mock-data";

export default function AdminStudentsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<AdminStudent | null>(null);

  const filtered = useMemo(
    () =>
      adminStudents.filter((student) => {
        const matchesDepartment = department === "all" || student.department === department;
        const matchesStatus = status === "all" || student.status === status;
        return matchesDepartment && matchesStatus;
      }),
    [department, status],
  );

  const averageGpa = adminStudents.reduce((sum, student) => sum + student.gpa, 0) / adminStudents.length;

  const columns: DataTableColumn<AdminStudent>[] = [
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
      key: "department",
      header: t("common.department"),
      sortable: true,
      sortValue: (row) => row.department,
      render: (row) => <span className="text-[11px] text-muted-foreground">{row.department}</span>,
    },
    {
      key: "level",
      header: t("common.level"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.level,
      render: (row) => <Badge tone="neutral">{row.level}</Badge>,
    },
    {
      key: "gpa",
      header: t("common.gpa"),
      sortable: true,
      sortValue: (row) => row.gpa,
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="numeric w-8 text-[11px] font-semibold text-foreground">{row.gpa.toFixed(2)}</span>
          <Progress value={(row.gpa / 4) * 100} size="sm" tone={row.gpa >= 3 ? "success" : row.gpa >= 2.5 ? "warning" : "error"} className="w-12" />
        </div>
      ),
    },
    {
      key: "credits",
      header: t("common.credits"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.credits,
      render: (row) => <span className="numeric text-[11px] text-muted-foreground">{row.credits}</span>,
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
        <Button variant="ghost" size="sm" onClick={() => setSelected(row)}>
          <Icon name="eye" size={13} />
          {t("common.viewDetails")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("ui.registrationOpen")}`}
        title={t("page.admin.students.title")}
        description={t("page.admin.students.desc")}
        actions={
          <Button variant="secondary" onClick={() => toast({ variant: "success", title: t("ui.exportCsv"), description: "students.csv (demo)" })}>
            <Icon name="download" size={15} />
            {t("ui.exportCsv")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.students")} value={adminStudents.length} icon="users" tone="primary" />
        <StatCard label={t("common.active")} value={adminStudents.filter((student) => student.status === "active").length} icon="check-circle" tone="success" />
        <StatCard label={t("common.probation")} value={adminStudents.filter((student) => student.status === "probation").length} icon="alert-triangle" tone="warning" />
        <StatCard label={t("common.average")} value={averageGpa.toFixed(2)} icon="award" tone="gold" hint={t("common.gpa")} />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.name} ${row.studentId} ${row.department} ${row.advisor}`}
        initialSort={{ key: "gpa", dir: "desc" }}
        onRowClick={(row) => setSelected(row)}
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label={t("common.department")} className="sm:w-44">
              <option value="all">{t("ui.allDepartments")}</option>
              {departments.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </Select>
            <Select value={status} onChange={(event) => setStatus(event.target.value)} aria-label={t("common.status")} className="sm:w-36">
              <option value="all">{t("ui.allStatuses")}</option>
              <option value="active">{t("common.active")}</option>
              <option value="probation">{t("common.probation")}</option>
              <option value="graduated">{t("common.graduated")}</option>
            </Select>
          </div>
        }
      />

      <Modal
        open={Boolean(selected)}
        onOpenChange={(next) => !next && setSelected(null)}
        title={selected?.name}
        description={selected ? `${selected.studentId} · ${selected.department}` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              {t("common.close")}
            </Button>
            <Button
              onClick={() =>
                toast({ variant: "success", title: t("ui.downloadTranscript"), description: `${selected?.name} · transcript.pdf (demo)` })
              }
            >
              <Icon name="download" size={15} />
              {t("ui.transcript")}
            </Button>
          </>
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
                { label: t("common.level"), value: String(selected.level) },
                { label: t("common.gpa"), value: selected.gpa.toFixed(2) },
                { label: t("common.credits"), value: String(selected.credits) },
                { label: t("common.advisor"), value: selected.advisor },
                { label: t("common.academicStanding"), value: selected.status === "probation" ? t("common.probation") : t("common.goodStanding") },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border p-3">
                  <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-[12px] font-medium text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-border p-3">
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>{t("common.progress")}</span>
                <span className="numeric">{selected.credits} / 132</span>
              </div>
              <Progress value={(selected.credits / 132) * 100} size="sm" tone="secondary" className="mt-2" />
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
