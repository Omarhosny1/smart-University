"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/dialog";
import { Field, Input, Select, SwitchField } from "@/components/ui/input";
import { Icon, type IconName } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { Tabs } from "@/components/ui/tabs";

type ConfirmKind = null | "cache" | "term" | "reset";

const gradingScale = [
  { grade: "A+", points: "4.00" },
  { grade: "A", points: "4.00" },
  { grade: "B+", points: "3.50" },
  { grade: "B", points: "3.00" },
  { grade: "C+", points: "2.50" },
  { grade: "C", points: "2.00" },
  { grade: "D", points: "1.00" },
  { grade: "F", points: "0.00" },
];

const serviceMeta: { key: string; icon: IconName; connected: boolean }[] = [
  { key: "settings.emailGateway", icon: "mail", connected: true },
  { key: "settings.videoPlatform", icon: "video", connected: true },
  { key: "settings.librarySystem", icon: "book", connected: false },
  { key: "settings.selfService", icon: "graduation-cap", connected: false },
];

const timezones = ["Asia/Riyadh", "Africa/Cairo", "Asia/Dubai", "Europe/London", "UTC"];
const terms = ["Fall 2026", "Spring 2027", "Summer 2027"];
const timeouts = [15, 30, 60, 120];

export default function AdminSettingsPage() {
  const { t } = useLocale();
  const { toast } = useToast();

  const [institutionName, setInstitutionName] = useState("Smart University");
  const [supportEmail, setSupportEmail] = useState("registrar@smartuni.edu");
  const [language, setLanguage] = useState("en");
  const [timezone, setTimezone] = useState("Asia/Riyadh");

  const [registrationOpen, setRegistrationOpen] = useState(true);
  const [allowSignups, setAllowSignups] = useState(false);
  const [maintenance, setMaintenance] = useState(false);
  const [defaultRole, setDefaultRole] = useState("student");

  const [academicYear, setAcademicYear] = useState("2026 – 2027");
  const [currentTerm, setCurrentTerm] = useState("Fall 2026");
  const [termStart, setTermStart] = useState("2026-09-01");
  const [termEnd, setTermEnd] = useState("2026-12-24");

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const [twoFactor, setTwoFactor] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [passwordPolicy, setPasswordPolicy] = useState("strong");

  const [serviceState, setServiceState] = useState<boolean[]>(
    serviceMeta.map((service) => service.connected),
  );

  const [confirm, setConfirm] = useState<ConfirmKind>(null);

  const connectedCount = useMemo(
    () => serviceState.filter(Boolean).length,
    [serviceState],
  );

  const save = () => {
    toast({ variant: "success", title: t("settings.savedToast"), description: institutionName });
  };

  const publishAll = () => {
    toast({
      variant: "success",
      title: t("ui.published"),
      description: t("settings.publishAllDesc"),
    });
  };

  const toggleService = (index: number) => {
    const next = !serviceState[index];
    setServiceState((current) => current.map((value, i) => (i === index ? next : value)));
    toast({
      variant: next ? "success" : "info",
      title: next ? t("settings.connected") : t("settings.notConnected"),
      description: t(serviceMeta[index].key),
    });
  };

  const runBackup = () => {
    toast({ variant: "success", title: t("ui.savedToast"), description: t("settings.backupDesc") });
  };

  const confirmContent: Record<
    Exclude<ConfirmKind, null>,
    { title: string; description: string; confirmLabel: string; toastTitle: string }
  > = {
    cache: {
      title: t("settings.purgeCache"),
      description: t("settings.purgeCacheDesc"),
      confirmLabel: t("settings.purgeCache"),
      toastTitle: t("settings.purgeCache"),
    },
    term: {
      title: t("settings.archiveTerm"),
      description: t("settings.archiveTermDesc"),
      confirmLabel: t("settings.archiveTerm"),
      toastTitle: t("settings.archiveTerm"),
    },
    reset: {
      title: t("settings.resetDemo"),
      description: t("settings.resetDemoDesc"),
      confirmLabel: t("settings.resetDemo"),
      toastTitle: t("settings.resetDemo"),
    },
  };

  const generalTab = (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("settings.institutionProfile")}</CardTitle>
            <CardDescription>{t("settings.institutionProfileDesc")}</CardDescription>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon name="graduation-cap" size={17} />
          </span>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Field label={t("settings.institutionName")} htmlFor="inst-name">
            <Input
              id="inst-name"
              value={institutionName}
              onChange={(event) => setInstitutionName(event.target.value)}
            />
          </Field>
          <Field label={t("settings.supportEmail")} htmlFor="support-email">
            <Input
              id="support-email"
              type="email"
              value={supportEmail}
              onChange={(event) => setSupportEmail(event.target.value)}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("ui.defaultLanguage")} htmlFor="default-language">
              <Select
                id="default-language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </Select>
            </Field>
            <Field label={t("ui.timezone")} htmlFor="timezone">
              <Select
                id="timezone"
                value={timezone}
                onChange={(event) => setTimezone(event.target.value)}
              >
                {timezones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("settings.platformPrefs")}</CardTitle>
            <CardDescription>{t("ui.general")}</CardDescription>
          </div>
          <Badge tone={maintenance ? "warning" : "success"} dot>
            {maintenance ? t("settings.maintenance") : t("common.active")}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <SwitchField
            label={t("settings.registrationOpen")}
            description={t("settings.registrationDesc")}
            checked={registrationOpen}
            onChange={setRegistrationOpen}
          />
          <div className="border-t border-border" />
          <SwitchField
            label={t("settings.allowSignups")}
            description={t("settings.signupsDesc")}
            checked={allowSignups}
            onChange={setAllowSignups}
          />
          <div className="border-t border-border" />
          <SwitchField
            label={t("settings.maintenance")}
            description={t("settings.maintenanceDesc")}
            checked={maintenance}
            onChange={setMaintenance}
          />
          <div className="border-t border-border" />
          <Field label={t("settings.defaultRole")} htmlFor="default-role">
            <Select
              id="default-role"
              value={defaultRole}
              onChange={(event) => setDefaultRole(event.target.value)}
            >
              <option value="student">{t("role.student")}</option>
              <option value="doctor">{t("role.doctor")}</option>
              <option value="admin">{t("role.admin")}</option>
            </Select>
          </Field>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <div>
            <CardTitle>{t("settings.backup")}</CardTitle>
            <CardDescription>{t("settings.backupDesc")}</CardDescription>
          </div>
          <Button variant="secondary" onClick={runBackup}>
            <Icon name="database" size={15} />
            {t("settings.runBackup")}
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          {[
            { label: t("settings.lastBackup"), value: "Today · 03:00", icon: "clock" as IconName },
            { label: t("settings.storageUsed"), value: "68%", icon: "database" as IconName },
            { label: t("settings.uptime"), value: "99.98%", icon: "activity" as IconName },
          ].map((item) => (
            <div key={item.label} className="min-w-0 rounded-lg border border-border p-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Icon name={item.icon} size={14} className="shrink-0" />
                <span className="min-w-0 text-[10px] font-medium uppercase tracking-[0.08em]">
                  {item.label}
                </span>
              </div>
              <p className="numeric mt-1.5 text-sm font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const academicTab = (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("settings.termConfig")}</CardTitle>
            <CardDescription>{t("ui.academic")}</CardDescription>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
            <Icon name="calendar" size={17} />
          </span>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Field label={t("settings.academicYear")} htmlFor="academic-year">
            <Input
              id="academic-year"
              value={academicYear}
              onChange={(event) => setAcademicYear(event.target.value)}
            />
          </Field>
          <Field label={t("settings.currentTerm")} htmlFor="current-term">
            <Select
              id="current-term"
              value={currentTerm}
              onChange={(event) => setCurrentTerm(event.target.value)}
            >
              {terms.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </Select>
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("settings.termStart")} htmlFor="term-start">
              <Input
                id="term-start"
                type="date"
                value={termStart}
                onChange={(event) => setTermStart(event.target.value)}
              />
            </Field>
            <Field label={t("settings.termEnd")} htmlFor="term-end">
              <Input
                id="term-end"
                type="date"
                value={termEnd}
                onChange={(event) => setTermEnd(event.target.value)}
              />
            </Field>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("settings.gradingScale")}</CardTitle>
            <CardDescription>{t("settings.gradingScaleDesc")}</CardDescription>
          </div>
          <Badge tone="neutral">4.00</Badge>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {gradingScale.map((row) => (
              <div
                key={row.grade}
                className="rounded-lg border border-border p-2.5 text-center"
              >
                <p className="text-sm font-semibold text-foreground">{row.grade}</p>
                <p className="numeric text-[10px] text-muted-foreground">{row.points}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const notificationsTab = (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{t("settings.notificationChannels")}</CardTitle>
          <CardDescription>{t("common.notifications")}</CardDescription>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
          <Icon name="bell" size={17} />
        </span>
      </CardHeader>
      <CardContent className="space-y-4">
        <SwitchField
          label={t("settings.emailNotifications")}
          description={t("settings.emailNotificationsDesc")}
          checked={emailNotifications}
          onChange={setEmailNotifications}
        />
        <div className="border-t border-border" />
        <SwitchField
          label={t("settings.pushNotifications")}
          description={t("settings.pushNotificationsDesc")}
          checked={pushNotifications}
          onChange={setPushNotifications}
        />
        <div className="border-t border-border" />
        <SwitchField
          label={t("settings.weeklyDigest")}
          description={t("settings.weeklyDigestDesc")}
          checked={weeklyDigest}
          onChange={setWeeklyDigest}
        />
      </CardContent>
    </Card>
  );

  const securityTab = (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("settings.securityAccess")}</CardTitle>
            <CardDescription>{t("ui.twoFactor")}</CardDescription>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon name="shield" size={17} />
          </span>
        </CardHeader>
        <CardContent className="space-y-4">
          <SwitchField
            label={t("settings.twoFactor")}
            description={t("settings.twoFactorDesc")}
            checked={twoFactor}
            onChange={setTwoFactor}
          />
          <div className="border-t border-border" />
          <Field
            label={t("settings.sessionTimeout")}
            hint={t("settings.sessionTimeoutDesc")}
            htmlFor="session-timeout"
          >
            <Select
              id="session-timeout"
              value={sessionTimeout}
              onChange={(event) => setSessionTimeout(event.target.value)}
            >
              {timeouts.map((minutes) => (
                <option key={minutes} value={String(minutes)}>
                  {minutes} {t("settings.minutes")}
                </option>
              ))}
            </Select>
          </Field>
          <Field
            label={t("settings.passwordPolicy")}
            hint={t("settings.passwordPolicyDesc")}
            htmlFor="password-policy"
          >
            <Select
              id="password-policy"
              value={passwordPolicy}
              onChange={(event) => setPasswordPolicy(event.target.value)}
            >
              <option value="standard">{t("settings.policyStandard")}</option>
              <option value="strong">{t("settings.policyStrong")}</option>
              <option value="strict">{t("settings.policyStrict")}</option>
            </Select>
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>{t("settings.activeSessions")}</CardTitle>
            <CardDescription>{t("settings.activeSessionsDesc")}</CardDescription>
          </div>
          <Badge tone="info">3</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { device: t("settings.thisDevice"), meta: "Chrome · Riyadh", icon: "monitor" as IconName, current: true },
            { device: "iPhone 15", meta: "Safari · Jeddah", icon: "smartphone" as IconName, current: false },
            { device: "iPad Air", meta: "Safari · Riyadh", icon: "smartphone" as IconName, current: false },
          ].map((session) => (
            <div
              key={session.device}
              className="flex flex-col gap-3 rounded-lg border border-border p-2.5 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                  <Icon name={session.icon} size={15} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-medium text-foreground">{session.device}</p>
                  <p className="truncate text-[10px] text-muted-foreground">{session.meta}</p>
                </div>
              </div>
              {session.current ? <Badge tone="success" dot className="w-fit sm:ms-auto">{t("common.active")}</Badge> : null}
            </div>
          ))}
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => toast({ variant: "info", title: t("settings.signOutAll") })}
          >
            <Icon name="logout" size={15} className="rtl:rotate-180" />
            {t("settings.signOutAll")}
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const integrationsTab = (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{t("settings.connectedServices")}</CardTitle>
          <CardDescription>{t("settings.connectedServicesDesc")}</CardDescription>
        </div>
        <Badge tone="neutral">
          {connectedCount}/{serviceMeta.length}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        {serviceMeta.map((service, index) => (
          <div
            key={service.key}
            className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <Icon name={service.icon} size={16} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-foreground">
                  {t(service.key)}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {serviceState[index] ? t("settings.connected") : t("settings.notConnected")}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge tone={serviceState[index] ? "success" : "neutral"} dot>
                {serviceState[index] ? t("settings.connected") : t("settings.notConnected")}
              </Badge>
              <Button
                variant={serviceState[index] ? "secondary" : "primary"}
                size="sm"
                onClick={() => toggleService(index)}
              >
                {serviceState[index] ? t("settings.disconnect") : t("settings.connect")}
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );

  const dangerTab = (
    <Card className="border-error/20 bg-error-soft/40">
      <CardHeader>
        <div>
          <CardTitle className="text-error">{t("settings.dangerZone")}</CardTitle>
          <CardDescription>{t("settings.dangerZoneDesc")}</CardDescription>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-error-soft text-error">
          <Icon name="alert-triangle" size={17} />
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        {(
          [
            { kind: "cache" as const, icon: "refresh" as IconName },
            { kind: "term" as const, icon: "archive" as IconName },
            { kind: "reset" as const, icon: "trash" as IconName },
          ] as const
        ).map((item) => {
          const content = confirmContent[item.kind];
          return (
            <div
              key={item.kind}
              className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-error-soft text-error">
                  <Icon name={item.icon} size={15} />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-foreground">{content.title}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                    {content.description}
                  </p>
                </div>
              </div>
              <Button
                variant="danger"
                size="sm"
                className="shrink-0 self-start sm:self-auto"
                onClick={() => setConfirm(item.kind)}
              >
                {content.confirmLabel}
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );

  const activeConfirm = confirm ? confirmContent[confirm] : null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${t("topbar.term")} · ${t("common.settings")}`}
        title={t("page.admin.settings.title")}
        description={t("page.admin.settings.desc")}
        actions={
          <>
            <Button variant="secondary" onClick={publishAll}>
              <Icon name="send" size={15} />
              {t("settings.publishAll")}
            </Button>
            <Button onClick={save}>
              <Icon name="check" size={15} />
              {t("common.saveChanges")}
            </Button>
          </>
        }
      />

      <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-muted/50 px-4 py-3">
        <Icon name="info" size={16} className="mt-0.5 shrink-0 text-info" />
        <p className="min-w-0 text-[11px] leading-relaxed text-muted-foreground">{t("common.demoNote")}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("settings.storageUsed")}
          value="68"
          unit="%"
          icon="database"
          tone="info"
          footer={<Progress value={68} tone="secondary" size="sm" />}
        />
        <StatCard
          label={t("settings.uptime")}
          value="99.98"
          unit="%"
          icon="activity"
          tone="success"
          trend={{ value: "30d", positive: true }}
        />
        <StatCard
          label={t("ui.activeUsers")}
          value="3,842"
          icon="users"
          tone="primary"
          hint={t("common.thisWeek")}
        />
        <StatCard
          label={t("settings.connected")}
          value={`${connectedCount}/${serviceMeta.length}`}
          icon="link"
          tone="gold"
          hint={t("settings.services")}
        />
      </div>

      <Tabs
        items={[
          { value: "general", label: t("ui.general"), content: generalTab },
          { value: "academic", label: t("ui.academic"), content: academicTab },
          { value: "notifications", label: t("common.notifications"), content: notificationsTab },
          { value: "security", label: t("common.security"), content: securityTab },
          { value: "integrations", label: t("settings.connectedServices"), content: integrationsTab },
          { value: "danger", label: t("settings.dangerZone"), content: dangerTab },
        ]}
      />

      <ConfirmDialog
        open={confirm !== null}
        onOpenChange={(open) => {
          if (!open) setConfirm(null);
        }}
        title={activeConfirm?.title ?? ""}
        description={activeConfirm?.description ?? ""}
        confirmLabel={activeConfirm?.confirmLabel}
        onConfirm={() => {
          if (activeConfirm) {
            toast({
              variant: "success",
              title: activeConfirm.toastTitle,
              description: t("common.confirmMessage"),
            });
          }
          setConfirm(null);
        }}
      />
    </div>
  );
}
