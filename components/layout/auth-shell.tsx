"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { BrandLockup, BrandMark } from "@/components/layout/brand";
import { Icon, type IconName } from "@/components/ui/icon";

const featureIcons: IconName[] = ["file-text", "qr-code", "bar-chart"];

export function AuthShell({ children }: { children: ReactNode }) {
  const { t, locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();

  const features = [1, 2, 3].map((index) => ({
    icon: featureIcons[index - 1],
    title: t(`auth.feature${index}`),
    description: t(`auth.feature${index}Desc`),
  }));

  const stats = [
    { value: "12,400", label: t("auth.statsStudents") },
    { value: "320", label: t("auth.statsCourses") },
    { value: "99.9%", label: t("auth.statsUptime") },
  ];

  return (
    <div className="min-h-dvh bg-background lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <div className="flex min-h-dvh flex-col">
        <header className="flex items-center justify-between gap-3 px-5 py-5 sm:px-10">
          <BrandLockup href="/login" subtitle={t("app.tagline")} />
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              aria-label={t("topbar.theme")}
              title={t("topbar.theme")}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
            </button>
            <button
              type="button"
              onClick={toggleLocale}
              className="flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              aria-label={t("topbar.language")}
              title={t("topbar.language")}
            >
              <Icon name="languages" size={16} />
              {locale === "en" ? "AR" : "EN"}
            </button>
          </div>
        </header>

        <main className="flex flex-1 items-start justify-center px-5 pb-10 pt-2 sm:px-10 sm:pt-8">
          <div className="w-full max-w-[430px] animate-fade-up">{children}</div>
        </main>

        <footer className="flex flex-col gap-2 border-t border-border/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="text-[10px] text-muted-foreground">
            © 2026 {t("app.name")}
          </p>
          <p className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <Icon name="lock" size={12} />
            {t("auth.secureNote")}
          </p>
        </footer>
      </div>

      <aside className="relative hidden overflow-hidden border-s border-white/5 bg-sidebar lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <div
          className="absolute -top-24 end-[-6rem] h-80 w-80 rounded-full bg-[#d7a94f]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[-6rem] start-[-4rem] h-72 w-72 rounded-full bg-secondary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full flex-col justify-between gap-10 p-10 xl:p-14">
          <div className="flex items-center gap-3">
            <BrandMark size={40} />
            <div>
              <p className="text-[12px] font-semibold tracking-tight text-white">
                {t("app.name")}
              </p>
              <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-sidebar-muted">
                {t("topbar.term")}
              </p>
            </div>
          </div>

          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="h-px w-8 bg-gold/80" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                {t("auth.demoAccess")}
              </span>
            </div>
            <h2 className="font-display text-[34px] font-medium leading-[1.14] tracking-tight text-white xl:text-[40px]">
              {t("auth.visualTitle")}
            </h2>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-sidebar-muted">
              {t("auth.visualDesc")}
            </p>

            <ul className="mt-8 space-y-3.5">
              {features.map((feature) => (
                <li key={feature.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-gold">
                    <Icon name={feature.icon} size={16} />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-white">{feature.title}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-sidebar-muted">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.035] backdrop-blur-sm">
              {stats.map((stat) => (
                <div key={stat.label} className="px-4 py-3.5">
                  <p className="numeric text-xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.12em] text-sidebar-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 max-w-md text-[10px] leading-relaxed text-sidebar-muted/60">
              {t("common.demoNote")}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
