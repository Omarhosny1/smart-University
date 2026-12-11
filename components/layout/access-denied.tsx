"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { roleLabelKey, roleProfiles, type Role } from "@/lib/nav";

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
  const requested = roleProfiles[requestedRole];
  const actual = actualRole ? roleProfiles[actualRole] : null;

  return (
    <Card className="mx-auto w-full max-w-2xl overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-primary via-secondary to-gold" aria-hidden="true" />
      <div className="px-6 py-8 sm:px-8 sm:py-10">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-error/20 bg-error-soft text-error">
            <Icon name="shield" size={22} />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-error">
              {t("workspace.requestedRole")} · {t(roleLabelKey[requestedRole])}
            </p>
            <h1 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {t("access.deniedTitle")}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {t("access.deniedDesc")}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/60 p-3.5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {t("workspace.requestedRole")}
            </p>
            <div className="mt-2 flex items-center gap-2.5">
              <Avatar name={requested.name} initials={requested.initials} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-foreground">
                  {t(requested.portalKey)}
                </p>
                <p className="truncate text-[10px] text-muted-foreground">
                  {t(roleLabelKey[requestedRole])}
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-3.5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {t("access.currentAccount")}
            </p>
            <div className="mt-2 flex items-center gap-2.5">
              {actual ? (
                <>
                  <Avatar name={actual.name} initials={actual.initials} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">{actual.name}</p>
                    <p className="truncate text-[10px] text-muted-foreground">
                      {actualRole ? t(roleLabelKey[actualRole]) : ""}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-strong text-muted-foreground">
                    <Icon name="user" size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {t("access.notSignedIn")}
                    </p>
                    <p className="truncate text-[10px] text-muted-foreground">
                      {t("auth.demoNote")}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {actualRole ? (
            <Button onClick={onGoHome}>
              <Icon name="arrow-left" size={15} className="rtl:rotate-180" />
              {t("access.goToMyDashboard")}
            </Button>
          ) : (
            <Button onClick={onSignIn}>
              <Icon name="login" size={15} className="rtl:rotate-180" />
              {t("access.signIn")}
            </Button>
          )}
          <Button variant="secondary" onClick={onPreview}>
            <Icon name="eye" size={15} />
            {t("access.previewSpace")}
          </Button>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
          {t("access.previewNote")}
        </p>
      </div>
    </Card>
  );
}
