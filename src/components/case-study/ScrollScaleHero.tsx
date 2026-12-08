"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { Asset } from "@/lib/assets";

/**
 * Case-study hero (`picture`).
 * Starts full-bleed (edge to edge, square corners) and, as the page scrolls, narrows until its
 * edges line up with the page content (the element `alignToId`, i.e. the title), with a 20px radius.
 * Width (not scale) is animated so the content below follows the image up — no empty gap.
 * The shrink completes over the first ~60% of a viewport of scrolling.
 * Reduced motion: renders at the content width from the start.
 */
export function ScrollScaleHero({ image, alt, alignToId }: { image: Asset; alt: string; alignToId: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Measured in px: full width of the hero row, and the content width it should shrink to.
  const fullW = useMotionValue(0);
  const targetW = useMotionValue(0);
  const distance = useMotionValue(600);

  useEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current;
      const target = document.getElementById(alignToId);
      if (!wrap || !target) return;
      fullW.set(wrap.clientWidth);
      targetW.set(target.getBoundingClientRect().width);
      distance.set(Math.max(240, window.innerHeight * 0.6));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [alignToId, fullW, targetW, distance]);

  // Note: function-form useTransform subscribes to the motion values read on each run,
  // so every input is read up front (before any early return).
  const progress = useTransform(() => {
    const y = scrollY.get();
    const d = distance.get();
    if (reduce) return 1;
    return Math.min(1, Math.max(0, y / d));
  });
  const width = useTransform(() => {
    const f = fullW.get();
    const t = targetW.get();
    const p = progress.get();
    if (!f || !t) return "100%";
    return `${f + (t - f) * p}px`;
  });
  const borderRadius = useTransform(progress, [0, 1], [0, 20]);

  return (
    <div ref={wrapRef} className="flex w-full justify-center">
      <motion.div id="picture" style={{ width, borderRadius }} className="overflow-hidden">
        <Image
          src={image.src}
          alt={alt}
          width={image.width ?? 4000}
          height={image.height ?? 3000}
          priority
          sizes="100vw"
          className="h-auto w-full object-cover object-top"
        />
      </motion.div>
    </div>
  );
}
