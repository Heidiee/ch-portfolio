"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

/**
 * Rebuild of the Framer "SmoothTabs" code component used on case studies:
 * - Tab bar: Blue-gray bg, 1px Light blue border, padding 4, radius 20.
 * - Active pill: Light blue, shadow 0 1px 2px rgba(0,0,0,.06), slides with spring(600, 40, 0.4).
 * - Labels: Poppins 0.8rem / 1em, inactive darker grey, active Black, padding 10px 15px.
 * - Panel gap 9px.
 */
export function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const spring = { type: "spring" as const, stiffness: 600, damping: 40, mass: 0.4 };

  return (
    <div className="flex w-full flex-col items-start gap-[9px] p-[2px]">
      {/* Scrolls horizontally when tabs don't fit (e.g. 4 tabs at phone width). */}
      <div
        role="tablist"
        className="flex max-w-full gap-[2px] overflow-x-auto rounded-[20px] border border-light-blue bg-blue-gray p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            onClick={() => setActive(i)}
            className={`relative shrink-0 whitespace-nowrap rounded-[20px] px-[15px] py-2.5 text-[0.8rem] leading-none transition-colors ${
              i === active ? "text-black" : "text-darker-grey hover:text-black"
            }`}
          >
            {i === active ? (
              <motion.span
                layoutId={`${id}-pill`}
                transition={spring}
                className="absolute inset-0 rounded-[20px] bg-light-blue shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              />
            ) : null}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="w-full">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {tabs[active].content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
