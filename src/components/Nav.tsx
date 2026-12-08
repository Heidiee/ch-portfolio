"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/site";
import { primaryNav } from "@/lib/site";

/**
 * Framer `nav_3` pill nav + `button` component (docs/components.md §1.1–1.2).
 * - Container: Blue-gray pill, padding 5, gap 5, radius 30.
 * - Button: primary = Light blue bg + 1px Blue-gray border, Dark blue-gray text;
 *           hover = Dark blue bg / Light blue text; selected = Black bg / Light blue text.
 * - Phone/Tablet use the "tablet" sizing (padding 8×12, 0.8rem); Desktop 8×18, 1rem.
 * - Scroll-spy: on Home, "Works" becomes selected while #work is in view.
 *
 * TODO (Framer phone_close/phone_open variants): optional hamburger menu, fixed top 40 / right 20.
 */
export function Nav({
  items = primaryNav,
  spy,
  className = "",
}: {
  items?: NavItem[];
  /** Section id that, while in view, selects the item with this href (e.g. { id: "work", href: "/#work" }) */
  spy?: { id: string; href: string };
  className?: string;
}) {
  const pathname = usePathname();
  const spyActive = useSectionReached(spy?.id);

  const activeHref = spy && spyActive ? spy.href : (items.find((i) => i.href === pathname)?.href ?? null);

  return (
    <nav
      aria-label="Primary"
      className={`flex w-fit items-center gap-[5px] rounded-[30px] bg-blue-gray p-[5px] ${className}`}
    >
      {items.map((item) => {
        const selected = item.href === activeHref;
        return (
          <Link
            key={item.href + item.label}
            href={item.href}
            aria-current={selected ? "page" : undefined}
            className={[
              "flex items-center justify-center rounded-[20px] font-display leading-[1.4em] transition-colors duration-300",
              "px-3 py-2 text-[0.8rem] desktop:px-[18px] desktop:text-base",
              selected
                ? "bg-black text-light-blue"
                : "border border-blue-gray bg-light-blue text-dark-blue-gray hover:bg-dark-blue hover:text-light-blue active:bg-black",
            ].join(" ")}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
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
