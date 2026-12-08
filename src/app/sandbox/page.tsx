import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { SidebarPageLayout } from "@/components/SidebarPageLayout";
import { Video } from "@/components/case-study/blocks";
import { Reveal } from "@/components/motion/Reveal";
import { YouTubeFacade } from "@/components/sandbox/YouTubeFacade";
import { asset } from "@/lib/assets";

export const metadata: Metadata = { title: "Sandbox" };

// Sandbox — spec: docs/pages/sandbox.md

const HERO_BG =
  "radial-gradient(35% 25% at 72.8% 47.4%, #F7FCFF 0%, rgb(245,252,255) 46.966%, rgba(225,237,245,0.5) 100%)";

const TOC = [
  { label: "Web Design", id: "web" },
  { label: "3D & Motion", id: "motion" },
  { label: "Graphic design", id: "graphic" },
];

/* ------------------------------------------------------------ building blocks ---- */

/** Shared sandbox tile (§3.2): Light blue, radius 10, ice-glow shadow, fixed Framer height. */
function Tile({
  height,
  padded = true,
  caption,
  children,
}: {
  height: number;
  padded?: boolean;
  caption?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Reveal
      className={`flex w-full flex-col items-start justify-center gap-[5px] rounded-[10px] bg-light-blue shadow-ice-glow ${
        padded ? "p-2.5" : ""
      }`}
      style={{ height }}
    >
      {children}
      {caption ? <p className="w-full font-sans text-[0.9rem] leading-[1.4em] text-[rgb(86,95,115)]">{caption}</p> : null}
    </Reveal>
  );
}

/** Image inside a tile (radius 6). Fills remaining tile height unless `height` is given. */
function TileImage({ src, alt = "", height, objectPosition }: { src: string; alt?: string; height?: number; objectPosition?: string }) {
  const a = asset(src);
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[6px] ${height === undefined ? "min-h-0 flex-1" : "shrink-0"}`}
      style={{ height }}
    >
      <Image
        src={a.src}
        alt={alt}
        fill
        sizes="(width >= 810px) 400px, 100vw"
        className="object-cover"
        style={{ objectPosition }}
      />
    </div>
  );
}

/** Full-width video wrapper (`image` frame): radius 20, Light blue, ice-glow shadow. */
function VideoCard({ children }: { children: ReactNode }) {
  return (
    <Reveal className="flex w-full flex-col items-center justify-center gap-[5px] rounded-card bg-light-blue shadow-ice-glow">
      {children}
    </Reveal>
  );
}

/** Two-column `sandbox` row; stacks on phone. */
function Row({ children, gap = "gap-5" }: { children: ReactNode; gap?: string }) {
  return <div className={`flex w-full flex-col items-start ${gap} tablet:flex-row`}>{children}</div>;
}

function Col({ children, gap = "gap-5" }: { children: ReactNode; gap?: string }) {
  return <div className={`flex w-full min-w-0 flex-col items-center ${gap} tablet:flex-1`}>{children}</div>;
}

/* ---------------------------------------------------------------------- page ---- */

export default function SandboxPage() {
  return (
    <SidebarPageLayout
      heroBackground={HERO_BG}
      toc={TOC}
      contentClassName="gap-[200px] p-[30px] max-tablet:z-0"
      hero={
        <>
          <div id="canvas" className="flex w-full items-start justify-center gap-[5px] overflow-visible desktop:justify-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/mouse.svg" alt="" className="h-[66px] w-[39.13%] tablet:h-[228px] tablet:w-[20%]" />
          </div>
          <div className="flex flex-col gap-2.5" />
          <div id="about" className="flex w-full flex-col items-start">
            <h2 className="text-h2">A curated collection</h2>
            <h6 className="font-sans text-[1.2rem] font-normal leading-[1.4em] text-darker-grey">
              Projects I loved tinkering with…
            </h6>
            <div className="h-5 w-full" />
          </div>
        </>
      }
    >
      {/* §3.2.a Web design */}
      <section id="web" className="flex w-full scroll-mt-5 flex-col items-center justify-center gap-5">
        <VideoCard>
          <Video src="x65meV8fqSTLn8r5mYf6JQrWPHM.mp4" radius={16} />
        </VideoCard>
        <Row>
          <Col>
            <Tile height={425} padded={false} caption="Grocery list mobile app landing page">
              <TileImage
                src="z79E9DDZEsRu4QF3VK4m7bhBM.png"
                alt="Grocery list mobile app landing page"
                height={400}
                objectPosition="51.8% 39.4%"
              />
            </Tile>
          </Col>
          <Col>
            <Tile
              height={621.5}
              caption={
                <>
                  <a href="https://hackville.io/" target="_blank" rel="noreferrer" className="link-2 font-bold hover:underline">
                    Hackville 2026
                  </a>{" "}
                  web design in collaboration with design team,
                </>
              }
            >
              <TileImage src="kDcl642CZV0TOuTwi7MVX37VA.png" alt="Hackville 2026 website on a laptop" />
            </Tile>
          </Col>
        </Row>
      </section>

      {/* §3.2.b 3D & Motion */}
      <section id="motion" className="flex w-full scroll-mt-5 flex-col items-center justify-center gap-5">
        <VideoCard>
          <Video src="CRSPpVfzlB8RFs11pUrjFkJo.mp4" radius={16} className="monitor:hidden" />
          <Video src="NB6q3wGtwzQ0QLSDhucV1jhOaL8.mp4" radius={16} className="hidden monitor:block" />
        </VideoCard>
        <Row>
          <Col>
            <Tile height={365} caption="3D model of a Smiski Figurine, built with Cinema 4D">
              <iframe
                src="https://my.spline.design/smiski-XyWgWTWr3TEhrdoeX1Z9g0YS/"
                title="3D model of a Smiski Figurine (Spline)"
                loading="lazy"
                className="h-[300px] w-full shrink-0 rounded-[6px] border-0"
              />
            </Tile>
          </Col>
          <Col>
            <Tile height={254.5} caption="Projection Mapping with Adobe After Effects">
              <div className="min-h-0 w-full flex-1">
                <YouTubeFacade id="KXqNGATGGtA" title="Projection Mapping with Adobe After Effects" />
              </div>
            </Tile>
          </Col>
        </Row>
      </section>

      {/* §3.2.c Graphic design (masonry) */}
      <section id="graphic" className="w-full scroll-mt-5">
        <Row gap="gap-2.5">
          <Col gap="gap-2.5">
            <Tile height={397} caption="Hackville 2026 Totebag Design">
              <TileImage src="mHGNVYUUhkSSAWoOK9L6sISKOB8.png" alt="Hackville 2026 totebag design, white background" />
            </Tile>
            <Tile height={300}>
              <TileImage src="y8rKXliJEWWT2fbPGqQbyHvZg0.png" alt="Pitch like a pro poster" />
            </Tile>
            <Tile
              height={545}
              padded={false}
              caption="Redesign book cover of The Fault in Our Stars by NYT bestselling author, Hank Green"
            >
              <TileImage src="ijIetJZLJoQlARr9QHMVZPYZLX8.png" alt="Redesigned book cover" height={500} />
            </Tile>
            <Tile height={300}>
              <TileImage src="CB1238CrQVj1IhDy4p60zuARCQ.png" alt="Welcome back social Instagram post" />
            </Tile>
          </Col>
          <Col gap="gap-2.5">
            <Tile height={423}>
              <TileImage src="FIPjjzXkENiGPE8aJlNMxeZ73Y.png" alt="LinkedIn Instagram post" />
            </Tile>
            <Tile height={452} caption="Hackville 2026 sample of Judging package">
              <TileImage src="sQCGT5YKYawoerGVTM1oY4cks.png" alt="Hackville 2026 judging schedule" />
            </Tile>
            <Tile height={300}>
              <TileImage src="gohEaoeHs4FcBykR7uhqvWAS9Q.png" alt="Camp poster" />
            </Tile>
            <Tile height={397} caption="Hackville 2026 Totebag Design">
              <TileImage src="dcFK4BVFg5VvJKvTvClVVkOmP0.png" alt="Hackville 2026 totebag design, dark background" />
            </Tile>
          </Col>
        </Row>
      </section>
    </SidebarPageLayout>
  );
}
