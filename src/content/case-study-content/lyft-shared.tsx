// Shared Lyft blocks used by both /lyft (lyft.tsx) and /lyft_s (lyft_s.tsx).
// Copy is verbatim from docs/pages/lyft.md / lyft_s.md (including source typos).
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Img, Lead, MediaCard, MetaTable, P, Video } from "@/components/case-study/blocks";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";

const PROTOTYPE_URL =
  "https://www.figma.com/proto/MrDRjycWGPnlcy5fFBUECb/Visual-Research-Project-3?node-id=62-710&viewport=787%2C-74%2C0.32&t=puXQxx9A5swRC7Sv-1&scaling=scale-down&content-scaling=fixed&page-id=62%3A638";

/** 4.2.1 intro statement (`id="overview"`). */
export function LyftLead() {
  return (
    <Lead>
      Creating a Data &amp; Privacy page with a tabbed interface that centralizes access to data and privacy settings,
      allowing users to navigate <strong>one page</strong> while reducing the stress of searching through fragmented
      information
    </Lead>
  );
}

/** 4.2.2 / 4.2.26 demo video in a Light-blue card (no controls). */
export function LyftDemoVideo({ padded = false }: { padded?: boolean }) {
  return (
    <MediaCard className={padded ? "" : "!p-0"}>
      <Video src="DLzjmIXAS0XdBqC7IZDa4S4B2I.mp4" />
    </MediaCard>
  );
}

/** 4.2.3 project meta. */
export function LyftMeta() {
  return (
    <MetaTable
      columns={[
        { label: "ROLE", values: ["UI/UX Designer", "Product Design"] },
        { label: "DISCIPLINES", values: ["Interaction design", "UX research", "Usability testing", "Prototyping"] },
        { label: "TOOLS", values: ["Figma", "Illustrator"] },
        { label: "TIMELINE", values: ["3 Weeks"] },
      ]}
    />
  );
}

/** Section-divider block without a CaseStudySection id (lyft_s THE PROBLEM is not a scroll target). */
export function DividerBlock({
  id,
  label,
  heading,
  children,
  padX = true,
}: {
  id?: string;
  label: string;
  heading: ReactNode;
  children?: ReactNode;
  padX?: boolean;
}) {
  return (
    <Reveal className="w-full">
      <section
        id={id}
        className={`flex w-full scroll-mt-5 flex-col justify-center gap-[5px] border-t-2 border-blue-gray pt-5 ${padX ? "px-2.5" : ""}`}
      >
        <p className="text-body">{label}</p>
        <h2 className="text-h6">{heading}</h2>
        {children}
      </section>
    </Reveal>
  );
}

/** 4.2.4 THE PROBLEM text (wrap with DividerBlock; id differs per page). */
export function LyftProblem({ id }: { id?: string }) {
  return (
    <DividerBlock
      id={id}
      padX={false}
      label="THE PROBLEM"
      heading="Expanding on Lyft's existing Data transparency structure to lower user cognitive load."
    >
      <P>
        Research indicates users can find information about how their data is used and shared given enough time.
        However, it also showed how fragmented the current information architecture is.
      </P>
    </DividerBlock>
  );
}

/** 4.2.5 original screenflow card. */
export function LyftOriginalScreenflow() {
  return (
    <MediaCard shadow={false} className="!gap-2.5">
      <P className="w-full px-1">Original screenflow</P>
      <Img src="EcFzmTe55uYK09DJcsAYeKKF14.png" alt="Original screenflow, part 1" />
      <Img src="OQPkdEs2U2eMa4JkvrE3NHVKZa0.png" alt="Original screenflow, part 2" />
    </MediaCard>
  );
}

/** 4.2.8 FINDINGS (Light blue) / HOW MIGHT WE (Dark blue) cards. */
export function LyftHmw({ monitorFindings = false }: { monitorFindings?: boolean }) {
  const card = "flex flex-1 items-start gap-5 rounded-card px-5 pb-[30px] pt-5 shadow-card-soft";
  return (
    <div className="flex w-full flex-col items-stretch justify-center gap-2.5 desktop:flex-row">
      <Reveal className={`${card} border border-blue-gray bg-light-blue`}>
        <div className="flex flex-col gap-[5px] px-2.5">
          <p className="text-body !text-[rgba(108,117,140,0.5)]">FINDINGS</p>
          {monitorFindings ? (
            <>
              <P className="min-[1440px]:hidden">
                Research shows users can find their data information given enough time. However, the current
                information architecture is fragmented.
              </P>
              {/* Monitor (≥1440) override from the Framer doc (double space after the comma is in the source). */}
              <P className="hidden min-[1440px]:block">
                Lyft users can technically find their privacy setting,&nbsp; but most don&apos;t bother. The information
                is scattered across 6+ screens with no clear entry point
              </P>
            </>
          ) : (
            <P>
              Research shows users can find their data information given enough time. However, the current information
              architecture is fragmented.
            </P>
          )}
        </div>
      </Reveal>
      <Reveal className={`${card} bg-dark-blue`}>
        <div className="flex flex-col gap-[5px] px-2.5">
          <p className="text-body !text-[rgba(247,252,255,0.5)]">HOW MIGHT WE</p>
          <p className="text-body !text-light-blue">
            Design a single, intuitive space where users can explore their data and privacy settings with clarity and
            confidence?
          </p>
        </div>
      </Reveal>
    </div>
  );
}

function ChainIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-3 shrink-0 text-dark-blue tablet:size-[19px]"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

/** 4.2.9 FINAL SOLUTION / DECISIONS section with the "Working Prototype" link. */
export function LyftSolutionSection({ id, label }: { id: string; label: string }) {
  return (
    <DividerBlock id={id} label={label} heading="Data & Privacy page centralizing all user privacy concerns">
      <P>
        Taking into consideration all iterations and usability testing, a final solution with reduced interaction was
        prioritized and prototyped.
      </P>
      <a
        href={PROTOTYPE_URL}
        target="_blank"
        rel="noreferrer"
        className="link-2 inline-flex w-fit items-center gap-[5px] pt-5 underline-offset-4 hover:underline"
      >
        <span className="text-body font-medium !text-grey">Working Prototype</span>
        <ChainIcon />
      </a>
    </DividerBlock>
  );
}

/** 4.2.10 final screenflow image. */
export function LyftFinalScreenflow() {
  return (
    <Reveal className="w-full">
      <Img src="z3QhoJXOIEfYmWph43IjkZJ1kFM.png" alt="Final screenflow" />
    </Reveal>
  );
}

type SolutionBox = { src: string; title: string; body: ReactNode; fitOnTablet?: boolean };

/** 4.2.11 solution pictures: 2 rows of 2 Light-blue boxes (image 200px, H5, Body). Rows stack below desktop. */
export function LyftSolutionPictures() {
  const boxes: SolutionBox[] = [
    {
      src: "lnXd1KcWS0bG6VpiteUTzZTgvcQ.png",
      title: "Tabbed Interface",
      body: "Which is intuitive to navigate and minimizes user cognitive load, dividing content into 2",
    },
    {
      src: "q0VTfxNKv7TY9YVtjgtwKAmZ9g.png",
      title: "Button styled tabbed interface",
      body: "To maintain ease of navigation but creating a distinct difference between the subpages and the main 2 categories above.",
      fitOnTablet: true,
    },
    {
      src: "NZAcOnWFgulXWU6i4LBkEc1w56o.png",
      title: "Mutually Exclusive Options",
      body: (
        <>
          Clear colloquial language to clarify options for sharing data with third party companies, additionally
          utilizing <strong>mutually exclusive options</strong> to ensure users can’t chose both outcomes.
        </>
      ),
    },
    {
      src: "0dqn4fMrdISDguDNqJCdWzS8s.png",
      title: "Default state: open",
      body: "Done to pique user interest and show how information is displayed in a simplified way. This is meant to encourage users to explore and open the following 2 banners.",
    },
  ];
  const rows = [boxes.slice(0, 2), boxes.slice(2, 4)];
  return (
    <div className="flex w-full flex-col gap-2.5 desktop:gap-[15px]">
      {rows.map((row, ri) => (
        <div key={ri} className="flex w-full flex-col items-start justify-center gap-2.5 desktop:flex-row">
          {row.map((b) => (
            <Reveal key={b.src} className="flex w-full flex-1 flex-col items-start rounded-card bg-light-blue p-2.5">
              {b.fitOnTablet ? (
                <>
                  <Img src={b.src} radius={15} className="desktop:hidden" />
                  <Img src={b.src} height={200} radius={15} className="hidden desktop:block" />
                </>
              ) : (
                <Img src={b.src} height={200} radius={15} />
              )}
              <div className="h-2.5 shrink-0" />
              <h4 className="text-h5">{b.title}</h4>
              <P>{b.body}</P>
            </Reveal>
          ))}
        </div>
      ))}
    </div>
  );
}

/** OUTCOME section heading (shared label/heading). */
export const OUTCOME_HEADING = "68% Users feel positively using the new \"Data & Privacy\" page";

/** 4.2.28 "Next" project card → /transit. */
export function LyftNextCard() {
  const img = asset("CoiDoYOfKokfB9mjbWcTR6m7Sx0.png");
  return (
    <Reveal className="w-full">
      <Link
        href="/transit"
        data-cursor="case-study"
        className="flex w-full flex-col items-start justify-center gap-5 rounded-card bg-dark-blue-gray px-5 pb-[30px] pt-5"
      >
        <p className="text-body !text-grey">Next</p>
        <div className="relative h-[320px] w-full overflow-hidden rounded-[16px]">
          <Image src={img.src} alt="" fill sizes="(width >= 1200px) 800px, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col items-start gap-2.5">
          <span className="flex items-center justify-center rounded-[20px] bg-dark-blue px-[15px] py-[5px]">
            <span className="text-h5 !text-blue-gray">Product design</span>
          </span>
          <div className="flex flex-col justify-center px-2.5">
            <h3 className="text-h6b !text-light-blue">Rethinking Transit Accessibility for Older Adults</h3>
            <p className="text-body !text-grey">
              Redesigning the Transit app with accessibility features to reduce user cognitive load while maintaining
              usability for older adults and everyone in between.
            </p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
