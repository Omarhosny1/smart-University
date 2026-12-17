"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  ...props
}: {
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  disabled?: boolean;
} & Omit<React.ComponentProps<"button">, "onClick" | "type">) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        // justify-start/end follows the writing direction, so RTL needs no special case.
        "group relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border px-[2px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "justify-end border-primary bg-primary" : "justify-start border-border-strong bg-surface-strong",
      )}
      {...props}
    >
      {/* The thumb springs across, and stretches while the switch is pressed. */}
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 700, damping: 32 }}
        style={{ borderRadius: 9999 }}
        className="block h-[18px] w-[18px] bg-surface shadow-sm transition-[width] duration-150 group-active:w-[23px]"
      />
    </button>
  );
}
