// Site-wide constants (docs/site-map.md).

export const site = {
  title: "Celine Hermanto's Portfolio",
  description:
    "Hi! I’m a designer based in Toronto, Ontario. Explore my work and the things I create just for fun!",
  email: "celineheidiehermanto@gmail.com",
  linkedin: "https://www.linkedin.com/in/celineheidie",
  instagram: "https://www.instagram.com/celineheidie/",
  devpost:
    "https://devpost.com/celinedian35?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav",
  // ⚠️ Framer links two different resume files (sidebar vs footer). Confirm which is current.
  resumeSidebar:
    "https://drive.google.com/file/d/1lekyWWtnZK3DHHFAdaSaPnre5gyqX09i/view?usp=sharing",
  resumeFooter:
    "https://drive.google.com/file/d/1nIDzuQMinnpeBk5FPaoXx8p_sTzZtGlN/view?usp=sharing",
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Sandbox", href: "/sandbox" },
];
