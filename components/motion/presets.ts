import type { Transition } from "motion/react";

/** Shared easing so every animation in the app feels like one system. */
export const easeOut = [0.2, 0.7, 0.2, 1] as const;

export const spring: Transition = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 };

export const softSpring: Transition = { type: "spring", stiffness: 300, damping: 30 };

export const fade: Transition = { duration: 0.18, ease: easeOut };
