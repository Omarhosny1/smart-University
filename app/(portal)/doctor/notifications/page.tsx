"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon, type IconName } from "@/components/ui/icon";
import { Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/cn";

interface DoctorNotification {
  id: string;
  type: "submission" | "attendance" | "exam" | "announcement" | "review";
  title: string;
  body: string;
  course?: string;
  time: string;
  read: boolean;
}

const seed: DoctorNotification[] = [
  {
    id: "dn1",
    type: "submission",
    title: "New video submission from Omar Hassan",
    body: "Design Patterns Presentation was submitted (8:24) and is ready for review.",
    course: "CS 390",
    time: "12 minutes ago",
    read: false,
  },
  {
    id: "dn2",
    type: "attendance",
    title: "Low attendance alert · CS 355",
    body: "Three students dropped below the 75% attendance threshold this week.",
    course: "CS 355",
    time: "1 hour ago",
    read: false,
  },
  {
    id: "dn3",
    type: "review",
    title: "Registrar approved your grade submission",
    body: "CS 342 midterm grades were approved and published to student records.",
    course: "CS 342",
    time: "3 hours ago",
    read: false,
  },
  {
    id: "dn4",
    type: "exam",
    title: "Exam builder draft is incomplete",
    body: "Machine Learning — Midterm 2 has 7 of 40 points unassigned. Complete it before publishing.",
    course: "CS 431",
    time: "Yesterday · 16:40",
    read: true,
  },
  {
    id: "dn5",
    type: "submission",
    title: "Mariam Al-Sayed submitted an assignment",
    body: "Query Optimization Explainer was uploaded and requires review.",
    course: "CS 342",
    time: "Yesterday · 11:05",
    read: true,
  },
  {
    id: "dn6",
    type: "announcement",
    title: "Final exam schedule published",
    body: "The Fall 2026 final exam timetable is now available in the academic portal.",
    time: "Dec 9 · 09:00",
    read: true,
  },
  {
    id: "dn7",
    type: "attendance",
    title: "QR attendance session completed",
    body: "CS 342 Section S1 recorded 51 present, 2 late, and 5 absent students.",
    course: "CS 342",
    time: "Dec 7 · 10:30",
    read: true,
  },
];

const typeMeta: Record<DoctorNotification["type"], { icon: IconName; tone: "primary" | "success" | "info" | "gold" | "warning" }> = {
  submission: { icon: "video", tone: "primary" },
  attendance: { icon: "check-square", tone: "info" },
  exam: { icon: "calendar-clock", tone: "warning" },
  announcement: { icon: "megaphone", tone: "gold" },
  review: { icon: "check-circle", tone: "success" },
};

export default function DoctorNotificationsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [items, setItems] = useState<DoctorNotification[]>(seed);
  const [tab, setTab] = useState<"all" | "unread">("all");
  const [type, setType] = useState("all");

  const visible = useMemo(
    () =>
      items.filter((item) => {
        const matchesTab = tab === "all" || !item.read;
        const matchesType = type === "all" || item.type === type;
        return matchesTab && matchesType;
      }),
    [items, tab, type],
  );

  const unread = items.filter((item) => !item.read).length;

  const markRead = (id: string) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, read: true } : item)));
  };

  const markAll = () => {
    setItems((current) => current.map((item) => ({ ...item, read: true })));
    toast({ variant: "success", title: t("common.markAllRead"), description: `${unread} ${t("common.unread").toLowerCase()}` });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("common.notifications")}`}
        title={t("page.doctor.notifications.title")}
        description={t("page.doctor.notifications.desc")}
        actions={
          <Button variant="secondary" onClick={markAll} disabled={unread === 0}>
            <Icon name="check-circle" size={15} />
            {t("common.markAllRead")}
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 shadow-xs" role="tablist" aria-label={t("common.filters")}>
          {(["all", "unread"] as const).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                tab === item
                  ? "bg-primary text-on-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item === "all" ? t("common.all") : t("common.unread")}
              <span className="numeric ms-1.5 text-[10px] opacity-70">
                {item === "all" ? items.length : unread}
              </span>
            </button>
          ))}
        </div>
        <Select value={type} onChange={(event) => setType(event.target.value)} aria-label={t("common.type")} className="sm:w-52">
          <option value="all">{t("common.all")}</option>
          <option value="submission">{t("common.submission")}</option>
          <option value="attendance">{t("common.attendance")}</option>
          <option value="exam">{t("common.exam")}</option>
          <option value="review">{t("common.reviewed")}</option>
          <option value="announcement">{t("common.announcements")}</option>
        </Select>
      </div>

      {visible.length === 0 ? (
        <Card>
          <EmptyState
            icon="inbox"
            title={t("common.noResults")}
            description={t("common.noResultsDesc")}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setTab("all");
                  setType("all");
                }}
              >
                {t("common.reset")}
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="space-y-2.5">
          {visible.map((item) => {
            const meta = typeMeta[item.type];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => markRead(item.id)}
                className={cn(
                  "relative flex w-full items-start gap-3.5 rounded-card border p-4 text-start shadow-card transition-[border-color,background-color]",
                  item.read
                    ? "border-border bg-surface hover:border-border-strong"
                    : "border-primary/20 bg-primary/[0.035] hover:border-primary/40",
                )}
              >
                <AnimatePresence initial={false}>
                  {!item.read ? (
                    <motion.span
                      key="unread"
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 24 }}
                      className="absolute end-4 top-4 h-2 w-2 rounded-full bg-primary"
                      aria-label={t("common.unread")}
                    />
                  ) : null}
                </AnimatePresence>
                <span
                  className={cn(
                    "icon-tile mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                    meta.tone === "success"
                      ? "bg-success-soft text-success"
                      : meta.tone === "warning"
                        ? "bg-warning-soft text-warning"
                        : meta.tone === "info"
                          ? "bg-info-soft text-info"
                          : meta.tone === "gold"
                            ? "bg-accent-soft text-accent-strong"
                            : "bg-primary/8 text-primary",
                  )}
                >
                  <Icon name={meta.icon} size={16} />
                </span>
                <div className="min-w-0 flex-1 pe-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className={cn("text-[13px] leading-snug text-foreground", item.read ? "font-medium" : "font-semibold")}>
                      {item.title}
                    </p>
                    {item.course ? <Badge tone="neutral">{item.course}</Badge> : null}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{item.body}</p>
                  <p className="mt-2 text-[10px] text-muted-foreground">{item.time}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3 text-[11px] text-muted-foreground">
        <span>{t("common.help")}: faculty@smartuni.edu</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => toast({ variant: "info", title: t("common.demo"), description: "Notification preferences are mocked." })}
        >
          {t("common.settings")}
        </Button>
      </div>
    </div>
  );
}
