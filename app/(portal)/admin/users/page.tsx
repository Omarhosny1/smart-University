"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { StatusBadge } from "@/components/portal/status-badge";
import { adminUsers, departments, type AdminUser } from "@/lib/mock-data";

const roleTone = {
  student: "info",
  doctor: "primary",
  assistant: "gold",
  admin: "success",
} as const;

export default function AdminUsersPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [users, setUsers] = useState<AdminUser[]>(adminUsers);
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "student" as AdminUser["role"],
    department: "Computer Science",
  });

  const labelForRole = (value: AdminUser["role"]) => {
    if (value === "assistant") return t("common.assistant");
    return t(`role.${value}`);
  };

  const filtered = useMemo(
    () =>
      users.filter((user) => {
        const matchesRole = role === "all" || user.role === role;
        const matchesStatus = status === "all" || user.status === status;
        return matchesRole && matchesStatus;
      }),
    [users, role, status],
  );

  const addUser = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    const user: AdminUser = {
      id: `au-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      department: form.department,
      status: "pending",
      lastActive: t("ui.inviteSent"),
      joined: "Dec 12, 2026",
    };
    setUsers((current) => [user, ...current]);
    setOpen(false);
    setForm({ name: "", email: "", role: "student", department: "Computer Science" });
    toast({ variant: "success", title: t("ui.inviteSent"), description: `${user.name} · ${user.email}` });
  };

  const toggleStatus = (user: AdminUser) => {
    const next = user.status === "active" ? "inactive" : "active";
    setUsers((current) => current.map((item) => (item.id === user.id ? { ...item, status: next } : item)));
    toast({ variant: "success", title: t("ui.updated"), description: `${user.name} · ${t(`common.${next}`)}` });
  };

  const columns: DataTableColumn<AdminUser>[] = [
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
      key: "role",
      header: t("common.role"),
      align: "center",
      sortable: true,
      sortValue: (row) => row.role,
      render: (row) => <Badge tone={roleTone[row.role]}>{labelForRole(row.role)}</Badge>,
    },
    {
      key: "department",
      header: t("common.department"),
      sortable: true,
      sortValue: (row) => row.department,
      render: (row) => <span className="text-[11px] text-muted-foreground">{row.department}</span>,
    },
    {
      key: "status",
      header: t("common.status"),
      align: "center",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "lastActive",
      header: t("common.lastActive"),
      render: (row) => <span className="text-[10px] text-muted-foreground">{row.lastActive}</span>,
    },
    {
      key: "joined",
      header: t("common.joined"),
      sortable: true,
      sortValue: (row) => row.joined,
      render: (row) => <span className="text-[10px] text-muted-foreground">{row.joined}</span>,
    },
    {
      key: "actions",
      header: t("common.actions"),
      align: "end",
      render: (row) => (
        <Button variant="ghost" size="sm" onClick={() => toggleStatus(row)}>
          <Icon name={row.status === "active" ? "x-circle" : "user-check"} size={13} />
          {row.status === "active" ? t("ui.deactivate") : t("ui.activate")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("ui.userManagement")}`}
        title={t("page.admin.users.title")}
        description={t("page.admin.users.desc")}
        actions={
          <>
            <Button variant="secondary" onClick={() => toast({ variant: "info", title: t("ui.permissions"), description: t("common.demoNote") })}>
              <Icon name="shield" size={15} />
              {t("ui.permissions")}
            </Button>
            <Button onClick={() => setOpen(true)}>
              <Icon name="user-plus" size={15} />
              {t("ui.addUser")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("ui.totalUsers")} value={users.length} icon="users" tone="primary" />
        <StatCard label={t("common.active")} value={users.filter((user) => user.status === "active").length} icon="check-circle" tone="success" />
        <StatCard label={t("common.pending")} value={users.filter((user) => user.status === "pending").length} icon="timer" tone="gold" />
        <StatCard label={t("ui.roles")} value={4} icon="shield" tone="info" hint={t("ui.permissions")} />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(row) => row.id}
        getSearchText={(row) => `${row.name} ${row.email} ${row.department} ${row.role}`}
        initialSort={{ key: "name", dir: "asc" }}
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select value={role} onChange={(event) => setRole(event.target.value)} aria-label={t("common.role")} className="sm:w-36">
              <option value="all">{t("common.all")}</option>
              <option value="student">{t("role.student")}</option>
              <option value="doctor">{t("role.doctor")}</option>
              <option value="assistant">{t("common.assistant")}</option>
              <option value="admin">{t("role.admin")}</option>
            </Select>
            <Select value={status} onChange={(event) => setStatus(event.target.value)} aria-label={t("common.status")} className="sm:w-36">
              <option value="all">{t("common.all")}</option>
              <option value="active">{t("common.active")}</option>
              <option value="inactive">{t("common.inactive")}</option>
              <option value="pending">{t("common.pending")}</option>
            </Select>
          </div>
        }
      />

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("ui.addUser")}
        description={t("page.admin.users.desc")}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={addUser} disabled={!form.name.trim() || !form.email.trim()}>
              <Icon name="send" size={15} />
              {t("ui.inviteUser")}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <Field label={t("common.name")} required>
            <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </Field>
          <Field label={t("common.email")} required>
            <Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="name@smartuni.edu" />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t("common.role")}>
              <Select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as AdminUser["role"] })}>
                <option value="student">{t("role.student")}</option>
                <option value="doctor">{t("role.doctor")}</option>
                <option value="assistant">{t("common.assistant")}</option>
                <option value="admin">{t("role.admin")}</option>
              </Select>
            </Field>
            <Field label={t("common.department")}>
              <Select value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}>
                {departments.map((department) => (
                  <option key={department.id} value={department.name}>
                    {department.name}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <p className="rounded-lg border border-border bg-surface-muted/50 p-3 text-[10px] leading-relaxed text-muted-foreground">
            {t("common.demoNote")}
          </p>
        </div>
      </Modal>
    </div>
  );
}
