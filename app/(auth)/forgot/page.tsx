"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthShell } from "@/components/layout/auth-shell";
import { useLocale } from "@/components/providers/locale-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";

export default function ForgotPasswordPage() {
  const { t } = useLocale();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t("auth.invalidEmail"));
      return;
    }
    setError(undefined);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 550);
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
        {sent ? (
          <div className="flex flex-col items-center py-3 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success-soft text-success">
              <Icon name="check-circle" size={26} />
            </span>
            <h1 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
              {t("auth.resetSent")}
            </h1>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t("auth.resetSentDesc")}
            </p>
            <div className="mt-5 flex w-full flex-col gap-2">
              <ButtonLink href="/reset" size="lg" className="w-full">
                {t("auth.openReset")}
                <Icon name="arrow-right" size={15} className="rtl:rotate-180" />
              </ButtonLink>
              <ButtonLink href="/login" variant="ghost" className="w-full">
                {t("auth.backToLogin")}
              </ButtonLink>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-muted-foreground">
              {t("auth.resetLinkNote")}
            </p>
          </div>
        ) : (
          <>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/[0.06] text-primary dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary">
              <Icon name="key" size={20} />
            </span>
            <h1 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {t("auth.forgotTitle")}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t("auth.forgotDesc")}
            </p>
            <form className="mt-5 space-y-4" onSubmit={submit} noValidate>
              <Field label={t("auth.email")} htmlFor="forgot-email" error={error} required>
                <div className="relative">
                  <Icon
                    name="mail"
                    size={16}
                    className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    id="forgot-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    invalid={Boolean(error)}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError(undefined);
                    }}
                    placeholder={t("auth.emailPlaceholder")}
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
                  <Icon name="send" size={15} />
                )}
                {t("auth.sendReset")}
              </Button>
            </form>
            <p className="mt-4 text-[10px] leading-relaxed text-muted-foreground">
              {t("auth.resetLinkNote")}
            </p>
          </>
        )}
      </div>

      <p className="mt-4 text-center text-[10px] leading-relaxed text-muted-foreground/70">
        {t("auth.demoNote")}
      </p>
    </AuthShell>
  );
}
