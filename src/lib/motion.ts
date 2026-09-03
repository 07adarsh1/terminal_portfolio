import { Variants, Transition } from "motion/react";

export const TERMINAL_EASE = [0.22, 1, 0.36, 1] as const;

export const transitionFast: Transition = {
  duration: 0.18,
  ease: TERMINAL_EASE,
};

export const transitionNormal: Transition = {
  duration: 0.28,
  ease: TERMINAL_EASE,
};

export const transitionSlow: Transition = {
  duration: 0.4,
  ease: TERMINAL_EASE,
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transitionFast,
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionFast,
  },
};

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitionFast,
  },
};

export const panelEnter: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionNormal,
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.15, ease: TERMINAL_EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionFast,
  },
};
