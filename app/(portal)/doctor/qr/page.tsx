"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { IconSwap } from "@/components/motion/icon-swap";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { doctorAttendanceSessions, doctorCourses, doctorSections, qrCheckIns } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";

function buildMatrix(seed: string, size = 25) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  const random = () => {
    hash = (Math.imul(hash, 1664525) + 1013904223) >>> 0;
    return hash / 4294967296;
  };

  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => random() > 0.54),
  );

  const finder = (row: number, col: number) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const y = row + r;
        const x = col + c;
        if (y < 0 || x < 0 || y >= size || x >= size) continue;
        const edge = r === 0 || r === 6 || c === 0 || c === 6;
        const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[y][x] = edge || core;
      }
    }
  };

  finder(0, 0);
  finder(0, size - 7);
  finder(size - 7, 0);
  return grid;
}

function QrCode({ value }: { value: string }) {
  const matrix = useMemo(() => buildMatrix(value), [value]);
  return (
    <div className="rounded-2xl bg-white p-3 text-foreground shadow-sm">
      <svg viewBox="0 0 25 25" className="h-52 w-52" role="img" aria-label={value} shapeRendering="crispEdges">
        {matrix.map((row, rowIndex) =>
          row.map((cell, colIndex) =>
            cell ? (
              <rect key={`${rowIndex}-${colIndex}`} x={colIndex} y={rowIndex} width="1" height="1" fill="currentColor" />
            ) : null,
          ),
        )}
      </svg>
    </div>
  );
}

export default function QrAttendancePage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [course, setCourse] = useState(doctorCourses[1]?.code ?? "CS 342");
  const [section, setSection] = useState("S1");
  const [duration, setDuration] = useState("10");
  const [code, setCode] = useState("CS342-9F2A");

  const sections = useMemo(
    () => doctorSections.filter((item) => item.code === course),
    [course],
  );
  const present = qrCheckIns.filter((item) => item.status === "present").length;
  const late = qrCheckIns.filter((item) => item.status === "late").length;
  const absent = qrCheckIns.filter((item) => item.status === "absent").length;
  const completed = doctorAttendanceSessions.filter((session) => session.status === "completed").slice(0, 4);

  const generate = () => {
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const next = `${course.replace(/\s/g, "")}-${suffix}`;
    setCode(next);
    toast({
      variant: "success",
      title: t("ui.regenerate"),
      description: `${next} · ${duration} ${t("common.minutes").toLowerCase()}`,
    });
  };

  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => undefined);
    }
    setCopied(true);
    toast({ variant: "info", title: t("common.copied"), description: code });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("common.live")} ${t("ui.session").toLowerCase()}`}
        title={t("page.doctor.qr.title")}
        description={t("page.doctor.qr.desc")}
        actions={
          <Button onClick={generate}>
            <Icon name="refresh" size={15} />
            {t("ui.regenerate")}
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("ui.checkIns")} value={qrCheckIns.length - absent} icon="scan-line" tone="primary" />
        <StatCard label={t("common.present")} value={present} icon="check-circle" tone="success" />
        <StatCard label={t("common.late")} value={late} icon="clock" tone="gold" />
        <StatCard label={t("common.absent")} value={absent} icon="x-circle" tone="error" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-secondary to-gold" aria-hidden="true" />
          <CardHeader>
            <div>
              <CardTitle>{t("ui.sessionCode")}</CardTitle>
              <CardDescription>
                {course} · {section} · {t(`common.${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"][0].toLowerCase()}`)}
              </CardDescription>
            </div>
            <Badge tone="success" dot>
              {t("common.live")}
            </Badge>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-5">
            <QrCode value={code} />
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{t("ui.scanToCheckIn")}</p>
              <div className="mt-1.5 flex items-center justify-center gap-2">
                <span className="numeric rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-lg font-semibold tracking-[0.16em] text-foreground">
                  {code}
                </span>
                <Button variant="ghost" size="sm" onClick={copy} aria-label={t("common.copy")}>
                  <IconSwap name={copied ? "check" : "copy"} size={15} className={copied ? "text-success" : undefined} />
                </Button>
              </div>
              <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
                <Icon name="clock" size={11} />
                {t("ui.expiresIn")} {duration}:00
              </p>
            </div>

            <div className="grid w-full gap-3 border-t border-border pt-4 sm:grid-cols-3">
              <div>
                <p className="mb-1 text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.course")}</p>
                <Select
                  value={course}
                  onChange={(event) => {
                    setCourse(event.target.value);
                    const first = doctorSections.find((item) => item.code === event.target.value);
                    if (first) setSection(first.name);
                  }}
                  aria-label={t("common.course")}
                >
                  {doctorCourses.map((item) => (
                    <option key={item.id} value={item.code}>
                      {item.code}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <p className="mb-1 text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.section")}</p>
                <Select value={section} onChange={(event) => setSection(event.target.value)} aria-label={t("common.section")}>
                  {(sections.length ? sections : [{ id: "default", name: "S1" }] as { id: string; name: string }[]).map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <p className="mb-1 text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.duration")}</p>
                <Select value={duration} onChange={(event) => setDuration(event.target.value)} aria-label={t("common.duration")}>
                  {["5", "10", "15", "20"].map((value) => (
                    <option key={value} value={value}>
                      {value} {t("common.minutes").toLowerCase()}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <Button className="w-full" onClick={generate}>
              <Icon name="play" size={15} />
              {t("ui.startSession")}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.liveCheckIns")}</CardTitle>
                <CardDescription>{qrCheckIns.length - absent} / {qrCheckIns.length} {t("common.students").toLowerCase()}</CardDescription>
              </div>
              <Badge tone="gold">{t("common.live")}</Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <Progress value={((qrCheckIns.length - absent) / qrCheckIns.length) * 100} tone="success" size="sm" />
              <div className="max-h-72 space-y-2 overflow-y-auto pe-1">
                {qrCheckIns.map((student) => (
                  <div key={student.id} className="flex items-center gap-2.5 rounded-lg border border-border p-2">
                    <Avatar name={student.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-foreground">{student.name}</p>
                      <p className="text-[9px] text-muted-foreground">{student.studentId}</p>
                    </div>
                    <span className="text-[10px] text-muted-foreground">{student.time}</span>
                    <StatusBadge status={student.status} dot={false} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>{t("ui.recentSessions")}</CardTitle>
                <CardDescription>{t("page.doctor.attendance.desc")}</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => toast({ variant: "info", title: t("common.viewAll") })}>
                {t("common.viewAll")}
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {completed.map((session) => {
                const total = session.present + session.late + session.absent;
                const percent = Math.round((session.present / total) * 100);
                return (
                  <div key={session.id} className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                      <Icon name="calendar" size={14} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-foreground">
                        {session.code} · {session.course}
                      </p>
                      <p className="text-[9px] text-muted-foreground">
                        {formatDate(session.date, locale)} · {session.present}/{total}
                      </p>
                    </div>
                    <Badge tone={percent >= 90 ? "success" : "warning"}>{percent}%</Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
