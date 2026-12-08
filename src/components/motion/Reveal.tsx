"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

/**
 * Framer appear effects (docs/design-tokens.json → motion):
 *  - "mount":  opacity 0→1, y 10→0, spring 1s bounce 0.2 (hero, sidebar)
 *  - "inView": same, triggered once at 50% visibility, spring 1s bounce 0.4 (cards, sections)
 */
type RevealProps = HTMLMotionProps<"div"> & { trigger?: "mount" | "inView" };

export function Reveal({ trigger = "inView", children, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <motion.div {...rest}>{children}</motion.div>;

  const transition = { type: "spring" as const, duration: 1, bounce: trigger === "mount" ? 0.2 : 0.4 };
  const from = { opacity: 0, y: 10 };
  const to = { opacity: 1, y: 0 };

  return trigger === "mount" ? (
    <motion.div initial={from} animate={to} transition={transition} {...rest}>
      {children}
    </motion.div>
  ) : (
    <motion.div
      initial={from}
      whileInView={to}
      viewport={{ once: true, amount: 0.5 }}
      transition={transition}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
