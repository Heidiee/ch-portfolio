# Site Map — Celine Hermanto Portfolio

Source: Framer project *Celine Hermanto Porfolio* (`hFfeYC1iNxNvjoeAzKYq`), read-only audit on 2026-12-08.
Per-page section breakdowns are in [`docs/pages/`](pages/). Layout and components are in [`components-and-layout.md`](components-and-layout.md).

## Pages

| # | URL slug | Framer page name | Status | What it is | Breakpoints | Detail doc |
|---|----------|------------------|--------|------------|-------------|------------|
| 1 | `/` | Home | Published | Landing page: hero, sticky profile sidebar, project cards, footer | Monitor ≥1440 · Desktop 1200–1439 · Tablet 810–1199 · Phone <810 | [home.md](pages/home.md) |
| 2 | `/about` | Experiment 2 | Published | About me | Monitor · Desktop · Tablet · Phone | [about.md](pages/about.md) |
| 3 | `/sandbox` | About | Published | Side projects and experiments | Monitor · Desktop · Tablet · Phone | [sandbox.md](pages/sandbox.md) |
| 4 | `/transit` | Pro1 | Published | Case study: Transit "simple mode", full version | Desktop ≥1200 · Tablet · Phone | [transit.md](pages/transit.md) |
| 5 | `/transit_s` | Pro3 | Published | Case study: Transit, summary version | Desktop ≥1200 · Tablet · Phone | [transit_s.md](pages/transit_s.md) |
| 6 | `/pinch` | Pro3 | Published | Case study: Pinch | Desktop ≥1200 · Tablet · Phone | [pinch.md](pages/pinch.md) |
| 7 | `/lyft` | Pro8 | Published | Case study: Lyft data transparency, full version | Monitor · Desktop · Tablet · Phone | [lyft.md](pages/lyft.md) |
| 8 | `/lyft_s` | Pro9 | Published | Case study: Lyft, summary version | Monitor · Desktop · Tablet · Phone | [lyft_s.md](pages/lyft_s.md) |
| 9 | `/foid` | Pro3 | **Draft** (not published) | Case study: FOID design system and website | Desktop ≥1200 · Tablet · Phone | [foid.md](pages/foid.md) |
| 10 | `/prism` | Prism | **Draft** | Case-study template copy. The nav "Pinch" item points here. | Desktop ≥1200 · Tablet · Phone | [prism.md](pages/prism.md) |
| 11 | `/old-home` | Page | **Draft** | Previous homepage | Desktop ≥1200 · Tablet · Phone | [old-home.md](pages/old-home.md) |

- **404 page:** none is defined (`ErrorListNode` is empty), so Framer serves its default 404. Add one when you rebuild.
- **CMS detail pages:** none. The `Works` collection has no route (see `content/cms/`).
- **Layout templates:** none. The nav and footer are component instances placed on each page by hand.
- **Design page:** "Design" is an empty canvas and is not a route.
- **Redirects:** none were found.
- **Localization:** none (single locale).

## Section anchors (in-page IDs)

| Page | Anchor | Target |
|------|--------|--------|
| `/` | `#home` | "Intro" row (sidebar + work column) |
| `/` | `#work` | Work column and card rows (`scroll-margin-top: 30px`). Nav "Works" links to `/#work`. |
| case studies | per-section IDs | Each case study has scroll targets that drive the sticky side table of contents. See the page docs. |

## Primary navigation (`nav_3` component, pill nav at top centre)

These are the items in the default site state. Each item also sets the nav's own "active" variant when you click it.

| Label | href | Notes |
|-------|------|-------|
| Home | `/` | |
| Works | `/#work` | The nav highlights "Works" while `#work` is in view (scroll-spy) |
| About | `/about` | |
| Sandbox | `/sandbox` | |

Case-study variants of the nav add project switch links:

| Label | href | Shown on |
|-------|------|----------|
| Lyft | `/lyft` | Lyft pages |
| Summary | `/lyft_s` | Toggles between the full and summary Lyft versions |
| Transit | `/transit` | Transit pages |
| Summary | `/transit_s` | Toggles between the full and summary Transit versions |
| Pinch | `/prism` ⚠️ | The link targets the draft `/prism`, not `/pinch`. This looks like a bug: decide which one is correct. |
| FOID | `/foid` | Hidden |

Mobile shows a compact "nav_compressed" variant (Home · About · Work · Sandbox) with a hamburger/cross icon toggle. See `components.md`.

## Sidebar quick links (Home, sticky left column)

| Icon | href | New tab | Hover |
|------|------|---------|-------|
| LinkedIn | https://www.linkedin.com/in/celineheidie | yes | scale 1.1, rotate 8° |
| Mail | mailto:celineheidiehermanto@gmail.com | yes | scale 1.1, rotate −8° |
| Resume | https://drive.google.com/file/d/1lekyWWtnZK3DHHFAdaSaPnre5gyqX09i/view?usp=sharing | yes | scale 1.1, rotate 8° |
| Instagram (hidden) | https://www.instagram.com/celineheidie/ | yes | scale 1.1, rotate −8° |

## Footer links (`Footer` component JabVPpd2s, used site-wide)

Heading: "Let's make this a smooth interaction…"
Body: "I'm always open to conversations! whether it’s about design, random ideas, or something in between."

| Label | href | Notes |
|-------|------|-------|
| celineheidiehermanto@gmail.com | `celineheidiehermanto@gmail.com` ⚠️ | The `mailto:` prefix is missing in Framer. Use `mailto:` in the rebuild. |
| LinkedIn | https://www.linkedin.com/in/celineheidie | new tab |
| Resume | https://drive.google.com/file/d/1nIDzuQMinnpeBk5FPaoXx8p_sTzZtGlN/view?usp=sharing | ⚠️ This is a different Drive file from the sidebar resume link. Confirm which one is current. |
| Devpost | https://devpost.com/celinedian35?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav | new tab |

A legacy `Footer` (hkKHNlAt6, "Let's keep in touch!… / Thanks for tuning in -") links to LinkedIn, Instagram, mailto, and a "Made in Framer" link (`https://www.framer.com/?via=antrdnv`). It looks unused or legacy.

## Other outbound links found in pages

- https://pinch-hermanto.vercel.app/ (Pinch live prototype)
- Figma prototype: https://www.figma.com/proto/MrDRjycWGPnlcy5fFBUECb/Visual-Research-Project-3?...
- https://findingorderindisorder.com/ (FOID)
- https://hackville.io/
- Spline scenes: https://my.spline.design/liptint-g29HJdjyQcEgkuUrcHWXsEVA/ and https://my.spline.design/smiski-XyWgWTWr3TEhrdoeX1Z9g0YS/
- Spotify track: https://open.spotify.com/track/7qpOH2pEyWcRu4i8S9FQ0n
- YouTube: https://youtu.be/KXqNGATGGtA
- A template credit: https://framer.com/projects/new?duplicate=PKtdTTO6u0j79L1kbAJO&via=antrdnv (inside a legacy component)

## SEO and metadata

No page overrides metadata, so **every page inherits the site defaults below**. Consider adding a title and description for each page in the rebuild.

| Field | Value |
|-------|-------|
| Title | `Celine Hermanto's Portfolio` |
| Description | `Hi! I’m a designer based in Toronto, Ontario. Explore my work and the things I create just for fun!` |
| Open Graph / social image | https://framerusercontent.com/images/XW6ou7yhLSOYHUZ0djzZRZbQ9II.png (2400×1260, "social preview.png") |
| og:title / og:description | Same as title and description (Framer default behaviour) |
| Twitter card | `summary_large_image` (Framer default when a social image is set) |
| Favicon (light) | https://framerusercontent.com/images/nFqjJq15zYcnYoDOsi4FqLZReIY.png (96×96) |
| Favicon (dark) | https://framerusercontent.com/images/RMWbn4qkAYjoBbQmzJJLMZcLsvE.png (96×96). Use `<link rel="icon" media="(prefers-color-scheme: dark)">`. |
| Apple touch icon | https://framerusercontent.com/images/YOhRS4v8nTaxvKt4yIyeo86U.png (270×270) |
| Canonical URL | default (each page's own URL) |
| Language | single locale; no `hreflang` |
| Reduced motion | enabled (respects `prefers-reduced-motion`) |
| Custom code (head/body) | none |
| Search indexing | Draft pages (`/foid`, `/prism`, `/old-home`) are not published. Exclude them from the sitemap and set them to `noindex` if you build them. |

## Issues to fix during the rebuild

1. The footer email link is missing `mailto:`.
2. The sidebar and footer link to two different resume Drive files.
3. The nav "Pinch" item links to the draft `/prism` instead of `/pinch`.
4. Page names in Framer don't match their content ("Experiment 2" → /about, "About" → /sandbox, several "Pro3"). Use the slugs as the source of truth.
5. No per-page SEO titles or descriptions, and no 404 page.
