"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { easeOut } from "./presets";

/**
 * Fades and lifts each page in when the route changes. Keyed by pathname so
 * it replays on every navigation. The page's top-level sections are also
 * staggered in via the `.page-stagger` rule in globals.css.
 */
export function PageTransition({ routeKey, children }: { routeKey: string; children: ReactNode }) {
  return (
    <motion.div
      key={routeKey}
      className="page-stagger"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
