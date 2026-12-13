import type { Transition, Variants } from "motion/react";

export const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TAB: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
};

export const SPRING_DRAWER: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 32,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: EASE_LUXURY,
    },
  }),
};

export const modalCardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.24, ease: EASE_LUXURY },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.18 },
  },
};
