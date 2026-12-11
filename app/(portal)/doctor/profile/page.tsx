"use client";

import { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Field, Input, Select, SwitchField, Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Tabs } from "@/components/ui/tabs";
import { doctorCourses } from "@/lib/mock-data";
import { roleProfiles } from "@/lib/nav";
import { cn } from "@/lib/cn";

const profile = {
  name: roleProfiles.doctor.name,
  email: roleProfiles.doctor.email,
  phone: "+20 100 987 6543",
  office: "Building B · Office 214",
  title: "Associate Professor",
  department: "Computer Science",
  employeeId: "FAC-2014-019",
  joined: "February 2014",
  bio: "Researches applied machine learning and intelligent systems. Teaches graduate-level ML and supervises capstone projects in data engineering.",
};

export default function DoctorProfilePage() {
  const { t, locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [twoFactor, setTwoFactor] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(false);
  const [officeHours, setOfficeHours] = useState(true);
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
    toast({ variant: "success", title: t("ui.savedToast"), description: "Profile updated (demo)." });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t("ui.personalInfo")}
        title={t("page.doctor.profile.title")}
        description={t("page.doctor.profile.desc")}
        actions={
          <Button onClick={save}>
            <Icon name="check" size={15} />
            {saved ? t("ui.saved") : t("common.saveChanges")}
          </Button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
        <div className="space-y-4">
          <Card>
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="relative">
                <Avatar name={profile.name} size="xl" className="h-20 w-20 text-2xl" />
                <span className="absolute -bottom-1 -end-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface bg-success text-white">
                  <Icon name="check" size={13} />
                </span>
              </div>
              <p className="mt-3 font-display text-lg font-medium text-foreground">{profile.name}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{profile.email}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                <Badge tone="gold">{profile.title}</Badge>
                <Badge tone="primary">{profile.department}</Badge>
              </div>
              <div className="mt-5 w-full space-y-2.5 border-t border-border pt-4 text-start">
                {[
                  { icon: "mail" as const, value: profile.email },
                  { icon: "phone" as const, value: profile.phone },
                  { icon: "map-pin" as const, value: profile.office },
                ].map((row) => (
                  <div key={row.icon} className="flex items-center gap-2.5 text-[11px] text-muted-foreground">
                    <Icon name={row.icon} size={13} className="shrink-0" />
                    <span className="truncate">{row.value}</span>
                  </div>
                ))}
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4 w-full"
                onClick={() => toast({ variant: "info", title: t("ui.changePhoto"), description: t("ui.photoHint") })}
              >
                <Icon name="camera" size={14} />
                {t("ui.changePhoto")}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-2.5 p-4">
              {[
                { label: t("common.code"), value: profile.employeeId, icon: "key" as const },
                { label: t("common.courses"), value: doctorCourses.map((course) => course.code).join(", "), icon: "graduation-cap" as const },
                { label: t("common.joined"), value: profile.joined, icon: "calendar" as const },
                { label: t("common.officeHours"), value: "Tue & Thu · 11:00–13:00", icon: "clock" as const },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                    <Icon name={row.icon} size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{row.label}</p>
                    <p className="mt-0.5 text-[11px] font-medium leading-snug text-foreground">{row.value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="p-1">
          <Tabs
            className="p-4"
            items={[
              {
                value: "personal",
                label: t("ui.personalInfo"),
                content: (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label={t("ui.firstName")} htmlFor="fac-first">
                        <Input id="fac-first" defaultValue="Layla" />
                      </Field>
                      <Field label={t("ui.lastName")} htmlFor="fac-last">
                        <Input id="fac-last" defaultValue="Al-Mansoori" />
                      </Field>
                      <Field label={t("common.email")} htmlFor="fac-email">
                        <Input id="fac-email" type="email" defaultValue={profile.email} />
                      </Field>
                      <Field label={t("common.phone")} htmlFor="fac-phone">
                        <Input id="fac-phone" defaultValue={profile.phone} />
                      </Field>
                      <Field label={t("ui.officeLocation")} htmlFor="fac-office">
                        <Input id="fac-office" defaultValue={profile.office} />
                      </Field>
                      <Field label={t("common.officeHours")} htmlFor="fac-hours">
                        <Input id="fac-hours" defaultValue="Tue & Thu · 11:00–13:00" />
                      </Field>
                    </div>
                    <Field label={t("ui.bio")} htmlFor="fac-bio">
                      <Textarea id="fac-bio" rows={4} defaultValue={profile.bio} />
                    </Field>
                    <div className="flex justify-end gap-2 border-t border-border pt-4">
                      <Button variant="secondary">{t("common.reset")}</Button>
                      <Button onClick={save}>{t("common.saveChanges")}</Button>
                    </div>
                  </div>
                ),
              },
              {
                value: "professional",
                label: t("ui.general"),
                content: (
                  <div className="space-y-4">
                    <dl className="grid gap-2 sm:grid-cols-2">
                      {[
                        [t("ui.title"), profile.title],
                        [t("common.department"), profile.department],
                        [t("common.code"), profile.employeeId],
                        [t("common.joined"), profile.joined],
                        [t("common.role"), t("role.doctor")],
                        [t("common.officeHours"), "Tue & Thu · 11:00–13:00"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-lg border border-border bg-surface-muted/40 px-3.5 py-2.5">
                          <dt className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{label}</dt>
                          <dd className="mt-0.5 text-[12px] font-medium text-foreground">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="rounded-lg border border-border p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        {t("common.courses")}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {doctorCourses.map((course) => (
                          <Badge key={course.id} tone="neutral">
                            {course.code} · {course.title}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                      <Button
                        variant="secondary"
                        onClick={() => toast({ variant: "success", title: t("ui.download"), description: "faculty-cv.pdf (demo)" })}
                      >
                        <Icon name="download" size={15} />
                        {t("common.download")}
                      </Button>
                      <Button variant="ghost" onClick={() => toast({ variant: "info", title: t("common.contact"), description: profile.email })}>
                        <Icon name="mail" size={15} />
                        {t("common.contact")}
                      </Button>
                    </div>
                  </div>
                ),
              },
              {
                value: "security",
                label: t("common.security"),
                content: (
                  <div className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label={t("ui.currentPassword")} htmlFor="fac-current" className="sm:col-span-2">
                        <Input id="fac-current" type="password" placeholder="••••••••" />
                      </Field>
                      <Field label={t("ui.newPassword")} htmlFor="fac-new">
                        <Input id="fac-new" type="password" placeholder="••••••••" />
                      </Field>
                      <Field label={t("ui.confirmPassword")} htmlFor="fac-confirm">
                        <Input id="fac-confirm" type="password" placeholder="••••••••" />
                      </Field>
                    </div>
                    <Button onClick={() => toast({ variant: "success", title: t("ui.savedToast"), description: t("ui.updatePassword") })}>
                      {t("ui.updatePassword")}
                    </Button>
                    <div className="space-y-3 border-t border-border pt-4">
                      <SwitchField
                        label={t("ui.twoFactor")}
                        description="Require a verification code from your authenticator app."
                        checked={twoFactor}
                        onChange={setTwoFactor}
                      />
                    </div>
                    <div className="border-t border-border pt-4">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        {t("ui.activeSessions")}
                      </p>
                      <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-muted-foreground">
                          <Icon name="monitor" size={14} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-medium text-foreground">Chrome · Windows</p>
                          <p className="text-[10px] text-muted-foreground">Cairo, Egypt · {t("ui.thisDevice")}</p>
                        </div>
                        <Badge tone="success">{t("common.active")}</Badge>
                      </div>
                      <Button variant="ghost" size="sm" className="mt-2 text-error" onClick={() => toast({ variant: "info", title: t("ui.signOutAll") })}>
                        {t("ui.signOutAll")}
                      </Button>
                    </div>
                  </div>
                ),
              },
              {
                value: "preferences",
                label: t("common.preferences"),
                content: (
                  <div className="space-y-5">
                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        {t("ui.appearance")}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {(["light", "dark"] as const).map((value) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setTheme(value)}
                            className={cn(
                              "flex items-center gap-3 rounded-xl border p-3.5 text-start transition-colors",
                              theme === value
                                ? "border-primary bg-primary/[0.05] dark:border-secondary dark:bg-secondary/10"
                                : "border-border hover:border-border-strong",
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-lg",
                                value === "light" ? "bg-[#f5f7fa] text-[#1e3a5f]" : "bg-[#0b1420] text-[#d7a94f]",
                              )}
                            >
                              <Icon name={value === "light" ? "sun" : "moon"} size={16} />
                            </span>
                            <span className="text-[11px] font-medium text-foreground">
                              {value === "light" ? t("common.light") : t("common.dark")}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        {t("common.language")}
                      </p>
                      <Select value={locale} onChange={(event) => setLocale(event.target.value as "en" | "ar")}>
                        <option value="en">English</option>
                        <option value="ar">العربية</option>
                      </Select>
                    </div>
                    <div className="space-y-3 border-t border-border pt-4">
                      <SwitchField label={t("common.notifications")} description="Email alerts for submissions and approvals." checked={emailAlerts} onChange={setEmailAlerts} />
                      <SwitchField label={t("ui.pushNotifications")} description="Browser notifications for live sessions." checked={pushAlerts} onChange={setPushAlerts} />
                      <SwitchField label={t("common.officeHours")} description="Show office hours on your public faculty page." checked={officeHours} onChange={setOfficeHours} />
                    </div>
                    <Button onClick={save}>{t("common.saveChanges")}</Button>
                  </div>
                ),
              },
            ]}
          />
        </Card>
      </div>
    </div>
  );
}
