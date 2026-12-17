"use client";

import { motion } from "motion/react";
import { easeOut } from "@/components/motion/presets";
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
        <motion.div
          className={cn("h-full rounded-full", toneClasses[tone])}
          initial={{ width: 0 }}
          whileInView={{ width: `${clamped}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOut }}
        />
      </div>
    </div>
  );
}

export function ProgressRing({
  value,
  size = 132,
  stroke = 10,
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
  const strokeColor = "currentColor";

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
          stroke="currentColor"
          strokeWidth={stroke}
          opacity={0.15}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          initial={{ strokeDasharray: `0 ${circumference}` }}
          whileInView={{ strokeDasharray: `${dash} ${circumference - dash}` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: easeOut }}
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
