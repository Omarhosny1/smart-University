"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { easeOut, spring } from "@/components/motion/presets";
import { cn } from "@/lib/cn";

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  count?: ReactNode;
}

export function Tabs({
  items,
  defaultValue,
  value,
  onValueChange,
  className,
  listClassName,
}: {
  items: TabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  listClassName?: string;
}) {
  const baseId = useId();
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value ?? "");
  const active = value ?? internal;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const change = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const dir = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + dir + items.length) % items.length;
    refs.current[next]?.focus();
    change(items[next].value);
  };

  const activeItem = items.find((item) => item.value === active) ?? items[0];

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-orientation="horizontal"
        className={cn(
          "flex w-full gap-1 overflow-x-auto border-b border-border",
          listClassName,
        )}
      >
        {items.map((item, index) => {
          const selected = item.value === active;
          return (
            <button
              key={item.value}
              ref={(node) => {
                refs.current[index] = node;
              }}
              role="tab"
              type="button"
              id={`${baseId}-tab-${item.value}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.value}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => change(item.value)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "relative -mb-px flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected
                  ? "border-transparent text-foreground"
                  : "border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
            >
              {selected ? (
                // Shared layoutId makes the underline slide between tabs.
                <motion.span
                  layoutId={`${baseId}-indicator`}
                  transition={spring}
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-secondary"
                  aria-hidden="true"
                />
              ) : null}
              {item.label}
              {item.count !== undefined ? (
                <span
                  className={cn(
                    "numeric inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none",
                    selected ? "bg-primary/10 text-primary" : "bg-surface-muted text-muted-foreground",
                  )}
                >
                  {/* New count pops in; skipped on first render. */}
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={String(item.count)}
                      initial={{ scale: 0.4, opacity: 0, y: -4 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.4, opacity: 0, y: 4 }}
                      transition={{ type: "spring", stiffness: 600, damping: 22 }}
                    >
                      {item.count}
                    </motion.span>
                  </AnimatePresence>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      {activeItem ? (
        <motion.div
          key={activeItem.value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: easeOut }}
          role="tabpanel"
          id={`${baseId}-panel-${activeItem.value}`}
          aria-labelledby={`${baseId}-tab-${activeItem.value}`}
          tabIndex={0}
          className="pt-5 focus-visible:outline-none"
        >
          {activeItem.content}
        </motion.div>
      ) : null}
    </div>
  );
}
