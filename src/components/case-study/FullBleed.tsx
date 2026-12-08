"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Breaks its children out of the content column so they span the full window width
 * (or, on desktop ≥1200px, `desktopWidth` × window width, centered in the window).
 * The case-study column isn't centered when the side nav is open, so instead of the usual
 * `calc(50% - 50vw)` trick this measures the column's left edge and offsets by exactly that.
 * Re-measures on resize, layout changes, and while the side-nav toggle animates the columns.
 * Requires no `overflow: hidden/clip` on ancestors between it and the page root
 * (the page root clips horizontal overflow instead).
 */
export function FullBleed({
  children,
  className = "",
  desktopWidth = 1,
}: {
  children: ReactNode;
  className?: string;
  /** Fraction of the window width to span on desktop (≥1200px), centered. Tablet/phone always span 100%. */
  desktopWidth?: number;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ left: number; width: number; desktop: boolean } | null>(null);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    let raf = 0;

    const measure = () => {
      const left = anchor.getBoundingClientRect().left; // column's left edge in the viewport
      const width = document.documentElement.clientWidth; // window width minus scrollbar
      const desktop = window.matchMedia("(width >= 1200px)").matches;
      setBox((prev) =>
        prev && prev.left === left && prev.width === width && prev.desktop === desktop ? prev : { left, width, desktop },
      );
    };
    // Follow the column for ~0.7s (covers the 0.5s side-nav column animation)
    const follow = () => {
      const end = performance.now() + 700;
      cancelAnimationFrame(raf);
      const step = () => {
        measure();
        if (performance.now() < end) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    // Settle after any layout transition (e.g. the saved side-nav state applying on load)
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName.startsWith("grid-template") || e.propertyName === "width") measure();
    };

    measure();
    follow(); // the side-nav columns may still be animating into their saved state on load
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    if (anchor.parentElement) ro.observe(anchor.parentElement);
    window.addEventListener("resize", measure);
    window.addEventListener("case-study-side-nav-change", follow);
    document.addEventListener("transitionend", onTransitionEnd);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("case-study-side-nav-change", follow);
      document.removeEventListener("transitionend", onTransitionEnd);
    };
  }, []);

  const span = box ? box.width * (box.desktop ? desktopWidth : 1) : 0;

  return (
    <div ref={anchorRef} className="w-full">
      <div
        className={className}
        // Start at the window's left edge (-left), then center the span within the window
        style={box ? { width: span, marginLeft: -box.left + (box.width - span) / 2 } : { width: "100%" }}
      >
        {children}
      </div>
    </div>
  );
}
