"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell } from "@/components/layout/auth-shell";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";

export default function ResetPasswordPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: { password?: string; confirm?: string } = {};
    if (password.length < 8) next.password = t("auth.passwordShort");
    if (confirm !== password) next.confirm = t("auth.passwordMismatch");
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      toast({ variant: "success", title: t("auth.resetDone") });
    }, 600);
  };

  return (
    <AuthShell>
      <Link
        href="/login"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <Icon name="arrow-left" size={14} className="rtl:rotate-180" />
        {t("auth.backToLogin")}
      </Link>

      <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
        {done ? (
          <div className="flex flex-col items-center py-3 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success-soft text-success">
              <Icon name="check-circle" size={26} />
            </span>
            <h1 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
              {t("auth.resetDone")}
            </h1>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("auth.resetSentDesc")}
            </p>
            <ButtonLink href="/login" size="lg" className="mt-5 w-full">
              {t("auth.backToLogin")}
              <Icon name="arrow-right" size={15} className="rtl:rotate-180" />
            </ButtonLink>
          </div>
        ) : (
          <>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.06] text-primary dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary">
              <Icon name="lock" size={20} />
            </span>
            <h1 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {t("auth.resetTitle")}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t("auth.resetDesc")}
            </p>
            <form className="mt-5 space-y-4" onSubmit={submit} noValidate>
              <Field
                label={t("auth.newPassword")}
                htmlFor="reset-password"
                error={errors.password}
                required
              >
                <div className="relative">
                  <Icon
                    name="lock"
                    size={16}
                    className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    id="reset-password"
                    type={show ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    invalid={Boolean(errors.password)}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setErrors((current) => ({ ...current, password: undefined }));
                    }}
                    placeholder={t("auth.passwordPlaceholder")}
                    className="ps-9 pe-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((value) => !value)}
                    className="absolute end-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                    aria-label={show ? t("auth.hidePassword") : t("auth.showPassword")}
                  >
                    <Icon name={show ? "eye-off" : "eye"} size={16} />
                  </button>
                </div>
              </Field>
              <Field
                label={t("auth.confirmPassword")}
                htmlFor="reset-confirm"
                error={errors.confirm}
                required
              >
                <div className="relative">
                  <Icon
                    name="lock"
                    size={16}
                    className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    id="reset-confirm"
                    type={show ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirm}
                    invalid={Boolean(errors.confirm)}
                    onChange={(event) => {
                      setConfirm(event.target.value);
                      setErrors((current) => ({ ...current, confirm: undefined }));
                    }}
                    placeholder={t("auth.confirmPassword")}
                    className="ps-9"
                  />
                </div>
              </Field>
              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? (
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    aria-hidden="true"
                  />
                ) : (
                  <Icon name="check" size={16} />
                )}
                {t("auth.updatePassword")}
              </Button>
            </form>
          </>
        )}
      </div>

      <p className="mt-4 text-center text-[10px] leading-relaxed text-muted-foreground/70">
        {t("auth.demoNote")}
      </p>
    </AuthShell>
  );
}
