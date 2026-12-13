import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function DashboardHeader({
  context,
  title,
  description,
  actions,
  className,
}: {
  context: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card border border-border bg-surface px-6 py-5 shadow-card",
        className,
      )}
    >
      <span
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary via-secondary to-gold"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            {context}
          </div>
          <h1 className="mt-2 font-display text-[26px] font-medium leading-tight tracking-tight text-foreground sm:text-[30px]">
            {title}
          </h1>
          {description ? (
            <p className="mt-1.5 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}
