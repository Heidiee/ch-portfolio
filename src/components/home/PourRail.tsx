"use client";

import { useEffect, useRef } from "react";

/**
 * The pour line (Figma 1145:3312 → Vectors 69/70 + "Cup (fills at the end)").
 *
 * The stream from the avatar's jug keeps going down the page and ends in a cup sitting on the
 * footer. It doubles as a scroll slider:
 *  - Track : Blue-gray line (#E2ECF5) from the spout to the cup
 *  - Thumb : a short Dark blue-gray segment whose position along the line = scroll progress
 *            (top of page → at the spout, bottom of page → at the cup, which then fills)
 *  - Drag / click the line to scroll there (pointer only; keyboard users scroll normally)
 *
 * Geometry is measured, not hard-coded: the line starts at the avatar's `.cozy-stream`, runs at
 * the x of `[data-pour-rail]` (the gutter between the sidebar and the cards on desktop, the left
 * gutter on tablet; an S-curve joins the two when they differ) and ends at the cup, which sits on
 * the bottom edge of the parent (`[data-pour-root]`, position: relative).
 * Phones keep the original hero (cup in the name row), so the rail and end cup are hidden there.
 */

const STROKE = 3;
const THUMB = 22;
const TRACK = "#E2ECF5";
const INK = "#22262F";
/** Cup artwork: 67×67, opening centred at x≈31, rim centre y≈13 */
const CUP_W = 66;
const CUP_CX = 31;
const CUP_RIM_Y = 13;
/** The cup sinks this far into the footer (Figma: cup bottom 7.5px below the footer's top edge) */
const CUP_SINK = 7.5;

export function PourRail() {
  const svgRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const thumbRef = useRef<SVGPathElement>(null);
  const hitRef = useRef<SVGPathElement>(null);
  const cupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const svg = svgRef.current!;
    const root = svg.parentElement as HTMLElement;
    const track = trackRef.current!;
    const thumb = thumbRef.current!;
    const hit = hitRef.current!;
    const cup = cupRef.current!;
    // The phone hero has its own avatar (hidden on tablet+): use the stream that is on screen
    const stream = root.querySelector<SVGPathElement>("[data-pour-avatar] .cozy-stream");
    const rail = root.querySelector<HTMLElement>("[data-pour-rail]");
    if (!stream || !rail) return;

    let total = 1;
    let y0 = 0; // document y of the line's start / end (for drag mapping)
    let y1 = 1;
    let raf = 0;

    const layout = () => {
      if (!stream.checkVisibility()) return; // phone: the rail isn't shown
      const r = root.getBoundingClientRect();
      const s = stream.getBoundingClientRect();
      const g = rail.getBoundingClientRect();
      const sx = s.left + s.width / 2 - r.left;
      // Figma 1145:3366 starts under the stream's last dash (≈20% of the stream above its end)
      const sy = s.bottom - s.height * 0.2 - r.top;
      const rx = g.left + g.width / 2 - r.left;
      const ey = r.height + CUP_SINK - (CUP_W - CUP_RIM_Y); // into the cup's opening

      let d = `M ${sx} ${sy}`;
      if (Math.abs(rx - sx) > 0.5) {
        // S-curve from the spout over to the rail, in the empty space under the avatar
        const k = Math.min(70, Math.max(40, Math.abs(rx - sx) * 0.6));
        d += ` C ${sx} ${sy + k}, ${rx} ${sy + k * 0.4}, ${rx} ${sy + k * 1.3}`;
      }
      d += ` L ${rx} ${ey}`;
      for (const p of [track, thumb, hit]) p.setAttribute("d", d);
      svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
      total = track.getTotalLength();
      thumb.style.strokeDasharray = `${THUMB} ${total + THUMB}`;
      cup.style.left = `${rx - CUP_CX}px`;

      y0 = r.top + window.scrollY + sy;
      y1 = r.top + window.scrollY + ey;
      update();
    };

    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 1;
        thumb.style.strokeDashoffset = `${-p * (total - THUMB)}`;
        cup.toggleAttribute("data-full", p > 0.985);
      });
    };

    // Slider: press / drag on the line scrolls the page to that point
    let dragging = false;
    const scrollToPointer = (clientY: number) => {
      const docY = clientY + window.scrollY;
      const p = Math.min(1, Math.max(0, (docY - y0) / (y1 - y0)));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: p * max, behavior: "instant" });
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      hit.setPointerCapture(e.pointerId);
      root.toggleAttribute("data-pour-drag", true);
      scrollToPointer(e.clientY);
    };
    const move = (e: PointerEvent) => dragging && scrollToPointer(e.clientY);
    const up = () => {
      dragging = false;
      root.toggleAttribute("data-pour-drag", false);
    };
    hit.addEventListener("pointerdown", down);
    hit.addEventListener("pointermove", move);
    hit.addEventListener("pointerup", up);
    hit.addEventListener("pointercancel", up);

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(root);
    ro.observe(document.documentElement);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", layout);
    document.fonts?.ready.then(layout);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", layout);
      hit.removeEventListener("pointerdown", down);
      hit.removeEventListener("pointermove", move);
      hit.removeEventListener("pointerup", up);
      hit.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <>
      <svg
        ref={svgRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] hidden size-full overflow-visible tablet:block"
        fill="none"
      >
        <path ref={trackRef} stroke={TRACK} strokeWidth={STROKE} />
        <path ref={thumbRef} stroke={INK} strokeWidth={STROKE} className="pour-thumb" />
        {/* Invisible wide hit area so the thin line is easy to grab */}
        <path ref={hitRef} stroke="transparent" strokeWidth={24} pointerEvents="stroke" className="cursor-grab touch-none" />
      </svg>
      <div ref={cupRef} aria-hidden className="pour-cup pointer-events-none absolute z-[2] hidden tablet:block" style={{ width: CUP_W, bottom: -CUP_SINK }}>
        <EndCup />
      </div>
    </>
  );
}

/** Figma "Cup (fills at the end)": coffee appears once the thumb reaches the cup. */
function EndCup() {
  const s = { stroke: "black", strokeWidth: 3.06 } as const;
  return (
    <svg viewBox="0 0 67 67" fill="none" className="block h-auto w-full overflow-visible">
      <path d="M30.4871 48.5306C-17.7634 49.5011 2.57059 65.0674 31.6665 64.4822C60.7624 63.897 78.7375 47.5602 30.4871 48.5306Z" fill="#F7FCFF" {...s} />
      <path d="M32.5557 56.7646C5.96133 57.2994 10.0946 27.768 10.7478 13.3066C11.7395 9.55143 17.2679 1.96982 31.4478 1.68464C45.6276 1.39947 51.2922 8.75597 52.352 12.4699C51.6987 26.9313 59.1501 56.2297 32.5557 56.7646Z" fill="#F7FCFF" {...s} />
      <path d="M28.2015 21.9503C6.17467 23.3078 2.66822 2.39289 30.2302 1.83851C57.7922 1.28413 57.6158 21.3585 28.2015 21.9503Z" fill="#E2ECF5" {...s} />
      <path className="pour-coffee" d="M27.9855 20.0268C7.55945 20.4522 17.6668 13.3066 31.0698 13.2302C44.4728 13.1538 55.1886 19.8716 27.9855 20.0268Z" fill="black" {...s} />
      <path d="M52.8978 23.5381C56.0896 19.8401 64.8241 17.3252 64.7692 31.1328C64.7255 42.1136 58.5867 41.0869 56.5093 40.7147" {...s} />
    </svg>
  );
}
