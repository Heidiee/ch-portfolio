import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Home hero artwork, animated on one shared 6s loop (keyframes in globals.css → "Cozy loop"):
 *  - Hair-bun loop (Figma 756:101) draws itself on, holds, then un-draws
 *  - The pour stream from the jug's spout (Figma 758:121) flows while the cup fills
 *  - The cup in the name row fills with coffee, holds full, then empties
 * Both SVGs are inline so CSS can animate their strokes; all animations share one duration and
 * start together, so they stay in sync. Reduced motion → the finished, static artwork.
 */

// Avatar source: viewBox 72×74, stroke 0.92 (the "main vector" stroke weight)
const AVATAR_SRC = readFileSync(path.join(process.cwd(), "public/icons/avatar-cozy.svg"), "utf8");
const BUN_MARK = 'transform="translate(38.875 1)';
const STREAM_PATH =
  '<path d="M 38.929 70.65 L 38.929 73.991" fill="transparent" stroke-width="0.92" stroke="rgb(0,0,0)" stroke-miterlimit="10" stroke-dasharray=""></path>';

const avatarSvg = AVATAR_SRC
  // root: scale with the container, labelled for screen readers
  .replace(
    '<svg xmlns="http://www.w3.org/2000/svg" width="72" height="74"',
    '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated avatar of Celine" class="block h-auto w-full overflow-visible"',
  )
  // bun loop: normalised length so the draw-on animation is length independent
  .replace(BUN_MARK, `class="cozy-bun" pathLength="1" ${BUN_MARK}`)
  // pour stream: dashed so it can flow downward
  .replace(
    STREAM_PATH,
    '<path class="cozy-stream" d="M 38.929 70.65 L 38.929 75.68" stroke-width="0.92" stroke="rgb(0,0,0)"></path>',
  );

if (!avatarSvg.includes("cozy-bun") || !avatarSvg.includes("cozy-stream")) {
  throw new Error("avatar-cozy.svg changed: update the bun/stream selectors in CozyHero.tsx");
}

export function CozyAvatar() {
  return <div className="w-full" dangerouslySetInnerHTML={{ __html: avatarSvg }} />;
}

/**
 * The cup (Figma avatar_cozy → Vectors 72–77), drawn at 90% of the avatar's scale. The stroke is
 * 8 / 0.9 so its on-screen width still equals the avatar's 0.92-unit stroke.
 */
const CUP_STROKE = 8 / 0.9;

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
