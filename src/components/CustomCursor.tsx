"use client";

import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Framer custom cursors (docs/components.md §5):
 *  - default: `arrow` component → /icons/arrow.svg at the pointer (follow: false = no lag)
 *  - over any element with data-cursor="case-study": the "View Case Study" pill
 * Disabled on touch / coarse pointers and with prefers-reduced-motion.
 */
export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "case-study">("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const apply = () => {
      setEnabled(mq.matches);
      if (mq.matches) document.documentElement.setAttribute("data-custom-cursor", "");
      else document.documentElement.removeAttribute("data-custom-cursor");
    };
    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      document.documentElement.removeAttribute("data-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      setMode(target?.getAttribute("data-cursor") === "case-study" ? "case-study" : "default");
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x, y, opacity: visible ? 1 : 0 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {mode === "case-study" ? (
          <motion.div
            key="pill"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
            className="flex items-center gap-2.5 rounded-[20px] bg-light-blue px-[18px] py-2 shadow-card-soft"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/arrow.svg" alt="" width={21} height={24} />
            <span className="text-body !text-dark-blue whitespace-nowrap">View Case Study</span>
          </motion.div>
        ) : (
          <motion.div key="arrow" className="p-[2px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/arrow.svg" alt="" width={25} height={28} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
