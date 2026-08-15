"use client";

import { motion, type Variants } from "framer-motion";
import type { ComponentProps } from "react";

/**
 * Shared motion primitives — Jakub-style enter recipe:
 * opacity + translateY + blur, spring with bounce 0.
 * MotionConfig reducedMotion="user" in Providers disables transforms
 * for users who prefer reduced motion.
 */

export const enterSpring = { type: "spring", duration: 0.55, bounce: 0 } as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: enterSpring,
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

type RevealProps = ComponentProps<typeof motion.div> & {
  /** Extra delay in seconds before the reveal starts. */
  delay?: number;
};

/** Fades + rises + unblurs an element when it scrolls into view. */
export function Reveal({ delay = 0, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: revealVariants.hidden,
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { ...enterSpring, delay },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its `StaggerItem` children into view. */
export function Stagger({ children, ...rest }: ComponentProps<typeof motion.div>) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={staggerContainer}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, ...rest }: ComponentProps<typeof motion.div>) {
  return (
    <motion.div variants={revealVariants} {...rest}>
      {children}
    </motion.div>
  );
}
