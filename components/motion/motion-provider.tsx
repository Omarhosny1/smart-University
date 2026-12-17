"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { installRipple } from "./ripple";

/**
 * App-wide motion settings. `reducedMotion="user"` turns transform/layout
 * animations off for people who enable "reduce motion" in their OS,
 * matching the CSS rule in globals.css. Also installs the button click ripple.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => installRipple(), []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
