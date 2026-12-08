// /transit — ported from docs/pages/transit.md (copy verbatim, including source typos).
import { CaseStudySection } from "@/components/case-study/CaseStudyLayout";
import {
  CalloutPair,
  DataTable,
  ImageCards,
  Img,
  Lead,
  MediaCard,
  MetaTable,
  P,
  RuleColumns,
  TabGallery,
  TextBlock,
  Video,
} from "@/components/case-study/blocks";

export default function TransitContent() {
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

      <TextBlock accent heading="Users experienced 76% faster outcomes and 60% fewer errors">
        <P>
          Post usability walkthrough revealed users ages 18-65 were able to navigate the app faster and find their chosen
          routes with less accidental errors.
        </P>
      </TextBlock>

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

      <ImageCards
        items={[
          { src: "WF0PTYSUlVcZGig2Emh0EdmF4.png", caption: "Horizontal scroll within vertical scroll page confused users" },
          { src: "jvyfcNLxSZovPllKIf3Kh48fkEI.png", caption: "Gesture based exits caused accidental exits" },
          { src: "RLb1TJ21UVMji3jeQh1AMHPJswE.png", caption: "Smaller icons are difficult to identify" },
        ]}
      />

      <TextBlock heading="Formulating a research plan to better understand users mismatched interaction">
        <P>Understanding personal bias and re-evaluate key research points moving forward with the project.</P>
      </TextBlock>

      <RuleColumns
        columns={[
          {
            title: "User insight",
            lines: [
              "Users who are older/unfamiliar with public transport struggle to understand icons and symbols that the younger generation do.",
            ],
          },
          {
            title: "Research questions",
            lines: [
              "Which part of the interface is difficult to understand?",
              "What information is the most important for the user to know?",
              "Which information is unnecessary in a simplified version of the app?",
            ],
          },
          {
            title: "UX Methods",
            lines: ["Conducting usability testing", "Researching different solutions for industry benchmarking"],
          },
        ]}
      />

      <div id="hmw" className="w-full scroll-mt-5">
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
      </div>

      <CaseStudySection id="ideation" label="IDEATION" heading="Implementing Moderated Usability Testing">
        <P>
          Interviews with 5 participants identified specific thoughts and opinions surrounding the information
          architecture of the product. Participants were asked to simulate heavy cognitive load by holding items in their
          other hand and playing white noise in the background to increase their cognitive load.
        </P>
      </CaseStudySection>

      <DataTable
        head={["Question", "Information", "Results"]}
        widths={[1, 1.5, 2]}
        rows={[
          [
            "What do users immediately assume as the method of finding a route?",
            "Where do participants navigate first?",
            "Search bar, some users mistakenly deleted previous inputs by accidentally swiping down.",
          ],
          [
            "How do users decide which route they go on?",
            "What information do users perceive as important?",
            "Time, method of transportation, How to get to different places, What mode of transportation they’re going to take.",
          ],
          [
            "How do users identify buried information?",
            "What gestures are intuitive to users and does this align with the app?",
            "Scrolling down, Tapping different buttons was intuitive. Swiping down to exit a screen or scrolling horizontally for different routes was less intuitive and took some time to discover.",
          ],
        ]}
      />

      <MediaCard caption="User Journey Map of combined user personas">
        <Img src="IK9l1qJKKfnj1xiRNjlsfXdJ0.svg" height={300} border alt="User journey map" />
      </MediaCard>

      <TextBlock heading="Planning developmental requirements for final ProtoPie prototype">
        <P>
          The solution being proposed consist of a simplified version of the current Transit app design that enlarges
          text, removes buttons within banners, and utilizes clearer instructions to reduce user cognitive load. General
          design was done in Figma utilizing frames, auto layout, and spacing which is later imported into ProtoPie.
        </P>
      </TextBlock>

      <TabGallery
        tabs={[
          { label: "Home page", src: "UIWhcM2oYxGV1g4RpvouuqeT7cE.png" },
          { label: "Route page", src: "yTEn8a2bm0yvYZhugtNFKoVc4B0.png" },
        ]}
      />

      <TextBlock heading="Creating new wireframes">
        <P>Redesigning the Transit app with accessibility features to reduce user cognitive load while planning routes</P>
      </TextBlock>

      <TabGallery
        tabs={[
          { label: "Mid-fidelity", src: "VymoYpEzqhY9tcFwVSzvIcG5nQ.png" },
          { label: "High-fideliity", src: "uDJ0C81Q0R8Erxkjxg5dDNEZ8.png" },
        ]}
      />

      <CaseStudySection id="final" label="DECISIONS" heading="Accessibility features added">
        <P>
          The final solution addresses a mismatched interaction surrounding situations or permanent conditions that
          reduces user’s cognitive load. The challenge was addressed by creating a simplified version of the Transit
          interface and adding a voice command feature.
        </P>
      </CaseStudySection>

      <MediaCard shadow={false}>
        <Img src="yTPS90CDPMBvW45joQ9PbzeomLQ.png" border phoneHeight="36vh" objectPosition="69.8% 52.2%" />
      </MediaCard>
      <TextBlock heading="A simplified user interface to eliminate unnecessary cognitive load for older users">
        <P>
          Banners were redesigned to eliminate necessary buttons. Initial user testing uncovered users didn’t understand
          their purpose and they often didn’t chose to tap on that specific section.
        </P>
      </TextBlock>

      <MediaCard shadow={false}>
        <Img src="TPOa2MuwpPhV3icRY29PJrSz2p4.png" border phoneHeight="36vh" objectPosition="66.2% 52%" />
      </MediaCard>
      <TextBlock heading="Reducing accidental user error when exiting a page">
        <P>
          A mismatched interaction discovered during usability testing was how often users mistakenly dismissed the page
          they needed by scrolling down. The original mobile interface has no clear exit button, instead relying on
          gestures to speed up the process. This created an unintended consequence that increased the number of times
          users needed to input their destination. Hence, the pages were redesigned with clear back buttons and the
          ability to exit with swiping down was disabled in the simple mode.
        </P>
      </TextBlock>

      <MediaCard shadow={false}>
        <Img src="ilwc5rQcd8PL77OzkzU3FjxXs.png" border height={300} />
      </MediaCard>
      <TextBlock heading="Restructuring complex pages by adjusting typography and implementing clear content hierarchy">
        <P>
          Pages were restructured so users could find all the important information in 1 scrolling motion. In the
          original design, users had to scroll horizontally in addition to vertically to uncover the time taken for
          different routes. This creates an additional complication that often leave users frustrated.
        </P>
      </TextBlock>

      <MediaCard shadow={false}>
        <Img src="cCm8FADjKm0Tn5jax8rUgDCZE.png" border height={300} phoneHeight="36vh" />
      </MediaCard>
      <TextBlock heading="Adding voice command feature to help users experiencing cognitive challenges">
        <P>
          An important accessibility feature was added, voice input. Usability testing revealed when users have reduced
          cognitive load because they’re multitasking they often don’t have the time or hands to type in the necessary
          input. Voice command was added as an option in addition to a textbox that updates following the voice
          transcript of the user’s voice input for active feedback of system status.
        </P>
      </TextBlock>

      <CaseStudySection id="outcome" label="OUTCOME" heading="76% faster decision making times, 60% less mistakes">
        <P>
          Post usability testing and interviews with participants revealed they could identify a route faster, answer
          post test questions more accurately, and made less user error compared to the original interface when an
          increased cognitive load is simulated. This highlights the benefits of accessible design suited for different
          situations users encounter on a daily basis.
        </P>
      </CaseStudySection>

      <MediaCard>
        <Img src="5tHxTqFDMA9QRAaGgMqwls1Nwy0.png" phoneHeight="36vh" />
      </MediaCard>

      <CaseStudySection id="reflection" label="REFLECTION" heading="Reducing user cognitive mode: simple user input">
        {/* ⚠️ Source copy ends mid-sentence ("…Voice") in Framer — kept verbatim; ask the author for the ending. */}
        <P>
          This project revealed the importance of usability research to create a truly functional solution. In early
          stages, primary and secondary research was conducted to understand which design features overwhelm users.
          Despite the aesthetic and personalization purpose of these features, the increased complexity affect user’s
          ability to evaluate different routes and make an informed decision. Reflecting on the final solution, beyond
          the adjustments to the user interface, an important accessibility feature was added, voice input. Usability
          testing revealed when users have reduced cognitive load because they’re multitasking they often don’t have the
          time or hands to type in the necessary input. Voice
        </P>
      </CaseStudySection>
    </>
  );
}
