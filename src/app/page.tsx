import Image from "next/image";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { CozyAvatar, CozyCup } from "@/components/home/CozyHero";
import { CupAlign } from "@/components/home/CupAlign";
import { PourRail } from "@/components/home/PourRail";
import { Nav } from "@/components/Nav";
import { HoverLabel } from "@/components/nav/HoverLabel";
import { NAV_BAR, NAV_ICON, NAV_ITEM, navItemState } from "@/components/nav/styles";
import { ProjectCard } from "@/components/ProjectCard";
import { homeProjects } from "@/content/home-projects";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

// Home — Figma 1145:3312 ("F7 · Zig-zag with the original cards-modified")
//
// Layout (desktop): avatar + headline, then [sidebar | pour gutter | 2-col cards]. The stream from
// the avatar's jug runs down the gutter and ends in a cup on the footer; it is also a scroll slider
// (PourRail). Tablet stacks with the line down a left gutter. Phone keeps the original layout
// (hero with the cup under the avatar, sidebar, stacked cards).
// Sizes as CSS vars so the avatar's spout lines up with the gutter:
//   --gut  gutter width the line runs in · --side  sidebar width (desktop) · --av  avatar width
export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col items-center">
      <div
        data-pour-root
        className="relative flex w-full flex-col items-center pt-5 tablet:[--av:200px] tablet:[--gut:40px] desktop:[--av:265px] desktop:[--gut:52px] desktop:[--side:260px] monitor:[--side:293px]"
      >
        {/* Nav: centred, then docks (sticky) on top of the sidebar. Works is selected while #work is in view. */}
        <Reveal
          trigger="mount"
          className="sticky top-2.5 z-30 hidden w-full px-10 tablet:flex desktop:px-[60px] monitor:pl-[105px] monitor:pr-[74px]"
        >
          <Nav spy={{ id: "work", label: "Works" }} dockExtra={<SocialBar />} />
        </Reveal>

        <div className="w-full px-5 tablet:px-10 desktop:px-[60px] monitor:pl-[105px] monitor:pr-[74px]">
          {/* Phone hero: avatar, the cup it pours into (6s fill loop), name under the cup, headline */}
          <Reveal trigger="mount" delay={0.1} className="flex w-full flex-col items-center gap-5 py-5 tablet:hidden">
            <div
              data-cozy-phone
              className="flex w-full flex-col items-center gap-[5px] overflow-hidden px-2.5 py-7"
            >
              <div className="flex w-full items-end justify-start">
                <div className="w-[55%]">
                  <CozyAvatar />
                </div>
                <div className="relative w-6 self-stretch">
                  <Image src="/icons/logo.svg" alt="" width={21} height={32} className="absolute bottom-2 left-1/2 h-8 w-auto -translate-x-1/2" />
                </div>
              </div>
              <div className="flex w-full flex-col items-start justify-center gap-2.5">
                {/* Cup: sized relative to the avatar (avatar 55% × 0.256 = 14.08%) so its stroke matches the
                    avatar's; CupAlign slides this row so the cup sits under the stream. Name below, start-aligned. */}
                <div data-cozy-shift className="w-full">
                  <CozyCup className="block h-auto w-[14.08%]" />
                </div>
                <CupAlign />
                <p className="whitespace-nowrap text-[1rem] leading-[1.4em] text-darker-grey">Celine Hermanto</p>
                <h1 className="text-h2 w-full text-left">Bringing an artist&apos;s eye into tech and stripping away the digital clutter</h1>
              </div>
            </div>
          </Reveal>

          {/* Tablet/desktop hero: avatar (its spout sits over the gutter) + name and headline */}
          <Reveal
            trigger="mount"
            delay={0.1}
            className="relative z-[2] hidden flex-col pl-[var(--gut)] tablet:flex tablet:pt-16 desktop:flex-row desktop:items-end desktop:pl-[calc(var(--side)_+_var(--gut)/2_-_0.5903*var(--av))] desktop:pt-[110px]"
          >
            <div data-pour-avatar className="w-[var(--av)] shrink-0">
              <CozyAvatar longPour />
            </div>
            <div className="mt-[90px] flex flex-col gap-1.5 desktop:mb-[7px] desktop:ml-[30px] desktop:mt-0 desktop:max-w-[540px]">
              <p className="text-[1.25rem] leading-[1.5] text-darker-grey desktop:text-[1.5rem]">Celine Hermanto</p>
              <h1 className="font-display text-[2.25rem] font-normal leading-[1.12] text-black desktop:text-[2.5rem]">
                Bringing an artist&apos;s eye into tech &amp; stripping away the digital clutter
              </h1>
            </div>
          </Reveal>

          {/* Sidebar | gutter | work. Phone/tablet: gutter | stacked sidebar + work. */}
          <section
            id="home"
            className="flex w-full flex-col pt-2.5 tablet:grid tablet:grid-cols-[var(--gut)_minmax(0,1fr)] tablet:pt-[60px] desktop:grid-cols-[var(--side)_var(--gut)_minmax(0,1fr)] desktop:pt-[158px]"
          >
            {/* The pour line runs down the centre of this column */}
            <div data-pour-rail aria-hidden className="hidden tablet:col-start-1 tablet:row-start-1 tablet:block desktop:col-start-2" />

            <Reveal
              trigger="mount"
              delay={0.2}
              data-nav-dock
              className="flex w-full flex-col items-start gap-2.5 px-2.5 py-5 pb-[39px] tablet:col-start-2 tablet:row-start-1 tablet:gap-10 tablet:p-0 desktop:sticky desktop:top-11 desktop:col-start-1 desktop:self-start"
            >
              {/* While the nav is docked it shows its own copy of this bar right under itself (dockExtra) */}
              <div data-dock-hide>
                <SocialBar />
              </div>

              <div className="flex w-full flex-col items-start gap-2 pr-[15px] pt-[30px] tablet:p-0">
                <p className="text-body !text-dark-grey tablet:text-body-small tablet:tracking-[0.06em]">CURRENTLY</p>
                <Experience company="Adobe" position="Student Ambassador" />
                <Experience logo="e6CSEQXMbe5rbbB2fHVeE1ethMc.jpeg" company="Sheridan College" position="Tutor & Academic Integrity" />
                <Experience logo="SOLp7kZOdnYss5ZD0tdwhPUQ.png" company="Hackville" position="President" />
                <p className="text-body mt-2 !text-dark-grey tablet:mt-6 tablet:text-body-small tablet:tracking-[0.06em]">PREVIOUSLY</p>
                <Experience logo="IxDZRVJZXtV4Y8FS4IKbk4xpg.svg" company="FOID" position="Web design" past />
                <Experience logo="h6J0rFK6RpbCecHn2EjpcY24.png" company="Founded in Canada" position="Product Design" past />
              </div>
            </Reveal>

            {/* #work. Card text (titles, descriptions, tags): edit src/content/home-projects.ts */}
            <div
              id="work"
              className="flex scroll-mt-[30px] flex-col gap-2.5 pb-2.5 tablet:col-start-2 tablet:row-start-2 tablet:grid tablet:scroll-mt-[80px] tablet:grid-cols-1 tablet:gap-5 tablet:pb-0 tablet:pt-12 desktop:col-start-3 desktop:row-start-1 desktop:grid-cols-2 desktop:pt-0"
            >
              {homeProjects.map((p) => (
                <ProjectCard key={p.href} {...p} />
              ))}
            </div>
          </section>
        </div>

        {/* Room for the cup, which sits on the footer at the end of the line */}
        <div aria-hidden className="h-[100px] w-full shrink-0 tablet:h-[160px] desktop:h-[210px]" />
        <PourRail />
      </div>

      <Footer mode="light" />
    </div>
  );
}

/** LinkedIn / Email / Resume: same bar, item size, icon size and states as the nav. */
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
