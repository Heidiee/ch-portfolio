"use client";

import { useEffect, useState } from "react";

/**
 * Back-to-top button, bottom-right of case-study pages. Stays fixed in the corner and only
 * shows once the top nav (`[data-cs-nav]`) has scrolled out of view; on phone, where that nav
 * is hidden, it shows after the first 100px of scrolling. When the footer scrolls in, it rests on top
 * of it (same gap as from the screen edge) instead of covering it. Design: Figma 1169:3618.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const [bottom, setBottom] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      // Previously visited pages stay mounted (hidden), so use the nav that is actually showing
      const nav = [...document.querySelectorAll<HTMLElement>("[data-cs-nav]")].find((el) => el.checkVisibility());
      setShow(nav ? nav.getBoundingClientRect().bottom <= 0 : window.scrollY > 100);
      const gap = window.innerWidth >= 810 ? 30 : 20;
      const footer = [...document.querySelectorAll<HTMLElement>("footer")].find((el) => el.checkVisibility());
      const overlap = footer ? window.innerHeight - footer.getBoundingClientRect().top : 0;
      setBottom(Math.max(gap, overlap + gap));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      style={bottom === null ? undefined : { bottom }}
      className={`fixed bottom-5 right-5 z-40 block rounded-full outline-none transition-[opacity,transform] duration-300 ease-framer hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-dark-blue/70 focus-visible:ring-offset-1 active:scale-[0.97] motion-reduce:transition-none tablet:bottom-[30px] tablet:right-[30px] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      {/* Figma 1169:3618: hand-drawn arrow on a #EAF2F8 circle; stroke 2.1px on screen = the nav icons (1.8 in a 24 box drawn at 28px) */}
      <svg aria-hidden width="44" height="44" viewBox="0 0 54.3633 54.3633" fill="none" className="block">
        <circle cx="27.1816" cy="27.1816" r="27.1816" fill="#EAF2F8" />
        <path
          d="M28.9048 46.4098C27.4764 37.9717 27.4584 34.2255 28.0895 31.5087C28.5211 29.6502 29.5697 27.1354 33.0564 28.2428C35.2574 28.9418 43.4569 32.1584 39.2562 23.6418C33.3148 11.5961 29.3727 3.31788 18.9331 18.3747C10.6418 30.333 18.634 30.2017 23.9162 29.5131"
          stroke="#000"
          strokeWidth={2.1}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </button>
  );
}
