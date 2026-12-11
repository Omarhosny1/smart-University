import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "accent"
  | "gold";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border-border bg-surface-muted text-muted-foreground",
  primary: "border-primary/15 bg-primary/8 text-primary dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary",
  success: "border-success/25 bg-success-soft text-success",
  warning: "border-warning/30 bg-warning-soft text-warning",
  error: "border-error/25 bg-error-soft text-error",
  info: "border-info/25 bg-info-soft text-info",
  accent: "border-accent/25 bg-accent-soft text-accent-strong",
  gold: "border-gold/30 bg-accent-soft text-accent-strong",
};

const dotClasses: Record<BadgeTone, string> = {
  neutral: "bg-muted-foreground",
  primary: "bg-primary dark:bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
  accent: "bg-accent",
  gold: "bg-gold",
};

export function Badge({
  tone = "neutral",
  dot,
  className,
  children,
}: {
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium leading-5",
        toneClasses[tone],
        className,
      )}
    >
      {dot ? <span className={cn("h-1.5 w-1.5 rounded-full", dotClasses[tone])} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
