"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "motion/react";
import { useEffect, useId, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { HoverLabel } from "@/components/nav/HoverLabel";
import { NavIcon, type NavIconName } from "@/components/nav/NavIcon";
import { GLASS, NAV_BAR, NAV_ICON, NAV_ITEM, navItemState } from "@/components/nav/styles";

/**
 * Site navigation (Figma: "Nav — Apple-style explorations").
 *  - Tablet & desktop (≥810px): A · capsule, sticky; centered, then docks on top of the side nav.
 *  - Phone (<810px):           B · iOS tab bar, icon over label, floating at the bottom.
 *
 * Both share ONE state system (navItemState below), so every breakpoint behaves the same:
 *  - Default  : Dark blue-gray 85%, OUTLINE icon
 *  - Hover    : Light blue 60% fill, Dark blue-gray 100%         (pointer devices only)
 *  - Bar      : #E7EEF6 (90%, blurred)
 *  - Pressed  : #D2E2EE fill, content 70%, scale 0.97
 *  - Selected : #F7FCFF pill (slides between tabs), content 70%, FILLED icon
 *               (Figma: the Pressed look, held); pressed still scales 0.97
 *  - Pressed shows the FILLED icon too, so press → select reads as one motion
 *  - Focus    : 2px Dark blue ring (keyboard only)
 *  All transitions: 200ms cubic-bezier(.44,0,.56,1); the pill uses a spring.
 */

export type NavLabel = "Home" | "Works" | "About" | "Sandbox";

const ITEMS: { label: NavLabel; href: string; icon: NavIconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Works", href: "/#work", icon: "works" },
  { label: "About", href: "/about", icon: "about" },
  { label: "Sandbox", href: "/sandbox", icon: "sandbox" },
];

const PILL_SPRING = { type: "spring" as const, stiffness: 520, damping: 42, mass: 0.9 };

/** The selected item's white pill; shares a layoutId so it slides between tabs. */
export function SelectedPill({ layoutId, radius }: { layoutId: string; radius: string }) {
  return (
    <motion.span
      layoutId={layoutId}
      transition={PILL_SPRING}
      aria-hidden
      className={`absolute inset-0 -z-10 bg-[#F7FCFF] ${radius}`}
    />
  );
}

/** Nav label: Poppins Medium in every state (Figma), so selecting never shifts the layout. */
export function StableLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-medium leading-none ${className}`}>{children}</span>;
}

export function Nav({
  current,
  spy,
  dockExtra,
}: {
  /** Force the selected tab (e.g. "Works" on case studies). Otherwise derived from the URL. */
  current?: NavLabel;
  /** On Home: select "Works" while this section is in view. */
  spy?: { id: string; label: NavLabel };
  /** Shown right under the capsule while it's docked (e.g. Home's social bar), so it stays stuck
   *  under the nav to the end of the page. The page hides its in-flow copy ([data-dock-hide]). */
  dockExtra?: ReactNode;
}) {
  const pathname = usePathname();
  const spyActive = useSectionReached(spy?.id);
  const active: NavLabel | null =
    current ?? (spy && spyActive ? spy.label : (ITEMS.find((i) => i.href === pathname)?.label ?? null));

  return (
    <>
      <NavCapsule active={active} dockExtra={dockExtra} />
      <NavTabBar active={active} />
    </>
  );
}

/** A · Liquid Glass capsule (tablet & desktop): icon-only except the selected tab; other labels slide open on hover / keyboard focus. */
function NavCapsule({ active, dockExtra }: { active: NavLabel | null; dockExtra?: ReactNode }) {
  const group = useId();
  const docked = useDocked();
  useEffect(() => {
    document.documentElement.toggleAttribute("data-nav-docked", docked);
    return () => document.documentElement.removeAttribute("data-nav-docked");
  }, [docked]);
  return (
    // Centered on arrival; slides to the start edge once the page's side nav ([data-nav-dock]) has
    // reached its sticky position, so the capsule sits right on top of it. 50cqw − 50% = centered.
    <div className="@container relative hidden w-full tablet:block">
      <nav
        aria-label="Primary"
        className={`flex w-fit transition-transform duration-500 ease-framer motion-reduce:transition-none ${NAV_BAR}`}
        style={{ transform: docked ? "translateX(0)" : "translateX(calc(50cqw - 50%))" }}
      >
        <LayoutGroup id={`capsule-${group}`}>
          {ITEMS.map((item) => {
            const selected = item.label === active;
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={selected ? "page" : undefined}
                className={`${NAV_ITEM} text-[14px] tracking-[-0.01em] ${navItemState(selected)}`}
              >
                {selected ? <SelectedPill layoutId="nav-pill" radius="rounded-[20px]" /> : null}
                <NavIcon name={item.icon} selected={selected} size={NAV_ICON} />
                <HoverLabel open={selected}>{item.label}</HoverLabel>
              </Link>
            );
          })}
        </LayoutGroup>
      </nav>
      {docked && dockExtra ? <div className="absolute left-0 top-full pt-2.5">{dockExtra}</div> : null}
    </div>
  );
}

/** B · iOS tab bar (phone): floats above the bottom edge, rendered into <body> so no
 *  transformed ancestor (entrance animations) can break its fixed positioning. */
function NavTabBar({ active }: { active: NavLabel | null }) {
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const group = useId();
  if (!isClient) return null;

  return createPortal(
    <nav
      aria-label="Primary"
      className={`fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 z-50 flex -translate-x-1/2 items-center rounded-[32px] p-1 tablet:hidden ${GLASS}`}
    >
      <LayoutGroup id={`tabbar-${group}`}>
        {ITEMS.map((item) => {
          const selected = item.label === active;
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={selected ? "page" : undefined}
              className={`flex h-14 w-[74px] flex-col items-center justify-center gap-1 rounded-[28px] text-[10px] ${navItemState(selected)}`}
            >
              {selected ? <SelectedPill layoutId="tab-pill" radius="rounded-[28px]" /> : null}
              <NavIcon name={item.icon} selected={selected} size={24} />
              <StableLabel>{item.label}</StableLabel>
            </Link>
          );
        })}
      </LayoutGroup>
    </nav>,
    document.body,
  );
}

/** True once the section's top has scrolled to (or above) the top third of the viewport. */
function useSectionReached(id?: string) {
  const [reached, setReached] = useState(false);
  useEffect(() => {
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    const update = () => setReached(el.getBoundingClientRect().top <= window.innerHeight / 3);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [id]);
  return reached;
}

// Tolerance (px) so the side nav's own entrance offset (Reveal y) doesn't delay docking.
const DOCK_SLACK = 12;

/** True while the page's side nav ([data-nav-dock]) is stuck at its sticky offset. */
function useDocked() {
  const pathname = usePathname();
  // Keyed by page, so a "docked" left over from another page never carries over.
  const [state, setState] = useState({ path: "", docked: false });
  useEffect(() => {
    // Next keeps previously visited pages mounted but hidden, so pick this page's (visible) target
    const el = [...document.querySelectorAll<HTMLElement>("[data-nav-dock]")].find((e) => e.checkVisibility());
    if (!el) return;
    const update = () => {
      const cs = getComputedStyle(el);
      const stuck =
        cs.position === "sticky" && cs.display !== "none" && el.getBoundingClientRect().top <= parseFloat(cs.top) + DOCK_SLACK;
      setState({ path: pathname, docked: stuck });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);
  return state.path === pathname && state.docked;
}
