"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

/** Framer hover effect: scale 1.05, spring 0.4s bounce 0.2 (docs/pages/about.md §2.1.a). */
export function HoverScale({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
