"use client";

import { useMemo } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { getMilitaryRecordFor, useMilitaryRecords } from "@/lib/military-store";
import { studentProfile } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const statusMeta = {
  passed: { tone: "success" as const, icon: "check-circle" as const, bar: "bg-success", soft: "bg-success-soft text-success border-success/25" },
  failed: { tone: "error" as const, icon: "x-circle" as const, bar: "bg-error", soft: "bg-error-soft text-error border-error/25" },
  notRegistered: { tone: "neutral" as const, icon: "info" as const, bar: "bg-muted-foreground/40", soft: "bg-surface-muted text-muted-foreground border-border" },
};

export default function StudentMilitaryEducationPage() {
  const { t, locale } = useLocale();
  const { records } = useMilitaryRecords();
  const record = useMemo(() => getMilitaryRecordFor(studentProfile.studentId, records), [records]);
  const status = record?.status ?? "notRegistered";
  const meta = statusMeta[status];
  const statusLabel = t(status === "notRegistered" ? "military.notRegistered" : status === "passed" ? "military.passed" : "military.failed");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={studentProfile.studentId}
        title={t("page.student.military.title")}
        description={t("page.student.military.desc")}
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Card className="overflow-hidden">
          <div className={cn("h-1.5 w-full", meta.bar)} aria-hidden="true" />
          <CardHeader className="items-start">
            <div>
              <CardTitle>{t("military.status")}</CardTitle>
              <CardDescription>{"Omar Hassan"} ? {studentProfile.studentId}</CardDescription>
            </div>
            <Badge tone={meta.tone} dot>
              {statusLabel}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className={cn("flex items-center gap-4 rounded-xl border p-4", meta.soft)}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface shadow-xs">
                <Icon name={meta.icon} size={22} />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-tight">{statusLabel}</p>
                <p className="mt-0.5 text-[12px] opacity-90">
                  {status === "notRegistered" ? t("military.noResultDesc") : (record?.courseBatch || t("military.courseBatch"))}
                </p>
              </div>
            </div>

            {status === "notRegistered" && !record?.announcementDate ? (
              <EmptyState
                icon="shield"
                title={t("military.noResult")}
                description={t("military.noResultDesc")}
                className="py-8"
              />
            ) : null}

            <dl className="grid gap-3 sm:grid-cols-2">
              {[
                [t("common.student"), record?.name ?? "Omar Hassan"],
                [t("common.student") + " ID", record?.studentId ?? studentProfile.studentId],
                [t("ui.academicYear"), record?.academicYear || "2025-2026"],
                [t("military.courseBatch"), record?.courseBatch || "?"],
                [t("military.announcementDate"), record?.announcementDate ? new Date(record.announcementDate).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", { dateStyle: "medium" }) : "?"],
                [t("common.lastActive"), record?.updatedAt ? new Date(record.updatedAt).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", { dateStyle: "medium" }) : "?"],
              ].map(([label, value]) => (
                <div key={String(label)} className="rounded-lg border border-border bg-surface-muted/40 px-4 py-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-[13px] font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t("military.notes")}</CardTitle>
              <CardDescription>{t("page.student.military.desc")}</CardDescription>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon name="file-text" size={16} />
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-border bg-surface-muted/30 p-4 text-[13px] leading-relaxed text-foreground">
              {record?.notes || t("military.noResultDesc")}
            </div>
            <div className="rounded-lg border border-info/20 bg-info-soft px-4 py-3 text-[11px] leading-relaxed text-muted-foreground">
              <p className="font-medium text-foreground">{t("common.help")}</p>
              <p className="mt-1">{locale === "ar" ? "????????? ?? ??????? ???????? ????? ?? ???? ??????." : "For military education inquiries, contact Student Affairs or use Complaints & Suggestions."}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
