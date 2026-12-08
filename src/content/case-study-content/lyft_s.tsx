// /lyft_s — summary version, ported from docs/pages/lyft_s.md (a trimmed copy of /lyft; copy verbatim).
import { CaseStudySection } from "@/components/case-study/CaseStudyLayout";
import { P } from "@/components/case-study/blocks";
import {
  LyftDemoVideo,
  LyftFinalScreenflow,
  LyftHmw,
  LyftLead,
  LyftMeta,
  LyftNextCard,
  LyftOriginalScreenflow,
  LyftProblem,
  LyftSolutionPictures,
  LyftSolutionSection,
  OUTCOME_HEADING,
} from "./lyft-shared";

export default function LyftSummaryContent() {
  return (
    <>
      <LyftLead />

      <LyftDemoVideo />

      <LyftMeta />

      {/* THE PROBLEM has no id on this page (not a scroll target). */}
      <LyftProblem />

      <LyftOriginalScreenflow />

      <LyftHmw />

      {/* Framer's "Decisions" menu item pointed at a missing node; the section gets id="decisions" here. */}
      <LyftSolutionSection id="decisions" label="DECISIONS" />

      <LyftFinalScreenflow />

      <LyftSolutionPictures />

      <CaseStudySection id="outcome" label="OUTCOME" heading={OUTCOME_HEADING}>
        <P>
          The final solution improves how users interact with Lyft’s privacy and data information by making it more
          structured, intuitive, and easier to navigate.
        </P>
      </CaseStudySection>

      <LyftNextCard />
    </>
  );
}
