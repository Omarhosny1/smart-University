"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell } from "@/components/layout/auth-shell";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { Checkbox, Field, Input } from "@/components/ui/input";
import { IconSwap } from "@/components/motion/icon-swap";
import { Icon, type IconName } from "@/components/ui/icon";
import { roleHome, roleLabelKey, roleProfiles, type Role } from "@/lib/nav";
import { setStoredRole } from "@/lib/session";
import { cn } from "@/lib/cn";

const roleOptions: { role: Role; icon: IconName; labelKey: string }[] = [
  { role: "student", icon: "graduation-cap", labelKey: "auth.student" },
  { role: "doctor", icon: "book-open", labelKey: "auth.faculty" },
  { role: "admin", icon: "shield", labelKey: "auth.administrator" },
];

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLocale();
  const { toast } = useToast();
  const [selectedRole, setSelectedRole] = useState<Role>("student");
  const [email, setEmail] = useState(roleProfiles.student.email);
  const [password, setPassword] = useState("demo1234");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const chooseRole = (role: Role) => {
    setSelectedRole(role);
    setEmail(roleProfiles[role].email);
    setPassword("demo1234");
    setErrors({});
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = t("auth.invalidEmail");
    if (!password) next.password = t("auth.requiredField");
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setStoredRole(selectedRole);
      toast({
        variant: "success",
        title: t("auth.welcome"),
        description: `${t(roleLabelKey[selectedRole])} · ${t(roleProfiles[selectedRole].portalKey)}`,
      });
      router.push(roleHome[selectedRole]);
    }, 450);
  };

  return (
    <AuthShell>
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-7">
        <span
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-gold"
          aria-hidden="true"
        />

        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
          {t("auth.demoAccess")}
        </div>
        <h1 className="mt-2 font-display text-[26px] font-medium leading-tight tracking-tight text-foreground">
          {t("auth.welcome")}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {t("auth.welcomeDesc")}
        </p>

        <div className="mt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {t("auth.accessAs")}
          </p>
          <div role="radiogroup" aria-label={t("auth.accessAs")} className="mt-2 grid grid-cols-3 gap-2">
            {roleOptions.map((option) => {
              const selected = option.role === selectedRole;
              return (
                <button
                  key={option.role}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => chooseRole(option.role)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center text-[11px] font-medium leading-tight transition-colors duration-150",
                    selected
                      ? "border-primary/40 bg-primary/[0.06] text-primary shadow-xs ring-1 ring-primary/15"
                      : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:bg-surface-muted/60",
                  )}
                >
                  {/* Re-keyed on selection so the pop replays when a role is picked. */}
                  <span key={selected ? "on" : "off"} className={cn("inline-flex", selected && "icon-pop")}>
                    <Icon name={option.icon} size={18} />
                  </span>
                  <span>{t(option.labelKey)}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
            {t("auth.demoCredentials")}
          </p>
        </div>

        <form className="mt-5 space-y-4" onSubmit={submit} noValidate>
          <Field label={t("auth.email")} htmlFor="login-email" error={errors.email} required>
            <div className="relative">
              <Icon
                name="mail"
                size={16}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="login-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                invalid={Boolean(errors.email)}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((current) => ({ ...current, email: undefined }));
                }}
                placeholder={t("auth.emailPlaceholder")}
                className="ps-9"
                aria-describedby={errors.email ? "login-email-error" : undefined}
              />
            </div>
          </Field>

          <Field label={t("auth.password")} htmlFor="login-password" error={errors.password} required>
            <div className="relative">
              <Icon
                name="lock"
                size={16}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                invalid={Boolean(errors.password)}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setErrors((current) => ({ ...current, password: undefined }));
                }}
                placeholder={t("auth.passwordPlaceholder")}
                className="ps-9 pe-10"
                aria-describedby={errors.password ? "login-password-error" : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute end-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
              >
                <IconSwap name={showPassword ? "eye-off" : "eye"} size={16} />
              </button>
            </div>
          </Field>

          <div className="flex items-center justify-between gap-3">
            <Checkbox
              id="login-remember"
              label={t("auth.remember")}
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            <Link
              href="/forgot"
              className="link-underline text-xs font-medium text-secondary"
            >
              {t("auth.forgot")}
            </Link>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? (
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
            ) : (
              <Icon name="login" size={16} className="rtl:rotate-180" />
            )}
            {submitting ? t("auth.signingIn") : t("auth.signIn")}
          </Button>
        </form>

        <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-border pt-4 text-[10px] text-muted-foreground">
          <Icon name="shield" size={12} className="text-success" />
          {t("auth.secureNote")}
        </div>
      </div>
    </AuthShell>
  );
}
