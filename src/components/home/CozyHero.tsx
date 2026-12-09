import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Home hero artwork (keyframes in globals.css → "Cozy loop"):
 *  - Hair-bun loop (Figma 756:101) draws itself on, holds, then un-draws (6s loop)
 *  - The pour stream from the jug's spout (Figma 758:121) flows continuously; PourRail continues
 *    it down the page to the cup above the footer (tablet/desktop).
 *  - Phone keeps the original hero: CozyCup sits in the name row and fills on the same 6s loop.
 * Inline SVG so CSS can animate the strokes. Reduced motion → the finished, static artwork.
 */

// Avatar source: Figma 1145:3323 ("Avatar (cup moved to the end)"), viewBox 267×241, stroke 3.06.
// The bun and stream paths are tagged data-bun / data-stream in the file.
const AVATAR_SRC = readFileSync(path.join(process.cwd(), "public/icons/avatar-cozy.svg"), "utf8");
// Spout x = 157.624 / 267 = 0.5903 of the width (page.tsx uses it to line the pour line up)
const STREAM = 'data-stream d="M157.624 229.514L157.624 240.608"';

const base = AVATAR_SRC
  // root: scale with the container, labelled for screen readers
  .replace(
    '<svg xmlns="http://www.w3.org/2000/svg" width="267" height="241"',
    '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated avatar of Celine" class="block h-auto w-full overflow-visible"',
  )
  // bun loop: normalised length so the draw-on animation is length independent
  .replace("<path data-bun ", '<path class="cozy-bun" pathLength="1" ');

if (!base.includes("cozy-bun") || !base.includes(STREAM)) {
  throw new Error("avatar-cozy.svg changed: update the bun/stream selectors in CozyHero.tsx");
}

// Phone: short dashed stream that pours into the name-row cup
const avatarSvg = base.replace(STREAM, 'class="cozy-stream" d="M157.624 229.514L157.624 248.2"');
// Tablet/desktop (Figma 1145:3325): longer pour with 16/4 dashes before PourRail's line takes over
const avatarSvgLongPour = base.replace(STREAM, 'class="cozy-stream cozy-stream-long" d="M157.624 229.514L157.624 260.926"');

export function CozyAvatar({ longPour = false }: { longPour?: boolean }) {
  return <div className="w-full" dangerouslySetInnerHTML={{ __html: longPour ? avatarSvgLongPour : avatarSvg }} />;
}

/**
 * The cup (Figma avatar_cozy → Vectors 72–77), shown at 0.256× the avatar's width (phone hero).
 * Its stroke is set so the on-screen width equals the avatar's 3.06-unit stroke (viewBox 267):
 *   3.06061 × 149 / (267 × 0.256) ≈ 6.67
 */
const CUP_STROKE = (3.06061 * 149) / (267 * 0.256);

export function CozyCup({ className = "" }: { className?: string }) {
  const s = { stroke: "black", strokeWidth: CUP_STROKE } as const;
  return (
    <svg data-cozy-cup viewBox="0 0 149 150" fill="none" aria-hidden className={`overflow-visible ${className}`}>
      {/* saucer */}
      <path d="M75.1224 104.484C-15.262 124.773 28.9416 146.271 83.445 134.036C137.948 121.801 165.507 84.1939 75.1224 104.484Z" {...s} />
      {/* body */}
      <path
        d="M82.1647 119.181C32.3471 130.364 28.8206 73.2355 24.515 45.7847C24.9434 38.342 32.4408 21.9659 59.0029 16.0032C85.5651 10.0405 99.0349 21.7099 102.45 28.2899C106.755 55.7408 131.982 107.998 82.1647 119.181Z"
        fill="#F7FCFF"
        {...s}
      />
      {/* rim */}
      <path d="M60.6511 55.3632C19.7396 66.3457 5.14057 28.3481 56.7706 16.758C108.401 5.16791 115.751 42.9938 60.6511 55.3632Z" fill="#F7FCFF" {...s} />
      {/* coffee: fills the rim, then drains */}
      <path
        className="cozy-coffee"
        d="M60.4822 49.4415C22.385 58.7394 39.1152 44.1693 64.1755 38.3597C89.2358 32.55 111.345 37.6498 60.4822 49.4415Z"
        fill="black"
        {...s}
      />
      {/* handle */}
      <path d="M107.71 48.8983C112.299 40.7212 127.765 32.6484 132.946 58.6405C137.066 79.3115 125.126 79.7294 121.076 79.8243" {...s} />
    </svg>
  );
}
