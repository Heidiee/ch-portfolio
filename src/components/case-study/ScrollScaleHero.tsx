"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Asset } from "@/lib/assets";

/** Case-study hero (`picture`): radius 20, scales 1 → 0.8 as it scrolls out of view. */
export function ScrollScaleHero({ image, alt }: { image: Asset; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.8]);

  return (
    <motion.div ref={ref} id="picture" style={{ scale }} className="w-full overflow-hidden rounded-card">
      <Image
        src={image.src}
        alt={alt}
        width={image.width ?? 4000}
        height={image.height ?? 3000}
        priority
        sizes="(width >= 1200px) 1080px, 100vw"
        className="h-auto w-full object-cover object-top"
      />
    </motion.div>
  );
}
