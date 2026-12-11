import { cn } from "@/lib/cn";

type ProgressTone = "primary" | "secondary" | "success" | "warning" | "error" | "info" | "gold";

const toneClasses: Record<ProgressTone, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
  gold: "bg-gold",
};

export function Progress({
  value,
  tone = "primary",
  className,
  label,
  showValue,
  size = "md",
}: {
  value: number;
  tone?: ProgressTone;
  className?: string;
  label?: string;
  showValue?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("w-full", className)}>
      {label || showValue ? (
        <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
          {label ? <span className="truncate text-muted-foreground">{label}</span> : null}
          {showValue ? (
            <span className="numeric shrink-0 font-medium text-foreground">{Math.round(clamped)}%</span>
          ) : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className={cn(
          "w-full overflow-hidden rounded-full bg-surface-strong",
          size === "sm" ? "h-1.5" : size === "lg" ? "h-3" : "h-2",
        )}
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-500", toneClasses[tone])}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export function ProgressRing({
  value,
  size = 132,
  stroke = 10,
  tone = "primary",
  label,
  sublabel,
  className,
}: {
  value: number;
  size?: number;
  stroke?: number;
  tone?: ProgressTone;
  label?: string;
  sublabel?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (clamped / 100) * circumference;
  const strokeColor =
    tone === "success"
      ? "var(--success)"
      : tone === "warning"
        ? "var(--warning)"
        : tone === "error"
          ? "var(--error)"
          : tone === "info"
            ? "var(--info)"
            : tone === "gold"
              ? "var(--gold)"
              : tone === "secondary"
                ? "var(--secondary)"
                : "var(--primary)";

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label ?? "Progress"}: ${Math.round(clamped)}%`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--surface-3)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          className="transition-[stroke-dasharray] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="numeric text-2xl font-semibold tracking-tight text-foreground">
          {label ?? `${Math.round(clamped)}%`}
        </span>
        {sublabel ? <span className="mt-0.5 text-[11px] text-muted-foreground">{sublabel}</span> : null}
      </div>
    </div>
  );
}
