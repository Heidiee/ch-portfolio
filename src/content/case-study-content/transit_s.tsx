// /transit_s — Transit summary page, ported from docs/pages/transit_s.md (copy verbatim, including source typos).
import { CaseStudySection } from "@/components/case-study/CaseStudyLayout";
import { CalloutPair, Img, Lead, MediaCard, MetaTable, P, Video } from "@/components/case-study/blocks";
import { Reveal } from "@/components/motion/Reveal";

/** Like the shared ImageCards, but stays a row on tablet (only stacks on phone) per the doc. */
function ProblemCards({ items }: { items: { src: string; caption: string }[] }) {
  return (
    <div className="flex w-full flex-col items-stretch justify-center gap-2.5 tablet:flex-row">
      {items.map((it) => (
        <Reveal
          key={it.src}
          className="flex flex-1 flex-col items-start gap-[5px] rounded-card bg-light-blue p-2.5 shadow-ice-glow"
        >
          <Img src={it.src} height={200} radius={15} />
          <P>{it.caption}</P>
        </Reveal>
      ))}
    </div>
  );
}

export default function TransitSummaryContent() {
  return (
    <>
      <Lead>
        Simple mode aims to reclaim independence for older adults in their daily lives. It offers a simplified interface
        that highlights critical information and minimizes mistakes. Older adults can navigate more easily and make
        quicker, more confident decisions with a reduced cognitive load.
      </Lead>

      <MediaCard>
        <Video src="wd3Pe5zCk9HmXvuQv55lfhnKuc.mp4" />
      </MediaCard>

      <MetaTable
        columns={[
          { label: "ROLE", values: ["UI/UX Designer", "Product Design"] },
          { label: "DISCIPLINES", values: ["Interaction design", "UX research", "Prototyping"] },
          { label: "TOOLS", values: ["Figma", "Illustrator", "ProtoPie"] },
          { label: "TIMELINE", values: ["3 months"] },
        ]}
      />

      <CaseStudySection
        id="problem"
        label="THE PROBLEM"
        heading="The interaction-heavy interface makes evaluating multiple routes and quick decision making difficult with constraints"
      >
        <P>
          Despite its innovative graphics, usability testing and interviews revealed how different features make it
          difficult to process information and choose a route under constraints that affect their cognitive load.
        </P>
      </CaseStudySection>

      <ProblemCards
        items={[
          { src: "WF0PTYSUlVcZGig2Emh0EdmF4.png", caption: "Horizontal scroll within vertical scroll page confused users" },
          { src: "jvyfcNLxSZovPllKIf3Kh48fkEI.png", caption: "Gesture based exits caused accidental exits" },
          { src: "RLb1TJ21UVMji3jeQh1AMHPJswE.png", caption: "Smaller icons are difficult to identify" },
        ]}
      />

      <CalloutPair
        items={[
          {
            label: "FINDINGS",
            text: "Users with cognitive challenges struggle to navigate the app due to multiple gesture based interactions.",
          },
          {
            label: "HOW MIGHT WE",
            text: "Simplify the user interface of the transit app while retaining necessary information?",
          },
        ]}
      />

      <CaseStudySection id="decisions" label="DECISIONS" heading="Accessibility features added">
        <P>
          The final solution addresses a mismatched interaction surrounding situations or permanent conditions that
          reduces user’s cognitive load. The challenge was addressed by creating a simplified version of the Transit
          interface and adding a voice command feature.
        </P>
      </CaseStudySection>

      <MediaCard shadow={false}>
        <Img src="6Olc9oknlPhLqJ5W2KTpG4zS0.png" border phoneHeight="36vh" objectPosition="69.8% 52.2%" />
        <Img src="doM3mmaZG1OZGWqcnMDuZzdtQ.png" border phoneHeight="36vh" objectPosition="69.8% 52.2%" />
        <Img src="IwUN7SqEvRIy2HEhVLzVJO1rjrw.png" border phoneHeight="36vh" objectPosition="69.8% 52.2%" />
      </MediaCard>

      <MediaCard>
        <Img src="5tHxTqFDMA9QRAaGgMqwls1Nwy0.png" phoneHeight="36vh" />
      </MediaCard>

      <CaseStudySection id="outcome" label="OUTCOME" heading="76% faster decision making times, 60% less mistakes">
        <P>
          Post usability testing and interviews with participants revealed they could identify a route faster, answer
          post test questions more accurately, and made less user error compared to the original interface when an
          increased cognitive load is simulated. This highlights the benefits of accessible design suited for different
          situations users encounter on a daily basis.
        </P>
      </CaseStudySection>
    </>
  );
}
