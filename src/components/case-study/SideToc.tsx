"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { TocItem } from "@/content/case-studies";

/**
 * Framer `menu item` (fiQ4yH29K) scroll-spy, docs/components.md §2.1.
 * Exactly one item is "active" (small-arrow icon revealed + active color) — the last section whose
 * top has passed 40% of the viewport. Icon reveal uses spring 0.4s, bounce 0.
 */
export function SideToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current: string | null = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="flex flex-col items-start gap-2.5">
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? "location" : undefined}
            className={`group flex items-center gap-[5px] overflow-hidden text-body transition-colors ${
              isActive ? "!text-black" : "hover:!text-black"
            }`}
          >
            <motion.span
              aria-hidden
              initial={false}
              animate={{ width: isActive ? 24 : 0, opacity: isActive ? 1 : 0 }}
              transition={{ type: "spring", duration: 0.4, bounce: 0 }}
              className="inline-block shrink-0 overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/small-arrow.svg" alt="" width={24} height={17} />
            </motion.span>
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
