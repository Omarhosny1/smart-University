"use client";

import { Badge, type BadgeTone } from "@/components/ui/badge";
import { useLocale } from "@/components/providers/locale-provider";

type StatusTone = { tone: BadgeTone; key: string };

const statusMap: Record<string, StatusTone> = {
  active: { tone: "success", key: "common.active" },
  inactive: { tone: "neutral", key: "common.inactive" },
  pending: { tone: "warning", key: "common.pending" },
  notStarted: { tone: "neutral", key: "common.notStarted" },
  inProgress: { tone: "info", key: "common.inProgress" },
  present: { tone: "success", key: "common.present" },
  absent: { tone: "error", key: "common.absent" },
  late: { tone: "warning", key: "common.late" },
  excused: { tone: "info", key: "common.excused" },
  graded: { tone: "success", key: "common.graded" },
  submitted: { tone: "info", key: "common.submitted" },
  reviewed: { tone: "success", key: "common.reviewed" },
  flagged: { tone: "error", key: "common.flagged" },
  open: { tone: "success", key: "common.open" },
  closed: { tone: "neutral", key: "common.closed" },
  draft: { tone: "neutral", key: "common.draft" },
  live: { tone: "success", key: "common.live" },
  scheduled: { tone: "info", key: "common.scheduled" },
  completed: { tone: "primary", key: "common.completed" },
  probation: { tone: "error", key: "common.probation" },
  graduated: { tone: "primary", key: "common.graduated" },
  atRisk: { tone: "warning", key: "common.atRisk" },
  inReview: { tone: "warning", key: "common.inReview" },
  underReview: { tone: "warning", key: "complaints.status.underReview" },
  resolved: { tone: "success", key: "complaints.status.resolved" },
  rejected: { tone: "error", key: "complaints.status.rejected" },
  passed: { tone: "success", key: "military.passed" },
  failed: { tone: "error", key: "military.failed" },
  notRegistered: { tone: "neutral", key: "military.notRegistered" },
  archived: { tone: "neutral", key: "common.archived" },
  available: { tone: "success", key: "common.available" },
  overdue: { tone: "error", key: "common.overdue" },
  upcoming: { tone: "info", key: "common.upcoming" },
};

export function StatusBadge({
  status,
  dot = true,
  className,
  label,
}: {
  status: string;
  dot?: boolean;
  className?: string;
  label?: string;
}) {
  const { t } = useLocale();
  const entry = statusMap[status] ?? { tone: "neutral" as BadgeTone, key: undefined };
  return (
    <Badge tone={entry.tone} dot={dot} className={className}>
      {label ?? (entry.key ? t(entry.key) : status)}
    </Badge>
  );
}
