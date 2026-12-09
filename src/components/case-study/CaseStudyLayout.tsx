import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import type { CaseStudy } from "@/content/case-studies";
import { CaseStudyBody } from "./CaseStudyBody";
import { ScrollScaleHero } from "./ScrollScaleHero";
import { VersionToggle } from "./VersionToggle";
import { BackToTop } from "./BackToTop";

/**
 * Shared case-study template (docs/components-and-layout.md §A.3):
 * nav → title row (pt 100, H2 at 80%) → full-bleed hero that narrows to the title width on scroll → 80%-wide row [sticky TOC 1fr | main card 5fr, gap 60] → footer.
 * Phone: TOC hidden, rows stack.
 */
export function CaseStudyLayout({ study, children }: { study: CaseStudy; children: ReactNode }) {
  return (
    // overflow-x-clip (not hidden) keeps full-bleed media from causing sideways scroll without breaking sticky
    <div className="flex min-h-dvh flex-col items-center overflow-x-clip pt-5">
      {/* Scrolls away with the page (not sticky on case studies); same column as the title */}
      <Reveal trigger="mount" className="z-30 hidden w-full justify-center px-5 tablet:flex tablet:px-[60px]">
        <div data-cs-nav className="w-full desktop:w-[80%]">
          <Nav current="Works" />
        </div>
      </Reveal>

      <Reveal trigger="mount" delay={0.1} className="flex w-full flex-col items-center gap-10 pt-[100px]">
        <div className="flex w-full justify-center px-5 tablet:px-[60px]">
          <div id="case-study-title" className="flex w-full flex-col items-start gap-5 desktop:w-[80%]">
            <h1 className="text-h2 w-full !tracking-[-0.01em]">{study.title}</h1>
            {study.versions ? <VersionToggle versions={study.versions} /> : null}
          </div>
        </div>
        {/* Full-bleed hero that narrows to the title's width as you scroll */}
        <ScrollScaleHero image={asset(study.hero)} alt="" alignToId="case-study-title" />
      </Reveal>

      {/* Same edges as the title row (page gutter, then 80% on desktop) so title, hero and body align */}
      <Reveal trigger="mount" delay={0.2} className="mt-10 flex w-full justify-center px-5 tablet:px-[60px]">
        {/* Side nav (with show/hide toggle) | main card — content centers when the nav is hidden */}
        <CaseStudyBody toc={study.toc}>
          {/* `main` (id="project"): no fill, no shadow, padding 60/40/30/40 (tablet 25/40/30/40, phone 60/30/30/30) */}
          <article
            id="project"
            className="flex min-w-0 flex-col items-start gap-[60px] rounded-card px-[30px] pb-[30px] pt-[60px] tablet:px-10 tablet:pt-[25px] tablet:in-data-[nav=closed]:pl-[60px] desktop:pt-[60px]"
          >
            {children}
          </article>
        </CaseStudyBody>
      </Reveal>

      {/* Full-width footer attached to the bottom of the page */}
      <div aria-hidden className="h-[60px] w-full shrink-0" />
      <Footer mode="light" />
      <BackToTop />
    </div>
  );
}

/** A case-study section header: 2px Blue-gray top rule, padding 20/10/0, Body label (e.g. "THE PROBLEM"), h6 heading, then body text. */
export function CaseStudySection({
  id,
  label,
  heading,
  children,
}: {
  id: string;
  label: string;
  heading?: string;
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <section id={id} className="flex w-full scroll-mt-5 flex-col justify-center gap-[5px] border-t-2 border-blue-gray px-2.5 pt-5">
        <p className="text-body">{label}</p>
        {heading ? <h2 className="text-h6">{heading}</h2> : null}
        {children}
      </section>
    </Reveal>
  );
}
