"use client";

import { useLayoutEffect } from "react";

/**
 * Keeps the cup directly under the pour stream at every width.
 * The alignment is measured: [data-cozy-shift] is nudged horizontally until the stream's x
 * equals the cup's centre. On the phone hero that element is the cup + name group, so the
 * avatar stays put and the cup moves under the stream. Re-measured on resize and when the name text reflows.
 */
export function CupAlign() {
  useLayoutEffect(() => {
    // Scoped to the phone hero ([data-cozy-phone]); tablet/desktop render a separate avatar
    const scope = document.querySelector<HTMLElement>("[data-cozy-phone]");
    const row = scope?.querySelector<HTMLElement>("[data-cozy-shift]");
    const stream = scope?.querySelector<SVGPathElement>(".cozy-stream");
    const cup = scope?.querySelector<SVGSVGElement>("[data-cozy-cup]");
    if (!row || !stream || !cup) return;

    let offset = 0;
    const align = () => {
      const streamX = stream.getBoundingClientRect().left; // a vertical line: bbox x = line x
      const c = cup.getBoundingClientRect();
      // Shift the avatar towards the cup, or (when [data-cozy-shift] holds the cup) the cup to the stream
      const diff = c.left + c.width / 2 - streamX;
      offset += row.contains(cup) ? -diff : diff;
      row.style.translate = `${offset}px 0`;
    };

    align();
    const ro = new ResizeObserver(align);
    ro.observe(row);
    if (scope) ro.observe(scope); // the avatar (and so the stream) moves with the hero's width
    for (const el of cup.parentElement?.children ?? []) ro.observe(el);
    return () => {
      ro.disconnect();
      row.style.translate = "";
    };
  }, []);

  return null;
}
