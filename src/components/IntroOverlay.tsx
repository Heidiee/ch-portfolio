"use client";

import { animate, motion, useMotionValue, useTransform, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef } from "react";
import { finishIntro } from "@/lib/intro";

/**
 * Initial loading animation (Figma: Portfolio-website, frames 1079:1100 → 1080:1111; icon 1159:3585).
 *
 *  0.00s  Blue-gray screen; the illustration (avatar + "h") fades up — no stream yet
 *  1.00s  "Animated stroke": the stream draws down from the jug's spout
 *  1.60s  The stream releases a drop that falls…
 *  1.95s  …and, just before it lands, melts into the puddle (Figma Ellipse 34, #22262F), which
 *         swells in ONE continuous motion until it floods the screen
 *  3.95s  Brief hold on the dark screen
 *  4.10s  The dark layer fades out (0.8s), revealing the site; content entrance animations start
 * Phases hand over with cross-fades (drop → puddle) instead of hard cuts, so the motion never stops.
 *
 * Everything is vector:
 *  - The stream and drop are drawn in the icon's own SVG coordinates (viewBox 0 0 72 74), layered
 *    exactly over it, so the stroke has the icon's 3.06-unit width and flat caps at any size.
 *  - The puddle is an SVG <ellipse> in a full-screen SVG whose radii are animated, so it stays
 *    crisp at every size (no CSS scale(100×) of a rasterized element).
 *
 * Visibility is driven by <html data-intro> (src/lib/intro.ts + globals.css): the overlay only
 * renders while "playing", decided before first paint. Plays once per browser session; skipped
 * for reduced motion. Click or Escape skips to the reveal. Decorative → aria-hidden.
 */

// Icon geometry (public/icons/avatar-loader.svg = Figma 1159:3585: avatar + "h", viewBox 267×245,
// stroke width 3.06). The stream stub (x=157.624 from y=229.514) is left out of the file and drawn here.
const VB_W = 267;
const VB_H = 245;
const STROKE_W = 3.06;
const STREAM_X = 157.624;
const STREAM_TOP = 229.514; // spout
const STREAM_BOTTOM = 250.8; // full length of the drawn stream
const DROP_R = STROKE_W * 0.75;
const DROP_FALL_TO = 266.4; // where the drop lands (puddle centre, icon units)

// Puddle: Figma Ellipse 34 proportions (30.96 × 16.32), sized to the illustration (icon units)
const PUDDLE_RX = 18.2;
const PUDDLE_RY = PUDDLE_RX * (16.324 / 30.959);
const PUDDLE_START = 0.2; // scale of the puddle as the drop lands

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
const EASE_FALL: [number, number, number, number] = [0.5, 0, 0.9, 0.5];
// Ease in-out with a little anticipation and overshoot (cubic-bezier(0.68, -0.55, 0.27, 1.55)).
// Safe with the exponential growth below: p < 0 just shrinks the puddle a touch, p > 1 overshoots
// past full coverage and settles back (still covering the screen).
const EASE_FLOOD: [number, number, number, number] = [0.68, -0.55, 0.27, 1.55];
const EASE_REVEAL: [number, number, number, number] = [0.33, 0, 0.2, 1];

// Timing (s)
const T_ILLO = 0.75;
const T_PAUSE = 0.25;
const T_STREAM = 0.6;
const T_DROP = 0.42;
const DROP_HANDOFF = 0.82; // fraction of the fall after which the puddle takes over
const T_FLOOD = 2.0;
const T_HOLD = 0.15;
const T_REVEAL = 0.8;

export function IntroOverlay() {
  const rootRef = useRef<HTMLDivElement>(null);
  const illoRef = useRef<HTMLDivElement>(null);

  const illoOpacity = useMotionValue(0);
  const illoY = useMotionValue(16);
  // Stream line endpoints (icon units): draws down (bottom grows), then retracts (top follows)
  const streamTop = useMotionValue(STREAM_TOP);
  const streamBottom = useMotionValue(STREAM_TOP);
  const dropY = useMotionValue(STREAM_BOTTOM);
  const dropOpacity = useMotionValue(0);

  // Puddle (screen px): centre + base radii measured from the illustration, growth progress 0 → 1
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const baseRx = useMotionValue(0);
  const flood = useMotionValue(0);
  const floodEnd = useMotionValue(120);
  const puddleOpacity = useMotionValue(0);
  // Exponential interpolation → an even swell across the 0.2× → ~150× range
  const growth = useTransform(() => {
    const p = flood.get();
    const end = floodEnd.get();
    return PUDDLE_START * Math.pow(end / PUDDLE_START, p);
  });
  const rx = useTransform(() => baseRx.get() * growth.get());
  const ry = useTransform(() => baseRx.get() * (PUDDLE_RY / PUDDLE_RX) * growth.get());

  const darkOpacity = useMotionValue(0);
  const rootOpacity = useMotionValue(1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || document.documentElement.dataset.intro !== "playing") return;

    let cancelled = false;
    let revealed = false;
    let active: AnimationPlaybackControls[] = [];
    const track = (c: AnimationPlaybackControls) => {
      active.push(c);
      return c;
    };
    const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));

    // Puddle position/size in screen px, from the illustration's on-screen box
    const placePuddle = () => {
      const box = illoRef.current?.getBoundingClientRect();
      if (!box) return;
      const unit = box.width / VB_W; // px per icon unit
      cx.set(box.left + STREAM_X * unit);
      cy.set(box.top + DROP_FALL_TO * unit);
      baseRx.set(PUDDLE_RX * unit);
      // Scale at which the ellipse covers the farthest viewport corner, ×1.4 so coverage completes
      // while the swell is still at speed. Figma's 105 is the floor.
      const dx = Math.max(cx.get(), window.innerWidth - cx.get());
      const dy = Math.max(cy.get(), window.innerHeight - cy.get());
      const rxPx = PUDDLE_RX * unit;
      const ryPx = PUDDLE_RY * unit;
      floodEnd.set(Math.max(105, Math.sqrt((dx / rxPx) ** 2 + (dy / ryPx) ** 2) * 1.4));
    };

    const reveal = async () => {
      if (revealed) return;
      revealed = true;
      cancelled = true;
      active.forEach((c) => c.stop());
      active = [];
      darkOpacity.set(1);
      root.style.display = "flex"; // keep visible while <html data-intro> flips to "done"
      finishIntro(); // content entrance animations start now, beneath the fading layer
      await animate(rootOpacity, 0, { duration: T_REVEAL, ease: EASE_REVEAL });
      root.style.display = "none";
    };

    const timeline = async () => {
      // 1. Illustration fades up (no stream yet)
      track(animate(illoY, 0, { duration: T_ILLO, ease: EASE_OUT }));
      await track(animate(illoOpacity, 1, { duration: T_ILLO, ease: EASE_OUT }));
      if (cancelled) return;
      await wait(T_PAUSE);
      if (cancelled) return;

      // 2. Animated stroke: the stream draws down from the spout
      await track(animate(streamBottom, STREAM_BOTTOM, { duration: T_STREAM, ease: EASE_IN_OUT }));
      if (cancelled) return;

      // 3. The stream releases a drop: its top retracts down to the tip as the drop falls
      dropY.set(STREAM_BOTTOM);
      dropOpacity.set(1);
      track(animate(streamTop, STREAM_BOTTOM, { duration: T_DROP * 0.85, ease: EASE_IN_OUT }));
      track(animate(dropY, DROP_FALL_TO, { duration: T_DROP, ease: EASE_FALL }));
      await wait(T_DROP * DROP_HANDOFF);
      if (cancelled) return;

      // 4. Just before landing, the drop melts into the puddle, which swells continuously until it
      //    floods the screen (cross-fade, so there's no visible cut between drop and puddle)
      placePuddle();
      track(animate(dropOpacity, 0, { duration: 0.12, ease: "easeOut" }));
      track(animate(puddleOpacity, 1, { duration: 0.12, ease: "easeOut" }));
      await track(animate(flood, 1, { duration: T_FLOOD, ease: EASE_FLOOD }));
      if (cancelled) return;

      // 5. Hold on dark, then reveal
      await wait(T_HOLD);
      await reveal();
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") void reveal();
    };
    const onClick = () => void reveal();
    root.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", placePuddle);
    void timeline();

    return () => {
      cancelled = true;
      active.forEach((c) => c.stop());
      root.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", placePuddle);
    };
  }, [
    illoOpacity,
    illoY,
    streamTop,
    streamBottom,
    dropY,
    dropOpacity,
    cx,
    cy,
    baseRx,
    flood,
    floodEnd,
    puddleOpacity,
    darkOpacity,
    rootOpacity,
  ]);

  return (
    <motion.div
      ref={rootRef}
      id="intro"
      aria-hidden
      style={{ opacity: rootOpacity }}
      className="fixed inset-0 z-[200] items-center justify-center overflow-hidden bg-blue-gray"
    >
      {/* Illustration (Figma 1159:3585, avatar + "h", no stream stub); scales with the viewport */}
      <motion.div
        ref={illoRef}
        style={{ opacity: illoOpacity, y: illoY }}
        className="relative w-[clamp(150px,34vw,228px)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/avatar-loader.svg" alt="" width={VB_W} height={VB_H} className="block h-auto w-full" />

        {/* Stream + drop, drawn in the icon's own coordinates so widths match the artwork */}
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
        >
          <motion.line
            x1={STREAM_X}
            x2={STREAM_X}
            y1={streamTop}
            y2={streamBottom}
            stroke="rgb(0,0,0)"
            strokeWidth={STROKE_W}
            strokeLinecap="butt"
          />
          <motion.circle cx={STREAM_X} cy={dropY} r={DROP_R} fill="rgb(0,0,0)" style={{ opacity: dropOpacity }} />
        </svg>
      </motion.div>

      {/* Puddle → flood: a vector ellipse in a full-screen SVG (radii animated, always crisp) */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#22262F" style={{ opacity: puddleOpacity }} />
      </svg>

      {/* Solid dark layer: guarantees full coverage before the reveal */}
      <motion.div className="pointer-events-none absolute inset-0 bg-dark-blue-gray" style={{ opacity: darkOpacity }} />
    </motion.div>
  );
}
