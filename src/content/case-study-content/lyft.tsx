// /lyft — ported from docs/pages/lyft.md (copy verbatim, including source typos).
import { CaseStudySection } from "@/components/case-study/CaseStudyLayout";
import { Img, MediaCard, P, RuleColumns, TextBlock } from "@/components/case-study/blocks";
import { Tabs } from "@/components/case-study/Tabs";
import {
  DividerBlock,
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

export default function LyftContent() {
  return (
    <>
      <LyftLead />

      <LyftDemoVideo />

      <LyftMeta />

      <LyftProblem id="problem" />

      <LyftOriginalScreenflow />

      <TextBlock heading="Informal interviews to understanding user privacy concerns">
        <P>Initial interviews helped understand what information users seek from Lyft about their data and protection.</P>
      </TextBlock>

      <RuleColumns
        columns={[
          {
            title: "What information is recorded",
            lines: [
              "How user data is used,",
              "Option to opt out of certain information being collected is buried under multiple interactions",
            ],
          },
          {
            title: "Data transparency and reporting",
            lines: [
              "Can the other party identify them after a safety incident?",
              "What details are shared during the report",
            ],
          },
          {
            title: "Protection with calls and messaging",
            lines: [
              "What information the driver will be able to retain and vice versa",
              "Voice recordings during calls",
              "Data while messaging",
            ],
          },
        ]}
      />

      <LyftHmw monitorFindings />

      <LyftSolutionSection id="solution" label="FINAL SOLUTION" />

      <LyftFinalScreenflow />

      <LyftSolutionPictures />

      <CaseStudySection id="research" label="IDEATION" heading="Defining the research direction and methodology">
        <P>Identifying initial research assumptions and knowledge gaps.</P>
      </CaseStudySection>

      <RuleColumns
        columns={[
          {
            title: "Assumptions",
            lines: [
              "Based on initial understanding of the ride-sharing experience, users’ privacy-related concerns tend to fall into 2 main areas:",
              "What data drivers see",
              "What data Lyft stores",
            ],
          },
          {
            title: "Research Methods",
            lines: [
              <>
                <strong>AS-IS, TO-BE Analysis</strong> to identify gaps in clarity, structure, and access
              </>,
              <>
                <strong>Concept modeling</strong> to understand relationships between the platform, passengers, and
                drivers
              </>,
              <>
                <strong>Emotion-based evaluation</strong> to assess user sentiment toward proposed solutions
              </>,
            ],
          },
          {
            title: "Early Insights",
            lines: [
              "Privacy and data information is available however distributed across multiple touchpoints",
              "When information is condensed, users may not fully engage with it",
            ],
          },
        ]}
      />

      <TextBlock heading="Conducted Qualitative research to identify areas for improvement">
        <P>AS-IS, TO-BE Analysis and Concept Modelling.</P>
      </TextBlock>

      <MediaCard className="!gap-5">
        <Img src="wtkYEeK7GiHzzFM0UKac9kUU.png" alt="AS-IS analysis" />
        <Img src="58AQ8Tr0CcdHl0vFS3nZVYTq2c.png" alt="TO-BE analysis" />
      </MediaCard>

      <MediaCard className="!gap-5">
        <Img src="1eqy2Sp3okTUxQCq078WCp6SRY.png" alt="Concept model process" />
      </MediaCard>

      <TextBlock heading="Using Benchmarking to Guide Solution Exploration">
        <P>
          One of the biggest proponents of data transparency lately and empowering users is Apple, specifically how the
          app store details which data is linked to users and which are collected.
        </P>
      </TextBlock>

      <MediaCard className="!gap-5">
        <Img src="QQU6HDVXK0s5jkMkze6f0TVXA.png" border alt="Benchmarking, part 1" />
        <Img src="3FLAahgqsOrKZEdjMvcWHI.png" border alt="Benchmarking, part 2" />
      </MediaCard>

      <TextBlock heading="Creating new wireframes">
        <P>
          Developing solution based on existing Lyft design system, creating components and consolidating privacy
          information from various external web pages to include.
        </P>
      </TextBlock>

      {/* SmoothTabs gallery: container fill is Blue-gray here (Framer `project_1`). */}
      <MediaCard className="!items-stretch !bg-blue-gray !p-[5px] tablet:!p-2">
        <Tabs
          tabs={[
            { label: "Components", src: "qmZTaFLEvMGPdPpEnRq5feXlTE.png" },
            { label: "Text content", src: "C77ZMFqbI5u8LoHE7w0104dO3iU.png" },
            { label: "Colours", src: "ybXv1DvR4WLZ7T5zf6DSEpKuTao.png" },
            { label: "Profile pictures", src: "3GhMOwJyEVtCzMrzovz7A972o.png" },
          ].map((t) => ({ label: t.label, content: <Img src={t.src} border /> }))}
        />
      </MediaCard>

      <CaseStudySection id="decision" label="USER DECISIONS" heading="2 Solutions were developed based on UX research">
        <P>
          Two different iterations were considered for the final solution, the first focused on a condensed privacy
          statement while the second organizes the information with icons inspired by the Apple app store interface.
        </P>
      </CaseStudySection>

      <MediaCard shadow={false}>
        <Img src="oHg3rZ2lmBjIIuAYfs0Fa2TZIo.png" alt="Solution A" />
        <Img src="rancVuZP198NbsasnqoC9YV5c0.png" alt="Solution B" />
      </MediaCard>

      <TextBlock heading="Conducted usability testing through emoticon score method with 50 participants aged 17-65">
        <P>
          Used to determine which layout was more engaging and encourage users to read sensitive information. Three
          different screens are tested, 1 of the main interface to test intuitive navigation, and 2 different layout of
          data collection information.
        </P>
      </TextBlock>

      <MediaCard shadow={false}>
        <Img src="kCxVQKhbLM584xfQH62eyj0KQo.png" alt="Test 1" />
        <Img src="iM4e1tGCpJetEiL0LQiNBfajomo.png" alt="Test 2" />
        <Img src="2WFkjeoyNqiMwAvSSC2uDzuv8.png" alt="Test 3" />
      </MediaCard>

      <CaseStudySection id="outcome" label="OUTCOME" heading={OUTCOME_HEADING}>
        <P>
          The final solution improves how users interact with Lyft’s privacy and data information by making it more
          structured, intuitive, and easier to navigate. By organizing content into clearly defined tabs and simplified
          decision points, users can quickly understand what data is collected, how it is used, and what control they
          have over it without feeling overwhelmed.
        </P>
        <P>
          This reduces cognitive load by breaking complex information into smaller, recognizable sections, allowing
          users to focus on one type of information at a time. Clear labeling and familiar interaction patterns, such as
          tabbed navigation and radio buttons with plain language, help users make decisions with greater confidence and
          less ambiguity.
        </P>
      </CaseStudySection>

      <LyftDemoVideo padded />

      <DividerBlock
        id="reflection"
        padX={false}
        label="REFLECTION"
        heading="Reducing user cognitive load across different jurisdictions"
      >
        <P>
          This project highlights how improving data transparency is less about adding more information and more about
          how that information is structured and presented. By focusing on centralization, clear hierarchy, and familiar
          interaction patterns, the solution demonstrates how complex privacy concepts can be made more approachable and
          easier to navigate.
        </P>
        <P>
          The next meaningful iteration would also need to grapple with regulatory context. Lyft operates across
          multiple jurisdictions, and the privacy controls that make sense for a US user don&apos;t map cleanly onto
          what GDPR requires for users in the EU, where consent must be explicit, granular, and revocable in ways that
          go beyond what the current design accounts for. Designing a system that&apos;s compliant across frameworks,
          not just intuitive in one market, would be a significantly harder and more interesting problem.
        </P>
      </DividerBlock>

      <LyftNextCard />
    </>
  );
}
