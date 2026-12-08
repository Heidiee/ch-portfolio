"use client";

import Link from "next/link";
import { LayoutGroup } from "motion/react";
import { usePathname } from "next/navigation";
import { useId } from "react";
import { SelectedPill, StableLabel } from "@/components/Nav";
import { GLASS, navItemState } from "@/components/nav/styles";

/**
 * Full ↔ Summary switch for case studies that have both versions (Transit, Lyft).
 * Previously these links lived inside the nav; they now sit under the title as a small
 * Liquid Glass segmented control using the exact same item states as the nav.
 */
export function VersionToggle({ versions }: { versions: { label: string; href: string }[] }) {
  const pathname = usePathname();
  const group = useId();
  return (
    <nav aria-label="Case study version" className={`flex w-fit items-center gap-1 rounded-[22px] p-1 ${GLASS}`}>
      <LayoutGroup id={`versions-${group}`}>
        {versions.map((v) => {
          const selected = v.href === pathname;
          return (
            <Link
              key={v.href}
              href={v.href}
              aria-current={selected ? "page" : undefined}
              className={`flex h-9 items-center rounded-[18px] px-4 text-[13px] tracking-[-0.01em] ${navItemState(selected)}`}
            >
              {selected ? <SelectedPill layoutId="version-pill" radius="rounded-[18px]" /> : null}
              <StableLabel>{v.label}</StableLabel>
            </Link>
          );
        })}
      </LayoutGroup>
    </nav>
  );
}
