"use client";

import { useLayoutEffect } from "react";

/**
 * Keeps the cup directly under the pour stream at every width.
 * The cup lives in the name row, whose layout depends on text widths (and fonts), so the
 * alignment is measured: the avatar row ([data-cozy-shift]) is nudged horizontally until the
 * stream's x equals the cup's centre. Re-measured on resize and when the name text reflows.
 */
export function CupAlign() {
  useLayoutEffect(() => {
    const row = document.querySelector<HTMLElement>("[data-cozy-shift]");
    const stream = document.querySelector<SVGPathElement>(".cozy-stream");
    const cup = document.querySelector<SVGSVGElement>("[data-cozy-cup]");
    if (!row || !stream || !cup) return;

    let offset = 0;
    const align = () => {
      const streamX = stream.getBoundingClientRect().left; // a vertical line: bbox x = line x
      const c = cup.getBoundingClientRect();
      offset += c.left + c.width / 2 - streamX;
      row.style.translate = `${offset}px 0`;
    };

    align();
    const ro = new ResizeObserver(align);
    ro.observe(row);
    for (const el of cup.parentElement?.children ?? []) ro.observe(el);
    return () => {
      ro.disconnect();
      row.style.translate = "";
    };
  }, []);

  return null;
}
