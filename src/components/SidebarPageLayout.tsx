import type { ReactNode } from "react";
import { BackButton } from "@/components/BackButton";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/motion/Reveal";
import { SideToc } from "@/components/case-study/SideToc";
import type { TocItem } from "@/content/case-studies";

/**
 * Shared shell for /about and /sandbox (docs/pages/about.md §2–3, sandbox.md §2–3):
 * nav → hero (gradient card, padding 60/80/80) → row [sticky left menu 23% | content card 2fr] .
 * Left menu: sticky top 10, height 98vh, padding-top 80, back button + menu items (scroll-spy).
 * Content card: Light blue, radius 20, footer at the bottom. Phone: menu hidden, everything stacks.
 */
export function SidebarPageLayout({
  hero,
  heroBackground,
  toc,
  children,
  contentClassName = "",
}: {
  /** Contents of the gradient card */
  hero: ReactNode;
  /** CSS background for the gradient card */
  heroBackground: string;
  toc: TocItem[];
  children: ReactNode;
  /** Gap/padding/shadow overrides for the content card (pages differ) */
  contentClassName?: string;
}) {
  return (
    <div className="flex min-h-dvh flex-col items-center pt-5">
      <Reveal trigger="mount" className="sticky top-2.5 z-30 hidden w-full px-5 tablet:flex desktop:px-[60px]">
        <Nav />
      </Reveal>

      <Reveal trigger="mount" delay={0.1} className="flex w-full flex-col items-center gap-5 p-5 desktop:px-[60px] desktop:pb-0">
        <div
          className="flex w-full flex-col items-center gap-[5px] overflow-clip rounded-card p-10 tablet:px-[60px] desktop:px-20 desktop:pb-20 desktop:pt-[60px]"
          style={{ background: heroBackground }}
        >
          {hero}
        </div>
      </Reveal>

      <div className="flex w-full items-start justify-center gap-2.5 px-5 desktop:px-[60px]">
        <Reveal
          trigger="mount"
          delay={0.2}
          data-nav-dock
          className="sticky top-2.5 z-[2] hidden h-[98vh] w-[23%] shrink-0 monitor:w-[20%] flex-col items-start justify-between gap-5 pb-[39px] pt-[54px] tablet:flex"
        >
          <div className="flex w-full flex-col justify-center gap-2.5">
            <BackButton href="/" />
            <SideToc items={toc} />
          </div>
        </Reveal>

        <Reveal
          trigger="mount"
          delay={0.25}
          className={`z-[2] flex min-w-0 flex-[2] flex-col items-start justify-center overflow-clip rounded-card bg-light-blue ${contentClassName}`}
        >
          {children}
        </Reveal>
      </div>

      {/* Full-width footer attached to the bottom of the page */}
      <div aria-hidden className="h-20 w-full shrink-0" />
      <Footer mode="light" />
    </div>
  );
}
