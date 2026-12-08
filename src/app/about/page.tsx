import type { Metadata } from "next";
import { TechStack } from "@/components/about/TechStack";
import Image from "next/image";
import { SidebarPageLayout } from "@/components/SidebarPageLayout";
import { HoverScale } from "@/components/about/HoverScale";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";

export const metadata: Metadata = { title: "About" };

// About — spec: docs/pages/about.md

const HERO_BG =
  "linear-gradient(180deg, #F7FCFF 0%, rgb(245,252,255) 46.966%, rgba(225,237,245,0.5) 100%)";

/* ------------------------------------------------------------------ hero ---- */

const PHOTOS = [
  { id: "5c2ELcm5m0n4OrQmt84QbjAE.jpeg", width: "31.288%", radius: "rounded-[85px] monitor:rounded-[100px]" },
  { id: "YX5sIphqV2Z9YX0cyqlmZ4saI.jpeg", width: "31.135%", radius: "rounded-[100px]" },
  { id: "0Bb4vkoJHv05SYdWq22LOntPg.jpeg", width: "31.288%", radius: "rounded-[85px] monitor:rounded-[100px]" },
];

function Hero() {
  return (
    <>
      {/* §2.1.a canvas */}
      <div id="canvas" className="flex w-full scroll-mt-5 items-start justify-center gap-[5px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/avatar.svg" alt="" className="h-[228px] w-[37%] object-contain tablet:w-[20%]" />
        <div className="flex flex-1 items-center justify-center gap-[5px] rounded-[100px] bg-blue-gray px-[7px] py-[5px] tablet:w-1/2 tablet:flex-none tablet:gap-2.5 tablet:py-2.5">
          {PHOTOS.map((p) => {
            const a = asset(p.id);
            return (
              <HoverScale
                key={p.id}
                className={`overflow-hidden shadow-white-glow ${p.radius}`}
                style={{ width: p.width }}
              >
                <Image
                  src={a.src}
                  alt=""
                  width={a.width ?? 400}
                  height={a.height ?? 600}
                  sizes="(width >= 1200px) 150px, 30vw"
                  className="h-auto w-full"
                  priority
                />
              </HoverScale>
            );
          })}
        </div>
      </div>

      {/* §2.1.b empty frame */}
      <div className="w-full" />

      {/* §2.1.c header text */}
      <div id="about" className="flex w-full scroll-mt-5 flex-col items-start overflow-clip">
        <h2 className="text-h2">Meet Celine, </h2>
        <h6 className="text-h6">Toronto based designer and illustrator</h6>
        <div className="h-5 w-full" />
        <p className="text-body w-full text-left desktop:w-[60%]">
          Currently in my third year of Interaction Design (IxD) at Sheridan College, I’m a naturally curious person
          who enjoys exploring creative hobbies. Growing up in Indonesia and adapting to new environments has shaped my
          belief that design should be straightforward, work across diverse contexts, and consider everyone.
        </p>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ experience ---- */

type Role = { position: string; date: string; /** role text also shrinks to 0.7rem below desktop */ small?: boolean };
type Entry = { logo: string; company: string; roles: Role[] };

const COLUMN_1: Entry[] = [
  { logo: "2DvMRMPH7O5RhdGfeybcKbNb99g.png", company: "Adobe", roles: [{ position: "Student Ambassador", date: "2026-Present" }] },
  {
    logo: "OSwfE6Jh3KtfSELfdSSYjV8Pvlw.jpeg",
    company: "Sheridan College",
    roles: [{ position: "Peer Tutor & Academic Integrity", date: "2026-Present" }],
  },
  {
    logo: "AJqtgiZVEuWIGxYwHPhjNk4RVo.png",
    company: "Hackville",
    roles: [
      { position: "President", date: "2026-Present" },
      { position: "Design Team Member", date: "2025-2026", small: true },
    ],
  },
];

const COLUMN_2: Entry[] = [
  {
    logo: "Rq9SccCTENQyeAS6kelq557yKTk.png",
    company: "Finding Order in Disorder",
    roles: [{ position: "Web Designer", date: "2025-Present", small: true }],
  },
  {
    logo: "53M1ldNljIyGbaOfBMUYGQ4MYzc.png",
    company: "Women in Business & Tech",
    roles: [{ position: "Design Executive", date: "2025-2026", small: true }],
  },
  {
    logo: "17vQPw9IqT31cDJfbsfDOGdM20.jpeg",
    company: "Founded In Canada",
    roles: [{ position: "Product Design", date: "2025-2026", small: true }],
  },
];

const MINI = "leading-[1.4em] text-[rgb(86,95,115)]";

function ExperienceEntry({ logo, company, roles }: Entry) {
  const a = asset(logo);
  return (
    <div className="flex w-full items-center justify-center rounded-[10px] bg-[rgba(225,236,244,0.5)] p-2.5">
      <Image
        src={a.src}
        alt=""
        width={50}
        height={50}
        className="size-[50px] shrink-0 rounded-[10px] border border-blue-gray object-cover"
      />
      <div className="flex flex-1 flex-col justify-center px-2.5">
        <p className="text-body-bold">{company}</p>
        {roles.map((r) => (
          <div
            key={r.position}
            className="flex flex-col items-start justify-between desktop:flex-row desktop:items-center desktop:gap-2.5"
          >
            <span className={`${MINI} flex-1 ${r.small ? "mobile-body text-[0.7rem] desktop:text-[0.9rem]" : "text-[0.9rem]"}`}>
              {r.position}
            </span>
            <span className={`${MINI} mobile-body text-[0.7rem] desktop:text-[0.9rem]`}>{r.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceSection() {
  return (
    <Reveal id="experience" className="flex w-full scroll-mt-5 flex-col gap-2.5">
      <h6 className="text-h6">Experiences that shaped me, </h6>
      <div className="flex w-full flex-col items-start justify-center gap-2.5 desktop:flex-row">
        {[COLUMN_1, COLUMN_2].map((col, i) => (
          <div key={i} className="flex w-full flex-1 flex-col items-center justify-center gap-2.5">
            {col.map((e) => (
              <ExperienceEntry key={e.company} {...e} />
            ))}
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- values ---- */

const VALUES = [
  {
    icon: "/icons/knowledge.svg",
    title: "Clear, intentional communication",
    body: "When working, I believe clear communication and regular updates leads to better alignment. I've learned it’s always better to ask questions than to stay unsure, avoiding assumptions as much as possible.",
  },
  {
    icon: "/icons/use-case.svg",
    title: "Designing for every use case",
    body: "I've noticed how subtle design choices often shape our experience, for better or worse. Keeping an open mind while designing is incredibly important to encompass the diverse group of people we design for.",
  },
  {
    icon: "/icons/pink-circle.svg",
    title: "Feedback as growth opportunities",
    body: "I love asking for feedback and what other's think about my designs! What matters most is that users understand how to get from point A to B without having to ask.",
  },
];

function ValuesSection() {
  return (
    <div id="value" className="z-0 flex w-full scroll-mt-5 flex-col items-start justify-center gap-[35px]">
      <h6 className="text-h6">I prioritize several things, </h6>
      {VALUES.map((v) => (
        <Reveal key={v.title} className="flex w-full items-start justify-center gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={v.icon} alt="" className="h-auto min-w-0 flex-1" />
          <div className="flex w-[80%] shrink-0 flex-col gap-2.5 desktop:w-[91.5%]">
            <h6 className="text-h6">{v.title}</h6>
            <p className="text-body">{v.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- interest ---- */

const INTEREST_PHOTOS = [
  "mJGojouLMk3n0IeWlomluooGTDA.jpg",
  "2hleMfzh2e16JkSaneFbKaA08.jpg",
  "DpWUvJ0tHesdRyYs49Xmo93itk.jpeg",
  "LLpJOzHWUBqkNmOlho7qZLLRp0.png",
];

function InterestSection() {
  return (
    <div id="interest" className="flex w-full scroll-mt-5 flex-col items-center justify-center gap-[35px] tablet:pt-10">
      <h6 className="text-h6 w-full">
        Outside of digital work, I love experimenting with watercolour, photography, and reading.
      </h6>
      <p className="text-body w-full">
        I love the storytelling aspect of design. It still amazes me how tiny changes can affect the overall perception
        of your art. My fine arts background influences how I perceive design, I notice focal points and the visual
        hierarchy of content before anything else. Watercolour is my favourite medium, but I can also paint on leather!
      </p>
      <div className="grid w-full grid-cols-[repeat(2,minmax(50px,1fr))] place-items-center gap-[15px] rounded-card">
        {INTEREST_PHOTOS.map((id) => {
          const a = asset(id);
          return (
            <Reveal key={id} className="w-full overflow-hidden rounded-[10px] shadow-blue-subtle tablet:rounded-card">
              <Image
                src={a.src}
                alt=""
                width={a.width ?? 800}
                height={a.height ?? 800}
                sizes="(width >= 1200px) 400px, 50vw"
                className="h-auto w-full"
              />
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ page ---- */

export default function AboutPage() {
  return (
    <SidebarPageLayout
      heroBackground={HERO_BG}
      hero={<Hero />}
      toc={[
        { label: "About me", id: "experience" },
        { label: "Design values", id: "value" },
        { label: "Tech stack", id: "tools" },
        { label: "Interest", id: "interest" },
      ]}
      contentClassName="gap-20 px-[30px] pb-[30px] pt-0 shadow-indigo-tight tablet:pt-20"
    >
      <ExperienceSection />
      <ValuesSection />
      <TechStack />
      <InterestSection />
    </SidebarPageLayout>
  );
}
