import Image from "next/image";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

// Home — docs/pages/home.md
export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col items-center pt-5">
      {/* nav_3: Works becomes selected while #work is in view. Sticky on Phone (top 20). */}
      <Reveal trigger="mount" className="sticky top-5 z-10 tablet:static tablet:z-[1]">
        <Nav spy={{ id: "work", href: "/#work" }} />
      </Reveal>

      {/* Hero (`header`) */}
      <Reveal trigger="mount" delay={0.1} className="flex w-full flex-col items-center gap-5 p-5 desktop:px-[60px] desktop:pb-0">
        <div className="flex w-full flex-col items-center gap-[5px] overflow-hidden rounded-card bg-[linear-gradient(161deg,rgba(225,237,245,0.5)_19%,rgb(245,252,255)_46.97%,rgba(247,252,255,1)_64%)] p-10 tablet:px-[60px] tablet:pb-[100px] tablet:pt-[60px] desktop:px-20 monitor:bg-[linear-gradient(171deg,rgba(225,237,245,0.5)_0%,rgb(245,252,255)_46.97%,#F7FCFF_73%)]">
          {/* Avatar row */}
          <div className="flex w-full items-end justify-start tablet:justify-center">
            <div className="w-[55%] tablet:w-[19%]">
              <Image src="/icons/avatar-cozy.svg" alt="Illustrated avatar of Celine" width={174} height={178} priority className="h-auto w-full" />
            </div>
            <div className="relative w-6 self-stretch monitor:w-9">
              <Image src="/icons/logo.svg" alt="" width={21} height={32} className="absolute bottom-2 left-1/2 h-8 w-auto -translate-x-1/2 monitor:h-[50px]" />
            </div>
          </div>

          {/* Name row + headline */}
          <div className="flex w-full flex-col items-start justify-center gap-2.5">
            <div className="flex w-full items-center justify-start gap-0.5 tablet:justify-center tablet:gap-2.5">
              <p className="mobile-body text-[0.8rem] leading-[1.4em] text-darker-grey tablet:text-[1.2rem]">Celine Hermanto</p>
              <Image src="/icons/arrow.svg" alt="" width={23} height={25} className="h-[19px] w-auto tablet:h-[25px] monitor:h-7" />
              <p className="mobile-body text-[0.8rem] leading-[1.4em] text-darker-grey tablet:text-[1.2rem]">Product Design</p>
            </div>
            <h1 className="text-h2 w-full text-left tablet:text-center">
              Bringing an artist&apos;s eye into tech <br className="hidden desktop:inline" />
              and stripping away the digital clutter
            </h1>
          </div>
        </div>
      </Reveal>

      {/* Intro row (#home): sticky sidebar + #work column */}
      <section
        id="home"
        className="flex w-full flex-col items-start justify-center px-5 pt-2.5 tablet:flex-col desktop:flex-row desktop:justify-start desktop:px-[60px]"
      >
        <Reveal
          trigger="mount"
          delay={0.2}
          className="relative flex w-full flex-col justify-center gap-0 py-5 pb-[39px] pl-5 tablet:w-[38%] tablet:self-center desktop:sticky desktop:top-2.5 desktop:h-[98vh] desktop:w-[23%] desktop:justify-between desktop:gap-5 desktop:self-start desktop:pl-0 monitor:w-[20%]"
        >
          <div className="flex w-full flex-col items-start gap-2.5">
            {/* Social pill */}
            <div className="flex items-center gap-2.5 rounded-[30px] bg-blue-gray/80 px-2.5 py-[5px] desktop:gap-5">
              <SocialIcon href={site.linkedin} icon="linkedin-logo" label="LinkedIn" w={30} h={34} tilt={8} />
              <SocialIcon href={`mailto:${site.email}`} icon="mail" label="Email" w={31} h={27} tilt={-8} />
              <SocialIcon href={site.resumeSidebar} icon="resume" label="Resume" w={27} h={31} tilt={8} />
            </div>

            {/* Experience list (`tagline_main`) */}
            <div className="flex w-full flex-col items-start justify-center gap-2 pr-[15px] pt-[30px]">
              <p className="text-body !text-dark-grey desktop:text-body-small">CURRENTLY</p>
              <Experience company="Adobe" position="Student Ambassador" />
              <Experience logo="e6CSEQXMbe5rbbB2fHVeE1ethMc.jpeg" company="Sheridan College" position="Tutor & Academic Integrity" />
              <Experience logo="SOLp7kZOdnYss5ZD0tdwhPUQ.png" company="Hackville" position="President" />
              <p className="text-body mt-2 !text-dark-grey desktop:text-body-small">PREVIOUSLY</p>
              <Experience logo="IxDZRVJZXtV4Y8FS4IKbk4xpg.svg" company="FOID" position="Web design" past />
              <Experience logo="h6J0rFK6RpbCecHn2EjpcY24.png" company="Founded in Canada" position="Product Design" past />
            </div>
          </div>
        </Reveal>

        {/* #work column */}
        <div id="work" className="flex w-full flex-col items-center justify-center desktop:flex-[2]">
          <div className="flex w-full scroll-mt-[30px] flex-col items-start justify-center gap-2.5 pb-2.5 desktop:flex-row desktop:pt-5">
            <ProjectCard
              href="/pinch"
              image="L2PEPlqSn52of7CGGQ38vvQWVJw.jpg"
              title="Pinch, an effortless way to keep over-consumption at bay"
              tags={["Product design", "Experience design"]}
            />
            <ProjectCard
              href="/transit"
              image="Wq5ofg70v6is75DL8cIiumPIZDU.jpg"
              title="Adding simple mode for Transit users to improve accessibility"
              tags={["Product design", "Experience design"]}
            />
          </div>
          <div className="flex w-full flex-col items-start gap-2.5 pb-2.5 desktop:flex-row desktop:pt-5">
            <ProjectCard
              href="/lyft"
              image="GUQCDJkD0OkYS4q90GlCYS6omw.jpg"
              title="Giving Lyft Users Control Through Transparent Data"
              tags={["Product design", "Brand guidelines"]}
            />
            <ProjectCard placeholder image="GUQCDJkD0OkYS4q90GlCYS6omw.jpg" title="" tags={[]} />
          </div>
        </div>
      </section>

      {/* Full-width footer attached to the bottom of the page */}
      <div aria-hidden className="h-[100px] w-full shrink-0" />
      <Footer mode="light" />
    </div>
  );
}

function SocialIcon({
  href,
  icon,
  label,
  w,
  h,
  tilt,
}: {
  href: string;
  icon: string;
  label: string;
  w: number;
  h: number;
  tilt: 8 | -8;
}) {
  // Hover: scale 1.1 + rotate ±8°, 0.3s tween cubic-bezier(.44,0,.56,1)
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={`flex items-center justify-center transition-transform duration-300 ease-framer hover:scale-110 ${
        tilt > 0 ? "hover:rotate-[8deg]" : "hover:-rotate-[8deg]"
      }`}
    >
      <Image src={`/icons/${icon}.svg`} alt="" width={w} height={h} />
    </a>
  );
}
