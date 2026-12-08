import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import type { CaseStudy } from "@/content/case-studies";
import { ScrollScaleHero } from "./ScrollScaleHero";
import { SideToc } from "./SideToc";

/**
 * Shared case-study template (docs/components-and-layout.md §A.3):
 * nav → title row (pt 100, H2 at 80%) → hero → 80%-wide row [sticky TOC 1fr | main card 5fr, gap 60] → footer.
 * Phone: TOC hidden, rows stack.
 */
export function CaseStudyLayout({ study, children }: { study: CaseStudy; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center py-5">
      <div className="sticky top-5 z-10 desktop:static">
        <Nav items={study.nav} />
      </div>

      <Reveal trigger="mount" className="flex w-full flex-col items-center gap-10 px-5 pt-[100px] tablet:px-[60px]">
        <h1 className="text-h2 w-full desktop:w-[80%]">{study.title}</h1>
        <div className="w-full desktop:w-[80%]">
          <ScrollScaleHero image={asset(study.hero)} alt="" />
        </div>
      </Reveal>

      <div className="mt-10 flex w-full gap-5 px-5 tablet:px-[60px] desktop:w-[80%] desktop:px-0">
        <aside className="sticky top-[5px] hidden h-[99vh] flex-1 pt-5 tablet:block">
          <SideToc items={study.toc} />
        </aside>
        {/* `main` (id="project"): no fill, shadow SH-main (indigo-tight), padding 60/40/30/40 (tablet 25/40/30/40, phone 60/30/30/30) */}
        <article
          id="project"
          className="flex min-w-0 flex-[2] flex-col items-start gap-[60px] overflow-clip rounded-card px-[30px] pb-[30px] pt-[60px] shadow-indigo-tight tablet:px-10 tablet:pt-[25px] desktop:flex-[5] desktop:pt-[60px]"
        >
          {children}
          <Footer mode="light" />
        </article>
      </div>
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
