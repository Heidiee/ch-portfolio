// ✏️ EDIT HOME PAGE CASE STUDY CARDS HERE
// Each entry is one card in the home page "Work" grid, shown in this order (two per row on desktop).
//   title       → bold heading under the image
//   description → short line under the heading (keep it to 1–2 sentences)
//   tags        → pills shown over the image on hover
//   image       → Framer asset id (see docs/assets.json)
//   href        → the case study page the card opens

export type HomeProject = {
  href: string;
  image: string;
  title: string;
  description: string;
  tags: string[];
};

export const homeProjects: HomeProject[] = [
  {
    href: "/pinch",
    image: "L2PEPlqSn52of7CGGQ38vvQWVJw.jpg",
    title: "Pinch, an effortless way to keep over-consumption at bay",
    description: "A wish-list app that encourages mindful purchases you won't regret.",
    tags: ["Product design", "Experience design"],
  },
  {
    href: "/transit",
    image: "Wq5ofg70v6is75DL8cIiumPIZDU.jpg",
    title: "Adding simple mode for Transit users to improve accessibility",
    description: "Reducing interaction cost cut decision time by 76% and errors by 60% in usability testing.",
    tags: ["Product design", "Experience design"],
  },
  {
    href: "/lyft",
    image: "GUQCDJkD0OkYS4q90GlCYS6omw.jpg",
    title: "Giving Lyft Users Control Through Transparent Data",
    description: "Bringing privacy settings scattered across 6 touchpoints into one clear flow.",
    tags: ["Product design", "Brand guidelines"],
  },
];
