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
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { doctorAttendanceSessions, doctorStudents, type AttendanceSession } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

type Mark = "present" | "late" | "absent";

export default function AttendanceManagementPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const [sessions, setSessions] = useState<AttendanceSession[]>(doctorAttendanceSessions);
  const [course, setCourse] = useState("all");
  const [status, setStatus] = useState("all");
  const [active, setActive] = useState<AttendanceSession | null>(null);
  const [marks, setMarks] = useState<Record<string, Mark>>({});

  const courses = useMemo(() => Array.from(new Set(sessions.map((session) => session.code))), [sessions]);
  const filtered = useMemo(
    () =>
      sessions.filter((session) => {
        const matchesCourse = course === "all" || session.code === course;
        const matchesStatus = status === "all" || session.status === status;
        return matchesCourse && matchesStatus;
      }),
    [sessions, course, status],
  );

  const totalPresent = sessions.reduce((sum, session) => sum + session.present, 0);
  const totalAbsent = sessions.reduce((sum, session) => sum + session.absent, 0);
  const rate = Math.round((totalPresent / Math.max(1, totalPresent + totalAbsent)) * 100);
  const completed = sessions.filter((session) => session.status === "completed").length;

  const openSession = (session: AttendanceSession) => {
    setActive(session);
    const next: Record<string, Mark> = {};
    doctorStudents.forEach((student, index) => {
      next[student.id] = index === 2 || index === 11 ? "absent" : index === 5 ? "late" : "present";
    });
    setMarks(next);
  };

  const saveAttendance = () => {
    if (!active) return;
    const present = Object.values(marks).filter((mark) => mark === "present").length;
    const late = Object.values(marks).filter((mark) => mark === "late").length;
    const absent = Object.values(marks).filter((mark) => mark === "absent").length;
    setSessions((current) =>
      current.map((session) =>
        session.id === active.id
          ? { ...session, present, late, absent, status: "completed" }
          : session,
      ),
    );
    toast({
      variant: "success",
      title: t("ui.updated"),
      description: `${active.code} · ${present} ${t("common.present").toLowerCase()} · ${absent} ${t("common.absent").toLowerCase()}`,
    });
    setActive(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("topbar.week")}`}
        title={t("page.doctor.attendance.title")}
        description={t("page.doctor.attendance.desc")}
        actions={
          <ButtonLink href="/doctor/qr" variant="secondary">
            <Icon name="qr-code" size={15} />
            {t("nav.qrAttendance")}
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("common.attendanceRate")} value={rate} unit="%" icon="check-circle" tone="success" />
        <StatCard label={t("common.completed")} value={completed} icon="clipboard-check" tone="primary" />
        <StatCard label={t("common.absent")} value={totalAbsent} icon="x-circle" tone="error" />
        <StatCard label={t("common.live")} value={sessions.filter((session) => session.status === "live").length} icon="activity" tone="gold" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Select value={course} onChange={(event) => setCourse(event.target.value)} className="sm:w-48" aria-label={t("common.course")}>
          <option value="all">{t("ui.allCourses")}</option>
          {courses.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </Select>
        <Select value={status} onChange={(event) => setStatus(event.target.value)} className="sm:w-40" aria-label={t("common.status")}>
          <option value="all">{t("common.all")}</option>
          <option value="completed">{t("common.completed")}</option>
          <option value="live">{t("common.live")}</option>
          <option value="scheduled">{t("common.scheduled")}</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="calendar" title={t("common.noResults")} description={t("common.noResultsDesc")} />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((session) => {
            const total = session.present + session.absent + session.late;
            const percent = total ? Math.round((session.present / total) * 100) : 0;
            return (
              <Card key={session.id} className="flex flex-col">
                <CardHeader>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Icon name="check-square" size={14} />
                      </span>
                      <div className="min-w-0">
                        <CardTitle className="truncate text-[13px]">{session.code}</CardTitle>
                        <p className="truncate text-[9px] text-muted-foreground">{session.course}</p>
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={session.status} />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-3">
                  <div className="space-y-1.5 text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Icon name="calendar" size={12} className="text-secondary" />
                      {formatDate(session.date, locale)} · {session.time}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Icon name="map-pin" size={12} className="text-secondary" />
                      {session.room}
                    </div>
                  </div>

                  {session.status === "scheduled" ? (
                    <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted/40 p-3 text-center text-[10px] text-muted-foreground">
                      {t("common.scheduled")} · {t("common.attendance")}
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-lg bg-success-soft px-2 py-1.5 text-center">
                        <p className="numeric text-[13px] font-semibold text-success">{session.present}</p>
                        <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.present")}</p>
                      </div>
                      <div className="rounded-lg bg-warning-soft px-2 py-1.5 text-center">
                        <p className="numeric text-[13px] font-semibold text-warning">{session.late}</p>
                        <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.late")}</p>
                      </div>
                      <div className="rounded-lg bg-error-soft px-2 py-1.5 text-center">
                        <p className="numeric text-[13px] font-semibold text-error">{session.absent}</p>
                        <p className="text-[8px] uppercase tracking-[0.08em] text-muted-foreground">{t("common.absent")}</p>
                      </div>
                    </div>
                  )}

                  {session.status !== "scheduled" ? (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] text-muted-foreground">
                        <span>{t("common.attendanceRate")}</span>
                        <span className="numeric">{percent}%</span>
                      </div>
                      <Progress value={percent} size="sm" tone={percent >= 85 ? "success" : "warning"} />
                    </div>
                  ) : null}

                  <Button
                    variant={session.status === "live" ? "primary" : "secondary"}
                    size="sm"
                    className="mt-auto w-full"
                    onClick={() => openSession(session)}
                  >
                    <Icon name="check-square" size={13} />
                    {t("ui.quickRecord")}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(active)}
        onOpenChange={(next) => !next && setActive(null)}
        title={active ? `${active.code} · ${active.course}` : ""}
        description={active ? `${formatDate(active.date, locale)} · ${active.time} · ${active.room}` : undefined}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setActive(null)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={saveAttendance}>{t("common.save")}</Button>
          </>
        }
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-muted/50 px-3 py-2">
            <span className="text-[10px] text-muted-foreground">
              {doctorStudents.length} {t("common.students").toLowerCase()}
            </span>
            <div className="flex gap-2">
              {(["present", "late", "absent"] as Mark[]).map((mark) => (
                <Badge
                  key={mark}
                  tone={mark === "present" ? "success" : mark === "late" ? "warning" : "error"}
                >
                  {Object.values(marks).filter((value) => value === mark).length} {t(`common.${mark}`)}
                </Badge>
              ))}
            </div>
          </div>
          <div className="max-h-[50vh] space-y-1.5 overflow-y-auto pe-1">
            {doctorStudents.map((student) => (
              <div key={student.id} className="flex items-center gap-2.5 rounded-lg border border-border p-2">
                <Avatar name={student.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-foreground">{student.name}</p>
                  <p className="text-[9px] text-muted-foreground">{student.studentId}</p>
                </div>
                <div className="flex gap-1">
                  {(["present", "late", "absent"] as Mark[]).map((mark) => (
                    <button
                      key={mark}
                      type="button"
                      onClick={() => setMarks((current) => ({ ...current, [student.id]: mark }))}
                      className={cn(
                        "rounded-md border px-2 py-1 text-[9px] font-medium transition-colors",
                        marks[student.id] === mark
                          ? mark === "present"
                            ? "border-success bg-success text-white"
                            : mark === "late"
                              ? "border-warning bg-warning text-white"
                              : "border-error bg-error text-white"
                          : "border-border text-muted-foreground hover:bg-surface-muted",
                      )}
                    >
                      {t(`common.${mark}`)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
