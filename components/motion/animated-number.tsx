"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { easeOut } from "./presets";

interface ParsedNumber {
  prefix: string;
  number: number;
  suffix: string;
  decimals: number;
  grouped: boolean;
}

// "1,234", "3.42", "87%", "$12.5k" → animatable. Anything else (e.g. "—", "12/14") is left alone.
const NUMERIC = /^([^\d-]*)(-?\d[\d,]*(?:\.\d+)?)([^\d]*)$/;

function parse(value: ReactNode): ParsedNumber | null {
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return null;
    const decimals = (String(value).split(".")[1] ?? "").length;
    return { prefix: "", number: value, suffix: "", decimals, grouped: false };
  }
  if (typeof value !== "string") return null;
  const match = NUMERIC.exec(value.trim());
  if (!match) return null;
  const [, prefix, raw, suffix] = match;
  const number = Number(raw.replace(/,/g, ""));
  if (!Number.isFinite(number)) return null;
  return {
    prefix,
    number,
    suffix,
    decimals: (raw.split(".")[1] ?? "").length,
    grouped: raw.includes(","),
  };
}

function format(parsed: ParsedNumber, current: number) {
  const fixed = current.toLocaleString("en-US", {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
    useGrouping: parsed.grouped,
  });
  return `${parsed.prefix}${fixed}${parsed.suffix}`;
}

/**
 * Counts a number up from zero the first time it scrolls into view.
 * Non-numeric values render unchanged. Screen readers get the final value.
 */
export function AnimatedNumber({ value, duration = 0.9 }: { value: ReactNode; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Where the next animation starts: 0 on first view, then the last shown value.
  const from = useRef(0);
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });
  const reduceMotion = useReducedMotion();
  const parsed = parse(value);
  const target = parsed ? format(parsed, parsed.number) : null;

  useEffect(() => {
    const node = ref.current;
    if (!parsed || !node || !inView) return;
    if (reduceMotion) {
      node.textContent = target;
      from.current = parsed.number;
      return;
    }
    const controls = animate(from.current, parsed.number, {
      duration,
      ease: easeOut,
      onUpdate: (latest) => {
        from.current = latest;
        node.textContent = format(parsed, latest);
      },
    });
    return () => controls.stop();
    // `target` captures every field of `parsed`, so it is a stable dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, reduceMotion, duration]);

  if (!parsed) return <>{value}</>;

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {format(parsed, 0)}
      </span>
      <span className="sr-only">{target}</span>
    </>
  );
}
