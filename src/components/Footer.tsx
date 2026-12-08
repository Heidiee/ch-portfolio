import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Framer `Footer` (JabVPpd2s), docs/components.md §6.1.
 * Variants: "light" (gradient bg, dark-grey links) / "dark" (Dark blue-gray bg, Blue-gray links).
 * Phone variants stack the links row vertically (gap 20, align end) — handled responsively.
 *
 * Site-wide placement: a full-width band attached to the bottom of the page. Only the top corners
 * are rounded. `mt-auto` pins it to the bottom of the window on short pages (page roots are
 * `min-h-dvh flex-col`). Inner content uses the page gutters (20px phone, 60px tablet+).
 */
export function Footer({ mode = "light" }: { mode?: "light" | "dark" }) {
  const dark = mode === "dark";
  const linkColor = dark ? "text-blue-gray hover:text-light-blue" : "text-dark-grey hover:text-black";

  const links = [
    // Framer omitted "mailto:" — fixed here.
    { label: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", href: site.linkedin },
    { label: "Resume", href: site.resumeFooter },
    { label: "Devpost", href: site.devpost },
  ];

  return (
    <footer
      className={`mt-auto flex w-full flex-col gap-10 overflow-hidden rounded-t-card px-5 pb-[120px] pt-9 tablet:px-[60px] tablet:pb-12 ${
        dark ? "bg-dark-blue-gray" : "bg-[linear-gradient(180deg,#F7FCFF_0%,#E1ECF4_100%)]"
      }`}
    >
      <div className="flex flex-col gap-2.5">
        <Image
          src={dark ? "/icons/white-logo.svg" : "/icons/logo.svg"}
          alt="Celine Hermanto logo"
          width={20}
          height={31}
          className="h-[31px] w-auto self-start"
        />
        <h4 className="font-display text-[2.24rem] leading-[0.8em] tracking-[-0.06em] text-dark-blue tablet:text-[2.8rem] desktop:text-[3.5rem]">
          Let&apos;s make this a smooth interaction…
        </h4>
        <p className={`text-body ${dark ? "!text-blue-gray" : "!text-dark-grey"}`}>
          I&apos;m always open to conversations! whether it’s about design, random ideas, or something in
          between.
        </p>
      </div>

      <ul className="flex flex-col items-end gap-5 desktop:flex-row desktop:justify-end desktop:gap-[39px]">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={`text-body flex items-center gap-2.5 !text-inherit ${linkColor} transition-colors`}
            >
              {l.label}
              <Image src="/icons/arrow.svg" alt="" width={18} height={20} className="h-5 w-auto" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
