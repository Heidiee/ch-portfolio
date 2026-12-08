// Shared nav styling. A plain (server-safe) module so server components can use it too:
// the nav capsule (Nav.tsx), the case-study version toggle and the home social pill all match.

/** Liquid Glass surface shared by the capsule, the tab bar and the case-study version toggle. */
export const GLASS = "bg-[#E7EEF6]/90 backdrop-blur-xl backdrop-saturate-150";

/** One state system for every nav item, on every breakpoint. */
export function navItemState(selected: boolean) {
  return [
    "group relative isolate select-none outline-none",
    "transition-[background-color,color,transform] duration-200 ease-framer motion-reduce:transition-none",
    "focus-visible:ring-2 focus-visible:ring-dark-blue/70 focus-visible:ring-offset-1 focus-visible:ring-offset-transparent",
    "active:scale-[0.97]",
    selected
      ? "text-dark-blue-gray/70"
      : "text-dark-blue-gray/85 hover:bg-[#F7FCFF]/60 hover:text-dark-blue-gray active:bg-[#D2E2EE] active:text-dark-blue-gray/70",
  ].join(" ");
}

/** Desktop/tablet bar: 44px tall (32px items + 6px padding), 10px between items. */
export const NAV_BAR = `items-center gap-2.5 rounded-[22px] p-1.5 ${GLASS}`;
/** Desktop/tablet item: 32px tall, 8px side padding. */
export const NAV_ITEM = "flex h-8 items-center rounded-[20px] px-2";
/** Desktop/tablet icon size (px). */
export const NAV_ICON = 28;
