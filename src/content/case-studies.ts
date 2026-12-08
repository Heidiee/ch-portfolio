// Case-study registry. Structure (titles, hero, TOC) comes from docs/pages/<slug>.md.
// Section bodies are still TODO — port them from each page doc (copy is verbatim there).

import type { NavItem } from "@/lib/site";

export type TocItem = { label: string; id: string };

export type CaseStudy = {
  slug: string;
  title: string;
  /** Framer asset id of the hero image (docs/assets.json) */
  hero: string;
  /** Sticky side table of contents, in page order */
  toc: TocItem[];
  /** Nav pill items for this case study (Framer nav_3 case-study variants) */
  nav: NavItem[];
  /** Page doc with the full section-by-section spec */
  doc: string;
  draft?: boolean;
};

const lyftNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Lyft", href: "/lyft" },
  { label: "Summary", href: "/lyft_s" },
];
const transitNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Transit", href: "/transit" },
  { label: "Summary", href: "/transit_s" },
];

const fullToc = (ids: [string, string][]): TocItem[] => ids.map(([label, id]) => ({ label, id }));

export const caseStudies: CaseStudy[] = [
  {
    slug: "transit",
    title: "Transit: How reducing interaction cost cut decision time by 76%",
    hero: "l2olIN47faJkEFMZxj6HnJ0Srg0.png",
    toc: fullToc([
      ["Overview", "overview"],
      ["Mission", "problem"],
      ["Solution", "hmw"],
      ["Research", "ideation"],
      ["Decisions", "final"],
      ["User outcome", "outcome"],
      ["Reflection", "reflection"],
    ]),
    nav: transitNav,
    doc: "docs/pages/transit.md",
  },
  {
    slug: "transit_s",
    title: "Transit, redesigned for the overwhelming moments",
    hero: "Dk5RaEZBizzqKJ2zeyAJKE9fuA0.jpg",
    toc: fullToc([
      ["Overview", "overview"],
      ["Decisions", "decisions"],
      ["User outcome", "outcome"],
    ]),
    nav: transitNav,
    doc: "docs/pages/transit_s.md",
  },
  {
    slug: "pinch",
    title: "Pinch: A wish-list app that encourages mindful purchases you won't regret",
    hero: "28YYwJrmwtypq1DgqngscP7XI.png",
    toc: fullToc([
      ["Overview", "overview"],
      ["Challenge", "challenge"],
      ["Solution", "solution"],
      ["Research", "research"],
      ["Decisions", "usability-testing"],
      ["User outcome", "user-outcome"],
      ["Reflection", "reflection"], // Framer link had no anchor — fixed here
    ]),
    // Framer's "Pinch" nav item pointed at the draft /prism — fixed to /pinch
    nav: [
      { label: "Home", href: "/" },
      { label: "Pinch", href: "/pinch" },
    ],
    doc: "docs/pages/pinch.md",
  },
  {
    slug: "lyft",
    title: "From 6 touchpoints to one: redesigning Lyft's privacy settings flow",
    hero: "9vjUwaWyuSvHQjOAAOzFpVTE.png",
    toc: fullToc([
      ["Overview", "overview"],
      ["Mission", "problem"],
      ["Solution", "solution"],
      ["Research", "research"],
      ["Decisions", "decision"],
      ["User outcome", "outcome"],
      ["Reflection", "reflection"],
    ]),
    nav: lyftNav,
    doc: "docs/pages/lyft.md",
  },
  {
    slug: "lyft_s",
    title: "Redesigning Lyft's scattered settings to a condensed privacy experience",
    hero: "Euc7otuORvw2Fm8xvlwpLrP0JA8.jpg",
    toc: fullToc([
      ["Overview", "overview"],
      ["Decisions", "decisions"],
      ["User outcome", "outcome"],
    ]),
    nav: lyftNav,
    doc: "docs/pages/lyft_s.md",
  },
  // Drafts in Framer (not published): /foid, /prism. Add them here when ready, with draft: true.
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug && !c.draft);
}
