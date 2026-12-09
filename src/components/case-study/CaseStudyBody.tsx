"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { TocItem } from "@/content/case-studies";
import { SideNavToggle } from "./SideNavToggle";
import { SideToc } from "./SideToc";

/* ---- remembered preference (per browser, shared by all case-study pages) ---- */

const STORAGE_KEY = "case-study-side-nav";
const CHANGE_EVENT = "case-study-side-nav-change";

function readNavOpen(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "hidden";
  } catch {
    return true; // storage unavailable → default: shown
  }
}

function writeNavOpen(open: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, open ? "shown" : "hidden");
  } catch {
    /* ignore — the toggle still works for this page via the event below */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Body row of a case study: [sticky side nav | main card | spacer] as a 3-column grid.
 * Nav shown:  1fr | 5fr | 0fr (desktop), 1fr | 2fr | 0fr (tablet).
 * Nav hidden: the side column and the right spacer each take half of the nav's share,
 *             so the main card keeps its width and sits centered. Columns animate between states.
 * The toggle stays visible at the top of the (sticky) side column. Phone: single column, no nav.
 * The choice is remembered across case-study pages (localStorage, per browser).
 */
export function CaseStudyBody({ toc, children }: { toc: TocItem[]; children: ReactNode }) {
  const navOpen = useSyncExternalStore(subscribe, readNavOpen, () => true);
  const toggle = () => writeNavOpen(!navOpen);

  const cols = navOpen
    ? "tablet:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,0fr)] desktop:grid-cols-[minmax(0,1fr)_minmax(0,5fr)_minmax(0,0fr)]"
    : "tablet:grid-cols-[minmax(0,0.5fr)_minmax(0,2fr)_minmax(0,0.5fr)] desktop:grid-cols-[minmax(0,0.5fr)_minmax(0,5fr)_minmax(0,0.5fr)]";

  return (
    <div
      // data-nav: with the side nav closed, the content card gets 20px extra left padding (CaseStudyLayout)
      data-nav={navOpen ? "open" : "closed"}
      className={`grid w-full grid-cols-1 transition-[grid-template-columns] duration-500 ease-framer motion-reduce:transition-none desktop:w-[80%] ${cols}`}
    >
      <aside className="sticky top-[5px] hidden h-[99vh] flex-col gap-5 pr-5 pt-5 tablet:flex">
        <SideNavToggle active={navOpen} onToggle={toggle} controls="case-study-toc" />
        <div
          id="case-study-toc"
          aria-hidden={!navOpen}
          inert={!navOpen}
          className={`transition-opacity duration-300 motion-reduce:transition-none ${
            navOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <SideToc items={toc} />
        </div>
      </aside>
      {children}
      <div aria-hidden className="hidden tablet:block" />
    </div>
  );
}
