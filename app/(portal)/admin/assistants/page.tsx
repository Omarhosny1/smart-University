"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { StatusBadge } from "@/components/portal/status-badge";
import { adminAssistants, departments, type AdminAssistant } from "@/lib/mock-data";

export default function AdminAssistantsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [items, setItems] = useState<AdminAssistant[]>(adminAssistants);
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      items.filter((assistant) => {
        const matchesDepartment = department === "all" || assistant.department === department;
        const matchesStatus = status === "all" || assistant.status === status;
        return matchesDepartment && matchesStatus;
      }),
    [items, department, status],
  );

  const toggle = (assistant: AdminAssistant) => {
    const next = assistant.status === "active" ? "inactive" : "active";
    setItems((current) => current.map((item) => (item.id === assistant.id ? { ...item, status: next } : item)));
    toast({ variant: "success", title: t("ui.updated"), description: `${assistant.name} · ${t(`common.${next}`)}` });
  };

  const columns: DataTableColumn<AdminAssistant>[] = [
    {
      key: "name",
      header: t("common.name"),
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-medium text-foreground">{row.name}</p>
            <p className="truncate text-[9px] text-muted-foreground">{row.email}</p>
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
      key: "supervisor",
      header: t("common.advisor"),
      render: (row) => <span className="text-[11px] text-muted-foreground">{row.supervisor}</span>,
    },
    {
      key: "courses",
      header: t("common.courses"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.courses,
      render: (row) => <Badge tone="info">{row.courses}</Badge>,
    },
    {
      key: "sections",
      header: t("common.sections"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.sections,
      render: (row) => <Badge tone="neutral">{row.sections}</Badge>,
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
        <Button variant="ghost" size="sm" onClick={() => toggle(row)}>
          <Icon name={row.status === "active" ? "x-circle" : "user-check"} size={13} />
          {row.status === "active" ? t("ui.deactivate") : t("ui.activate")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("common.assistants")}`}
        title={t("page.admin.assistants.title")}
        description={t("page.admin.assistants.desc")}
        actions={
          <Button onClick={() => toast({ variant: "success", title: t("ui.inviteUser"), description: t("ui.inviteSent") })}>
            <Icon name="user-plus" size={15} />
            {t("ui.inviteUser")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.assistants")} value={items.length} icon="user-check" tone="primary" />
        <StatCard label={t("common.active")} value={items.filter((item) => item.status === "active").length} icon="check-circle" tone="success" />
        <StatCard label={t("common.sections")} value={items.reduce((sum, item) => sum + item.sections, 0)} icon="layers" tone="info" />
        <StatCard label={t("common.courses")} value={items.reduce((sum, item) => sum + item.courses, 0)} icon="library" tone="gold" />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.name} ${row.email} ${row.department} ${row.supervisor}`}
        initialSort={{ key: "name", dir: "asc" }}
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
              <option value="inactive">{t("common.inactive")}</option>
            </Select>
          </div>
        }
      />
    </div>
  );
}
