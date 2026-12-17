"use client";

import { AnimatePresence, motion } from "motion/react";
import { Icon, type IconName } from "@/components/ui/icon";

/**
 * Renders an icon that spins/scales into the next one whenever `name` changes
 * (eye ↔ eye-off, sun ↔ moon, copy ↔ check...). No animation on first render.
 */
export function IconSwap({
  name,
  size,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <span className="relative inline-flex">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={name}
          className="inline-flex"
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 480, damping: 26 }}
        >
          <Icon name={name} size={size} className={className} />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
