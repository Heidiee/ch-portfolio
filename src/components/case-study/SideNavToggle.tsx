"use client";

import { NavIcon } from "@/components/nav/NavIcon";
import { GLASS, NAV_ICON } from "@/components/nav/styles";

/**
 * Side-navigation toggle: keeps the original switch design (Figma 1074:1072 / 1074:1073 — a track
 * with a knob that slides right when the side nav is shown) in the nav design system:
 *  - Track : the nav bar (#E7EEF6 glass, 44px tall, 6px padding, radius 22)
 *  - Knob  : a nav item (32px tall, radius 20) in the selected pill colour #F7FCFF, 28px icon
 *  - Hidden: knob left, outline sidebar icon · Shown: knob right, filled sidebar icon
 *  - Hover : knob brightens to white · Pressed: scale 0.97 · Focus: Dark blue ring (as the nav)
 */
export function SideNavToggle({
  active,
  onToggle,
  controls,
}: {
  active: boolean;
  onToggle: () => void;
  /** id of the element this toggle shows/hides */
  controls: string;
}) {
  const label = active ? "Hide section navigation" : "Show section navigation";
  return (
    <button
      type="button"
      role="switch"
      onClick={onToggle}
      aria-checked={active}
      aria-expanded={active}
      aria-controls={controls}
      aria-label={label}
      title={label}
      className={`group relative flex h-11 w-[100px] shrink-0 items-center rounded-[22px] p-1.5 text-dark-blue-gray/85 outline-none transition-transform duration-200 ease-framer focus-visible:ring-2 focus-visible:ring-dark-blue/70 focus-visible:ring-offset-1 active:scale-[0.97] motion-reduce:transition-none ${GLASS}`}
    >
      <span
        aria-hidden
        className={`flex h-8 w-11 items-center justify-center rounded-[20px] bg-[#F7FCFF] transition-[transform,background-color,color] duration-300 ease-framer group-hover:bg-white group-hover:text-dark-blue-gray motion-reduce:transition-none ${
          active ? "translate-x-11" : "translate-x-0"
        }`}
      >
        <NavIcon name="sidebar" selected={active} size={NAV_ICON} />
      </span>
    </button>
  );
}
