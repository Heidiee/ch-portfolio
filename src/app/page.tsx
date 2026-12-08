import Image from "next/image";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { CozyAvatar, CozyCup } from "@/components/home/CozyHero";
import { CupAlign } from "@/components/home/CupAlign";
import { Nav } from "@/components/Nav";
import { HoverLabel } from "@/components/nav/HoverLabel";
import { NAV_BAR, NAV_ICON, NAV_ITEM, navItemState } from "@/components/nav/styles";
import { ProjectCard } from "@/components/ProjectCard";
import { homeProjects } from "@/content/home-projects";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

// Home — docs/pages/home.md
export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col items-center pt-5">
      {/* Nav: start-aligned and sticky (tablet/desktop; phones use the bottom tab bar). On desktop the
          sticky sidebar below docks right under it. Works becomes selected while #work is in view. */}
      <Reveal trigger="mount" className="sticky top-2.5 z-30 hidden w-full px-5 tablet:flex desktop:px-[60px]">
        <Nav spy={{ id: "work", label: "Works" }} dockExtra={<SocialBar />} />
      </Reveal>

      {/* Hero (`header`) */}
      <Reveal trigger="mount" delay={0.1} className="flex w-full flex-col items-center gap-5 p-5 desktop:px-[60px] desktop:pb-0">
        <div className="flex w-full flex-col items-center gap-[5px] overflow-hidden rounded-card bg-[linear-gradient(161deg,rgba(225,237,245,0.5)_19%,rgb(245,252,255)_46.97%,rgba(247,252,255,1)_64%)] px-10 py-7 tablet:px-[60px] tablet:pb-[60px] tablet:pt-9 desktop:px-20 monitor:bg-[linear-gradient(171deg,rgba(225,237,245,0.5)_0%,rgb(245,252,255)_46.97%,#F7FCFF_73%)]">
          {/* Avatar row */}
          <div data-cozy-shift className="flex w-full items-end justify-start tablet:justify-center">
            <div className="w-[55%] tablet:w-[19%]">
              <CozyAvatar />
            </div>
            <div className="relative w-6 self-stretch monitor:w-9">
              <Image src="/icons/logo.svg" alt="" width={21} height={32} className="absolute bottom-2 left-1/2 h-8 w-auto -translate-x-1/2 monitor:h-[50px]" />
            </div>
          </div>

          {/* Name row + headline */}
          <div className="flex w-full flex-col items-start justify-center gap-2.5">
            <div className="flex w-full items-center justify-start gap-0.5 tablet:justify-center tablet:gap-2.5">
              <p className="mobile-body whitespace-nowrap text-[0.8rem] leading-[1.4em] text-darker-grey tablet:text-[1.2rem]">Celine Hermanto</p>
              <CozyCup className="h-auto w-[11.94%] shrink-0 tablet:w-[4.14%]" />
              <CupAlign />
              <p className="mobile-body whitespace-nowrap text-[0.8rem] leading-[1.4em] text-darker-grey tablet:text-[1.2rem]">Product Design</p>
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
          data-nav-dock
          className="relative flex w-full flex-col justify-center gap-0 py-5 pb-[39px] pl-5 tablet:w-[38%] tablet:self-center desktop:sticky desktop:top-11 desktop:w-[23%] desktop:justify-between desktop:gap-5 desktop:self-start desktop:pl-0 monitor:w-[20%]"
        >
          <div className="flex w-full flex-col items-start gap-2.5">
            {/* Social bar; while the nav is docked, the nav shows its own copy right under itself
                (dockExtra), so this in-flow one steps aside instead of scrolling under the nav. */}
            <div data-dock-hide>
              <SocialBar />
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
          {/* Card text (titles, descriptions, tags): edit src/content/home-projects.ts */}
          {pairs(homeProjects).map((row, i) => (
            <div
              key={i}
              className={`flex w-full flex-col items-start justify-center gap-2.5 pb-2.5 desktop:flex-row desktop:pt-5 ${i === 0 ? "scroll-mt-[30px]" : ""}`}
            >
              {row.map((p) => (
                <ProjectCard key={p.href} {...p} />
              ))}
              {/* Odd count: invisible spacer keeps the last card half-width on desktop */}
              {row.length === 1 ? <ProjectCard placeholder image={row[0].image} title="" tags={[]} /> : null}
            </div>
          ))}
        </div>
      </section>

      {/* Full-width footer attached to the bottom of the page */}
      <div aria-hidden className="h-[100px] w-full shrink-0" />
      <Footer mode="light" />
    </div>
  );
}

/** LinkedIn / Email / Resume: same bar, item size, icon size and states as the nav. */
/** Split into rows of two (the desktop grid) */
function pairs<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return rows;
}

function SocialBar() {
  return (
    <div className={`flex w-fit ${NAV_BAR}`}>
      <SocialIcon href={site.linkedin} icon="linkedin-logo" label="LinkedIn" w={30} h={34} />
      <SocialIcon href={`mailto:${site.email}`} icon="mail" label="Email" w={31} h={27} />
      <SocialIcon href={site.resumeSidebar} icon="resume" label="Resume" w={27} h={31} />
    </div>
  );
}

function SocialIcon({
  href,
  icon,
  label,
  w,
  h,
}: {
  href: string;
  icon: string;
  label: string;
  w: number;
  h: number;
}) {
  // Same item, hover and press states as the main nav; the label slides open on hover
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${NAV_ITEM} text-[14px] tracking-[-0.01em] ${navItemState(false)}`}
    >
      {/* Same 28px icon box as the nav */}
      <span className="flex items-center justify-center" style={{ width: NAV_ICON, height: NAV_ICON }}>
        <Image src={`/icons/${icon}.svg`} alt="" width={w} height={h} className="max-h-full w-auto" />
      </span>
      <HoverLabel>{label}</HoverLabel>
    </a>
  );
}
