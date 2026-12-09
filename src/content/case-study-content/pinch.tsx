// /pinch — ported from docs/pages/pinch.md (copy verbatim, including source typos).
import { FullBleed } from "@/components/case-study/FullBleed";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Tabs } from "@/components/case-study/Tabs";
import { ExternalLink, Img, Lead, MetaTable, P, Video } from "@/components/case-study/blocks";

/* ------------------------------------------------------ local pieces ---- */

/** Pinch "box": Blue-gray @ 50%, radius 20, no shadow. */
const BOX = "rounded-card bg-blue-gray/50";

/** Pinch `Ideation` section: optional 2px Blue-gray top rule, h5 Grey label, h6, body. */
function Section({
  id,
  label,
  heading,
  children,
  rule = true,
  className = "",
}: {
  id?: string;
  label?: string;
  heading?: ReactNode;
  children?: ReactNode;
  rule?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      id={id}
      className={`flex w-full scroll-mt-5 flex-col justify-center gap-2 px-2.5 ${
        rule ? "border-t-2 border-blue-gray pt-10" : ""
      } ${className}`}
    >
      {label ? <h4 className="text-h5 !text-grey">{label}</h4> : null}
      {heading ? <h3 className="text-h6">{heading}</h3> : null}
      {children}
    </Reveal>
  );
}

/** Video card with a big numeral caption (2b-6). */
function VideoBox({ src, numeral, accentNumeral, children, pb = true }: {
  src: string;
  numeral: string;
  accentNumeral?: boolean;
  children: ReactNode;
  pb?: boolean;
}) {
  return (
    <Reveal className={`flex flex-1 flex-col items-start gap-[5px] p-[5px] ${BOX}`}>
      <Video src={src} startTime={2} />
      <div className={`flex flex-col items-start pl-2.5 pt-2.5 ${pb ? "pb-2.5" : ""}`}>
        <h2 className={`text-h2 text-start ${accentNumeral ? "!text-dark-blue desktop:!text-black" : ""}`}>{numeral}</h2>
        <P className="!text-dark-blue">{children}</P>
      </div>
    </Reveal>
  );
}

/** Image + text box (key solutions #2/#3, 2b-9). */
function SolutionBox({ src, label, heading, children, pb = true }: {
  src: string;
  label: string;
  heading: string;
  children: ReactNode;
  pb?: boolean;
}) {
  return (
    <Reveal className={`flex flex-1 flex-col items-start gap-[5px] p-[5px] ${BOX}`}>
      <Img src={src} radius={20} />
      <div className={`flex flex-col gap-2 pl-2.5 pt-2.5 ${pb ? "pb-2.5" : ""}`}>
        <h4 className="text-h5 !text-grey">{label}</h4>
        <h3 className="text-h6">{heading}</h3>
        <P>{children}</P>
      </div>
    </Reveal>
  );
}

/** Dark stats card row (2b-11). */
/**
 * Stat row in the dark research card. The value never wraps ("1 h" stays on one line) and, on
 * desktop, sits in a fixed-width column so every description starts at the same x.
 */
function Stat({ label, value, children }: { label: string; value: string; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-2.5">
      <h4 className="text-h5 !text-[rgb(201,228,246)]">{label}</h4>
      <div className="flex w-full flex-col items-start gap-2.5 desktop:flex-row desktop:items-center desktop:gap-10">
        {/* Number column wide enough for the longest value ("40.9%") at this size, so nothing overlaps */}
        <span className="shrink-0 whitespace-nowrap font-display text-[3.5rem] font-normal leading-[1.1em] tracking-[-0.01em] text-blue-gray desktop:w-[13rem] desktop:text-[4rem] desktop:leading-none">
          {value}
        </span>
        <p className="text-h6 min-w-0 flex-1 !text-blue-gray">{children}</p>
      </div>
    </div>
  );
}

function LinkIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-dark-blue" aria-hidden>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

const REDESIGN_TABS = [
  { label: "Item card", src: "2hCRbwdeOEg4AMrmknf40qQsa7s.jpg" },
  { label: "Item bottom sheet", src: "twzEYqOqTUdUYSABruhWdk5txqI.jpg" },
  { label: "Calendar", src: "7L6Iu0kkg6Kuh23CTBi4kSndsGU.jpg" },
  { label: "Onboarding", src: "r3lU1gX5tBetWLrFsXRefdl5Ck.jpg" },
];

/* ------------------------------------------------------------- page ---- */

export default function PinchContent() {
  return (
    <>
      <Lead>
        As customers, we value speed because it’s convenient. But with speed comes certain challenges, accidental presses,
        and impulse purchases. Pinch encourages users to take their time, think through their choices, and make
        thoughtful decisions. By inputting their wish-list items and locking them for a period of time, users are
        encouraged to reflect on their choice and reduce unnecessary spending.
      </Lead>

      <Img src="S1mefL4wIgIXUtIcev1tU0tGAw.png" radius={0} />

      <MetaTable
        columns={[
          { label: "ROLE", values: ["UI/UX Designer", "Product Design", "Service Design"] },
          { label: "DISCIPLINES", values: ["UX research", "Usability testing", "Prototyping"] },
          { label: "TOOLS", values: ["Figma", "Illustrator"] },
          { label: "TIMELINE", values: ["2 Weeks"] },
        ]}
      />

      <Section
        id="challenge"
        label="The Challenge"
        heading="In a digital world of impulse purchases and instant gratification, encouraging users to slow down and think about their choices."
        className="!px-0"
      >
        <P>
          Investigating users’ shopping habits and online e-commerce sites revealed manipulative tactics that encourage
          users to stay in a feedback loop of endless scrolling.
        </P>
      </Section>

      <div className="flex w-full flex-col items-stretch justify-center gap-2.5 self-center tablet:w-[75%] desktop:w-[85%] desktop:flex-row">
        <VideoBox src="L6zz9JR2kd6cVyW2afgNIIj3GE.mp4" numeral="1.">
          Satisfying feedback encourages impulse purchases, becoming an emotional outlet
        </VideoBox>
        <VideoBox src="Rpv8vHIgfn0TrAzC6w2i37NkXYg.mp4" numeral="2." accentNumeral pb={false}>
          Platforms manipulate emotional triggers &amp; create artificial needs
        </VideoBox>
        <VideoBox src="0Ld5DhCEuPyHzZrCZgMF0PL0s.mp4" numeral="3." accentNumeral>
          Pushy prompts pressure users to take action without much thought
        </VideoBox>
      </div>

      <Section
        id="solution"
        label="Key Solution"
        heading="Creating meaningful breaks and categorization that encourages natural pauses in the decision making process"
      >
        <P>
          By encouraging a brief pause, this user flow invites users to step out of autopilot and make conscious
          decisions regarding their personal goals.
        </P>
      </Section>

      <div className="w-[80%] self-center">
        <Img src="s6iyEl5sNybWnI82XqAwIcqhLz0.jpg" radius={20} />
      </div>

      <div className="flex w-full flex-col items-stretch justify-center gap-2.5 desktop:flex-row">
        <SolutionBox
          src="sQIddncT2FBcyZX6UoJuDjbmxNY.jpg"
          label="#2 Key Solution"
          heading="Artificial lock on items for a specified time"
        >
          Several prompts were added for users to categorize their feelings and consider how certain purchases make them
          feel without implicitly mentioning financial goals. Additionally a summary page so users are aware of what
          information they shared.
        </SolutionBox>
        <SolutionBox
          src="Es1TraMPyHY8rTApKbxvtNF2Xk.jpg"
          label="#3 Key Solution"
          heading="Encouraging reflection helps users process their choice and experience more clearly"
          pb={false}
        >
          Several prompts were added for users to categorize their feelings and consider how certain purchases make them
          feel without implicitly mentioning financial goals. Additionally a summary page so users are aware of what
          information they shared.
        </SolutionBox>
      </div>

      {/* User Research (2b-10) */}
      <Reveal
        id="research"
        className="flex w-full scroll-mt-5 flex-col items-center justify-center gap-2 border-t-2 border-blue-gray px-2.5 pt-10 desktop:flex-row"
      >
        <div className="flex w-full flex-col justify-center gap-2 desktop:flex-[1.5]">
          <h4 className="text-h5 !text-grey">User Research</h4>
          <h3 className="text-h6">Overall, all users make multiple unplanned purchases in a month</h3>
          <P>A survey of 18-30 Year olds revealed…</P>
        </div>
        <div className="w-full desktop:flex-1">
          <Img src="wPErTSKHW0YcqT1CjiqD63UGWk8.jpg" radius={20} />
        </div>
      </Reveal>

      {/* Dark stats card (2b-11) */}
      <Reveal className="flex w-full flex-col items-start gap-10 rounded-card bg-dark-blue-gray py-10 pl-5 pr-10">
        <Stat label="Tracking purchases" value="43.5%">
          The majority 43.5% of users only use their bank or credit card statement to track their purchases.
        </Stat>
        <Stat label="Common wait times" value="40.9%">
          Most users (40.9%) wait around 1 week before making a non-essential purchase over $50 CAD.
        </Stat>
        <Stat label="User satisfaction" value="1 hour">
          Those who waited for longer periods of time reported they were satisfied with their purchase unlike those who
          waited only 1 hour.
        </Stat>
      </Reveal>

      {/* Quote (2b-12) — duplicate id="research" in Framer; renamed */}
      <Reveal
        id="research-quote"
        className="flex w-full scroll-mt-5 flex-col items-center justify-center gap-2 px-2.5 desktop:flex-row desktop:items-end"
      >
        <div className="w-full desktop:flex-[0.6]">
          <Img src="rI4zjLtSvz2vhqZxfX2mrseAjvw.jpg" radius={20} />
        </div>
        <div className="flex w-full flex-col justify-center gap-2 pb-2.5 text-start desktop:flex-[1.5]">
          <h4 className="text-h4">&quot;Trying to save money or I didn’t have space to put it..&quot;</h4>
          {/* Body Small preset color is Blue-gray (illegible on the light card) — using Dark grey */}
          <p className="text-body-small !text-dark-grey">— Anonymous 19 year old user</p>
          <P>
            Most user sentiment reveal cost and clutter are the main reasons they worry about spending unnecessarily.
            They feel it could be allocated more productively such as housing, tuition, and meals.
          </P>
        </div>
      </Reveal>

      {/* How Might We (2b-13) */}
      <Reveal className="flex w-full flex-col items-start gap-5 rounded-card bg-dark-blue-gray px-5 py-10">
        <P className="!text-blue-gray">HOW MIGHT WE</P>
        <p className="text-h6 !text-light-blue">
          Design an experience that encourages pause, reflection, and purchases that align with personal goals?
        </p>
      </Reveal>

      <Section
        label="The Idea"
        heading="Designing a step by step data-input process that prioritizes a calm and confident user experience"
      >
        <P>
          By breaking down the data input process users are able to take measured steps to input an item, think about how
          it makes them feel, and exercise self-discipline without explicitly considering its value relative to one&apos;s
          goals.
        </P>
      </Section>

      <Img src="ZkrN55PDcbP5jfLHo5dLSxvIonA.png" radius={0} />

      <Section rule={false} heading="Subtly encouraging users to consider the opportunity cost of an item">
        <P>
          Opportunity cost measures the value of the next best alternative sacrificed. When users are choosing between
          purchasing an item or not, they consider where else the value could be spent. This could be anything from
          housing, food, clothing, even another fun purchase. Filtering items to different categories such as
          essentials, fun, work, and other custom inputs adds an implicit value to the object in that person’s life. If
          the item is valuable and necessary, the users are less likely to regret their purchase decision.
        </P>
      </Section>

      <Img src="vH8AhgVg7VQuGVPnHpR9ORWj8.png" radius={0} />

      <Section
        id="usability-testing"
        label="Usability testing"
        heading="Gathering insights from 4 participants through static evaluation markup of high-fidelity wireframes"
      >
        <P>
          4 undergraduate students were asked to annotate on a static screen what they thought different elements did.
          Each participant was given five minutes to capture their first impressions of the UI without overthinking.
        </P>
      </Section>

      <div className="grid w-full grid-cols-1 items-center gap-[60px] desktop:grid-cols-2">
        {[
          "Vj5zb73w9UDH00sLf26wQezGoD8.jpg",
          "T5mpE6oQOTdHnPHSmP6CoqZk0M.jpg",
          "T7kr3LQMgqmAZsNGRpIw0b036kw.jpg",
          "aempNevrMxE13dVbtO18WtW6UAQ.jpg",
        ].map((src) => (
          <Img key={src} src={src} radius={0} />
        ))}
      </div>

      <div className="flex w-full flex-col items-start justify-center gap-2.5 desktop:flex-row desktop:items-stretch">
        <Reveal className={`flex w-full flex-1 flex-col items-start gap-2 px-5 pb-[30px] pt-5 ${BOX}`}>
          <h3 className="text-h6">What went right</h3>
          <P>
            Core calendar functions and locking mechanism are understood Filter/tags and their function is clear to user.
            Navigation bar and what each button does.
          </P>
        </Reveal>
        <Reveal className={`flex w-full flex-1 flex-col items-start gap-2 self-start px-5 pb-[30px] pt-5 ${BOX}`}>
          <h3 className="text-h6">What went wrong</h3>
          <P>
            Users don’t implicitly understand what true cost indicates. Currency conversion user interface confuses users.
            Calendar is lacking information and clarity.
          </P>
        </Reveal>
      </div>

      <Section
        id="user-outcome"
        label="Redesign"
        heading="Adjusting UI based on user insights by restructuring or adding information and evaluating its format"
      >
        <P>
          Taking into consideration usability testing to adjust design for calendar, item card, and home page. Main
          objective is to clarify information architecture and provide more flexibility in options while still keeping the
          design simple and condensed.
        </P>
      </Section>

      {/* Phone: `images redesign` (stacked, reverse order) */}
      <div className="flex w-full flex-col gap-2.5 tablet:hidden">
        {[...REDESIGN_TABS].reverse().map((t) => (
          <Img key={t.src} src={t.src} radius={20} />
        ))}
      </div>

      {/* Tablet/desktop: `project_1` SmoothTabs (Light blue, no shadow) */}
      <Reveal className="hidden w-full flex-col gap-5 rounded-card bg-light-blue p-2.5 tablet:flex">
        <Tabs
          tabs={REDESIGN_TABS.map((t) => ({ label: t.label, content: <Img src={t.src} radius={20} /> }))}
        />
      </Reveal>

      {/* Prototype video + link (2b-24) */}
      <Reveal className="flex w-full flex-col items-center rounded-card bg-light-blue">
        <Video src="OxOdAFJ3QPF2iqHajzjrq27y2w.mp4" />
        <div className="flex items-center justify-center gap-2 px-2.5 pt-5">
          <LinkIcon />
          <ExternalLink href="https://pinch-hermanto.vercel.app/">
            <span className="text-h5 !text-dark-blue">Working prototype</span>
          </ExternalLink>
        </div>
      </Reveal>

      <Section id="reflection" label="Reflection" heading="Integrating AI into my design workflow">
        <P>
          Experimenting with Figma MCP allowed different agents to create a 1 to 1 recreation of my design, this freed up
          more bandwidth to approach the project from a more user-centric approach. I focused heavily on the user
          experience, drawing on existing research which showed that slowing down the way users engage with content can
          help them engage with it more deeply. Through this, I was able to create a flow that encourages a mindful
          reflection in every stage of the project.
        </P>
      </Section>

      {/* AI workflow diagram: 85% of the window width on desktop (centered, rounded); full width, square corners on tablet/phone */}
      <FullBleed desktopWidth={0.85} className="desktop:overflow-hidden desktop:rounded-card">
        <Img src="LlaHl6ol5M0KL3GSjrUMk5aB30c.jpg" radius={0} alt="AI-assisted design workflow" />
      </FullBleed>

      <Section rule={false} heading="Slowing down encourages reflection" className="pt-2.5">
        <P>
          Designing this experience revealed how deliberate decision making with clear thoughtful steps can create a more
          fulfilling experience. Slowing down the way content is presented can help users engage more deeply and promote
          their well being.
        </P>
      </Section>
    </>
  );
}
