import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout, CaseStudySection } from "@/components/case-study/CaseStudyLayout";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { caseStudyContent } from "@/content/case-study-content";

// Case studies live at the site root (/transit, /transit_s, /pinch, /lyft, /lyft_s) to keep Framer URLs.

// Every case study is fully prerendered and the whole page depends on `slug`, so a single
// shared App Shell isn't useful here — opt out of the instant-navigation shell check.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.filter((c) => !c.draft).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return study ? { title: study.title } : {};
}

export default async function CaseStudyPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const Content = caseStudyContent[study.slug];

  return (
    <CaseStudyLayout study={study}>
      {Content ? (
        <Content />
      ) : (
        // Not ported yet: placeholders keep the TOC scroll-spy wired.
        study.toc.map((item) => (
          <CaseStudySection key={item.id} id={item.id} label={item.label}>
            <p className="text-body min-h-[40vh]">
              Content pending — see <code>{study.doc}</code> § “{item.label}”.
            </p>
          </CaseStudySection>
        ))
      )}
    </CaseStudyLayout>
  );
}
