"use client";

import { motion, useInView, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useRef } from "react";
import { useIntroDone } from "@/lib/intro";

/**
 * Framer appear effects (docs/design-tokens.json → motion):
 *  - "mount":  opacity 0→1, y 10→0, spring 1s bounce 0.2 (nav, hero, sidebar, content cards)
 *  - "inView": same, triggered once at 50% visibility, spring 1s bounce 0.4 (cards, sections)
 *
 * Both wait for the loading intro to finish (src/lib/intro.ts), so on first visit the page
 * eases in as the intro's dark layer fades away. `delay` (seconds) staggers mount entrances.
 */
type RevealProps = HTMLMotionProps<"div"> & { trigger?: "mount" | "inView"; delay?: number };

export function Reveal({ trigger = "inView", delay = 0, children, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  if (reduce) return <motion.div {...rest}>{children}</motion.div>;

  const transition = { type: "spring" as const, duration: 1, bounce: trigger === "mount" ? 0.2 : 0.4, delay };
  const from = { opacity: 0, y: 10 };
  const to = { opacity: 1, y: 0 };
  const show = introDone && (trigger === "mount" || inView);

  return (
    <motion.div ref={ref} initial={from} animate={show ? to : from} transition={transition} {...rest}>
      {children}
    </motion.div>
  );
}
