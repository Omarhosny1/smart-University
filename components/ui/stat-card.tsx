import type { ReactNode } from "react";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

type StatTone =
  | "primary"
  | "gold"
  | "success"
  | "info"
  | "error"
  | "warning";

const iconToneClasses: Record<StatTone, string> = {
  primary: "bg-primary/8 text-primary",
  gold: "bg-accent-soft text-accent-strong",
  success: "bg-success-soft text-success",
  info: "bg-info-soft text-info",
  error: "bg-error-soft text-error",
  warning: "bg-warning-soft text-warning",
};

export function StatCard({
  label,
  value,
  unit,
  icon = "activity",
  tone = "primary",
  hint,
  trend,
  footer,
  className,
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  icon?: IconName;
  tone?: StatTone;
  hint?: string;
  trend?: { value: string; positive?: boolean };
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group rounded-card border border-border bg-surface p-5 shadow-card transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-border-strong",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          {label}
        </p>
        <span className={cn("stat-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", iconToneClasses[tone])}>
          <Icon name={icon} size={17} />
        </span>
      </div>
      <div className="mt-3 flex items-end gap-1.5">
        <span className="numeric text-[26px] font-semibold leading-none tracking-tight text-foreground">
          <AnimatedNumber value={value} />
        </span>
        {unit ? <span className="pb-0.5 text-xs text-muted-foreground">{unit}</span> : null}
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        {trend ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 font-medium",
              trend.positive === false ? "text-error" : "text-success",
            )}
          >
            <Icon name={trend.positive === false ? "trending-down" : "trending-up"} size={13} />
            {trend.value}
          </span>
        ) : null}
        {hint ? <span className="text-muted-foreground">{hint}</span> : null}
      </div>
      {footer ? <div className="mt-3 border-t border-border pt-3">{footer}</div> : null}
    </div>
  );
}
