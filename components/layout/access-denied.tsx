"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { roleHome, roleLabelKey, type Role } from "@/lib/nav";

export function AccessDenied({
  actualRole,
  requestedRole,
  onPreview,
  onGoHome,
  onSignIn,
}: {
  actualRole: Role | null;
  requestedRole: Role;
  onPreview: () => void;
  onGoHome: () => void;
  onSignIn: () => void;
}) {
  const { t } = useLocale();
  const requestedLabel = t(roleLabelKey[requestedRole]);
  const actualLabel = actualRole ? t(roleLabelKey[actualRole]) : null;

  return (
    <div className="mx-auto max-w-2xl py-8 sm:py-14">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-error/20 bg-error-soft text-error">
              <Icon name="shield" size={22} />
            </div>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-error">
              {t("access.badge")}
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              {t("access.title")}
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {t("access.description")}
            </p>

            <dl className="mt-6 grid gap-3 rounded-xl border border-border bg-surface-muted/60 p-4 sm:grid-cols-2">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {t("access.requested")}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{requestedLabel}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {t("access.signedInAs")}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {actualLabel ?? t("role.none")}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {actualRole ? (
                <Button onClick={onGoHome}>
                  <Icon name="arrow-right" size={15} className="rtl:rotate-180" />
                  {t("access.goToDashboard")}
                </Button>
              ) : (
                <Button onClick={onSignIn}>
                  <Icon name="login" size={15} />
                  {t("access.signIn")}
                </Button>
              )}
              <Button variant="secondary" onClick={onPreview}>
                <Icon name="eye" size={15} />
                {`${t("common.preview")} ${requestedLabel}`}
              </Button>
              {actualRole ? (
                <ButtonLink href={roleHome[actualRole]} variant="ghost" className="sm:ms-auto">
                  {t("common.back")}
                </ButtonLink>
              ) : null}
            </div>

            <p className="mt-5 border-t border-border pt-4 text-[10px] leading-relaxed text-muted-foreground">
              {t("access.demoNote")}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
