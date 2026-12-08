import type { ReactNode } from "react";

/**
 * Nav label that is shown when `open`, otherwise collapsed to 0 width until the parent `.group`
 * (the nav item) is hovered or keyboard-focused. It stays in the DOM, so it remains the link's
 * accessible name. Shared by the nav capsule and the home social bar.
 */
export function HoverLabel({ children, open = false }: { children: ReactNode; open?: boolean }) {
  return (
    <span
      className={`grid transition-[grid-template-columns,opacity] duration-200 ease-framer motion-reduce:transition-none ${
        open
          ? "grid-cols-[1fr] opacity-100"
          : "grid-cols-[0fr] opacity-0 group-hover:grid-cols-[1fr] group-hover:opacity-100 group-focus-visible:grid-cols-[1fr] group-focus-visible:opacity-100"
      }`}
    >
      <span className="overflow-hidden whitespace-nowrap">
        <span className="block pl-1 pr-0.5 font-medium leading-none">{children}</span>
      </span>
    </span>
  );
}
