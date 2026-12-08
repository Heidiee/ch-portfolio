# Components & Layout: Rebuild Blueprint

Source: the Framer project *Celine Hermanto Porfolio*, audited read-only on 2026-12-08.

This file merges three things:
- the global layout system (below)
- [`components.md`](components.md), which covers all 35 Framer components with their variants, states and interactions
- each page in [`pages/`](pages/), section by section, in site-map order

Tokens are in [`design-tokens.json`](design-tokens.json), routes and SEO in [`site-map.md`](site-map.md), and media in [`assets.json`](assets.json).

---

## Part A: Global layout system

### A.1 Page shell (every page)
- The breakpoint root is a vertical flex column with `align-items: center`, `padding: 20px 0`, and the background `Light blue` #F7FCFF.
- Root frame widths are Desktop 1200, Tablet 810, Phone 390 and Monitor 1440. Content is fluid between them; Framer's `1fr` means `flex: 1 1 0` / `width: 100%`.
- The **page transition** fades every route in from `opacity: 0` with a 0.2s tween using `cubic-bezier(.27,0,.51,1)`.
- The **custom cursor** is the `arrow` component (an SVG pointer) site-wide. Over project cards it becomes the `case study` pill, which reads "View Case Study". Hide both on touch devices and when `prefers-reduced-motion` is set.
- The order from top to bottom is: `nav_3` pill nav (top centre, hugs its content), then the page content, then `Footer` (JabVPpd2s).
- **There is no layout template.** The nav and footer are repeated per page, so in code they should become a shared layout.

### A.2 Home layout (`/`)
1. **Hero card:** a section with 60px horizontal padding wrapping a gradient card. The card has radius 20px and padding `60px 80px 100px`. It holds the avatar illustration, a name row ("Celine Hermanto → Product Design") and an H2: "Bringing an artist's eye into tech and stripping away the digital clutter".
2. **Intro row** (`#home`): a horizontal flex row with padding `10px 60px 0`.
   - **Left sidebar** is 23% wide and `position: sticky; top: 10px; height: 98vh`. Its column uses `justify-content: space-between`. It contains social icon buttons (a Blue-gray pill with radius 30px) and the "CURRENTLY / PREVIOUSLY" `Experience` list.
   - **Right `#work` column** has `flex: 2`. It holds rows of two `card_2` project cards (gap 10px), a 100px spacer, and the `Footer`.
3. On Tablet and Phone the row stacks and the sidebar is no longer sticky. See `pages/home.md` §Responsive.

### A.3 Case-study template (`/transit`, `/transit_s`, `/pinch`, `/lyft`, `/lyft_s`, drafts `/prism`, `/foid`)
1. `nav_3` uses its case-study variant, which adds the project links plus a "Summary" toggle between the full and short versions.
2. **Title row:** 100px top padding, with an H2 at 80% width.
3. **Hero image:** radius 20px. It scales down slightly as you scroll.
4. **Body row** is 80% wide and laid out as a horizontal flex:
   - **Sticky side TOC** (`flex: 1`, `height: 99vh`, `top: 5px`). It is a column of `menu item` instances.
   - **Main card** (`flex: 5`, gap 60px) with the card shadow.
5. Each **section** inside the main card starts with a 2px Blue-gray top border. Then comes a small label (Body Small), an h6 (Heading 6) and Body copy, then media: images with radius 16–20px, mp4 videos, and the `SmoothTabs` image galleries.
6. **TOC scroll-spy:** each `menu item` switches to `active` (variant `ieApPYYxk`: small arrow icon plus active color) while its section is in view, and to `passive` (`B4nY7ibs9`) otherwise.
   - In code, use an IntersectionObserver with `rootMargin` around the top 0–40% of the viewport.
7. The `Footer` sits at the bottom of the main card.
8. **Phone:** the TOC is hidden, the nav becomes sticky, the hero is 50vh, and all rows stack vertically.

### A.4 Interaction catalogue (implement once, reuse)
| Pattern | Spec | Where |
|---|---|---|
| Appear on mount | opacity 0→1, y 10→0, spring 1s bounce 0.2 | hero, sidebar |
| Appear in view (once, 50% threshold) | opacity 0→1, y 10→0, spring 1s bounce 0.4 | cards, sections |
| Hover tilt | scale 1.1 + rotate ±8°, tween 0.3s `cubic-bezier(.44,0,.56,1)` | social icons |
| Hover grow | scale 1.05, spring 0.4s bounce 0.2 | buttons and cards |
| Card hover | tag pills fade in (0.4s tween), Dark blue fill, the cursor switches to "View Case Study" | `card_2` |
| Nav button hover / selected | hover → Dark blue; selected → Black filled pill | `nav_3` / `button` |
| Nav scroll-spy | variant switches while a section is in view (`#work` → "Works") | `nav_3` |
| Mobile menu | hamburger ↔ cross; opens a vertical menu (fixed top 40px, right 20px) | `nav_3` phone variants |
| Scroll hint | chevron loops y 0→5px, 1s tween | Home (hidden panel) |
| Overlays (legacy) | 3-column grid modal, sticky blurred scrim, closes on "Close" or a scrim tap | `/old-home` only |

### A.5 Known issues in the Framer file (fix or decide during the rebuild)
- The footer email link is missing `mailto:`.
- The sidebar and footer link to **different** resume Drive files.
- The nav "Pinch" item links to the draft `/prism`, not `/pinch`.
- Some scroll-spy targets point to deleted nodes or to nodes on other pages:
  - `nav_3` → `vMWOIw46y`
  - `/lyft_s` "Decisions" → `xSpzfCuRd`
  - several TOC items → `qLy5YNOBy`

  In code, wire each TOC item to its own section ID.
- `/pinch` has a duplicate `id="research"`, and its "Reflection" TOC link has no anchor. Home uses `id="work"` on 3 elements.
- The `/transit` reflection copy ends mid-sentence ("…Voice"). The Pinch card title has a typo ("effortles").
- The side-nav links on `/prism` and `/foid` point to `/transit#…`. Much of their copy is Transit placeholder text.
- Some instances reference variant IDs that no longer exist, so Framer falls back to the default variant. The page docs mark these "unverified".
- 35 components exist, but many are legacy or unused (see `components.md` → usage table). Rebuild only the ones that are used.

---

# Part B: Components

## Components — Framer audit for 1:1 rebuild

Source: Framer project "Celine Hermanto's Portfolio" (read-only audit). 35 local ComponentNodes plus 2 VectorSets.
Icons exported to `assets/icons/*.svg` (see section 9).

### 0. Conventions used in this doc

#### Color tokens (Framer id → name → value)
| Framer token | Name | Value |
|---|---|---|
| `$ee4c9159` | Light blue | `#F7FCFF` rgb(247,252,255) |
| `$8a25dccc` | Black | `#12121A` rgb(18,18,26) |
| `$7e609850` | Grey | `#8D99B3` rgb(141,153,179) |
| `$77d0602b` | Dark blue | `#1C6BA0` rgb(28,107,160) |
| `$e0d52615` | Blue-gray | `#E1ECF4` rgb(225,236,244) |
| `$e129a284` | Dark grey | `#848B9A` rgb(132,139,154) |
| `$0ec2aa21` | Dark blue-gray | `#22262F` rgb(34,38,47) |
| `$39c177b2` | Grid BG | `#DEE2E3` (dark `#1B1D1F`) |
| `$e257d27e` | darker grey | `#6C758C` rgb(108,117,140) |

Orphan tokens referenced only by legacy template components (not defined locally, so they render with their fallbacks):
`$ffd621bf`, `$3380f2c5` (overlay scrim), `$4b255fa5` ("Dark 80%"), `$47639b34`, `$1f1f8a1e` ("Dark 60% Copy", `rgba(0,0,0,.6)`).

#### Text style presets (desktop ≥1200 / tablet ≥810 / phone <810)
| Preset | Font | Weight | Size D / T / P | Line height | Letter sp. | Color |
|---|---|---|---|---|---|---|
| Heading 2 (h2) | Bricolage Grotesque | 400 | 3.5 / 2.8 / 2.24rem | – | -0.06em | Black |
| Heading 4 (h4) | Poppins | 400 | 1.6 / 1.28 / 1.02rem | 1.2em | – | Black |
| Heading 5 (h5) | Bricolage Grotesque | 400 | 1.2 / 0.96 / 0.77rem | 1.3em | -0.04em | rgb(38,38,38) |
| Heading 5b (h5) | Instrument Serif *italic* | 400 | 1.4rem all | 1.5em | – | Light blue |
| Heading 6 (h6) | Poppins | 400 | 1.4 / 1.12 / 0.9rem | 1.4em | – | rgb(38,38,38) |
| Heading 6b (h6) | Poppins | 500 | 1.4 / 1.12 / 0.9rem | 1.3em | -0.01em | Light blue |
| Body (p) | Poppins | 400 | 1 / 0.8 / 0.64rem | 1.4em | 0 | darker grey |
| Body Bold | Poppins | 500 | 1 / 0.8 / 0.8rem | 1.4em | 0 | Black (OT features blwf,cv09,cv03,cv04,cv11) |
| Body Small | Poppins | 400 | 0.8 / 0.72 / 0.58rem | 1.4em | – | Blue-gray |
| Link style `sYLX8smPQ` | – | – | – | – | – | link color Blue-gray, hover Light blue |

Paragraph spacing: headings 40px, Body 20px, Body Bold/Small 5px.

#### Effects / transitions (FX ids decoded)
| FX | Value | Used by |
|---|---|---|
| FX10 | spring `{duration:0.4s, bounce:0.2}` | default variant transition of nearly every component |
| FX78 | spring `{duration:0.4s, bounce:0}` | menu item |
| FX79 | tween 0.4s ease `cubic-bezier(.44,0,.56,1)` | card, card_2 hover |
| FX80 | tween 0.4s ease `cubic-bezier(.63,0,.38,1)` | card_2 base transition |
| FX81 | tween 0.8s ease `cubic-bezier(.44,0,.56,1)` | card_2 overlay layers |
| FX3 | spring `{stiffness:500, damping:60, mass:1}` | legacy (Profile, Overlays, Thumbnail, Footer hkKHNlAt6) |
| FX72 | spring `{stiffness:600, damping:40, mass:1}` | Trigger (legacy) |
| FX74 | spring `{stiffness:400, damping:40, mass:1}` | Navigation 3 (legacy) |
| FX77 | `{type:false}` = instant | Load More |
| FX62 | hover effect: `backgroundColor: Blue-gray`, scale 1, spring 0.4s/0.2 | instance hover on every nav_3 `button` |
| FX75 | hover effect: opacity 1 (from 0.4/0.8), tween 0.3s `(.44,0,.56,1)` | social icon buttons in legacy footer/overlay |
| FX73 | box-shadow `1px 1px 2px 0px rgba(141,153,179,.4), -2px -2px 3px 0px rgba(255,255,255,.53)` (neumorphic) | button_styled/button_r/button_cs, Menu bg pill |
| FX76 | `0 .602px .602px -.667px rgba(0,0,0,.1), 0 2.289px 2.289px -1.333px rgba(0,0,0,.11), 0 10px 10px -2px rgba(0,0,0,.15)` | Button Remix |
| FX70 | `0 .597px 1.075px -.1875px rgba(180,197,209,.18), 0 1.811px 3.26px -.375px rgba(180,197,209,.23), 0 4.787px 8.617px -.5625px rgba(180,197,209,.37), 0 15px 27px -.75px rgba(180,197,209,.85)` | project_2 frame on pages |
| FX2 | page effect: enter opacity 0→1, tween 0.2s `(.27,0,.51,1)` | page transitions |
| FX40 | appear onInView (threshold .5, no replay): from opacity 0, y 10 → spring 1s bounce .4 | project_2 frames |
| FX5 | appear onMount: from opacity 0, y 10, spring 1s bounce .2 (also exit) | page sections |
| FX53 | hover scale 1.05, spring 0.4s/0.2 | page elements |
| FX6 / FX7 | hover scale 1.1 + rotate ±8deg, tween 0.3s | page elements (decor) |
| FX61 | hover reset (scale 1), tween 0.2s `(.4,0,.6,1)` | page elements |
| FX1 / FX9 / FX44 | custom cursors (see `arrow`, `case study`) | page frames |
| FX4/8/11/22 | scroll-variant effects for nav_3 | see nav_3 |
| FX12–FX18, FX23–39, FX41–43, FX45–51, FX54–56, FX58–60, FX63–69 | scroll-variant effects for case-study side nav (`menu item`) | see menu item |
| FX19/20/21/52/57/71 | other page-level shadows (blue-ish layered shadows, one inset) | pages |

Fonts used inside components: Poppins, Bricolage Grotesque (component UI), Instrument Serif (Heading 5b preset); legacy only: Inter, Inter Tight, Roboto, Public Sans.

---

### 1. Navigation

#### 1.1 `nav_3` (id `yIBCF_xtb`) — MAIN NAV, ACTIVE
Pill nav with 4 `button` instances. Used on every live page (Home, /transit, /transit_s, /pinch, /prism, /lyft, /lyft_s, /foid, /about, /sandbox). No component props.

**Primary variant `home` (jHCEdbPTz) layout**
- Root: horizontal flex, center/center, `gap:5px`, `padding:5px`, `border-radius:30px`, background Blue-gray `#E1ECF4`, overflow visible, width hug. Transition FX10 (spring 0.4s, bounce 0.2).
- Children (in order):
  1. `button` "Home" — variant `selected` (P9wqn2gkG), link `/`, onClick → set nav variant `home`.
  2. inner Frame (horizontal flex, gap 5px, center) containing:
     - hidden `button` "Home" (JlbS4iy78, width 200px, variant tablet_selected) — only shown in `phone_open_home`.
     - `button` "Works" (primary), link `/#work`, onClick → variant `works` (mGNXBDs3H).
     - `button` "About" (primary), link `/about`, onClick → variant `about`.
     - `button` "Sandbox" (primary), link `/sandbox`, onClick → variant `sandbox`.
  3. hidden `button` "FOID" link `/foid` (unused).
  4. hidden `button` "Lyft"/case-study 1st crumb (ue5udXmhs, link `/foid`, reconfigured per case-study variant).
  5. hidden `button` "Summary" (LY4BK0YdV, link `/transit`, reconfigured per case-study variant).
- Every `button` instance has hover effect FX62 (bg → Blue-gray, spring 0.4s/0.2) on top of the button's own hover variant.

**Variants (id → name → what differs)**
| id | name | Selected button / changes |
|---|---|---|
| jHCEdbPTz | home | Home = `selected`; others `primary` |
| i4y7QdM9h | about | Home → primary, About → selected (About link cleared) |
| **mGNXBDs3H** | **works** | Home → primary, Works → selected |
| bSGgdJzs2 | sandbox | Home → primary, Sandbox → selected |
| **uNVb7IZw6** | **trablet_home** (sic) | all buttons use `tablet` (tYIHHlfMi) sizes, Home uses `tablet_selected` (dJU833yK6); clicks go to tablet_* variants (Works → hindKwZ0F, About → XF8igAb51, Sandbox → HDgnOIvCT, Home → uNVb7IZw6) |
| XF8igAb51 | tablet_about | tablet; About = tablet_selected |
| **hindKwZ0F** | **tablet_works** | tablet; Works = tablet_selected |
| HDgnOIvCT | tablet_sandbox | tablet; Sandbox = tablet_selected |
| **HOiG_XkPj** | **phone_close_home** | root `stackDirection: vertical`, onTap root → `phone_open_home`; Home button = `phone` variant (gDjltozQc: text hidden, hamburger icon shown, padding 8/12), link removed; link group hidden |
| iUWWYs_9g | phone_open_home | root width 320px, vertical, align end; Home button = `phone_exit` (cross icon, padding 8/16), onClick → HOiG_XkPj (close); links frame becomes vertical, `gap:10px; padding:10px; radius:20px; width:fill`; hidden Home button shown (tablet_selected, fill width); Works/About/Sandbox use `tablet` variant, width fill, each onClick → close (HOiG_XkPj) |
| ks9mtpbDh | Lyft | Home → primary (no click); crumb `ue5udXmhs` visible link `/lyft`; Works button relabeled "Summary" → `/lyft_s`, selected; About/Sandbox hidden |
| ijWZ_Odg0 | lyft summary | crumb `/lyft` selected? (ue5udXmhs = primary), "Summary" (/lyft_s) = selected |
| SZawZNGX6 | Transit | crumb `/lyft`(primary); 2nd button "Transit" → `/transit` selected; `LY4BK0YdV` visible → `/transit_s`; About/Sandbox hidden |
| VRBjvhW9u | Transit Summary | "Transit" primary, `/transit_s` crumb selected |
| azg8eAv6q / r2dUdEhj8 | Pinch (x2, same name) | "Pinch" → `/prism`, selected in first; second has `/transit_s` crumb selected |
| r7z3CMLZy, YR5AXbveH, pHWky6dV6, e85Fk2JOE, WOypeBRYg, bx4ZbpwT9 | tablet_lyft, tablet_lyft_summary, tablet_transit, tablet_transit_summary, tablet_pinch, tablet_pinch_summary | same as above but with tablet/tablet_selected button variants |

Notes: crumb labels for the hidden instances are messy (first crumb labelled "Lyft" but links `/lyft` in most case-study variants). The case-study variants are applied per page via instance variant; `/foid` uses `QBqUecQqv` and `/prism` uses `JSRP5yHo8` — **these variant ids no longer exist** (stale), so Framer falls back to primary `home`.

**Scroll-highlight behaviour (instance-level, on pages)**
- Home desktop instance (`nfdwgvLSV`, position relative, z-index 1, in Desktop stack top): `scrollVariantEffect` onScrollTarget, threshold 0, replay true → when section `work` (Pf_59S1Zo, elementId `work`) is reached → variant **works (mGNXBDs3H)**; reverts when scrolled back above.
- FX8: tablet: when `cards` (w2NJHIUj7) section reached → **tablet_works (hindKwZ0F)**.
- FX11 / FX22: case-study pages: section `vMWOIw46y` → works / tablet_works.
- Home also has a second instance (`HV_rUryEZ`) **position: fixed; top 40px; right 20px; z-index 4**, variant `phone_close_home` (HOiG_XkPj), hidden on desktop and shown on Phone — the mobile hamburger nav. /about likewise has a phone instance.
- Implementation in code: sticky/fixed pill; IntersectionObserver on `#work` toggles "Works" active; click sets active immediately; smooth-scroll on link (`smoothScroll: true` in button).

#### 1.2 `button` (id `l2MbtCig4`) — nav pill button, ACTIVE (inside nav_3 only)
Props: `name` (string, default "Section") → label text; `Click` (event) → fires on tap (nav_3 uses it to set its own variant); `Link` (link) → href, `smoothScroll: true`, same tab.

Primary `primary` (d2V6biCMG): horizontal flex center, `gap:10px`, `padding:8px 18px`, `border-radius:20px`, `border:1px solid #E1ECF4`, background Light blue `#F7FCFF`. Text: Bricolage Grotesque 400, 1rem, line-height 1.4em, color Dark blue-gray `#22262F`. Hidden children: Basicons icon "Previous Arrow Back" 24×24 (color Light blue), custom `hamburger` icon 24×17, custom `cross` icon 17×17. Transition FX10.

| Variant | id | Differences |
|---|---|---|
| primary (hover gesture) | VbzPyCMqZ | border `1px solid rgba(225,236,244,.1)`; bg Dark blue `#1C6BA0`; text Light blue; icon color Blue-gray |
| selected | P9wqn2gkG | border `1px solid rgba(28,107,160,.1)`; bg Black `#12121A`; text Light blue |
| primary (pressed gesture) | Cc0h_4h8y | border `rgba(28,107,160,.1)`; bg Black; text Light blue; padding `9px 21px` (grows) |
| tablet | tYIHHlfMi | padding `8px 12px`; text 0.8rem, color Black |
| tablet_selected | dJU833yK6 | bg Black; no border; padding `8px 12px`; text 0.8rem Light blue |
| phone | gDjltozQc | padding `8px 12px`; text hidden; `hamburger` icon visible (24×17) |
| phone_exit | MPy10YAsG | padding `8px 16px`; text hidden; `cross` icon visible (17×17) |

#### 1.3 `nav_compressed` (id `Vpg7GqFVG`) — UNUSED alternative nav (sliding highlight)
No props, no instances on pages. Root `home`: horizontal, center, `gap:60px`, `padding:20px`, `height:30px`, `radius:10px`, bg Light blue, overflow clip. 4 `section` frames (vertical stack) with Poppins 300 1rem/1.4em text Dark grey "Home", "About" (link /about), "Work", "Sandbox"; each onTap → set variant. Absolute `highlight` pill: 78×30, `radius:10px`, bg Blue-gray, vertically centered, z-index 0 (moves between items).
Variants: home (Ga4JhXXK5), about (a89rvgW4L, height 40), work (Wmp5hJxI4, highlight right 129px), sandbox (hCdmnTvSw, highlight width 98 right 5px), tablet_home/about/work/sandbox (gap 40; work highlight right 109px). Transition FX10 animates the highlight sliding. Useful as reference only.

#### 1.4 `Menu` (id `wYCjbzvIv`) — LEGACY/UNUSED (older glass nav)
No instances on pages. Root: horizontal, `gap:70px`, `padding:12px 30px`, `radius:200px`, `border:2px solid #E1ECF4`, bg `rgba(242,248,252,.84)`. Absolute `background` highlight (height 43px, radius 22px, bg Light blue, border 1px rgba(255,255,255,.25), shadow FX73, opacity 0) slides under the active item. Items are sub-components `About`, `Project` ("Works"), `Resume`, `LinkedIn`, `Email` (gap 69px); Logo vector 22×35. Variants: Variant 1–6 (highlight width 90/93/97/100/79px), Tablet, Tablet_A/P/R/L/E (padding 10/24, highlight height 39), Mobile open/closed + Mobile_A/P/R/L/E (width 300px, vertical, radius 35px, cross/menu icon 44×44, links stack gap 35px, highlight 286×41 positioned by `bottom`).

#### 1.5 Menu-item sub-components `About` (qJP5YHKqD), `Project` (SlON9DF6w), `Resume` (i2WdGmRSr), `LinkedIn` (MaehCCrga), `Email` (YX8K7U4W1) — LEGACY (only inside Menu)
Each: single text in Bricolage Grotesque 500, color Grey; hover gesture → text Black. Prop: one event handler (Click / "active section"). Transition FX10.

#### 1.6 `Navigation 3` (Pu5CXSiYV), `Trigger` (Ry7XBXtjk) — LEGACY Framer template, UNUSED
`Navigation 3`: white 1200×64 `<nav>` with Framer logo + Inter links "Features/Discover/Gallery/Templates/Updates", Phone/Phone Open variants with animated burger (lines rotate ±45deg). `Trigger`: Inter dropdown trigger with Caret sub-component (Closed/Open). Do not rebuild.

---

### 2. Case-study side nav

#### 2.1 `menu item` (id `fiQ4yH29K`) — OWNS variants `ieApPYYxk` (active) and `B4nY7ibs9` (passive)
Used 3–7× per case-study page (/transit 7, /transit_s 3, /pinch 7, /lyft 7, /lyft_s 3, /foid 7, /prism 7, /about 3, /sandbox 4) as the sticky left table-of-contents.

Props: `Link` (link → href, same tab, smoothScroll true — section anchors); `menu item` (string, "Menu Item") → label; `Color` (color, default Dark blue-gray `#22262F`) → passive text color; `Icon hover` (vector-set item from tn7AHMErv, unused by layout); `color hover` (default darker grey `#6C758C`); `icon active` (vector-set item, unused); `color active` (default darker grey).

Primary `passive` (**B4nY7ibs9**): horizontal flex center, `gap:5px`, no padding, overflow clip, width hug. Children: hidden Icon (custom set, 24×17), text in **Body** preset with color = `Color` prop, link style sYLX8smPQ. Transition FX78 (spring 0.4s, bounce 0).
| Variant | id | Differences |
|---|---|---|
| passive (hover) | rX5287VCG | `small arrow` icon becomes visible (24×17, Dark grey stroke); text color = `color hover` |
| **active** | **ieApPYYxk** | `small arrow` icon visible; text color = `color active` |
| passive_light | EVjN3GUwl | text color Light blue (for dark backgrounds) |

Scroll behaviour: each instance carries a `scrollVariantEffect` (onScrollTarget, threshold 0, replay true) listing sections: its own section → `ieApPYYxk` (active); the next section (and often the page's final section `qLy5YNOBy`) → `B4nY7ibs9` (passive). The result is a scroll-spy: exactly the item whose section is currently in view shows the arrow and the active color; when the next section enters, it returns to passive. Rebuild with IntersectionObserver (one active id at a time) and a 0.4s no-bounce spring/ease on icon reveal (icon pops in from width 0 because the row is overflow-clipped).

---

### 3. Cards

#### 3.1 `card_2` (id `vIa9cZMdZ`) — HOME PROJECT CARD, ACTIVE
5 instances on Home (`work` → `cards` row): Transit (/transit, "Product design" + "Experience design"), Lyft (/lyft, "Product design" + "Brand guidelines"), 2 Lyft placeholders (button 2 hidden, no link), Pinch (/pinch, "Product design" + "Experience design"). Instances use width fill (1fr).

Props: `Fill` (color, default white — not bound in layout), `Link to case study page` (link, unbound), `Image` (image, default Lyft header.jpg) → image frame background; `Title` (string) → title; `button 1` / `button 2` (string) → tag labels; `button 1 visible` / `button 2 visible` (bool, default true) → tag visibility (bound only in hover state); `Link` (link) → root href (same tab, no smooth scroll); `caption` (string, "test", unbound — caption text is hard-coded).

Primary `Variant 1` (FDVYA_WDK) layout:
- Root: vertical flex, `gap:10px`, `padding:10px 10px 20px 10px`, `border-radius:20px`, background `rgba(225,237,245,.5)`, width 494 (fill in use), overflow visible, transition FX80 (tween 0.4s `cubic-bezier(.63,0,.38,1)`).
- `image 1`: width fill, height = fit-image (natural aspect, 1302×976 sources), `radius:14px`, background-image = `Image` prop (cover), vertical flex `space-between`, gap 10.
  - `text_2` (tags row, top of image): horizontal, `gap:8px`, `padding:10px`, **opacity 0**, transition FX81 (0.8s). Two tag pills: `padding:3px 10px`, `radius:20px`, bg Blue-gray, text Body Small in darker grey.
  - caption overlay (bottom of image): `padding:30px 15px 10px`, `radius:14px`, bg `linear-gradient(180deg, rgba(255,255,255,0) 0%, #12121A 100%)`, **opacity 0**, text "Understand what is shared, & take control over privacy settings" Body, Blue-gray. Transition FX81.
  - hidden Video code component (474×300).
- `text_2` (below image): vertical, `padding:0 5px`; title in **Heading 6b** with color Black (overrides preset Light blue).

Hover gesture (z3sTNWEuy):
- image frame transition FX79.
- tags row → `opacity:1` (fades in, tween 0.4s `(.44,0,.56,1)`); each tag → bg Dark blue `#1C6BA0`, text Blue-gray; visibility bound to `button 1 visible` / `button 2 visible`.
- caption overlay → `opacity:1`, bg `linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(18,18,26,.75) 100%)`, `padding-top:60px`, but `visible:false` — i.e. the caption is effectively never shown (designer left it disabled). Rebuild: only the tags fade in on hover.
- Custom cursor over the cards area = `case study` pill (see 5.1).

#### 3.2 `card` (id `NxknjVt1D`) — OLDER PROJECT CARD (only an off-canvas instance on Home; not in the live layout)
Props: `button` (string, "Product design") → tag 1; `Title`; `Description`; `Image` (default lyft front page.png); `Link`; `Button Visibility` (bool) → tag 2 visible; `button 2` (string "text"); `text colour` (color, default Grey) → description color; `title colour` (color, default Black) → title color; `Video` / `video_2` (control refs → Video srcType, default "Upload"); `vid` (file, default transit demo.mp4 → Video srcFile).

Primary `Picture` (xK8sKkEhK): vertical, `gap:10px`, `padding:10px 10px 20px`, `radius:20px`, bg `rgba(225,237,245,.5)`, width 494, transition FX79. Image frame 300px tall, fill width, `radius:14px`, bg = Image prop. Tags row: `padding:0 10px`, gap 10, pills `padding:5px 15px; radius:20px; bg Dark blue;` text Heading 5 in Light blue. Text block `padding:0 15px`: title Heading 6b (color prop) → 15px spacer → description Body (color prop).
| Variant | id | Differences |
|---|---|---|
| Picture (hover) | CcBvFOM1c | root bg Dark blue-gray `#22262F`; text color in image Light blue |
| Video | SmOgGD_S5 | image fill removed; Video component (fill 100%) visible |
| Video (hover) | LhmjSBNwW | as Video + bg Dark blue-gray, link smoothScroll |
Instance on Home carries custom cursor `case study`.

#### 3.3 `Experience` (id `N2p_KTqQh`) — experience row, ACTIVE (Home ×5)
Props: `Logo` (image, default adobe logo.png) → 39×39 logo; `Company` (string "Adobe ") → line 1; `Position` (string) → line 2; `Second position` (bool, false) → shows line 3; `Second position Text` (string) → line 3; `Color text` (color, default Black) → text color in `phone` variant only.
Primary `Current` (izwZRP4ms): horizontal, align start, `gap:10px`, `padding:3px 15px 3px 5px`, `radius:30px`, overflow clip, transition FX10. Logo frame 39×39, `radius:10px`, image fill. Text column (vertical, centered, height fill): Company — Poppins 500 1rem, letter-spacing -0.02em, Black; Position — Poppins 400 0.8rem / 1.4em, Black; second line same as Position.
| Variant | id | Differences |
|---|---|---|
| Past | M3rfl_TjL | all three texts Grey `#8D99B3` |
| phone | iv2w5RorX | Company 0.8rem, Position/second 0.7rem; colors = `Color text` prop |
Home data: Adobe – Student Ambassador (Current), Sheridan College – Tutor & Academic Integrity (Current), Hackville – President (Current), FOID – Web design (Past), Founded in Canada – Product Design (Past).

#### 3.4 `Title Project` (id `ISHSGCNXF`) — UNUSED
Props: `Title` (string, "Rethinking Transit Accessibility for Older Adults") → h4; `Short description` (richtext, unbound in layout). Layout: horizontal, width 234px, gap 10; text Poppins 400 1.6rem, Light blue, h4. Variants: Variant 1 (LrUiOYhum), Variant 2 (uTi3p1m_1, identical). No instances on pages.

#### 3.5 `Thumbnail` (ZcKpCOohf) and `Thumbnail 2` (a61t1e7Jo) — LEGACY (/old-home only), duplicates
Props: `Title`, `Image`, `Prompt` (string), `Click` (event → open overlay). Layout: white 399px vertical card; square image area 500px tall `padding:40px` with square image (aspect 1); caption row (Roboto 14px, `padding:0 10px 10px`, mask `linear-gradient(90deg,#000 87.55%,transparent 100%)`) at opacity 0. Hover gesture → caption opacity 1. Phone variant: image padding 20px, caption always visible. Transition FX3. Thumbnail 2 is an exact duplicate.

---

### 4. Buttons

#### 4.1 `back button` (id `fAOX44iXE`) — ACTIVE (/about, /sandbox; instances use `blue`)
Prop: `Link` (link) → root href. Primary `black` (hRnvaveM1): horizontal center, `gap:10px`, `padding:5px 10px`, `radius:20px`, bg Black, overflow clip; custom icon `back button` 24×17 (Light blue stroke); hidden text "Back". Transition FX10.
| Variant | id | Differences |
|---|---|---|
| grey | tN0tR3q8T | bg Grey |
| blue | qxSfofykU | bg Blue-gray; icon `back button_black`; text Black |
| black (hover) | T2akNvUNz | "Back" text appears |
| grey (hover) | HgJqigH8C | bg Grey; "Back" text appears |
| blue (hover) | J3meSEBNv | bg Blue-gray, icon black, "Back" text (Black) appears |
Hover = pill expands to show the "Back" label (spring 0.4s bounce .2). Text uses default font (not specified → inherits).

#### 4.2 `next button` (id `Vbsfqrowc`) — "Next Case Study" pill (not placed on any page as instance in current tree; likely used in CMS/case pages or planned)
No props (no link prop — link must be on wrapper). Primary `grey blue` (vWLQ4JEDT): horizontal center, `gap:5px`, `padding:5px 10px`, `radius:20px`, bg Blue-gray; text "Next Case Study" Body Small in Black; icon `next arrow` 27×20 (black stroke). Transition FX10.
| Variant | id | Differences |
|---|---|---|
| grey blue (hover) | vlYLOtU9N | gap 5 → 15px (arrow slides right) |
| black | GXFt5M7G0 | bg Dark blue-gray `#22262F`; text Light blue; icon `next arrow_blue` (Light blue stroke) |
| black (hover) | JVnrMIle_ | as black + gap 15px |

#### 4.3 `button_styled` (rNARWfctb), `button_r` (yg9jhYoyQ), `button_cs` (EwcDzqO6Y), `button_r` (q452onoki) — UNUSED neumorphic CTA set
"Case Study" / "Reflection" pills. Shared look: Light blue bg, `border:1px solid rgba(255,255,255,.25)`, shadow FX73, `radius:22px` (styled/r: absolute bg 122×43 inside 128×50) or `radius:40px; padding:10px 20px` (cs/r2). Text Bricolage Grotesque 500, Grey. Hover → text Black. Pressed → bg Dark blue, text Light blue. Transition FX10. No instances.

#### 4.4 `Load More` (XimbnUjNr) — LEGACY (/old-home)
Prop `Click` (event). `<button>` 120px tall, full width, bg Light blue, `border-top:1px solid Grid BG`, text "Show more" Roboto 14px. Variants: Loading (text hidden, 20×20 spinner visible: conic gradient `rgba(0,0,0,.6)→rgba(0,0,0,.1) 342deg` masked by Spinner Mask.svg, loop rotate 360), Hidden (display none), Default hover (text color `$47639b34`). Transition FX77 (instant).

#### 4.5 `Button Remix` (ymN2_SiDA) — LEGACY (/old-home)
Prop `Link`. Black 36px pill, `radius:10px`, `padding:0 10px`, gap 5, shadow FX76, Phosphor icon 20×20; hover reveals hidden "Remix" text. Framer-template leftover.

---

### 5. Custom cursors & decoration

#### 5.1 `case study` (id `zP_I50P5q`) — CUSTOM CURSOR over project cards
No props. Primary `case study` (vuxNFOdcg): horizontal, align center, `gap:10px`, `padding:8px 18px`, `radius:20px`, bg Light blue, overflow clip; custom `arrow` icon 21×24 (filled Dark blue blob arrow); text "View Case Study" Body preset in Dark blue `#1C6BA0`. Transition FX10.
Variant `cursor` (nvrACbWrM): no fill, text hidden (arrow only).
Usage: `customCursor = {component: case study, variant: vuxNFOdcg, follow: false}` on `project_2` frames (Home work section and case-study "next project" blocks on /transit, /lyft, /prism…) and on the `card` instance. I.e. hovering a project shows the pill "➤ View Case Study" as the cursor. `follow:false` = cursor is positioned at the pointer (no lagging follow animation). On /prism the page-level cursor references `zP_I50P5q` variant `i_CYhJ0i7` (stale id → falls back to primary pill).

#### 5.2 `arrow` (id `gL1kAKQMS`) — DEFAULT CUSTOM CURSOR
No props, single variant (tzTvPxDd1): horizontal center, `padding:2px`, `radius:20px`, overflow clip; custom `arrow` icon 25×28 (aspect 0.91). Applied as `customCursor` on every breakpoint root frame of Home, /transit, /lyft, /about, /sandbox, etc. (`variant: i_CYhJ0i7` — stale id, renders primary). Rebuild: hide native cursor (`cursor:none` on body, except text inputs) and render arrow.svg at pointer (hotspot top-left), swapping to the "View Case Study" pill over project cards.

#### 5.3 `LinkedIn` (id `bwL12OG9e`) — DUPLICATE of `arrow`, UNUSED
Identical layout (arrow icon 25×28). Misnamed duplicate.

#### 5.4 `trail` (id `ySCfhrGfh`) — decorative sparkle text, effectively UNUSED
41×14 frame, `padding:2px`, `radius:20px`; text "✻・✦٭" Poppins 500 0.7rem, letter-spacing -0.02em, line-height 1.4em, Grey. One instance sits off-canvas on Home (top -466px) next to the cursor components — not referenced by any cursor or effect. Probably intended as a cursor trail; optional.

---

### 6. Footers

#### 6.1 `Footer` (id `JabVPpd2s`) — ACTIVE footer
No props. Used on all live pages (light mode on most; /foid uses dark mode).
Primary `dark mode` (HiH9N8zQJ): horizontal, align start, center, `gap:40px`, `padding:36px 20px`, `radius:20px`, bg `rgb(34,38,47)` (Dark blue-gray), width 794 (fill in use), overflow hidden, transition FX10.
- Left column (vertical, gap 10, width fill, max-width 100%):
  - Block (vertical, gap 10): logo icon `white logo` height 31px (custom set) → heading "Let's make this a smooth interaction…" Bricolage Grotesque 400, 3.5rem, letter-spacing -0.06em, line-height 0.8em, Dark blue (h4) → paragraph "I'm always open to conversations! whether it's about design, random ideas, or something in between." Body, Blue-gray.
  - Spacer 40px.
  - Links row: horizontal, `gap:39px`, justify end, width fill. Four links, each horizontal gap 10: text Body Blue-gray + custom `arrow` icon 20px tall:
    - "celineheidiehermanto@gmail.com" → href `celineheidiehermanto@gmail.com` (**bug: missing `mailto:`**), new tab
    - "LinkedIn" → https://www.linkedin.com/in/celineheidie (new tab)
    - "Resume" → https://drive.google.com/file/d/1nIDzuQMinnpeBk5FPaoXx8p_sTzZtGlN/view?usp=sharing (new tab)
    - "Devpost" → https://devpost.com/celinedian35?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav (new tab)
| Variant | id | Differences |
|---|---|---|
| light mode | ojD3qzKeH | bg `linear-gradient(180deg, #F7FCFF 0%, #E1ECF4 100%)`; logo icon `logo` (black); paragraph + all link texts Dark grey `#848B9A` (heading stays Dark blue) |
| dark mode_phone | FkqnPxltf | links row → vertical, `gap:20px`, align end |
| light mode_phone | vDwdzi3iw | light mode + vertical links |
No hover states on links other than the global link style (sYLX8smPQ: hover → Light blue).

#### 6.2 `Footer` (id `hkKHNlAt6`) — LEGACY footer (/old-home)
`<footer>` max-width 1600, bg Light blue, padding `80px 40px 40px`, gap 40: `Profile` chip, 14px blurb "Let's keep in touch!…", Phosphor icon row (LinkedinLogo, InstagramLogo, Envelope; 20px, Grey, opacity 0.8, hover FX75), "Thanks for tuning in -" (Public Sans 14px, Grey) + signature SVG (Vector 5 stroke, `#8D99B3`, 16×27, opacity .6). Phone variant: padding `80px 10px 20px 20px`.

---

### 7. Overlays / profile (legacy /old-home template)

#### 7.1 `Overlay / About` (id `XfIlWUol3`) — LEGACY modal
Props: `Click` (event → close), `Title`, `Image`, `Prompt`, `Tool` (strings, unused in layout), `About` (richtext, bio + awards list). Layout: 3-column grid (gap 1px, max-height 100vh, overflow auto). `Window` spans 2 columns: white, min-height 100vh; top `Navigation` bar (`padding:20px 40px`, bottom border Grid BG) with "Close" text (Roboto 14px) whose tap fires `Click`; `Content` (`padding:40px 40px 80px`, gap 40): `Profile` chip, rich text (max-width 600, uses Heading/Body presets), social Phosphor icons (LinkedinLogo, InstagramLogo, Envelope; opacity .4 → hover 1 via FX75). Third column = `Overlay` scrim: sticky top 0, height 100vh, `backdrop-filter: blur(8px)`, fill `$3380f2c5` (orphan token), tap → Click (close). Phone: 1 column, scrim hidden, nav padding 10, content padding `40px 10px 80px`. Transition FX3. Opened from /old-home via an overlay interaction on a thumbnail/profile.

#### 7.2 `Overlay / Work` (id `FvX0j7jpG`) — LEGACY modal
Props: `Click` (close), `Title` (h1), `Image` (800px square), `Prompt` (description), `Tool`. Grid 3 columns: column 1 = blurred sticky scrim (tap closes), columns 2–3 = white `Window` with Close bar, image (`padding:40px 10px`), details table rows "Resolution 2900 x 2100px", "Tools", "Description" (Roboto, label 1fr / value 2fr, border-bottom Grid BG). Phone: single column, rows stacked. Two instances on /old-home (opened by Thumbnail Click).

#### 7.3 `Profile` (id `k_e4gB09d`) — LEGACY chip
Props: `Click` (event), `Border` (border, default `2px solid #fff`) → avatar border. Link `/old-home`. Horizontal, gap 10, height 40: avatar 40×40 `radius:20px` (Celine_cropped.png) + "Celine Heidie. H" Bricolage Grotesque 300, Black (h1). Hover: avatar shrinks to 38×38. Transition FX3.

---

### 8. Usage summary

| Component | Status | Where |
|---|---|---|
| nav_3 + button | ACTIVE | all live pages (+ fixed phone instance) |
| menu item | ACTIVE | case-study side nav on /transit, /transit_s, /pinch, /prism, /lyft, /lyft_s, /foid, /about, /sandbox |
| card_2 | ACTIVE | Home work grid (5) |
| Experience | ACTIVE | Home (5) |
| Footer (JabVPpd2s) | ACTIVE | all live pages |
| back button | ACTIVE | /about, /sandbox (variant blue) |
| arrow (cursor) | ACTIVE | page-level custom cursor |
| case study (cursor) | ACTIVE | cursor over project cards / next-project blocks |
| next button | defined, no page instance found | (likely planned) |
| card | off-canvas only (Home) | legacy |
| trail | off-canvas only (Home) | decorative leftover |
| nav_compressed, Title Project, LinkedIn (bwL12OG9e), button_styled, button_r ×2, button_cs | UNUSED | — |
| Menu (+ About/Project/Resume/LinkedIn/Email), Navigation 3, Trigger | LEGACY / UNUSED | — |
| Overlay / About, Overlay / Work, Thumbnail, Thumbnail 2, Load More, Button Remix, Profile, Footer (hkKHNlAt6) | LEGACY template | /old-home only (unlinked page) |

Third-party code components on pages: Video (lRDHiNWNVWmE0lqtoVHP — case studies, sandbox, inside card/card_2), SmoothTabs (w3ufd8rpFJmwvxpilELg — /transit, /lyft, /foid, /prism, /pinch), TypewriterEffect (Fd1tlH9QCoFeIFvxah71 — Home), Spotify (/about), Embed ×3 + YouTube (/sandbox), Phosphor (legacy), Caret (Trigger).

---

### 9. Icons

#### 9.1 Custom VectorSet `tn7AHMErv` ("Icon Set") — exported
All 25 exported via `api.tree.toSVG` to `assets/icons/` (byte-for-byte as returned; no failures). Hand-drawn stroke style; colors baked in (stroke uses `rgb(...)`, recolor via CSS by replacing stroke with `currentColor` if needed).

| Framer name | File | Notes / used by |
|---|---|---|
| talk | talk.svg | Black stroke (pages) |
| heart | heart.svg | Black stroke |
| mouse | mouse.svg | Black stroke (pages) |
| logo (WWOFhC1zn) | logo.svg | "C" signature logo, black — Footer light mode, pages |
| white logo | white-logo.svg | Light blue — Footer dark mode |
| linkedin logo | linkedin-logo.svg | pages |
| mail | mail.svg | pages |
| resume | resume.svg | pages |
| instagram | instagram.svg | pages |
| arrow | arrow.svg | filled Dark blue cursor arrow — `arrow`, `case study`, `LinkedIn`, Footer link arrows (8 uses) |
| back button | back-button.svg | Light blue — back button black/grey |
| back button_black | back-button-black.svg | Black — back button blue |
| next arrow | next-arrow.svg | black — next button grey blue |
| next arrow_blue | next-arrow-blue.svg | Light blue (despite name) — next button black |
| hamburger | hamburger.svg | 2-line burger — `button` phone variant |
| cross | cross.svg | `button` phone_exit |
| avatar | avatar.svg | illustrated avatar (gradient) |
| avatar_cozy | avatar-cozy.svg | illustrated avatar (2 uses) |
| knowledge | knowledge.svg | Blue-gray circle + Dark blue doodle |
| use case | use-case.svg | circle + heart doodle |
| pink circle | pink-circle.svg | circle + loop doodle |
| grey arrow | grey-arrow.svg | Dark grey stroke |
| small arrow | small-arrow.svg | Dark grey — `menu item` hover/active indicator |
| logo (bafbZhFbB) | logo-2.svg | Dark blue version of the logo |
| avatar_thin | avatar-thin.svg | thinner-stroke avatar, gradient to Dark grey |

A second VectorSet `neV5eoa95` ("Icon Set") is empty.

#### 9.2 External icon sets
- **Basicons** (set id `E1vFg1A6wcWAGuFi9Hz1`): "Previous Arrow Back" (9 — hidden icon in every nav `button`), "Link Anchor Chain 3" (3), "Arrow Chevron Down" (1), "Next Arrow Forward" (1), "Link" (1) — on pages.
- **Phosphor** (code component `tYScH7LTqUtz5KUaUAYP` and `codeFile/O9euDvL:Icon`, weight bold, 20px): LinkedinLogo, InstagramLogo, Envelope — only in legacy Overlay / About, Footer (hkKHNlAt6), Button Remix.
- No Lucide/Material icons found in components.

---

### 10. Problems / quirks found
- Custom cursor and some nav instances reference non-existent variant ids (`i_CYhJ0i7` for cursors; `QBqUecQqv` on /foid and `JSRP5yHo8` on /prism for nav_3) → Framer falls back to primary variant.
- Footer email link lacks `mailto:`.
- card_2 caption overlay is never visible (opacity 0 at rest, `visible:false` on hover); `Fill`, `Link to case study page`, `caption` props are unbound.
- nav_3 variant name typo `trablet_home`; duplicate variant name `Pinch` (two different variants); hidden crumb button labels don't match links.
- Duplicate components: Thumbnail/Thumbnail 2, button_r ×2, arrow/LinkedIn (bwL12OG9e), two Footers.
- Several legacy components use orphan color tokens not defined in this project.

---

# Part C: Pages, section by section

---

## Home — `/`

- **Framer page name:** Home (page id `Ny7oKUmht`)
- **Status:** published (not a draft)
- **Breakpoints:** Desktop (primary) 1200–1439.98px, root width 1200px · Tablet 810–1199.98px (810px) · Phone ≤809.98px (390px) · Monitor ≥1440px (1440px)
- **Page background:** `Light blue` #F7FCFF (root frame fill)
- **Root frame ("Desktop"):** flex column, `align-items:center`, `padding: 20px 0 20px 0`, `overflow: visible`, height auto. Rendered height ≈1914px (Desktop), 2470px (Tablet), 2062px (Monitor).
- **Page-level effects**
  - **Page transition (pageEffects, Desktop only):** all routes, *enter* from `opacity:0` (x 0, y 0, scale 1, rotate 0) → visible, tween 0.2s, ease `cubic-bezier(0.27,0,0.51,1)`, delay 0. Removed (`undefined`) on Tablet, Phone and Monitor.
  - **Root `transition`:** spring stiffness 500, damping 60, mass 1 (default variant/layout transition of the page frame).
  - **Custom cursor:** the whole page uses the `arrow` component (Framer component id `gL1kAKQMS`, variant id `i_CYhJ0i7` — variant id not listed among arrow's current variants, so treat as its default "Variant 1"; unverified), `follow: false` (cursor replaced in place, not trailing).
- **Site metadata (project-wide, for reference):** title "Celine Hermanto's Portfolio"; description "Hi! I’m a designer based in Toronto, Ontario. Explore my work and the things I create just for fun!"; social image `https://framerusercontent.com/images/XW6ou7yhLSOYHUZ0djzZRZbQ9II.png` (social preview.png, 2400×1260); favicon light `https://framerusercontent.com/images/nFqjJq15zYcnYoDOsi4FqLZReIY.png` (light mode chrome.png 96×96), favicon dark `https://framerusercontent.com/images/RMWbn4qkAYjoBbQmzJJLMZcLsvE.png` (dark mode chrome.png), apple touch icon `https://framerusercontent.com/images/YOhRS4v8nTaxvKt4yIyeo86U.png` (270×270). Reduced-motion respected (`reducedMotion: true`).

Icons below come from the project's custom vector **Icon Set `tn7AHMErv`** (must be exported from Framer as SVG; no CDN URL).

---

### 1. Top navigation — `nav_3` component instance

- Size hugs content (≈372×48 on Desktop), `z-index: 1`, placed first in the root column (centered horizontally).
- Variant: none set on Desktop → component default variant (`home`, id `jHCEdbPTz`).
- **scrollVariantEffect (active-nav highlighting):** trigger `onScrollTarget`, threshold 0, replay true: while section **`work`** (node `Pf_59S1Zo`, the right column of the Intro section, `#work`) is in view, the nav switches to variant **`works`** (`mGNXBDs3H`); otherwise it stays on `home`.
- `nav_3` variants available (for reference): home, about, works, sandbox, trablet_home, tablet_about, tablet_works, tablet_sandbox, phone_close_home, phone_open_home, plus case-study variants (Lyft, lyft summary, Transit, Transit Summary, Pinch, tablet_*). Nav internals are documented with the component, not here.

### 2. Hero — frame `header`

- Outer frame: width `1fr` (fills 1200px), flex column, `align-items:center`, `gap:20px`, `padding: 20px 60px 0 60px`, `border-radius:20px`, `overflow:clip`, `z-index:0`.
- **Appear effect (FX5):** on mount: `opacity 0 → 1`, `y 10px → 0`, spring (duration 1s, bounce 0.2), delay 0. Exit mirrors it (opacity 0, y 10, same spring).

#### 2.1 Gradient card (unnamed frame)
- width `1fr` (1080px), flex column, `align-items:center`, `gap:5px`, `padding: 60px 80px 100px 80px`, `border-radius:20px`, `overflow:clip`.
- **Background:** `linear-gradient(161deg, rgba(225,237,245,0.5) 19%, rgb(245,252,255) 46.966%, rgba(247,252,255,1) 64%)`.

##### 2.1.a Avatar row (frame, 920×178)
- flex **row**, `align-items:flex-end`, `justify-content:center`, width `1fr`, `overflow:clip`.
- **`icon` frame:** width `19%`, flex row, `align-items:center`, `overflow:visible`. Contains Icon **`avatar_cozy`** (set tn7AHMErv), width 100%, aspect-ratio 0.99 (renders ≈174×178).
- **Logo slot frame:** width `24px`, height fills row (`1fr`), `overflow:clip`, relative. Contains Icon **`logo`** (layer named "linkedin logo"), `position:absolute; bottom:8px;` horizontally centered at 45.83% (center anchor), height 32px, width auto (≈21×32).

##### 2.1.b Text block (frame, 920×171)
- flex column, `align-items:flex-start`, `justify-content:center`, `gap:10px`, width `1fr`, `overflow:clip`.
- **Name row:** flex row, `align-items:center`, `justify-content:center`, `gap:10px`, width `1fr`.
  - Text **"Celine Hermanto"** — `<p>`, Poppins 400, 1.2rem, line-height 1.4em, color `darker grey` #6C758C.
  - *(hidden)* `TypewriterEffect` code component (see Hidden layers).
  - Icon **`arrow`** (layer "linkedin logo"), height 25px, width auto (≈23×25).
  - Text **"Product Design"** — `<p>`, Poppins 400, 1.2rem, lh 1.4em, `darker grey` #6C758C.
- **Headline** — `<h2>`, text style **Heading 2**, `text-align:center`, width 100%:
  "Bringing an artist's eye into tech
  and stripping away the digital clutter"
  (there is a hard line break after "tech " in the source text).

### 3. Intro section — frame `Intro` (`id="home"`, scroll target)

- width `1fr`, flex **row**, `align-items:flex-start`, `padding: 10px 60px 0 60px`, `overflow:clip`, height auto. HTML id `home`.

#### 3.1 Left sticky column — frame `nav`
- width `23%` (≈248px), height `98vh`, flex column, `align-items:flex-start`, `justify-content:space-between`, `gap:20px`, `padding: 20px 0 39px 0`, `border-radius:20px`, `overflow:visible`.
- `position: sticky; top: 10px; z-index: 2`.
- Appear effect FX5 (on mount, opacity 0→1, y 10→0, spring 1s bounce 0.2).

##### 3.1.a Inner column (frame) — flex column, `gap:10px`, `align-items:flex-start`, width `1fr`.

**`buttons` pill (social links)**
- hug width, flex row, `align-items:center`, `gap:20px`, `padding: 5px 10px`, `border-radius:30px`, background `Blue-gray` #E1ECF4, `opacity: 0.8`.
- Three link buttons (each a hugging flex frame, centered):
  1. **LinkedIn** → `https://www.linkedin.com/in/celineheidie` (new tab). Icon `linkedin logo` 30×34 (aspect 0.89). Hover (FX6): `scale 1.1, rotate 8deg`, tween 0.3s ease `[0.44,0,0.56,1]`.
  2. **Email** → `mailto:celineheidiehermanto@gmail.com` (new tab). Icon `mail` 31×28 (aspect 1.14). Hover (FX7): `scale 1.1, rotate -8deg`, tween 0.3s ease `[0.44,0,0.56,1]`.
  3. **Resume** → `https://drive.google.com/file/d/1lekyWWtnZK3DHHFAdaSaPnre5gyqX09i/view?usp=sharing` (new tab). Icon `resume` 27×31 (aspect 0.86). Hover FX6 (scale 1.1, rotate 8deg).
  4. *(hidden)* Instagram button (see Hidden layers).

**`tagline_main` (experience list)**
- width `1fr`, flex column, `align-items:flex-start`, `justify-content:center`, `gap:8px`, `padding: 30px 15px 0 0`, `overflow:clip`.
- Children in order:
  1. Text **"CURRENTLY "** — `<p>`, style **Body Small**, default color.
  2. `Experience` instance (default variant `Current`): Company **"Adobe "**, Position **"Student Ambassador"**, Second position = false (text "text" unused), Color text `Black`. Logo: not set (component default image — unverified what it shows).
  3. `Experience` (Current): Logo `https://framerusercontent.com/images/e6CSEQXMbe5rbbB2fHVeE1ethMc.jpeg` (sheridan.jpeg), Company **"Sheridan College"**, Position **"Tutor & Academic Integrity"**, second position off, color `Black`.
  4. `Experience` (Current): Logo `https://framerusercontent.com/images/SOLp7kZOdnYss5ZD0tdwhPUQ.png` (Hackville_Logo_IxD.png), Company **"Hackville"**, Position **"President"**, second off, color `Black`.
  5. Text **" "** (spacer line) — Body Small, color `Grey` #8D99B3.
  6. Text **"PREVIOUSLY "** — Body Small.
  7. `Experience` variant **`Past`** (`M3rfl_TjL`): Logo `https://framerusercontent.com/images/IxDZRVJZXtV4Y8FS4IKbk4xpg.svg` (Foid+Logo.svg), Company **"FOID"**, Position **"Web design"**, second off, color `Black`.
  8. `Experience` variant **`Past`**: Logo `https://framerusercontent.com/images/h6J0rFK6RpbCecHn2EjpcY24.png` (Fic.png), Company **"Founded in Canada"**, Position **"Product Design"**, second off, color `Black`.
- Each Experience instance: width `1fr`, height auto (≈233×45).
- `Experience` controls: Logo (image), Company (string), Position (string), Second position (boolean), Second position Text (string), Color text (color). Variants: Current, Past, phone.

#### 3.2 Right column — frame `work` (`id="work"`, scroll target; drives nav highlight)
- width `2fr` (≈832px), flex column, `align-items:center`, `justify-content:center`, `overflow:clip`, `z-index:2`.

**Card row 1 — frame `cards`** (`id="work"` duplicate id, scroll target, `scroll-margin-top:30px`)
- width `1fr`, flex row, `align-items:flex-start`, `justify-content:center`, `gap:10px`, `padding: 20px 0 10px 0`, `overflow:visible`.
- `card_2` instance (width 1fr, ≈411×391):
  - Image: `https://framerusercontent.com/images/L2PEPlqSn52of7CGGQ38vvQWVJw.jpg` (pinch_front.jpg)
  - Title: **"Pinch, an effortles way to keep over-consumption at bay"** (sic — "effortles" typo in source)
  - button 1: "Product design" (visible) · button 2: "Experience design" (visible)
  - Link: `/pinch`
- *(hidden)* frame `project_2` (see Hidden layers).
- `card_2` instance:
  - Image: `https://framerusercontent.com/images/Wq5ofg70v6is75DL8cIiumPIZDU.jpg` (transit_front.jpg)
  - Title: **"Adding simple mode for Transit users to improve accessibility"**
  - button 1 "Product design", button 2 "Experience design" (both visible) · Link `/transit`

**Card row 2 — frame `cards`** (same settings as row 1 but `justify-content` default/start)
- `card_2`: Image `https://framerusercontent.com/images/GUQCDJkD0OkYS4q90GlCYS6omw.jpg` (Lyft+header.jpg); Title **"Giving Lyft Users Control Through Transparent Data"**; button 1 "Product design", button 2 "Brand guidelines" (both visible); Link `/lyft`.
- `card_2` **placeholder** with `opacity: 0` (invisible but occupies space so the Lyft card stays half-width): same Lyft image/title, button 1 "Product design", button 2 "text" (button 2 hidden), no link.
- *(hidden)* extra `card_2` instance (Lyft duplicate, see Hidden layers).

`card_2` controls (for reference): Fill (color), Link to case study page (link), Image, Title, button 1, button 2, button 1 visible, button 2 visible, Link, caption.

**`Spacer`** frame — width `1fr`, height 100px, `overflow:hidden`.

**`Footer` instance** — width `1fr`, variant **`light mode`** (`ojD3qzKeH`) (≈832×340).

---

### Responsive changes

#### Tablet (810–1199.98px; root width 810px)
- Page transition (`pageEffects`) removed.
- `nav_3`: variant **`trablet_home`** (`uNVb7IZw6`, ≈284×44); scroll effect changes to: while **first `cards` row** (`w2NJHIUj7`) is in view → variant **`tablet_works`** (`hindKwZ0F`).
- `header`: padding `20px` all sides.
- Gradient card: padding `60px 60px 100px 60px` (≈770×496).
- Avatar row logo icon (`logo`, layer "linkedin logo"): 30×34, aspect 0.88, `position:absolute; bottom:-1px; right:-1px` (no horizontal centering).
- Name-row `arrow` icon: 30×34, aspect 0.88. Both name texts `text-align:center`.
- Headline: width `1fr`; text = "Bringing an artist's eye into tech  and stripping away the digital clutter" (two spaces after "tech", no line break).
- `Intro`: `justify-content:center` (≈810×1850).
- `nav` column: width ≈37.97% (≈262px); (absolute hints bottom 52px / center 47.78% are present but node is sticky — unverified effect).
- `buttons` pill: gap 10px; LinkedIn icon aspect 0.88.
- "CURRENTLY " text: text style **Body** (instead of Body Small).
- " " spacer text: hidden; color `Dark grey`, style Body, text "PREVIOUSLY".
- "PREVIOUSLY " text: style **Body**, color `Dark grey` #848B9A.
- Both `cards` rows: `flex-direction: column` (cards stack; ≈428px wide column).
- Row 2 opacity-0 placeholder card: hidden.
- `Footer`: variant **`light mode_phone`** (`vDwdzi3iw`) (≈428×493).

#### Phone (≤809.98px; root width 390px)
- Page transition removed.
- `nav_3`: `position: sticky; top: 20px; z-index: 2`; variant `trablet_home`; scroll effect same as Tablet (first `cards` row → `tablet_works`).
- `header`: padding 20px. Gradient card: padding `40px`.
- Avatar row: `justify-content:flex-start`. `icon` frame width 55%. Logo icon 30×34, aspect 0.88, absolute `bottom:-1px; right:-1px`.
- Name row: `gap:2px`, `justify-content:flex-start`. "Celine Hermanto" and "Product Design": font-size **0.8rem**, centered. Arrow icon 14×19 (aspect 0.76).
- Headline: `text-align:start` (left), width `1fr`, text "Bringing an artist's eye into tech and stripping away the digital clutter" (single line source, no break).
- `Intro`: `padding: 10px 20px 0 20px`, `flex-direction: column`, `justify-content:center`.
- `nav` column: `gap:0`, height auto, `padding: 20px 0 39px 20px`, `position: relative` (no longer sticky), `justify-content:center`, width `1fr`, `z-index:0`.
- `buttons` pill: gap 10px.
- "CURRENTLY " → style Body. " " spacer hidden. "PREVIOUSLY " → Body, `Dark grey`.
- All 5 `Experience` instances → variant **`phone`** (`iv2w5RorX`); the two Past ones (FOID, Founded in Canada) Color text → `Grey` #8D99B3.
- `work`: width `1fr`, `z-index:0`.
- First `cards` row: padding `0 0 10px 0`, column. Second `cards` row: column. Placeholder card hidden.
- `Footer`: variant `light mode_phone`.

#### Monitor (≥1440px; root width 1440px)
- Page transition removed.
- Gradient card (≈1320×561): background `linear-gradient(171deg, rgba(225,237,245,0.5) 0%, rgb(245,252,255) 46.966%, #F7FCFF 73%)`.
- Avatar row ≈1160×224. Logo slot frame width **36px**; `logo` icon height **50px**, center anchor X 44.83%.
- Name-row `arrow` icon height 28px.
- `nav` column width **20%** (≈264px).

---

### Hidden / unused layers
- `TypewriterEffect` code component (component `Fd1tlH9QCoFeIFvxah71`) inside the name row, hidden: words "Product Design", "UX Researcher", "Usability testing"; typing 100ms, deleting 60ms, pause 1000ms; cursor color `Dark blue`, cursor width 2, height 100; font Poppins 400 1.2rem, ls -0.01em, lh 1.4em; text color `darker grey`.
- Instagram button in `buttons` pill (hover rotate -8deg; link starts `https://www.instagram.com/celi…` — full URL unverified).
- `Name tag` frame in nav column: SVG hand-lettered "Celine" signature (73×25 vector paths, fill `Black`).
- Frame `project_2` in card row 1 (old project card with in-view appear spring bounce 0.4 and box-shadow FX70).
- Extra `card_2` (Lyft, button 2 hidden) in card row 2.
- Hidden frame in `Intro` containing text "I thrive on collaboration, continuous iteration, and pushing ideas beyond 'final_1.fig' to create meaningful solutions."
- Hidden `nav_3` instance (variant `phone_close_home`) at root bottom.
- Off-canvas ("OTHER") nodes on the page, not rendered in breakpoints: `arrow` instance (29×32), `hamburger` icon (109×62), `cross` icon (80×80), `case study` cursor instance (200×39), a `Footer` instance (794px), a `trail` instance (41×14), and a `card` instance (494×548, custom cursor = `case study` component variant "case study"; button "Product design"; title "Giving Lyft Users Control Through Transparent Data"; description "A centralized privacy experience, allowing users to see what data is collected, understand what is shared, and take control over their privacy settings without having to search across multiple areas."; text colour Grey, title colour Black).

---

## About — `/about`

- **Framer page name:** "Experiment 2" (page id `mwOU1_ii4`)
- **Status:** published (not a draft)
- **Breakpoints:** Desktop (primary) 1200–1439.98px (1200px) · Tablet 810–1199.98px (810px) · Phone ≤809.98px (390px) · Monitor ≥1440px (1440px)
- **Page background:** `Light blue` #F7FCFF
- **Root frame ("Desktop"):** flex column, `align-items:center`, `padding: 20px 0 10px 0`, `overflow: clip`, height auto.
- **Page-level effects**
  - No page transition (`pageEffects` not set).
  - Root `transition`: spring, duration 0.4s, bounce 0.2.
  - **Custom cursor:** `arrow` component (`gL1kAKQMS`, variant id `i_CYhJ0i7`, unverified → default), `follow:false` — same as Home.

Note: the outline for this page reports placeholder sizes (200×200), so pixel sizes below come from explicit width/height values only. Icons come from the custom vector **Icon Set `tn7AHMErv`** (export from Framer).

---

### 1. Top navigation — `nav_3` instance
- Hug size, variant **`about`** (`i4y7QdM9h`). No scroll-variant effect on Desktop.

### 2. Hero — frame `header`
- width `1fr`, flex column, `align-items:center`, `gap:20px`, `padding: 20px 60px 0 60px`, `border-radius:20px`, `overflow:clip`, `z-index:0`.
- **Appear effect:** on mount, `opacity 0→1`, `y 10px→0`, spring 1s bounce 0.2 (exit mirrors).

#### 2.1 Gradient card (unnamed frame)
- width `1fr`, flex column, `align-items:center`, `gap:5px`, `padding: 60px 80px 80px 80px`, `border-radius:20px`, `overflow:clip`.
- **Background:** `linear-gradient(180deg, #F7FCFF 0%, rgb(245,252,255) 46.966%, rgba(225,237,245,0.5) 100%)` (first stop = `Light blue` token).

##### 2.1.a `canvas` frame (`id="canvas"`, scroll target)
- width `1fr`, flex **row**, `align-items:flex-start`, `justify-content:center`, `gap:5px`, `overflow:visible`.
- Icon **`avatar`** — width 20%, height 228px.
- **`container`** (photo pill): width 50%, flex row, `align-items:center`, `justify-content:center`, `gap:10px`, `padding: 10px 7px`, `border-radius:100px`, background `Blue-gray` #E1ECF4, `overflow:visible`.
  - Three `picture` frames (image as background fill, height = image aspect ("fit-image"), `overflow:hidden`, flex column, `gap:10px`):
    1. `https://framerusercontent.com/images/5c2ELcm5m0n4OrQmt84QbjAE.jpeg` (toronto.jpeg) — width 31.288%, radius **85px**.
    2. `https://framerusercontent.com/images/YX5sIphqV2Z9YX0cyqlmZ4saI.jpeg` (DSC04466.jpeg) — width 31.135%, radius **100px**.
    3. `https://framerusercontent.com/images/0Bb4vkoJHv05SYdWq22LOntPg.jpeg` (hirono.jpeg) — width 31.288%, radius **85px**.
  - Each picture: **box-shadow** `0px 0.602px 0.602px -1.25px rgba(255,255,255,0.72), 0px 2.289px 2.289px -2.5px rgba(255,255,255,0.64), 0px 10px 10px -3.75px rgba(255,255,255,0.25)` (exact: `0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(255, 255, 255, 0.72), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(255, 255, 255, 0.64), 0px 10px 10px -3.75px rgba(255, 255, 255, 0.25)`).
  - **Hover:** `scale 1.05`, spring 0.4s bounce 0.2.

##### 2.1.b Empty frame — width `1fr`, flex column, `gap:10px`, no children.

##### 2.1.c `header` text frame (`id="about"`, scroll target)
- width `1fr`, flex column, `align-items:flex-start`, `overflow:clip`.
- **"Meet Celine, "** — `<h2>`, **Heading 2**.
- **"Toronto based designer and illustrator"** — `<h6>`, **Heading 6**.
- Spacer frame: width 1fr, height 20px.
- Paragraph — `<p>`, **Body**, `text-align:left`, width **60%**:
  "Currently in my third year of Interaction Design (IxD) at Sheridan College, I’m a naturally curious person who enjoys exploring creative hobbies. Growing up in Indonesia and adapting to new environments has shaped my belief that design should be straightforward, work across diverse contexts, and consider everyone."
- (All rich texts on this page use link style preset `sYLX8smPQ`; no inline links present.)

### 3. Main two-column section (unnamed frame)
- width `1fr`, flex **row**, `align-items:flex-start`, `justify-content:center`, `gap:10px`, `padding: 0 60px`, `overflow:clip`.

#### 3.1 Left sticky menu — frame `box`
- width `23%`, height `98vh`, flex column, `align-items:flex-start`, `justify-content:space-between`, `gap:20px`, `padding: 80px 0 39px 0`, `border-radius:20px`, `overflow:clip`, `position:sticky; top:10px; z-index:2`.
- Appear effect on mount (opacity 0→1, y 10→0, spring 1s bounce 0.2).
- **`upper`** — flex column, `gap:10px`, `justify-content:center`, width 1fr:
  - `back button` instance — variant **`blue`** (`qxSfofykU`), Link = `/`.
  - **`buttons`** — flex column, `gap:10px`, `align-items:flex-start`:
    1. `menu item` — text **"About me"**, link `/about`, initial variant `passive`; Color `darker grey` #6C758C, color hover `Black`, color active `Black`.
       Scroll effect: when node `tfJucH5tP` is in view → `active` (**target node no longer exists in the project** — so "About me" likely never activates via scroll; unverified), when `#value` in view → `passive`, when `#interest` in view → `passive`.
    2. `menu item` — **"Design values"**, link `/about#value`, colors as above. Scroll effect: `#value` (`value_large`) in view → `active`; `#interest` in view → `passive`.
    3. `menu item` — **"Interest"**, link `/about#interest`, colors as above. Scroll effect: `#interest` in view → `active`.
  - `menu item` component: variants passive / active / passive_light; controls Link, menu item (label), Color, Icon hover, color hover, icon active, color active.
- **`nav`** — empty flex column (`gap:10px`, centered).

#### 3.2 Right content card — frame `box`
- width `2fr`, flex column, `align-items:flex-start`, `justify-content:center`, `gap:80px`, `padding: 80px 30px 30px 30px`, `border-radius:20px`, `overflow:clip`, `z-index:2`, background `Light blue` #F7FCFF.
- **box-shadow:** `0px 0.5419685715969536px 0.32518114295817213px -1.0833333333333333px rgba(33, 43, 128, 0.16), 0px 2.0596799729191115px 1.2358079837514668px -2.1666666666666665px rgba(33, 43, 128, 0.15), 0px 9px 5.4px -3.25px rgba(33, 43, 128, 0.09)`.
- Appear effect on mount (opacity 0→1, y 10→0, spring 1s bounce 0.2).

##### 3.2.a `experience` (`id="experience"`, scroll target)
- flex column, `gap:10px`, width 1fr.
- Heading **"Experiences that shaped me, "** — `<h6>`, Heading 6.
- Row frame: flex **row**, `gap:10px`, `align-items:flex-start`, `justify-content:center`, width 1fr. Two columns `experience_1` and `experience_2`, each width 1fr, flex column, `gap:10px`, centered.
- **Experience entry pattern (`box`):** background `rgba(225,236,244,0.5)`, `padding:10px`, `border-radius:10px`, flex row, `align-items:center`, `justify-content:center`, width 1fr, `overflow:visible`.
  - Logo `image 1`: 50×50, aspect 1, `border-radius:10px`, `border: 1px solid #E1ECF4` (Blue-gray), image as cover fill.
  - `text_2`: flex column, `padding: 0 10px`, width 1fr, centered vertically. Company name `<p>` **Body Bold**. Then one or more `mini` rows: flex row, `justify-content:space-between`, `align-items:center`, `gap:10px`; role text (width 1fr) and date (hug) — both Poppins 400, **0.9rem**, lh 1.4em, color `rgb(86,95,115)`.
- Column `experience_1`:
  1. Logo `https://framerusercontent.com/images/2DvMRMPH7O5RhdGfeybcKbNb99g.png` (adobe+logo.png) — **"Adobe"** / "Student Ambassador" · "2026-Present"
  2. Logo `https://framerusercontent.com/images/OSwfE6Jh3KtfSELfdSSYjV8Pvlw.jpeg` (sheridan.jpeg) — **"Sheridan College"** / "Peer Tutor & Academic Integrity" · "2026-Present"
  3. Logo `https://framerusercontent.com/images/AJqtgiZVEuWIGxYwHPhjNk4RVo.png` (hackville.png) — **"Hackville"** / "President" · "2026-Present" / "Design Team Member" · "2025-2026"
- Column `experience_2`:
  4. Logo `https://framerusercontent.com/images/Rq9SccCTENQyeAS6kelq557yKTk.png` (FOID.png) — **"Finding Order in Disorder"** / "Web Designer" · "2025-Present"
  5. Logo `https://framerusercontent.com/images/53M1ldNljIyGbaOfBMUYGQ4MYzc.png` (women.png) — **"Women in Business & Tech"** / "Design Executive" · "2025-2026"
  6. Logo `https://framerusercontent.com/images/17vQPw9IqT31cDJfbsfDOGdM20.jpeg` (fic+logo.jpeg) — **"Founded In Canada"** / "Product Design" · "2025-2026"

##### 3.2.b `value_large` (`id="value"`, scroll target)
- flex column, `gap:35px`, `align-items:flex-start`, `justify-content:center`, width 1fr.
- Heading **"I prioritize several things, "** — `<h6>`, Heading 6.
- Three `value` rows: flex row, `gap:20px`, `align-items:flex-start`, `justify-content:center`, width 1fr. Icon on the left (width `1fr` → takes remaining ≈8.5%, height auto), text column `value` width **91.5%**, flex column `gap:10px`.
  1. Icon **`knowledge`** — title **"Clear, intentional communication"** (`<h6>`, Heading 6); body (`<p>`, Body): "When working, I believe clear communication and regular updates leads to better alignment. I've learned it’s always better to ask questions than to stay unsure, avoiding assumptions as much as possible. "
  2. Icon **`use case`** — **"Designing for every use case"**; body: "I've noticed how subtle design choices often shape our experience, for better or worse. Keeping an open mind while designing is incredibly important to encompass the diverse group of people we design for. "
  3. Icon **`pink circle`** — **"Feedback as growth opportunities"**; body: "I love asking for feedback and what other's think about my designs! What matters most is that users understand how to get from point A to B without having to ask. "

##### 3.2.c Interest (`id="interest"`, scroll target; unnamed frame)
- flex column, `gap:35px`, `align-items:center`, `justify-content:center`, `padding-top:40px`, width 1fr.
- **"Outside of digital work, I love experimenting with watercolour, photography, and reading."** — `<h6>`, Heading 6, width 1fr.
- Body `<p>` (width 1fr): "I love the storytelling aspect of design. It still amazes me how tiny changes can affect the overall perception of your art. My fine arts background influences how I perceive design, I notice focal points and the visual hierarchy of content before anything else. Watercolour is my favourite medium, but I can also paint on leather!"
- **`container` grid:** CSS grid, 2 columns (min col width 50px), 2 rows, row height auto, `gap:15px`, items centered, `border-radius:20px`, width 100%, `overflow:visible`.
  - Four `picture` frames (width 1fr, height = image aspect, `border-radius:20px`, `overflow:hidden`), each **box-shadow** `0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(83, 123, 184, 0.22), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(83, 123, 184, 0.19), 0px 10px 10px -3.75px rgba(83, 123, 184, 0.08)`:
    1. `https://framerusercontent.com/images/mJGojouLMk3n0IeWlomluooGTDA.jpg` (moth 2.jpg)
    2. `https://framerusercontent.com/images/2hleMfzh2e16JkSaneFbKaA08.jpg` (IMG_2093.jpg)
    3. `https://framerusercontent.com/images/DpWUvJ0tHesdRyYs49Xmo93itk.jpeg` (IMG_6644.jpeg)
    4. `https://framerusercontent.com/images/LLpJOzHWUBqkNmOlho7qZLLRp0.png` (CelineHeidieHermanto_NewTalent_ASnowyAfternoon.png)

##### 3.2.d `Footer` instance — inside the content card, width 1fr, variant **`light mode`** (`ojD3qzKeH`).

---

### Responsive changes

#### Tablet (810px)
- `nav_3` variant → **`tablet_about`** (`XF8igAb51`).
- `header`: padding 20px. Gradient card: padding `60px 60px 80px 60px`.
- Hero paragraph: width **100%**.
- Left sticky `box`: width **38%** (absolute hints bottom 52px / center 47.78% also set; unverified effect on a sticky node).
- Experience row (`experience_1`/`experience_2` container): `flex-direction: column` (columns stack).
- All `mini` rows: `flex-direction: column`, `align-items:flex-start`. Date texts → **0.7rem**; in the two-line/later entries (Hackville "Design Team Member", FOID, Women in Business & Tech, Founded In Canada) both role and date → 0.7rem. (Adobe/Sheridan/Hackville-President rows: only the "2026-Present" date shrinks.)
- The three value text columns: width **80%**.
- Footer variant → **`light mode_phone`** (`vDwdzi3iw`).

#### Phone (390px)
- `nav_3`: `position: sticky; top: 20px; z-index: 1`, variant `tablet_about`.
- `header`: padding 20px. Gradient card padding `60px 60px 80px 60px`.
- `avatar` icon width **37%**. Photo `container`: `gap:5px`, `padding: 5px 7px`, width `1fr`.
- Subtitle "Toronto based designer and illustrator": width 1fr. Paragraph: width 100%.
- Main two-column frame: `padding: 20px 20px 0 20px`, `flex-direction: column`, `z-index:0`.
- Left sticky menu `box`: **hidden** (also gap 0, height auto, padding 20px 0, centered, width 1fr).
- Right content `box`: `padding: 0 30px 30px 30px`, width 1fr.
- Experience row: column. `mini` rows: column, align start; font sizes as Tablet (0.7rem).
- `value_large`: `z-index:0`. Value text columns width 80%.
- Interest frame: padding 0. The four grid pictures: `border-radius:10px`.
- Footer variant `light mode_phone`.

#### Monitor (1440px)
- Hero photo pills 1 (toronto) and 3 (hirono): radius **100px** (all three now 100px).
- Left sticky `box`: width **20%**.
- (Interest picture 1 rotation 0deg — no visual change.)

---

### Hidden / unused layers
- Hidden `nav_3` instance directly under root (after header).
- Interest section: hidden text "Made with a combination or all of " and hidden frame `experience_1` (height 63px on Tablet/Phone).
- Hidden frame `freelancing` inside the content card.

---

## Sandbox — `/sandbox`

- **Framer page name:** "About" (page id `JwjN2w4xT`) — the name is misleading; this is the Sandbox / side-projects page.
- **Status:** published (not a draft)
- **Breakpoints:** Desktop (primary) 1200–1439.98px (1200px) · Tablet 810–1199.98px (810px) · Phone ≤809.98px (390px) · Monitor ≥1440px (1440px)
- **Page background:** `Light blue` #F7FCFF
- **Root frame ("Desktop"):** flex column, `align-items:center`, `padding: 20px 0 10px 0`, `overflow:clip`, height auto.
- **Page-level effects:** no page transition; root `transition` spring 0.4s bounce 0.2; **custom cursor** = `arrow` component (`gL1kAKQMS`, variant id `i_CYhJ0i7`, unverified → default), `follow:false`.

The layout is a structural clone of `/about` (same header + sticky-left-menu + right content card pattern). Outline sizes are placeholders; only explicit values are given.

---

### 1. Top navigation — `nav_3` instance
- Hug size, variant **`sandbox`** (`bSGgdJzs2`). No scroll-variant effect on Desktop.

### 2. Hero — frame `header`
- width `1fr`, flex column, `align-items:center`, `gap:20px`, `padding: 20px 60px 0 60px`, `border-radius:20px`, `overflow:clip`, `z-index:0`.
- Appear on mount: `opacity 0→1`, `y 10px→0`, spring 1s bounce 0.2 (exit mirrors).

#### 2.1 Gradient card
- width `1fr`, flex column, `align-items:center`, `gap:5px`, `padding: 60px 80px 80px 80px`, `border-radius:20px`, `overflow:clip`.
- **Background:** `radial-gradient(35% 25% at 72.8% 47.4%, #F7FCFF 0%, rgb(245,252,255) 46.966%, rgba(225,237,245,0.5) 100%)` (first stop = `Light blue`).
- **`canvas`** (`id="canvas"`, scroll target): flex row, `align-items:flex-start`, `gap:5px`, width 1fr, `overflow:visible`. Contains Icon **`mouse`** (Icon Set `tn7AHMErv`), width 20%, height 228px.
- Empty frame (flex column, gap 10px).
- **`header`** text frame (`id="about"`, scroll target): flex column, `align-items:flex-start`, width 1fr.
  - **"A curated collection"** — `<h2>`, Heading 2.
  - **"Projects I loved tinkering with…"** — `<h6>` tag but custom style: Poppins 400, 1.2rem, lh 1.4em, color `darker grey` #6C758C.
  - Spacer frame: height 20px, width 1fr.

### 3. Main two-column section
- width `1fr`, flex row, `align-items:flex-start`, `justify-content:center`, `gap:10px`, `padding: 0 60px`, `overflow:clip`.

#### 3.1 Left sticky menu — frame `box`
- width `23%`, height `98vh`, flex column, `justify-content:space-between`, `align-items:flex-start`, `gap:20px`, `padding: 80px 0 39px 0`, `border-radius:20px`, `overflow:clip`, `position:sticky; top:10px; z-index:2`. Appear on mount (opacity 0→1, y 10→0, spring 1s bounce 0.2).
- **`upper`** (flex column, gap 10px):
  - `back button` instance — variant **`blue`** (`qxSfofykU`), Link `/`.
  - **`buttons`** (flex column, gap 10px):
    1. `menu item` **"Web Design"** → `/sandbox#web`; initial variant `passive`; Color `darker grey`, color hover `Black`, color active `Black`. Scroll effect: `#web` in view → `active`; `#motion` in view → `passive`; `#graphic` in view → `passive`.
    2. `menu item` **"3D & Motion"** → `/sandbox#motion` (default variant); same colors. Scroll: `#motion` → `active`; `#graphic` → `passive`.
    3. `menu item` **"Graphic design"** → `/sandbox#graphic` (default variant); same colors. Scroll: `#graphic` → `active`.
- **`nav`** — empty flex column.

#### 3.2 Right content card — frame `box`
- width `2fr`, flex column, `align-items:flex-start`, `justify-content:center`, `gap:200px`, `padding:30px`, `border-radius:20px`, `overflow:clip`, `z-index:2`, background `Light blue`. No box-shadow. Appear on mount (same FX as above).

**Shared tile style ("box"):** background `Light blue`, `border-radius:10px`, flex column, `align-items:flex-start`, `justify-content:center`, `gap:5px`, `overflow:visible`, width 1fr, **box-shadow** `0px 0.6021873017743928px 0.6021873017743928px -1.0833333333333333px rgba(196, 233, 255, 0.33), 0px 2.288533303243457px 2.288533303243457px -2.1666666666666665px rgba(196, 233, 255, 0.31), 0px 10px 10px -3.25px rgba(196, 233, 255, 0.19)`. Inner image frames have `border-radius:6px`. Captions: `<p>`, Poppins 400, 0.9rem, lh 1.4em, color `rgb(86,95,115)`.

##### 3.2.a `web design` (`id="web"`, scroll target)
- flex column, `gap:20px`, centered, width 1fr.
- **`image`** wrapper (radius 20px, `Light blue`, same light-blue box-shadow, flex column centered, gap 5px, width 1fr) containing a Framer **`Video`** component: width 1fr, height auto, source = uploaded file `https://framerusercontent.com/assets/x65meV8fqSTLn8r5mYf6JQrWPHM.mp4` (susan kare.mp4), border-radius 16px, background transparent, controls off, volume 25. Autoplay/loop/muted use Video component defaults (unverified).
- **`sandbox`** row: flex row, `gap:20px`, `align-items:flex-start`, width 1fr. Two `experience_1` columns (width `0.5fr` each, flex column, gap 20px, centered):
  - Column 1 tile: height **425px** (aspect 1.31), no padding. Image frame height 400px, `https://framerusercontent.com/images/z79E9DDZEsRu4QF3VK4m7bhBM.png` (high fidelity_Landing page.png), `background-position: 51.8% 39.4%`. Caption: "Grocery list mobile app landing page".
  - Column 2: *(hidden tile)*, then tile height **621.5px**, `padding:10px`. Image (fit-image height) `https://framerusercontent.com/images/kDcl642CZV0TOuTwi7MVX37VA.png` (High-fi Laptop version 2.png). Caption: "**Hackville 2026**" (inline link → `https://hackville.io/`, new tab, link style preset `XNylX75vM`) + " web design in collaboration with design team,".

##### 3.2.b `3D & Motion` (`id="motion"`, scroll target)
- flex column, `gap:20px`, centered, width 1fr.
- **`image`** wrapper (same as 3.2.a) with `Video`: `https://framerusercontent.com/assets/CRSPpVfzlB8RFs11pUrjFkJo.mp4` (google doodle_2.mp4), radius 16px, transparent bg, controls off, volume 25.
- *(hidden)* `spline google doodle` frame.
- **`sandbox`** row (flex row, gap 20px), two `experience_1` columns (0.5fr):
  - Tile height **365px**: **Embed** component (type url) `https://my.spline.design/smiski-XyWgWTWr3TEhrdoeX1Z9g0YS/` — height 300px, width 1fr, radius 6px, zoom 1 (iframe). Caption: "3D model of a Smiski Figurine, built with Cinema 4D".
  - Tile height **254.5px**: **YouTube** component `https://youtu.be/KXqNGATGGtA` — width/height fill, play Off, muted, thumbnail Medium Quality, red play button, radius 6px. Caption: "Projection Mapping with Adobe After Effects".

##### 3.2.c `graphic` (`id="graphic"`, scroll target)
- flex **row**, `gap:10px`, `align-items:flex-start`, width 1fr. Two `experience_1` columns (0.5fr, flex column, gap 10px) — a masonry layout. All tiles `padding:10px` unless noted; images fit-image height, radius 6px.
- Column 1:
  1. Tile h 397px — `https://framerusercontent.com/images/mHGNVYUUhkSSAWoOK9L6sISKOB8.png` (White bg.png) — caption "Hackville 2026 Totebag Design".
  2. Tile h 300px — `https://framerusercontent.com/images/y8rKXliJEWWT2fbPGqQbyHvZg0.png` (poster - Pitch like a pro.png) — no caption.
  3. Tile h 545px, **no padding** — image height 500px `https://framerusercontent.com/images/ijIetJZLJoQlARr9QHMVZPYZLX8.png` (Screenshot 2026-01-02 at 5.16.08 AM.png) — caption "Redesign book cover of The Fault in Our Stars by NYT bestselling author, Hank Green".
  4. Tile h 300px — `https://framerusercontent.com/images/CB1238CrQVj1IhDy4p60zuARCQ.png` (Instagram post - Welcome back social - final.png).
- Column 2:
  1. Tile h 423px — `https://framerusercontent.com/images/FIPjjzXkENiGPE8aJlNMxeZ73Y.png` (Instagram post - linked in - final.png).
  2. Tile h 452px — `https://framerusercontent.com/images/sQCGT5YKYawoerGVTM1oY4cks.png` (Schedule.png) — caption "Hackville 2026 sample of Judging package " (link preset set, but no link).
  3. Tile h 300px — `https://framerusercontent.com/images/gohEaoeHs4FcBykR7uhqvWAS9Q.png` (poster - camp - final.png).
  4. Tile h 397px — `https://framerusercontent.com/images/dcFK4BVFg5VvJKvTvClVVkOmP0.png` (Dark bg.png) — caption "Hackville 2026 Totebag Design".
- Note: tiles have fixed heights with `aspect-ratio:1.31` also set; Framer fixed height wins.

##### 3.2.d `Footer` instance — inside content card, width 1fr, variant **`light mode`**.

---

### Responsive changes

#### Tablet (810px)
- `nav_3` variant → **`tablet_works`** (`hindKwZ0F`) (note: not `tablet_sandbox`; as configured).
- `header` padding 20px; gradient card padding `60px 60px 80px 60px`; `canvas` `justify-content:center`.
- Left sticky `box`: width **38%**, appear effect removed (absolute hints bottom 52px / center 47.78%).
- Right content `box`: appear effect removed.
- Footer variant → **`light mode_phone`**.

#### Phone (390px)
- `nav_3`: `position: sticky; top: 20px; z-index: 2`, variant `tablet_works`.
- `header` padding 20px; gradient card padding `60px 60px 80px 60px`.
- `mouse` icon: height 66px, width 39.13%, aspect 1.46.
- "A curated collection" and "Projects I loved tinkering with…": width 1fr.
- Main two-column frame: padding 0, `flex-direction: column`.
- Left sticky menu `box`: **hidden** (appear removed).
- Right content `box`: width 1fr, `z-index:0`, appear removed.
- Both `sandbox` rows (web, motion): `flex-direction: column`; their `experience_1` columns width 1fr.
- `graphic`: `flex-direction: column`; both columns width 1fr.
- Footer variant `light mode_phone`.

#### Monitor (1440px)
- Left sticky `box`: width **20%**.
- 3D & Motion `Video` source → `https://framerusercontent.com/assets/NB6q3wGtwzQ0QLSDhucV1jhOaL8.mp4` (google doodle.mp4).

---

### Hidden / unused layers
- Hidden 1px horizontal divider path (stroke `Grey`, 513.5px) inside menu `buttons`.
- Hidden first tile in web design column 2 (light-blue tile with shadow; content unverified).
- Hidden `spline google doodle` frame: Embed `https://my.spline.design/liptint-g29HJdjyQcEgkuUrcHWXsEVA/` (height 500px, radius 6px) plus a caption beginning "Google Doodle | Invention of the first fridge | …" (radius 10px tile).
- Off-canvas `menu item` instance ("Menu Item", Color `Dark blue-gray`, hover/active `darker grey`).

---

## /transit — Transit case study (long version)

- **Path:** `/transit`
- **Framer page name:** `Pro1` (id `VdRn70Uow`)
- **Breakpoints:** Desktop ≥1200 (primary, 1200px frame) · Tablet 810–1199.98 (810px) · Phone ≤809.98 (390px). No Monitor breakpoint on this page.
- **Page background:** root frame fill `Light blue` #F7FCFF.
- **Root frame `Desktop`:** flex column, align-items center, gap 5px, padding `20px 0 0 0`, overflow clip, width 1200px, height auto.
- **Custom cursor (FX1):** component `arrow` (id `gL1kAKQMS`), variant id `i_CYhJ0i7` (not in the component's listed variants — only `tzTvPxDd1 "Variant 1"` exists; unverified), `follow: false`.
- **Root transition (FX10):** spring, duration 0.4s, bounce 0.2, delay 0.
- **Draft status:** unverified (not exposed by the API).

Token key used below: Light blue #F7FCFF, Black #12121A, Grey #8D99B3, Dark blue #1C6BA0, Blue-gray #E1ECF4, darker grey #6C758C, Dark blue-gray #22262F, Grid BG #DEE2E3 (dark #1B1D1F).
Body text without an explicit color inherits the preset/default color (unverified; most likely Black).

Shared shadows:
- **SH-main (FX19):** `0px 0.5419685715969536px 0.32518114295817213px -1.0833333333333333px rgba(33, 43, 128, 0.16), 0px 2.0596799729191115px 1.2358079837514668px -2.1666666666666665px rgba(33, 43, 128, 0.15), 0px 9px 5.4px -3.25px rgba(33, 43, 128, 0.09)`
- **SH-card (FX20):** `0px 0.6021873017743928px 0.6021873017743928px -1.0833333333333333px rgba(196, 233, 255, 0.33), 0px 2.288533303243457px 2.288533303243457px -2.1666666666666665px rgba(196, 233, 255, 0.31), 0px 10px 10px -3.25px rgba(196, 233, 255, 0.19)`
- **SH-soft (FX21):** `0px 0.5419685715969536px 1.842693143429642px -0.9166666666666666px rgba(180, 197, 209, 0.33), 0px 2.0596799729191115px 7.002911907924979px -1.8333333333333333px rgba(180, 197, 209, 0.32), 0px 9px 30.6px -2.75px rgba(180, 197, 209, 0.27)`

Shared appear animation **FX5** (side nav and main card): trigger on mount; starts opacity 0, y +10px → animates to opacity 1, y 0; spring duration 1s, bounce 0.2, delay 0. Exit mirrors it (opacity 0, y 10, same spring).

---

### 1. Top nav — `nav_3` component instance
- Child 1 of root. width/height auto, position relative (Desktop).
- Component `nav_3` (id `yIBCF_xtb`), variant **`Transit`** (`SZawZNGX6`).
- `scrollVariantEffect` (FX11): switch to variant `works` (`mGNXBDs3H`) when target `vMWOIw46y` is in view — **that target node does not exist** → effectively a no-op. Replay true, threshold 0.

### 2. Header — `header`
Flex column, align center, justify center, gap 10px, width 1fr (fills), height auto, overflow clip.

#### 2a. Title row (unnamed frame)
Flex row, align center, justify center, gap 10px, padding `100px 0 20px 0`, width fill, overflow clip.
- **H2** (style Heading 2, left-aligned, width 80%, link style `sYLX8smPQ` = links Blue-gray, hover Light blue):
  > Transit: How reducing interaction cost cut decision time by 76%

#### 2b. Hero image — `picture`
- `id="picture"` (scroll target), width fill, height = fit image (natural aspect; image 4000×2760), radius 20px, overflow clip; flex column align start, gap 10px.
- Background image: https://framerusercontent.com/images/l2olIN47faJkEFMZxj6HnJ0Srg0.png (`transit header.png`), position center / top (cover).
- **Scroll transform:** scroll-linked, viewport edge "end": scale 1 at start → scale 0.8 by the time target `overview` (the intro paragraph block `a5GtKSRRv`, `#overview`) is reached. Opacity stays 1.

### 3. Body — `overview` wrapper
Flex row, align-items flex-start, justify center, gap 10px, width 80% (960px on desktop), height auto, overflow clip.

#### 3a. Sticky side TOC — `side nav`
- width 1fr (≈1/6 of row vs main 5fr), height 99vh, `position: sticky; top: 5px`, z-index 2, fill Light blue, radius 20px, padding `60px 0 0 0`, flex column align start, gap 10px, overflow clip.
- Appear effect FX5.
- 7 × `menu item` component (id `fiQ4yH29K`; variants: `passive` B4nY7ibs9, `active` ieApPYYxk, also `passive` rX5287VCG, `passive_light` EVjN3GUwl). All start in **passive**. Controls on every item: Color = `darker grey`, color hover = `Black`, color active = `Black`. Each item has a scroll-variant effect (threshold 0, replay true): set **active** while its own section is in view, set **passive** when the next section is in view.

| # | Label | Link | Active when in view | Back to passive when |
|---|---|---|---|---|
| 1 | Overview | `/transit#overview` | `#overview` intro | `#problem` |
| 2 | Mission | `/transit#problem` | `#problem` | `#hmw` |
| 3 | Solution | `/transit#hmw` | `#hmw` | `#ideation` (+ dangling target `qLy5YNOBy`, a node on another page) |
| 4 | Research | `/transit#ideation` | `#ideation` | `#final` |
| 5 | Decisions | `/transit#final` | `#final` | `#outcome` (+ dangling) |
| 6 | User outcome | `/transit#outcome` | `#outcome` | `#reflection` (+ dangling) |
| 7 | Reflection | `/transit#reflection` | `#reflection` | — |

Note: labels do not match anchor names (Mission→#problem, Solution→#hmw, Research→#ideation, Decisions→#final) — keep as-is.

#### 3b. Main card — `main`
- `id="project"`, width 5fr, flex column, align-items flex-start, justify center, gap **60px**, padding `60px 40px 30px 40px`, radius 20px, overflow clip, z-index 2, box-shadow SH-main, no fill (transparent over Light blue). Appear effect FX5.
- All section anchors below have `scroll-margin-top: 20px`.

Children in order:

##### 3b-1. `overview` (`id="overview"`)
Flex column, align start, gap 5px, width fill.
- **h6** (Heading 6): “Simple mode aims to reclaim independence for older adults in their daily lives. It offers a simplified interface that highlights critical information and minimizes mistakes. Older adults can navigate more easily and make quicker, more confident decisions with a reduced cognitive load.”

##### 3b-2. `image` (demo video)
Flex column, center/center, width fill, height auto, radius 20px, fill Light blue, shadow SH-card, overflow visible.
- `Video` component, width fill, height auto: source Upload → https://framerusercontent.com/assets/wd3Pe5zCk9HmXvuQv55lfhnKuc.mp4 (`transit demo (video-converter.com).mp4`). borderRadius 16px, background transparent, controls false, volume 25. (srcUrl control holds a placeholder `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`, unused because srcType=Upload.) Autoplay/loop/muted not overridden → Framer Video defaults (autoplay, muted, loop — unverified).

##### 3b-3. `research plan` (result highlight)
Flex column, center, gap 5px, padding `0 10px`, width fill.
- **h6** Heading 6, color Dark blue: “Users experienced 76% faster outcomes and 60% fewer errors”
- **p** Body: “Post usability walkthrough revealed users ages 18-65 were able to navigate the app faster and find their chosen routes with less accidental errors. ”

##### 3b-4. `table` (project meta)
Flex row, align start, gap 39px, width fill. Four `column`s (flex column, align start, justify center, gap 5px — last one 6px, width 1fr). Each: label `p` Body in darker grey, value `p` Body in Black.
- ROLE — “UI/UX Designer Product Design” (single text node; in Framer likely line-broken — unverified)
- DISCIPLINES — “Interaction design UX research Prototyping”
- TOOLS — “Figma Illustrator ProtoPie”
- TIMELINE — “3 months”

##### 3b-5. `problem` (`id="problem"`)
Border-top 2px solid Blue-gray (other sides 0), padding-top 20px, flex column center, gap 5px, width fill.
- p Body: “THE PROBLEM”
- h6 Heading 6: “The interaction-heavy interface makes evaluating multiple routes and quick decision making difficult with constraints”
- p Body: “Despite its innovative graphics, usability testing and interviews revealed how different features make it difficult to process information and choose a route under constraints that affect their cognitive load. ”

##### 3b-6. `pictures` (3 pain-point cards)
Flex row, align center, justify center, gap 10px, width fill. Each `box`: width 1fr, height 1fr (equal heights), fill Light blue, shadow SH-card, radius 20px, padding 10px, flex column align start, gap 5px, overflow visible. Image: width fill, height 200px, aspect-ratio 1.03, radius 15px, background-image cover.
1. https://framerusercontent.com/images/WF0PTYSUlVcZGig2Emh0EdmF4.png (`pro1.png`) — p Body “Horizontal scroll within vertical scroll page confused users ”
2. https://framerusercontent.com/images/jvyfcNLxSZovPllKIf3Kh48fkEI.png (`pro2.png`) — “Gesture based exits caused accidental exits”
3. https://framerusercontent.com/images/RLb1TJ21UVMji3jeQh1AMHPJswE.png (`pro3.png`) — “Smaller icons are difficult to identify”

##### 3b-7. `research plan`
Flex column center, gap 5px, padding `0 10px`, width fill.
- h6 Heading 6: “Formulating a research plan to better understand users mismatched interaction”
- p Body: “Understanding personal bias and re-evaluate key research points moving forward with the project.”

##### 3b-8. `table` (research plan columns)
Flex row, align start, gap 30px, padding 10px, width fill. Three `text_2` columns (flex column center, gap 15px, width 1fr). Each starts with a `table insert` header: border-left 2px solid Dark blue, padding-left 10px, containing an **h5** Heading 5 in Black. Body lines are p Body in darker grey.
- **User insight** — “Users who are older/unfamiliar with public transport struggle to understand icons and symbols that the younger generation do.”
- **Research questions** — “Which part of the interface is difficult to understand?” / “What information is the most important for the user to know?” / “Which information is unnecessary in a simplified version of the app?”
- **UX Methods** — “Conducting usability testing ” / “Researching different solutions for industry benchmarking”

##### 3b-9. `hmw` (`id="hmw"`)
Flex row, align center, justify center, gap 10px, width fill, overflow visible. Two cards, both: border 0.5px solid Grid BG, shadow SH-soft, radius 20px, padding `20px 20px 30px 20px`, flex row, gap 20px, width 1fr. Inner `text_2`: flex column, gap 5px, padding `0 10px`.
- `findings` — fill Light blue, height auto. p Body “FINDINGS” / p Body “Users with cognitive challenges struggle to navigate the app due to multiple gesture based interactions.”
- `hmw` — fill Blue-gray, height 1fr (stretches). p Body “HOW MIGHT WE” / p Body “Simplify the user interface of the transit app while retaining necessary information?”

##### 3b-10. `Ideation` (`id="ideation"`)
Border-top 2px Blue-gray, padding `20px 10px 0 10px`, flex column center, gap 5px.
- p Body “IDEATION”
- h6 Heading 6 “Implementing Moderated Usability Testing”
- p Body “Interviews with 5 participants identified specific thoughts and opinions surrounding the information architecture of the product. Participants were asked to simulate heavy cognitive load by holding items in their other hand and playing white noise in the background to increase their cognitive load. ”

##### 3b-11. `Interview tabke` (interview table)
Border 3px solid Light blue, radius 20px, padding 20px, flex column center, gap 19px, overflow clip, width fill. Rows are flex row, align start, gap 20px. Column widths 1fr / 1fr / 2fr.
- Header row (h5 Heading 5, Black): Question | Information | Results
- Rows (p Body, darker grey):
  1. “What do users immediately assume as the method of finding a route?” | “Where do participants navigate first? ” | “Search bar, some users mistakenly deleted previous inputs by accidentally swiping down.”
  2. “How do users decide which route they go on?” | “What information do users perceive as important?” | “Time, method of transportation, How to get to different places, What mode of transportation they’re going to take. ”
  3. “How do users identify buried information? ” | “What gestures are intuitive to users and does this align with the app?” | “Scrolling down, Tapping different buttons was intuitive. Swiping down to exit a screen or scrolling horizontally for different routes was less intuitive and took some time to discover. ”

##### 3b-12. `user journey map`
Fill Light blue, shadow SH-card, radius 20px, padding 10px, flex column center, gap 5px.
- Image: border 0.5px solid Grid BG, radius 16px, width fill, height 300px, aspect-ratio 2.27, bg https://framerusercontent.com/images/IK9l1qJKKfnj1xiRNjlsfXdJ0.svg (`User Journey Map_1.svg`).
- Caption p: Poppins 400, 0.9rem, line-height 1.4em, color rgb(86, 95, 115): “ User Journey Map of combined user personas”

##### 3b-13. `wireframes`
Flex column center, gap 5px, padding `0 10px`.
- h6 Heading 6 “Planning developmental requirements for final ProtoPie prototype”
- p Body “The solution being proposed consist of a simplified version of the current Transit app design that enlarges text, removes buttons within banners, and utilizes clearer instructions to reduce user cognitive load. General design was done in Figma utilizing frames, auto layout, and spacing which is later imported into ProtoPie.”

##### 3b-14. `project_1` (tabs: dev requirements)
Fill Light blue, shadow SH-card, radius 20px, padding 10px, height 475px, aspect-ratio 1.48, flex column, gap 20px.
- **SmoothTabs** code component (component id `w3ufd8rpFJmwvxpilELg`), width/height fill. Controls:
  - items: “Home page”, “Route page”
  - align start, gap 2, panelGap 9, containerPadding 2px
  - uiBar: barBg Blue-gray, barBorder Light blue, barPadding 4px, radius 20px, no bar shadow, pillColor Light blue, pillInset 0, pillShadow `0 1px 2px rgba(0,0,0,0.06)` (focus/diffusion 0.5)
  - uiTabs: tabPadding `10px 15px 10px 15px`, inactiveColor darker grey, activeColor Black
  - font: Poppins regular 0.8rem, line-height 1em, letter-spacing 0
  - transition: spring stiffness 600, damping 40, mass 0.4
  - panels (off-canvas frames 534×300, image fill):
    1. `dev_1` https://framerusercontent.com/images/UIWhcM2oYxGV1g4RpvouuqeT7cE.png (`Developmental requirements.png`, 3840×2160)
    2. `dev_2` https://framerusercontent.com/images/yTEn8a2bm0yvYZhugtNFKoVc4B0.png (`Developmental requirements_2.png`, 3840×2160)

##### 3b-15. `wireframes`
- h6 Heading 6 “Creating new wireframes”
- p Body “Redesigning the Transit app with accessibility features to reduce user cognitive load while planning routes ”

##### 3b-16. `project_1` (tabs: wireframes)
Same container as 3b-14 but height 475.5px. SmoothTabs identical except items “Mid-fidelity”, “High-fideliity” (typo verbatim). Panels (534×300, border 0.5px solid Light blue):
1. https://framerusercontent.com/images/VymoYpEzqhY9tcFwVSzvIcG5nQ.png (`wireframe.png`)
2. https://framerusercontent.com/images/uDJ0C81Q0R8Erxkjxg5dDNEZ8.png (`wireframe_fial.png`)

##### 3b-17. `text_2` (`id="final"`)
Border-top 2px Blue-gray, padding `20px 10px 0 10px`, column center, gap 5px.
- p Body “DECISIONS”
- h6 Heading 6 “Accessibility features added”
- p Body “The final solution addresses a mismatched interaction surrounding situations or permanent conditions that reduces user’s cognitive load. The challenge was addressed by creating a simplified version of the Transit interface and adding a voice command feature. ”

##### 3b-18 → 3b-25. Solution image + text pairs
Each `image` wrapper: fill Light blue, radius 20px, padding 10px, flex column center, gap 5px, overflow visible (no shadow). Inner `image 1`: border 0.5px solid Grid BG, radius 16px, width fill. Each `solution` text block: flex column center, gap 5px, padding `0 10px`; h6 Heading 6 + p Body.

1. Image https://framerusercontent.com/images/yTPS90CDPMBvW45joQ9PbzeomLQ.png (`sol1.png`), height fit-image.
   - h6 “A simplified user interface to eliminate unnecessary cognitive load for older users ”
   - p “Banners were redesigned to eliminate necessary buttons. Initial user testing uncovered users didn’t understand their purpose and they often didn’t chose to tap on that specific section. ”
2. Image https://framerusercontent.com/images/TPOa2MuwpPhV3icRY29PJrSz2p4.png (`sol2.png`), height fit-image.
   - h6 “Reducing accidental user error when exiting a page”
   - p “A mismatched interaction discovered during usability testing was how often users mistakenly dismissed the page they needed by scrolling down. The original mobile interface has no clear exit button, instead relying on gestures to speed up the process. This created an unintended consequence that increased the number of times users needed to input their destination. Hence, the pages were redesigned with clear back buttons and the ability to exit with swiping down was disabled in the simple mode. ”
3. Image https://framerusercontent.com/images/ilwc5rQcd8PL77OzkzU3FjxXs.png (`sol3.png`), height 300px, aspect-ratio 2.27.
   - h6 “Restructuring complex pages by adjusting typography and implementing clear content hierarchy”
   - p “Pages were restructured so users could find all the important information in 1 scrolling motion. In the original design, users had to scroll horizontally in addition to vertically to uncover the time taken for different routes. This creates an additional complication that often leave users frustrated. ”
4. Image https://framerusercontent.com/images/cCm8FADjKm0Tn5jax8rUgDCZE.png (`sol4.png`), height 300px, aspect-ratio 2.27.
   - h6 “Adding voice command feature to help users experiencing cognitive challenges”
   - p “An important accessibility feature was added, voice input. Usability testing revealed when users have reduced cognitive load because they’re multitasking they often don’t have the time or hands to type in the necessary input. Voice command was added as an option in addition to a textbox that updates following the voice transcript of the user’s voice input for active feedback of system status. ”

##### 3b-26. `text_2` (`id="outcome"`)
Border-top 2px Blue-gray, padding `20px 10px 0 10px`, column center, gap 5px.
- p Body “OUTCOME”
- h6 Heading 6 “76% faster decision making times, 60% less mistakes”
- p Body “Post usability testing and interviews with participants revealed they could identify a route faster, answer post test questions more accurately, and made less user error compared to the original interface when an increased cognitive load is simulated. This highlights the benefits of accessible design suited for different situations users encounter on a daily basis.”

##### 3b-27. `image` (outcome)
Fill Light blue, shadow SH-card, radius 20px, padding 10px. Inner image: https://framerusercontent.com/images/5tHxTqFDMA9QRAaGgMqwls1Nwy0.png (`outcome.png`), height fit-image, radius 16px, no border.

##### 3b-28. `text_2` (`id="reflection"`)
Border-top 2px Blue-gray, padding `20px 0 0 0`, column center, gap 5px.
- p Body “REFLECTION”
- h6 Heading 6 “Reducing user cognitive mode: simple user input”
- p Body (verbatim, ends mid-sentence in source): “This project revealed the importance of usability research to create a truly functional solution. In early stages, primary and secondary research was conducted to understand which design features overwhelm users. Despite the aesthetic and personalization purpose of these features, the increased complexity affect user’s ability to evaluate different routes and make an informed decision. Reflecting on the final solution, beyond the adjustments to the user interface, an important accessibility feature was added, voice input. Usability testing revealed when users have reduced cognitive load because they’re multitasking they often don’t have the time or hands to type in the necessary input. Voice”

##### 3b-29. (hidden) `project_2` — see Hidden layers.

##### 3b-30. `Footer` component
Component `Footer` (id `JabVPpd2s`), variant **light mode** (`ojD3qzKeH`), width fill, height auto. (Lives inside the main card.)

---

### Responsive changes

#### Tablet (810–1199.98)
- Root `Desktop`: width 810px.
- `nav_3`: variant → `Lyft` (`ks9mtpbDh`) — almost certainly a mistake in the Framer file (expected `tablet_transit` `pHWky6dV6`); scrollVariantEffect → FX22 (switch to `tablet_works` when dangling target `vMWOIw46y` in view → no-op).
- `side nav`: bottom 52px, centerAnchorX 47.78% (positioning metadata; still sticky top 5px).
- `main`: padding `25px 40px 30px 40px`; width 2fr (side nav 1fr : main 2fr).
- Meta `table` (3b-4): flex-direction column.
- `pictures` (3b-6): flex-direction column; each `box` height auto.
- `Interview tabke`: padding 10px. The “Information” answer cells of each row (“Where do participants navigate first? ”, “What information do users perceive as important?”, “What gestures are intuitive…”) width → 1.5fr (header “Information” stays 1fr).
- `Footer`: variant → `light mode_phone` (`vDwdzi3iw`).

#### Phone (≤809.98)
- Root: width 390px.
- `nav_3`: `position: sticky; top: 0; bottom: 10px` (positionStickyBottom 10px), bottom 0, z-index 1; variant → `JSRP5yHo8` (not present in nav_3's current variant list — unverified; probably a deleted phone variant; use the phone nav variant).
- Title row: padding `68px 0 30px 0`.
- Hero `picture`: height 50vh (instead of fit-image); scroll transform scale 1.1 → 0.86 by the time `#overview` is reached.
- `overview` wrapper: flex-direction column, width 100%.
- `side nav`: hidden (visible false), height auto, min-height 0, z-index 4.
- `main`: padding `60px 30px 30px 30px`, width fill.
- Meta `table`: column, gap 29px.
- `pictures`: column; boxes height auto.
- `hmw` (3b-9): column; HMW card height auto.
- `Interview tabke`: overflow visible, padding 10px, radius 0; header row overflow visible; Information answer cells width 1.5fr.
- Second SmoothTabs (wireframes): rotation 0deg (no visual change).
- Solution images: sol1 height 36vh, object-position 69.8% 52.2%; sol2 height 36vh, position 66.2% 52%; sol3 height 305.5px, aspect-ratio 1.01; sol4 height 36vh (aspect-ratio removed); outcome image height 36vh.
- `Footer`: variant `light mode_phone`.

#### Monitor
- No Monitor breakpoint on this page.

---

### Hidden / unused layers
- `project_2` (in main, before Footer, hidden on all breakpoints): “Next project” card linking to `/foid` (same tab). Fill Dark blue-gray, radius 20px, padding `20px 20px 30px 20px`, gap 20px, own custom cursor (component `zP_I50P5q`, variant `vuxNFOdcg`), appear on-in-view (opacity 0, y 10 → 1/0, spring 1s bounce 0.4, threshold 0.5, no replay), 4-layer shadow `0px 0.597px 1.075px -0.1875px rgba(180,197,209,0.18), 0px 1.811px 3.26px -0.375px rgba(180,197,209,0.23), 0px 4.787px 8.617px -0.5625px rgba(180,197,209,0.37), 0px 15px 27px -0.75px rgba(180,197,209,0.85)`. Text: “Next” / “Web design” / “Design systems” / “Building FOID's Design system and website” / “Centralizing complex and diverse organizational activities into a single digital platform to share the organization's important mission to celebrate mental health through art. ”
- Off-canvas `primary` button frames ×2 (“Home” in Bricolage 1rem Dark blue-gray, pill: fill Light blue, border 0.5px rgba(222,226,227,0.8), radius 20px, padding `8px 18px`, shadow SH-soft; hidden icons) — not placed in the page flow.
- The four SmoothTabs panel frames (dev_1, dev_2, wireframe, wireframe_fial) sit off-canvas; they are only rendered inside the tabs.

---

## /transit_s — Transit case study (short / summary version)

- **Path:** `/transit_s`
- **Framer page name:** `Pro3` (id `urZnaktHc`) — note: same display name as `/pinch`.
- **Breakpoints:** Desktop ≥1200 (primary, 1200px) · Tablet 810–1199.98 (810px) · Phone ≤809.98 (390px). No Monitor breakpoint.
- **Page background:** root fill `Light blue` #F7FCFF.
- **Root frame `Desktop`:** flex column, align center, gap 5px, padding `20px 0 0 0`, overflow clip.
- **Custom cursor (FX1):** component `arrow` (`gL1kAKQMS`), variant `i_CYhJ0i7`, follow false.
- **Root transition (FX10):** spring 0.4s, bounce 0.2.
- **Draft status:** unverified.

This page is a trimmed copy of `/transit` (see `transit.md` for the shared shadow definitions SH-main/SH-card/SH-soft, the FX5 appear animation, the `menu item` component and the token key). Everything below is the same as `/transit` unless stated.

---

### 1. Top nav — `nav_3`
Variant **`Transit Summary`** (`VRBjvhW9u`). scrollVariantEffect FX11 (→ `works` when dangling target `vMWOIw46y` in view; no-op).

### 2. Header
- Title row: flex row center, padding `100px 0 20px 0`, gap 10px.
  - **H2** Heading 2, left, width 80%, link style `sYLX8smPQ`: “Transit, redesigned for the overwhelming moments”
- `picture` (`id="picture"`): width fill, height fit-image, radius 20px, overflow clip, image https://framerusercontent.com/images/Dk5RaEZBizzqKJ2zeyAJKE9fuA0.jpg (`transit header.jpg`), position center/top. Scroll transform: scale 1 → 0.8 by the time `#overview` (main intro) is reached.

### 3. Body — `overview` wrapper
Flex row, align start, justify center, gap 10px, width 80%.

#### 3a. Sticky `side nav`
Same styling as `/transit` (1fr, 99vh, sticky top 5px, z 2, Light blue, radius 20px, padding-top 60px, gap 10px, FX5). Three `menu item`s (passive by default; Color darker grey, hover Black, active Black):

| Label | Link | Active when in view | Passive when |
|---|---|---|---|
| Overview | `/transit_s#overview` | `#overview` | `#decisions` |
| Decisions | `/transit_s#decisions` | `#decisions` | `#outcome` |
| User outcome | `/transit_s#outcome` | `#outcome` | `#decisions` |

#### 3b. `main` card
`id="project"`, width 5fr, column, align start, gap 60px, padding `60px 40px 30px 40px`, radius 20px, shadow SH-main, z 2, FX5.

1. **`overview`** (`id="overview"`, scroll-margin-top 20px): h6 Heading 6 — “Simple mode aims to reclaim independence for older adults in their daily lives. It offers a simplified interface that highlights critical information and minimizes mistakes. Older adults can navigate more easily and make quicker, more confident decisions with a reduced cognitive load.”
2. **`image`** — demo video, identical to `/transit` (Video: https://framerusercontent.com/assets/wd3Pe5zCk9HmXvuQv55lfhnKuc.mp4, `transit demo (video-converter.com).mp4`, radius 16px, controls off, volume 25; wrapper fill Light blue, radius 20px, SH-card).
3. **`table`** meta (row, gap 39px; label darker grey Body / value Black Body): ROLE “UI/UX Designer Product Design” · DISCIPLINES “Interaction design UX research Prototyping” · TOOLS “Figma Illustrator ProtoPie” · TIMELINE “3 months”.
4. **`Problem`** (no element id): border-top 2px solid Blue-gray, padding-top 20px, column center, gap 5px.
   - p Body “THE PROBLEM”
   - h6 Heading 6 “The interaction-heavy interface makes evaluating multiple routes and quick decision making difficult with constraints”
   - p Body “Despite its innovative graphics, usability testing and interviews revealed how different features make it difficult to process information and choose a route under constraints that affect their cognitive load. ”
5. **`pictures`** — identical 3 cards (pro1/pro2/pro3, see transit.md 3b-6): “Horizontal scroll within vertical scroll page confused users ”, “Gesture based exits caused accidental exits”, “Smaller icons are difficult to identify”. Images: https://framerusercontent.com/images/WF0PTYSUlVcZGig2Emh0EdmF4.png, https://framerusercontent.com/images/jvyfcNLxSZovPllKIf3Kh48fkEI.png, https://framerusercontent.com/images/RLb1TJ21UVMji3jeQh1AMHPJswE.png (height 200px, aspect 1.03, radius 15px; cards Light blue, SH-card, radius 20px, padding 10px, gap 5px, height 1fr).
6. **`hmw`** (no element id here): row, gap 10px. Cards (border 0.5px Grid BG, SH-soft, radius 20px, padding `20px 20px 30px 20px`):
   - `findings` (Light blue): “FINDINGS” / “Users with cognitive challenges struggle to navigate the app due to multiple gesture based interactions.”
   - `hmw` (Blue-gray, height 1fr): “HOW MIGHT WE” / “Simplify the user interface of the transit app while retaining necessary information?”
7. **`text_2`** (`id="decisions"`): border-top 2px Blue-gray, padding `20px 10px 0 10px`, column center, gap 5px.
   - p Body “DECISIONS”
   - h6 Heading 6 “Accessibility features added”
   - p Body “The final solution addresses a mismatched interaction surrounding situations or permanent conditions that reduces user’s cognitive load. The challenge was addressed by creating a simplified version of the Transit interface and adding a voice command feature. ”
8. **`image`** (decision screens): fill Light blue, radius 20px, padding 10px, column center, gap 5px, no shadow. Three stacked images, each border 0.5px solid Grid BG, radius 16px, width fill, height fit-image:
   - https://framerusercontent.com/images/6Olc9oknlPhLqJ5W2KTpG4zS0.png (`transit_sol1.png`)
   - https://framerusercontent.com/images/doM3mmaZG1OZGWqcnMDuZzdtQ.png (`transit_sol2.png`)
   - https://framerusercontent.com/images/IwUN7SqEvRIy2HEhVLzVJO1rjrw.png (`transit_sol3.png`)
9. **`image`** (outcome): Light blue, SH-card, radius 20px, padding 10px; image https://framerusercontent.com/images/5tHxTqFDMA9QRAaGgMqwls1Nwy0.png (`outcome.png`), fit-image, radius 16px. Note: here the outcome image comes **before** the outcome text.
10. **`Outcome`** (`id="outcome"`): border-top 2px Blue-gray, padding `20px 10px 0 10px`, column center, gap 5px.
    - p Body “OUTCOME”
    - h6 Heading 6 “76% faster decision making times, 60% less mistakes”
    - p Body “Post usability testing and interviews with participants revealed they could identify a route faster, answer post test questions more accurately, and made less user error compared to the original interface when an increased cognitive load is simulated. This highlights the benefits of accessible design suited for different situations users encounter on a daily basis.”
11. (hidden) `project_2`.
12. **`Footer`** — variant light mode (`ojD3qzKeH`), width fill.

No “76% faster outcomes” highlight block, research plan, interview table, journey map, SmoothTabs or reflection section on this page.

---

### Responsive changes

#### Tablet
- Root width 810px.
- `nav_3`: scrollVariantEffect → FX22 (`tablet_works` on dangling target; no-op). Variant **not** overridden → stays `Transit Summary`.
- `side nav`: bottom 52px, centerAnchorX 47.78%.
- `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta `table`: column.
- `Footer`: `light mode_phone` (`vDwdzi3iw`).
- (Unlike `/transit`, `pictures` stays a row on tablet.)

#### Phone
- Root width 390px.
- `nav_3`: sticky top 0 / bottom 10px, bottom 0, z-index 1, visible (variant unchanged: `Transit Summary`).
- Title row padding `68px 0 30px 0`.
- `picture`: height 50vh; scroll transform scale 1.1 → 0.86 by `#overview`.
- `overview` wrapper: column, width 100%.
- `side nav`: hidden, height auto, min-height 0, z 4.
- `main`: padding `60px 30px 30px 30px`, width fill.
- Meta `table`: column, gap 29px.
- `pictures`: column; boxes height auto.
- `hmw`: column; HMW card height auto.
- Decision images transit_sol1/2/3: height 36vh, object-position 69.8% 52.2%.
- Outcome image: height 36vh.
- `Footer`: `light mode_phone`.

#### Monitor
- None.

---

### Hidden / unused layers
- `project_2` (hidden): “Next” card → `/foid`, identical to the one on `/transit` (copy: “Next” / “Web design” / “Design systems” / “Building FOID's Design system and website” / “Centralizing complex and diverse organizational activities into a single digital platform to share the organization's important mission to celebrate mental health through art. ”).
- Two off-canvas `primary` “Home” pill frames (unused).
- Off-canvas RichText “multitasking” with link style `sYLX8smPQ` (orphan, unused).

---

## /pinch — Pinch case study

- **Path:** `/pinch`
- **Framer page name:** `Pro3` (id `nK7Igk_16`) — same display name as `/transit_s`.
- **Breakpoints:** Desktop ≥1200 (primary, 1200px) · Tablet 810–1199.98 (810px) · Phone ≤809.98 (390px). No Monitor breakpoint.
- **Page background:** root fill `Light blue` #F7FCFF.
- **Root frame `Desktop`:** flex column, align center, gap 5px, padding **`5px 0 0 0`** (transit pages use 20px), overflow clip.
- **Custom cursor (FX1):** component `arrow` (`gL1kAKQMS`), variant `i_CYhJ0i7`, follow false.
- **Root transition (FX10):** spring 0.4s, bounce 0.2.
- **Draft status:** unverified.

Shadows SH-main (FX19) / SH-card (FX20), appear animation FX5, `menu item` component and token key: see `transit.md` header. Pinch uses a lighter "box" style: fill `rgba(225, 236, 244, 0.5)` (Blue-gray @ 50%), no shadow.

---

### 1. Header — `header`
Flex column, align center, justify center, gap 10px, padding `20px 0 0 0`, width fill, overflow clip. **The nav lives inside the header on this page.**

#### 1a. `nav_3` instance
Variant **`Pinch`** (`azg8eAv6q`). scrollVariantEffect FX11 (→ `works` when dangling target `vMWOIw46y` in view; no-op).

#### 1b. Title row
Flex row center, gap 10px, padding `100px 0 20px 0`.
- **H2** Heading 2, left, width 80%, link style `sYLX8smPQ`: “Pinch: A wish-list app that encourages mindful purchases you won't regret”

#### 1c. `picture` (`id="picture"`)
Width fill, height fit-image, radius 20px, overflow clip; image https://framerusercontent.com/images/28YYwJrmwtypq1DgqngscP7XI.png (`pinch header.png`), position center/top. Scroll transform (viewport edge "end"): scale 1 → 0.8, where the end target on desktop is the picture node itself (`zd9Iclxbm`) rather than `#overview` as on the transit pages — likely a copy slip; on phone the target is `#overview`. Exact scroll range unverified.

### 2. Body — `overview` wrapper
Flex row, align start, gap 10px, width 80% (no justify set → start).

#### 2a. Sticky `side nav`
Width 1fr, height 99vh, sticky top 5px, z 2, fill Light blue, radius 20px, padding-top 60px, column align start, gap 10px, overflow clip, FX5 appear.
Seven `menu item`s (start passive; Color darker grey, hover Black, active Black):

| Label | Link | Active when in view | Passive when |
|---|---|---|---|
| Overview | `/pinch#overview` | `#overview` | `#challenge` |
| Challenge | `/pinch#challenge` | `#challenge` | `#solution` (+ dangling `qLy5YNOBy`, a node on another page) |
| Solution | `/pinch#solution` | `#solution` | User Research block (`#research`, first one) (+ dangling) |
| Research | `/pinch#research` | `#research` (User Research block) | `#usability-testing` |
| Decisions | `/pinch#usability-testing` | `#usability-testing` | `#user-outcome` (+ dangling) |
| User outcome | `/pinch#user-outcome` | `#user-outcome` | `#reflection` (+ dangling) |
| Reflection | `/pinch` (no anchor — likely a bug; should be `#reflection`) | `#reflection` | — |

#### 2b. `main` card
No element id. Width 5fr, flex column, **align center**, gap 60px, padding **`60px 0 30px 0`** (no side padding on desktop), radius 20px, overflow clip, z 2, shadow SH-main, FX5 appear. Section anchors have scroll-margin-top 20px. Children with fractional widths (`0.85fr`, `0.8fr`, `0.6fr`) are Framer cross-axis fractions ≈ that share of the column width.

##### 2b-1. `overview` (`id="overview"`)
Column, align start, gap 5px, width fill.
- h6 Heading 6: “As customers, we value speed because its convenient. But with speed comes certain challenges, accidental presses, and impulse purchases. Pinch encourages users to take their time, think through their choices, and make thoughtful decisions. By inputing their wish-list items and locking them for a period of time, users are encouraged to reflect on their choice and reduce unnecessary spending.”

##### 2b-2. `image`
Width fill, height fit-image, radius 0, background https://framerusercontent.com/images/S1mefL4wIgIXUtIcev1tU0tGAw.png (`pinch header.png` — a different asset from the hero).

##### 2b-3. (hidden) `video` — see Hidden layers.

##### 2b-4. `table` (meta)
Row, align start, gap 39px, width fill. Four columns (column, align start, justify center, **gap 30px**, width 1fr). Label p Body darker grey; values p Body Black inside a `roles` sub-stack (column, gap 10px, width auto; first one align center, others align start).
- ROLE — “UI/UX Designer” / “Product Design” / “Service Design”
- DISCIPLINES — “UX research” / “Usability testing” / “Prototyping”
- TOOLS — “Figma” / “Illustrator”
- TIMELINE — “2 Weeks” (directly in column, no sub-stack)

##### 2b-5. `problem` (`id="challenge"`)
Border-top 2px solid Blue-gray, padding-top **40px**, column center, gap 10px, width fill.
- h5 Heading 5, color Grey: “The Challenge”
- h6 Heading 6: “In a digital world of impulse purchases and instant gratification, encouraging users to slow down and think about their choices.”
- p Body: “Investigating users shopping habits and online e-commerce sites revealed manipulative tactics that encourage users to stay in a feedback loop of endless scrolling. ”

##### 2b-6. `pictures` (3 video cards)
Row, align center, justify center, gap 10px, width 0.85fr. Each `box`: fill rgba(225,236,244,0.5), radius 20px, padding 5px, column align start, gap 5px, height 1fr, width 1fr.
Each contains a `Video` (width fill, radius 16px, transparent bg, controls off, volume 25, **startTime 2s**) then a caption frame (column, align start, padding `10px 0 10px 10px` — box 2 is `10px 0 0 10px`) with an h2 numeral in Heading 2 (width auto) and a p Body in Dark blue.
1. Video https://framerusercontent.com/assets/L6zz9JR2kd6cVyW2afgNIIj3GE.mp4 (`vid_1.mp4`). “1.” / “Satisfying feedback encourage Impulse purchases, becoming an emotional outlet ” (text-align start)
2. Video https://framerusercontent.com/assets/Rpv8vHIgfn0TrAzC6w2i37NkXYg.mp4 (`vid_2.mp4`), **loop: true** explicitly. “2.” / “Platforms manipulate emotional triggers & create artificial needs”
3. Video https://framerusercontent.com/assets/0Ld5DhCEuPyHzZrCZgMF0PL0s.mp4 (`vid_3.mp4`). “3.” / “Pushy prompts pressures users to take action without much thought”
(Autoplay/muted not overridden → Framer Video defaults; unverified. srcUrl placeholder MLWPbW1dUQawJLhhun3dBwpgJak.mp4 unused.)

##### 2b-7. `Ideation` (`id="solution"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Heading 5 Grey: “Key Solution”
- h6 Heading 6: “Creating meaningful breaks and categorization that encourages natural pauses in the decision making process”
- p Body: “By encouraging a brief pause, this user flow invites users to step out of autopilot and make conscious decisions regarding their personal goals. ”

##### 2b-8. `image`
Width 0.8fr, height fit-image, radius 20px; https://framerusercontent.com/images/s6iyEl5sNybWnI82XqAwIcqhLz0.jpg (`key_solution_1.jpg`).

##### 2b-9. `pictures` (key solutions #2/#3)
Row, center, gap 10px, width fill. Two `box`es (fill rgba(225,236,244,0.5), radius 20px, padding 5px, gap 5px, height 1fr). Each: image (width fill, fit-image, radius 20px) + text frame (column, gap 8px, padding `10px 0 10px 10px` / second `10px 0 0 10px`).
1. https://framerusercontent.com/images/sQIddncT2FBcyZX6UoJuDjbmxNY.jpg (`key_solution_2_1.jpg`)
   - h5 Heading 5 Grey “#2 Key Solution”
   - h6 Heading 6 “Artificial lock on items for a specified time”
   - p Body “Several prompts were added for users to categorize their feelings and consider how certain purchases make them feel without implicitly mentioning financial goals. Additionally a summary page so users are aware of what information they shared. ”
2. https://framerusercontent.com/images/Es1TraMPyHY8rTApKbxvtNF2Xk.jpg (`key_solution_3_1.jpg`)
   - h5 Grey “#3 Key Solution”
   - h6 “Encouraging reflection helps users process their choice and experience more clearly”
   - p Body (identical copy to #2, verbatim): “Several prompts were added for users to categorize their feelings and consider how certain purchases make them feel without implicitly mentioning financial goals. Additionally a summary page so users are aware of what information they shared. ”

##### 2b-10. `Ideation` (`id="research"`) — User Research
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, **row**, align center, justify center, gap 8px.
- Text column (width 1.5fr, column center, gap 8px):
  - h5 Grey “User Research”
  - h6 Heading 6 “Overall, all users make multiple unplanned purchases in a month”
  - p Body “A survey of 18-30 Year olds revealed…”
- Image (width 1fr, fit-image, radius 20px): https://framerusercontent.com/images/wPErTSKHW0YcqT1CjiqD63UGWk8.jpg (`user research_1.jpg`)

##### 2b-11. `hmw` — dark stats card
Fill Dark blue-gray #22262F, radius 20px, padding `40px 40px 40px 20px`, column align start, gap 20px, width fill. Three label + stat-row pairs. Labels: h5 Heading 5 color rgb(201, 228, 246). Stat rows: row, align center, gap 20px (third row 30px). Numbers: h2, Bricolage Grotesque 400, 5rem, letter-spacing -0.06em, centered, Blue-gray, width auto. Descriptions: h6 Heading 6, Blue-gray, width fill.
1. “Tracking purchases ” — “43.5%” — “The majority 43.5% of users only use their bank or credit card statement to track their purchases. ”
2. “Common wait times” — “40.9%” — “Most users (40.9%) wait around 1 week before making a non-essential purchase over $50 CAD.”
3. “User satisfaction” — “1 h” — “Those who waited for longer periods of time reported they were satisfied with their purchase unlike those who waited only 1 hour.”

##### 2b-12. `Ideation` (also `id="research"` — duplicate id) — quote
Row, align **end**, justify center, gap 8px, padding `0 10px`.
- Image (width 0.6fr, fit-image, radius 20px): https://framerusercontent.com/images/rI4zjLtSvz2vhqZxfX2mrseAjvw.jpg (`user research_2.jpg`)
- Text (width 1.5fr, column center, gap 8px, padding-bottom 10px), all text-align start:
  - h4 Heading 4: “"Trying to save money or I didn’t have space to put it.." ”
  - p Body Small: “— Anonymous 19 year old user ”
  - p Body: “Most user sentiment reveal cost and clutter are the main reasons they worry about spending unneccessarily. They feel it could be allocated more productively such as housing, tuition, and meals. ”

##### 2b-13. `hmw` — How Might We
Fill Dark blue-gray, radius 20px, padding `40px 20px`, column align start, gap 20px.
- p Body Blue-gray: “HOW MIGHT WE”
- h6 Heading 6 (no explicit color; unverified — must read on dark bg, likely Light blue/Blue-gray in live site): “Design an experience that encourages pause, reflection, and purchases that align with personal goals?”

##### 2b-14. `Ideation` — The Idea (no id)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “The Idea”
- h6 “Designing a step by step data-input process that prioritizes a calm and confident user experience”
- p Body “By breaking down the data input process users are able to take measured steps to input an item, think about how it makes them feel, and exercise self-discipline without explicitly considering its value relative to one's goals.”

##### 2b-15. `image`
Width fill, fit-image, radius 0: https://framerusercontent.com/images/ZkrN55PDcbP5jfLHo5dLSxvIonA.png (`Wireframe copy.png`)

##### 2b-16. `Ideation` (no border)
Column center, gap 8px, padding `0 10px`.
- h6 “Subtly encouraging users to consider the opportunity cost of an item”
- p Body “Opportunity cost measures the value of the next best alternative sacrificed. When users are choosing between purchasing an item or not, they consider where else the value could be spent. This could be anything from housing, food, clothing, even another fun purchase. Filtering items to different categories such as essentials, fun, work, and other custom inputs adds an implicit value to the object in that person’s life. If the item is valuable and necessary, the users are less likely to regret their purchase decision.”

##### 2b-17. `image`
Width fill, fit-image, radius 0: https://framerusercontent.com/images/vH8AhgVg7VQuGVPnHpR9ORWj8.png (`Wireframe.png`)

##### 2b-18. `Ideation` (`id="usability-testing"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “Usability testing”
- h6 “Gathering insights from 4 participants through static evaluation markup of high-fidelity wireframes”
- p Body “4 undergraduate students were asked to annotate on a static screen what they thought different elements did. Each participant was given five minutes to capture their first impressions of the UI without overthinking.”

##### 2b-19. `images` (grid)
CSS grid, 2 columns (min column width 50px), 2 rows auto height, gap 60px, align center, width fill. Four images (width fill, fit-image, radius 0):
- https://framerusercontent.com/images/Vj5zb73w9UDH00sLf26wQezGoD8.jpg (`participant_1.jpg`)
- https://framerusercontent.com/images/T5mpE6oQOTdHnPHSmP6CoqZk0M.jpg (`participant_2.jpg`)
- https://framerusercontent.com/images/T7kr3LQMgqmAZsNGRpIw0b036kw.jpg (`participant_3.jpg`)
- https://framerusercontent.com/images/aempNevrMxE13dVbtO18WtW6UAQ.jpg (`participant_4.jpg`)

##### 2b-20. `pictures` — what went right / wrong
Row, center, gap 10px, width fill. Boxes: fill rgba(225,236,244,0.5), radius 20px, padding `20px 20px 30px 20px`, column align start, gap 8px (first height 1fr, second height auto).
- h6 “What went right” / text (no preset/tag set — default paragraph; unverified): “Core calendar functions and locking mechanism are understood Filter/tags and their function is clear to user. Navigation bar and what each button does.”
- h6 “What went wrong” / “Users don’t implicitly understand what true cost indicates. Currency conversion user interface confuses users. Calendar is lacking information and clarity.”
(Each body is one text node; likely line-broken per sentence in Framer — unverified.)

##### 2b-21. `Ideation` (`id="user-outcome"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “Redesign”
- h6 “Adjusting UI based on user insights by restructuring or adding information and evaluating its format”
- p Body “Taking into consideration usability testing to adjust design for calendar, item card, and home page. Main objective is to clarify information architecture and provide more flexibility in options while still keeping the design simple and condensed.”

##### 2b-22. (hidden on desktop/tablet) `images redesign` — see Phone.

##### 2b-23. `project_1` (tabs)
Fill Light blue, radius 20px, padding 10px, height 550px, column, gap 20px, overflow visible (no shadow).
- **SmoothTabs** code component, width/height fill. items: “Item card”, “Item bottom sheet”, “Calendar”, “Onboarding”. align start, gap 2, panelGap 9, containerPadding **0px**, uiBar (barBg Blue-gray, barBorder Light blue, barPadding 4px, radius 20px, no bar shadow, pillColor Light blue, pillInset 0, **no pill shadow**), uiTabs (tabPadding `10px 15px`, inactive darker grey, active Black), font Poppins regular 0.8rem lh 1em, transition spring stiffness 600 / damping 40 / mass 0.4.
- Panels (563.5px wide, fit-image, radius 20px):
  1. https://framerusercontent.com/images/2hCRbwdeOEg4AMrmknf40qQsa7s.jpg (`item card.jpg`, 1834×976)
  2. https://framerusercontent.com/images/twzEYqOqTUdUYSABruhWdk5txqI.jpg (`bottom sheet.jpg`)
  3. https://framerusercontent.com/images/7L6Iu0kkg6Kuh23CTBi4kSndsGU.jpg (`calendar.jpg`)
  4. https://framerusercontent.com/images/r3lU1gX5tBetWLrFsXRefdl5Ck.jpg (`onboarding.jpg`)

##### 2b-24. `image` — prototype video + link
Fill Light blue, radius 20px, column center, width fill.
- `Video`: https://framerusercontent.com/assets/OxOdAFJ3QPF2iqHajzjrq27y2w.mp4 (`Pinch_demo copy.mp4`), radius 16px, transparent bg, controls off, volume 25.
- Link row (`Ideation`): row, center/center, gap 8px, padding `20px 10px 0 10px`:
  - Icon “Link” (icon set `E1vFg1A6wcWAGuFi9Hz1`, unverified library), 24×24, color Dark blue, stroke/weight control = 2.
  - h5 Heading 5 Dark blue, link style `Link 2` (Dark blue): “Working prototype” → https://pinch-hermanto.vercel.app/ (new tab).

##### 2b-25. `Ideation` (`id="reflection"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “Reflection”
- h6 “Integrating AI into my design workflow”
- p Body “Experimenting with Figma MCP allowed different agents to create a 1 to 1 recreation of my design, this freed up more bandwidth to approach the project from a more user-centric approach. I focused heavily on the user experience, drawing on existing research which showed that slowing down the way users engage with content can help them engage with it more deeply. Through this, I was able to create a flow that encourages a mindful reflection in every stage of the project.”

##### 2b-26. `dev_4`
Width fill, fit-image, radius 20px: https://framerusercontent.com/images/LlaHl6ol5M0KL3GSjrUMk5aB30c.jpg (`AI workflow.jpg`).

##### 2b-27. `Ideation` (no border)
Column center, gap 8px, padding `10px 10px 0 10px`.
- h6 “Slowing down encourages reflection”
- p Body “Designing this experience revealed how deliberate decision making with clear thoughtful steps can create a more fulfilling experience. Slowing down the way content is presented can help users engage more deeply and promote their well being.”

##### 2b-28. `Footer` — variant light mode (`ojD3qzKeH`), width fill.

---

### Responsive changes

#### Tablet
- Root width 810px.
- `nav_3`: variant `tablet_pinch` (`WOypeBRYg`); scrollVariantEffect FX22 (no-op).
- `side nav`: width **0.5fr**, bottom 52px, centerAnchorX 47.78%.
- `main`: padding `25px 0 30px 40px`, width 2fr.
- Meta `table`: column.
- Video `pictures` (2b-6): column, width 0.75fr; boxes height auto. Numerals “2.” and “3.”: Bricolage Grotesque 400, 2.8rem, ls -0.06em, color Dark blue, align start (“1.” only gets text-align start, keeps Heading 2).
- Dark stats rows (2b-11): flex column, align start; numbers line-height 1.2em, text-align start.
- `images` grid: 1 column.
- `project_1` tabs: height 350px.
- `Footer`: `light mode_phone`.

#### Phone
- Root width 390px.
- `nav_3`: sticky top 0 / bottom 10px, bottom 0, z 1, visible; variant `tablet_pinch`.
- Title row padding `68px 0 30px 0`.
- `picture`: height 50vh, background position-y center; scroll transform scale 1.1 → 0.86 by `#overview`.
- `overview` wrapper: column, width 100%.
- `side nav`: hidden, height auto, min-height 0, z 4.
- `main`: padding `60px 30px 30px 30px`, width fill.
- Meta `table`: column, gap 29px.
- Video `pictures`: column, boxes height auto; “2.”/“3.” Bricolage 2.24rem ls -0.06em Dark blue, align start; “1.” align start.
- Key-solution `pictures` (2b-9): column, boxes height auto.
- User Research `Ideation` (2b-10): column; text column width fill.
- Dark stats rows: column; numbers line-height 1.2em, align start; third row gap 20px.
- Quote `Ideation` (2b-12): column; image and text width fill.
- `images` grid: 1 column.
- Right/wrong `pictures` (2b-20): column; second box height auto.
- `project_1` (SmoothTabs): **hidden**.
- `images redesign`: **visible**, flex column; its four images shown (each fit-image, radius 20px), in this order: https://framerusercontent.com/images/r3lU1gX5tBetWLrFsXRefdl5Ck.jpg (`onboarding.jpg`), https://framerusercontent.com/images/7L6Iu0kkg6Kuh23CTBi4kSndsGU.jpg (`calendar.jpg`), https://framerusercontent.com/images/twzEYqOqTUdUYSABruhWdk5txqI.jpg (`bottom sheet.jpg`), https://framerusercontent.com/images/2hCRbwdeOEg4AMrmknf40qQsa7s.jpg (`item card.jpg`). Container gap/padding not captured (unverified).
- `Footer`: `light mode_phone`.

#### Monitor
- None.

---

### Hidden / unused layers
- `video` (after the intro image, hidden): Video https://framerusercontent.com/assets/1aeOmZZYxv8WLWcEZuNvpec1IyU.mp4 (`Explore_demo.mp4`, 1440×1024), radius 16px; wrapper radius 20px with SH-card shadow.
- `images redesign` (hidden on Desktop/Tablet; phone-only replacement for the SmoothTabs block — see Phone).
- Off-canvas `dev_1`–`dev_4` frames used only as SmoothTabs panels.

---

## /lyft — Lyft Data & Privacy case study (long version)

| Property | Value |
|---|---|
| Path | `/lyft` |
| Framer page name | `Pro8` (page id `jS5EnCD0F`) |
| Status | Published (not draft) |
| Breakpoints | Desktop **primary** 1200–1439.98 (frame width 1200px) · Tablet 810–1199.98 (810px) · Phone ≤809.98 (390px) · Monitor ≥1440 (1440px) |
| Page background | Root frame `Desktop` fill = `Light blue` #F7FCFF |
| Custom cursor (whole page) | FX1 → component **arrow** (`gL1kAKQMS`), variant id `i_CYhJ0i7`, `follow: false` |
| Cursor on "Next" card | FX9 → component **case study** (`zP_I50P5q`), variant `case study` (`vuxNFOdcg`), `follow: false` |
| Root frame transition | FX10 = spring, duration 0.4s, bounce 0.2 (variant/layout transition on root, not a page transition) |
| Page transition | none set on the page (unverified – not exposed in outline) |

Shared values used below

- **Text presets**: Heading 2 (`EV7hUd4FC`), Heading 6 (`sz4zFFoD2`), Heading 6b (`vhb6vhF07`), Heading 5 (`ZAEH3U6Ad`), Body (`UeGLRL8T6`). Where no colour is given the text uses the preset's own colour.
- **Link style presets**: `sYLX8smPQ` (on the H2), `XNylX75vM` (on "Working Prototype") — names not resolved (unverified).
- **FX5 (appear on mount)**: `trigger:onMount`, threshold 0.5; enter from `opacity 0, y 10` → rest; spring duration 1s, bounce 0.2, delay 0; exit back to `opacity 0, y 10` with the same spring.
- **FX40 (appear in view)**: `trigger:onInView`, threshold 0.5, replay false; from `opacity 0, y 10` → rest; spring 1s, bounce 0.4.
- **FX19 shadow** (main card): `0px 0.5419685715969536px 0.32518114295817213px -1.0833333333333333px rgba(33, 43, 128, 0.16), 0px 2.0596799729191115px 1.2358079837514668px -2.1666666666666665px rgba(33, 43, 128, 0.15), 0px 9px 5.4px -3.25px rgba(33, 43, 128, 0.09)`
- **FX20 shadow**: `0px 0.6021873017743928px 0.6021873017743928px -1.0833333333333333px rgba(196, 233, 255, 0.33), 0px 2.288533303243457px 2.288533303243457px -2.1666666666666665px rgba(196, 233, 255, 0.31), 0px 10px 10px -3.25px rgba(196, 233, 255, 0.19)`
- **FX21 shadow**: `0px 0.5419685715969536px 1.842693143429642px -0.9166666666666666px rgba(180, 197, 209, 0.33), 0px 2.0596799729191115px 7.002911907924979px -1.8333333333333333px rgba(180, 197, 209, 0.32), 0px 9px 30.6px -2.75px rgba(180, 197, 209, 0.27)`
- **"Section divider" pattern**: `border-top: 2px solid Blue-gray (#E1ECF4)`, other sides 0, `padding-top: 20px`, `scroll-margin-top: 20px`, it is a scroll target (has an HTML `id`).
- **"Callout column" pattern (`table insert`)**: `border-left: 2px solid Dark blue (#1C6BA0)`, `padding-left: 10px`, flex column, center/center, gap 10px, width fill.
- All `layout=stack` frames below are flex; unless noted, children have `width: 100%` (1fr fill) and `height: auto`; `overflow: clip` is the default for frames listed as clip.

---

### 1. Root frame `Desktop`

Flex column, `align-items: center`, gap 5px, `padding: 20px 0 0 0`, width 1200px, height auto, overflow clip, fill Light blue.

Children in order: `nav_3` instance → `header` → `overview` (two-column body).

### 2. Top navigation — `nav_3` component instance

- Component `nav_3` (`yIBCF_xtb`), variant **`Lyft`** (`ks9mtpbDh`). Width/height auto.
- scrollVariantEffect FX11: `onScrollTarget`, threshold 0, replay true → switch to variant **`works`** (`mGNXBDs3H`) when target `vMWOIw46y` is in view. **That target node no longer exists** (dangling reference) — effectively inert.

### 3. `header`

Flex column, center/center, gap 10px, width fill, overflow clip.

#### 3.1 Title row (unnamed frame)
Flex row, center/center, gap 10px, `padding: 100px 0 20px 0`, width fill.

- **H2** (Heading 2, `text-align:left`, width 80%):
  > From 6 touchpoints to one: redesigning Lyft's privacy settings flow

#### 3.2 `picture` (hero image, `id="picture"`)
- Background image: https://framerusercontent.com/images/9vjUwaWyuSvHQjOAAOzFpVTE.png (`Lyft header.png`), position center/top; height = fit image (natural aspect ratio), width fill.
- `border-radius: 20px`, overflow clip, flex column (align start), gap 10px. Scroll target.
- **Scroll transform (styleTransformEffect)**: `trigger:onScrollTarget`, viewport `end`; keyframe 1 = `scale 1`, keyframe 2 (when target = this picture itself, `GcHRvxd3t`) = `scale 0.8`; opacity stays 1, no translation/rotation. I.e. the hero shrinks from 1 → 0.8 as it scrolls past the viewport end.

### 4. `overview` (body wrapper)

Flex row, `align-items: flex-start`, `justify-content: center`, gap 10px, width 80% (960px at 1200), overflow clip.

#### 4.1 `side nav` (sticky table of contents)
- Flex column, align start, gap 10px, `padding: 60px 0 0 0`, width `1fr` (flex 1), height **99vh**, `position: sticky; top: 5px`, `border-radius: 20px`, fill Light blue, overflow clip, z-index 2.
- Appear: FX5 (on mount fade/slide up).
- Seven **`menu item`** instances (component `fiQ4yH29K`; variants: `passive` B4nY7ibs9, `active` ieApPYYxk, `passive_light` EVjN3GUwl). All start in `passive`. Controls on every item: Color = darker grey (#6C758C), color hover = Black (#12121A), color active = Black.

| # | Label | Link | Active (`active` variant) while in view | Reset to `passive` when in view |
|---|---|---|---|---|
| 1 | Overview | `/lyft#overview` | `overview` section | `problem` section |
| 2 | Mission | `/lyft#problem` | `problem` | `solution` (Final solution) (+ dangling cross-page target `qLy5YNOBy`) |
| 3 | Solution | `/lyft#solution` | `solution` | `research` (Ideation) + dangling `qLy5YNOBy` |
| 4 | Research | `/lyft#research` | `research` | `decision` |
| 5 | Decisions | `/lyft#decision` | `decision` | `outcome` |
| 6 | User outcome | `/lyft#outcome` | `outcome` | `reflection` |
| 7 | Reflection | `/lyft#reflection` | `reflection` | — |

(FX33–FX39; all `onScrollTarget`, threshold 0, replay true. Note the item label "Mission" points to the THE PROBLEM section, "Solution" to FINAL SOLUTION, "Research" to IDEATION.)

#### 4.2 `main` (content card, `id="project"`)
- Flex column, `align-items:flex-start`, `justify-content:center`, **gap 60px**, `padding: 60px 40px 30px 40px`, width `5fr` (flex 5 vs side nav flex 1), height auto, `border-radius: 20px`, overflow clip, z-index 2, box-shadow FX19. No fill (transparent over Light blue). Appear: FX5.

Children top → bottom:

##### 4.2.1 `overview` (`id="overview"`)
Flex column, align start, gap 5px, scroll-margin-top 20px.
- **H6** (Heading 6): "Creating a Data & Privacy page with a tabbed interface that centralizes access to data and privacy settings, allowing users to navigate **one page** while reducing the stress of searching through fragmented information" — "one page" is bold.

##### 4.2.2 `image` (demo video)
Flex column center/center, width fill, fill Light blue, radius 20px, overflow visible, box-shadow FX20.
- **Video** (Framer built-in Video component), width fill, height auto. Source type Upload: https://framerusercontent.com/assets/DLzjmIXAS0XdBqC7IZDa4S4B2I.mp4 (`lyft demo.mp4`). `border-radius: 16px`, background transparent, controls **off**, volume 25. Autoplay/loop/muted not overridden → Framer Video defaults (autoplay, loop, muted — unverified).

##### 4.2.3 `table` (project meta)
Flex row, align start, gap 39px, width fill. Four `column`s (flex column, align start, justify center, gap 5px; last column gap 6px, width 1fr). Label = Body, darker grey #6C758C; value = Body, Black #12121A, each line a separate `<p>`.

| Label | Value lines |
|---|---|
| ROLE | UI/UX Designer · Product Design |
| DISCIPLINES | Interaction design · UX research · Usability testing · Prototyping |
| TOOLS | Figma · Illustrator |
| TIMELINE | 3 Weeks |

##### 4.2.4 `problem` (`id="problem"`) — section divider pattern, padding `20px 0 0 0`, flex column center, gap 5px
- Body: "THE PROBLEM"
- H6 (Heading 6): "Expanding on Lyft's existing Data transparency structure to lower user cognitive load."
- Body: "Research indicates users can find information about how their data is used and shared given enough time. However, it also showed how fragmented the current information architecture is."

##### 4.2.5 `original screenflow`
Flex column center, gap 10px, fill Light blue, radius 20px, overflow visible.
- Body: "Original screenflow"
- Image: https://framerusercontent.com/images/EcFzmTe55uYK09DJcsAYeKKF14.png (`high_1.png`), width fill, height fit-image, radius 16px.
- Image: https://framerusercontent.com/images/OQPkdEs2U2eMa4JkvrE3NHVKZa0.png (`high_2.png`), same sizing.

##### 4.2.6 `research plan`
Flex column center, gap 5px, `padding-left: 10px`.
- H6: "Informal interviews to understanding user privacy concerns"
- Body: "Initial interviews helped understand what information users seek from Lyft about their data and protection. "

##### 4.2.7 `table` (interview themes) — flex row, align start, gap 30px, padding 10px
Three `text_2` columns (flex column center, gap 15px, width 1fr). Each starts with a callout (`table insert`, left border 2px Dark blue) containing an **H5** (Heading 5, Black), followed by Body lines in darker grey #6C758C:

1. **What information is recorded** — "How user data is used, " / "Option to opt out of certain information being collected is buried under multiple interactions"
2. **Data transparency and reporting** — "Can the other party identify them after a safety incident?" / "What details are shared during the report"
3. **Protection with calls and messaging** (callout radius 0) — "What information the driver will be able to retain and vice versa" / "Voice recordings during calls" / "Data while messaging"

##### 4.2.8 `hmw` row
Flex row, center/center, gap 10px, overflow visible.
- **`findings` card**: fill Light blue, `border: 1px solid Blue-gray #E1ECF4`, radius 20px, `padding: 20px 20px 30px 20px`, flex row (align start, justify center), gap 20px, box-shadow FX21, width 1fr. Inner `text_2` (column, gap 5px, padding 0 10px):
  - Body, colour `rgba(108, 117, 140, 0.5)`: "FINDINGS"
  - Body: "Research shows users can find their data information given enough time. However, the current information architecture is fragmented. "
- **`hmw` card**: fill **Dark blue #1C6BA0**, radius 20px, padding `20px 20px 30px 20px`, height fill (stretches to match), gap 20px, box-shadow FX21, width 1fr. Inner `text_2`:
  - Body, colour `rgba(247, 252, 255, 0.5)`: "HOW MIGHT WE"
  - Body, Light blue: "Design a single, intuitive space where users can explore their data and privacy settings with clarity and confidence?"

##### 4.2.9 `Ideation` (`id="solution"`) — section divider, padding `20px 10px 0 10px`, flex column align start, gap 5px
- Body: "FINAL SOLUTION"
- H6: "Data & Privacy page centralizing all user privacy concerns"
- Body: "Taking into consideration all iterations and usability testing, a final solution with reduced interaction was prioritized and prototyped. "
- Link row (flex row, center, gap 5px, `padding-top: 20px`, width auto):
  - Text "Working Prototype" — Manrope 500, 1rem, letter-spacing -0.01em, line-height 1.4em, OpenType features `cv01, cv09, cv11, cv05, ss03` on, colour Grey #8D99B3, link style `XNylX75vM`. **Link**: https://www.figma.com/proto/MrDRjycWGPnlcy5fFBUECb/Visual-Research-Project-3?node-id=62-710&viewport=787%2C-74%2C0.32&t=puXQxx9A5swRC7Sv-1&scaling=scale-down&content-scaling=fixed&page-id=62%3A638 — opens in **new tab**.
  - Icon "Link Anchor Chain 3" (icon set `E1vFg1A6wcWAGuFi9Hz1`), 19×19px, colour Dark blue #1C6BA0, stroke/weight control = 2.

##### 4.2.10 Final screenflow image (`image 1`)
https://framerusercontent.com/images/z3QhoJXOIEfYmWph43IjkZJ1kFM.png (`final screenflow_Lyft.png`), width fill, height fit-image, radius 16px.

##### 4.2.11 `solution pictures`
Flex column center, gap 15px. Two `pictures` rows (flex row, align start, justify center, gap 10px). Each `box`: fill Light blue, padding 10px, radius 20px, flex column align start, overflow visible, width 1fr (gap 5px in row 1, 10px in row 2). Each box: image frame (width fill, **height 200px**, aspect ratio 1.03, radius 15px, background-image cover) → 10px spacer → H5 (Heading 5) → Body.

| Image | H5 | Body |
|---|---|---|
| https://framerusercontent.com/images/lnXd1KcWS0bG6VpiteUTzZTgvcQ.png (`sol_Lyft_1.png`) | Tabbed Interface | Which is intuitive to navigate and minimizes user cognitive load, dividing content into 2 |
| https://framerusercontent.com/images/q0VTfxNKv7TY9YVtjgtwKAmZ9g.png (`sol_Lyft_2.png`) | Button styled tabbed interface | To maintain ease of navigation but creating a distinct difference between the subpages and the main 2 categories above. |
| https://framerusercontent.com/images/NZAcOnWFgulXWU6i4LBkEc1w56o.png (`sol_Lyft_3.png`) | Mutually Exclusive Options | Clear colloquial language to clarify options for sharing data with third party companies, additionally utilizing **mutually exclusive options** to ensure users can’t chose both outcomes. |
| https://framerusercontent.com/images/0dqn4fMrdISDguDNqJCdWzS8s.png (`sol_Lyft_4.png`) | Default state: open | Done to pique user interest and show how information is displayed in a simplified way. This is meant to encourage users to explore and open the following 2 banners. |

Row 1 = first two boxes, row 2 = last two.

##### 4.2.12 `Ideation` (`id="research"`) — section divider, padding `20px 10px 0 10px`, flex column center, gap 5px
- Body: "IDEATION"
- H6: "Defining the research direction and methodology"
- Body: "Identifying initial research assumptions and knowledge gaps."

##### 4.2.13 `table` (assumptions / methods / insights) — flex row, align start, gap 30px, padding 10px
Same 3-column callout pattern as 4.2.7 (H5 Black in callout, body lines Body darker grey):

1. **Assumptions** — "Based on initial understanding of the ride-sharing experience, users’ privacy-related concerns tend to fall into 2 main areas:" / "What data drivers see" / "What data Lyft stores"
2. **Research Methods** — "**AS-IS, TO-BE Analysis** to identify gaps in clarity, structure, and access" / "**Concept modeling** to understand relationships between the platform, passengers, and drivers" / "**Emotion-based evaluation** to assess user sentiment toward proposed solutions" (bold lead-ins)
3. **Early Insights** — "Privacy and data information is available however distributed across multiple touchpoints" / "When information is condensed, users may not fully engage with it"

##### 4.2.14 `wireframes` (text block; flex column center, gap 5px, padding 0 10px)
- H6: "Conducted Qualitative research to identify areas for improvement"
- Body: "AS-IS, TO-BE Analysis and Concept Modelling."

##### 4.2.15 `user journey map` (AS-IS / TO-BE)
Flex column center, gap 20px, padding 10px, fill Light blue, radius 20px, overflow visible, shadow FX20.
- https://framerusercontent.com/images/wtkYEeK7GiHzzFM0UKac9kUU.png (`As_is.png`) — width fill, fit-image, radius 16px
- https://framerusercontent.com/images/58AQ8Tr0CcdHl0vFS3nZVYTq2c.png (`To_be.png`) — same

##### 4.2.16 `user journey map` (concept model) — same container styling
- https://framerusercontent.com/images/1eqy2Sp3okTUxQCq078WCp6SRY.png (`concept model process.png`)

##### 4.2.17 `wireframes` text
- H6: "Using Benchmarking to Guide Solution Exploration"
- Body: "One of the biggest proponents of data transparency lately and empowering users is Apple, specifically how the app store details which data is linked to users and which are collected. "

##### 4.2.18 `user journey map` (benchmarking) — same container styling
Each image has `border: 0.5px solid Grid BG` (#DEE2E3 light / #1B1D1F dark), radius 16px, width fill, fit-image:
- https://framerusercontent.com/images/QQU6HDVXK0s5jkMkze6f0TVXA.png (`benchmarking_1.png`)
- https://framerusercontent.com/images/3FLAahgqsOrKZEdjMvcWHI.png (`benchmarking_2.png`)

##### 4.2.19 `wireframes` text
- H6: "Creating new wireframes"
- Body: "Developing solution based on existing Lyft design system, creating components and consolidating privacy information from various external web pages to include. "

##### 4.2.20 `project_1` — SmoothTabs gallery
Container: flex column (align start, justify center), gap 20px, padding 10px, width fill, **height 475.5px**, aspect ratio 1.48, fill **Blue-gray #E1ECF4**, radius 20px, overflow visible, shadow FX20.

- **`SmoothTabs`** (code component), width/height fill. Controls:
  - items (tab labels): `Components`, `Text content`, `Colours`, `Profile pictures`
  - panels (canvas frames, each 534×300 with image fill):
    1. Components → https://framerusercontent.com/images/qmZTaFLEvMGPdPpEnRq5feXlTE.png (`components.png`)
    2. Text content → https://framerusercontent.com/images/C77ZMFqbI5u8LoHE7w0104dO3iU.png (`info.png`)
    3. Colours → https://framerusercontent.com/images/ybXv1DvR4WLZ7T5zf6DSEpKuTao.png (`colour.png`)
    4. Profile pictures → https://framerusercontent.com/images/3GhMOwJyEVtCzMrzovz7A972o.png (`profile.png`)
  - align `start`, gap 2, panelGap 9, containerPadding `2px`
  - uiBar: barBg Light blue, barBorder Light blue, barPadding 4px, radius 20px, no bar shadow, pillColor Blue-gray, pillInset 0, no pill shadow
  - uiTabs: tabPadding `10px 15px 10px 15px`, inactive colour darker grey #6C758C, active colour Black #12121A
  - font: Poppins regular, 0.8rem, line-height 1em, letter-spacing 0
  - transition: spring stiffness 600, damping 40, mass 0.4

##### 4.2.21 `decisions` (`id="decision"`) — section divider, padding `20px 10px 0 10px`, flex column center, gap 5px
- Body: "USER DECISIONS"
- H6: "2 Solutions were developed based on UX research"
- Body: "Two different iterations were considered for the final solution, the first focused on a condensed privacy statement while the second organizes the information with icons inspired by the Apple app store interface."

##### 4.2.22 `image` (solutions A/B)
Flex column center, gap 5px, padding 10px, fill Light blue, radius 20px, overflow visible (no shadow).
- https://framerusercontent.com/images/oHg3rZ2lmBjIIuAYfs0Fa2TZIo.png (`solution_a.png`) — fill width, fit-image, radius 16px
- https://framerusercontent.com/images/rancVuZP198NbsasnqoC9YV5c0.png (`solution_b.png`)

##### 4.2.23 `emoticon` text (flex column center, gap 5px, padding 0 10px)
- H6: "Conducted usability testing through emoticon score method with 50 participants aged 17-65"
- Body: "Used to determine which layout was more engaging and encourage users to read sensitive information. Three different screens are tested, 1 of the main interface to test intuitive navigation, and 2 different layout of data collection information."

##### 4.2.24 `image` (tests) — same container as 4.2.22
- https://framerusercontent.com/images/kCxVQKhbLM584xfQH62eyj0KQo.png (`test_1.png`)
- https://framerusercontent.com/images/iM4e1tGCpJetEiL0LQiNBfajomo.png (`Tests_2.png`)
- https://framerusercontent.com/images/2WFkjeoyNqiMwAvSSC2uDzuv8.png (`Test_3.png`)

##### 4.2.25 `outcome` (`id="outcome"`) — section divider, padding `20px 10px 0 10px`, flex column center, gap 5px
- Body: "OUTCOME"
- H6: "68% Users feel positively using the new "Data & Privacy" page"
- Body (2 paragraphs):
  > The final solution improves how users interact with Lyft’s privacy and data information by making it more structured, intuitive, and easier to navigate. By organizing content into clearly defined tabs and simplified decision points, users can quickly understand what data is collected, how it is used, and what control they have over it without feeling overwhelmed.
  >
  > This reduces cognitive load by breaking complex information into smaller, recognizable sections, allowing users to focus on one type of information at a time. Clear labeling and familiar interaction patterns, such as tabbed navigation and radio buttons with plain language, help users make decisions with greater confidence and less ambiguity.

##### 4.2.26 `image` (outcome video)
Flex column center, gap 5px, padding 10px, fill Light blue, radius 20px, overflow visible, shadow FX20.
- Video component — identical config to 4.2.2 (`lyft demo.mp4`, https://framerusercontent.com/assets/DLzjmIXAS0XdBqC7IZDa4S4B2I.mp4, radius 16px, no controls, volume 25).

##### 4.2.27 `reflectionm` (`id="reflection"`) — section divider, padding `20px 0 0 0`, flex column center, gap 5px
- Body: "REFLECTION"
- H6: "Reducing user cognitive load across different jurisdictions"
- Body (2 paragraphs):
  > This project highlights how improving data transparency is less about adding more information and more about how that information is structured and presented. By focusing on centralization, clear hierarchy, and familiar interaction patterns, the solution demonstrates how complex privacy concepts can be made more approachable and easier to navigate.
  >
  > The next meaningful iteration would also need to grapple with regulatory context. Lyft operates across multiple jurisdictions, and the privacy controls that make sense for a US user don't map cleanly onto what GDPR requires for users in the EU, where consent must be explicit, granular, and revocable in ways that go beyond what the current design accounts for. Designing a system that's compliant across frameworks, not just intuitive in one market, would be a significantly harder and more interesting problem.

##### 4.2.28 `project_1` — "Next" project card (link)
- Whole card is a link → `/transit` (same tab). Custom cursor FX9 (`case study` cursor). Appear FX40 (in-view fade/slide, spring bounce 0.4).
- Flex column (align start, justify center), gap 20px, `padding: 20px 20px 30px 20px`, width fill, fill **Dark blue-gray #22262F**, radius 20px, overflow visible.
- Body, Grey #8D99B3: "Next"
- Image: https://framerusercontent.com/images/CoiDoYOfKokfB9mjbWcTR6m7Sx0.png (`Project front page.png`), width fill, **height 320px**, radius 16px (cover).
- `text` (column, align start, gap 10px):
  - Pill (flex column center, padding `5px 15px`, radius 20px, fill Dark blue #1C6BA0, width auto): H5 (Heading 5), colour Blue-gray: "Product design"
  - `text_2` (column center, padding 0 10px):
    - H6 (Heading 6b), Light blue: "Rethinking Transit Accessibility for Older Adults"
    - Body, Grey #8D99B3: "Redesigning the Transit app with accessibility features to reduce user cognitive load while maintaining usability for older adults and everyone in between. "

##### 4.2.29 `Footer` component instance
Component `Footer` (`JabVPpd2s`), variant **light mode** (`ojD3qzKeH`), width fill, height auto. (Footer lives *inside* `main`.)

---

### 5. Responsive changes

#### Tablet (810–1199.98; root width 810px)
- `side nav`: adds `bottom: 52px`, `centerAnchorX: 47.78%` (positioning hints; still sticky).
- `main`: `padding: 25px 40px 30px 40px`; width `2fr` (side nav 1fr : main 2fr).
- Meta `table` (ROLE/…): `flex-direction: column`.
- Interview-themes `table` (4.2.7): `flex-direction: column`, gap 40px; its three `text_2` columns gap 10px.
- `solution pictures`: gap 10px; both `pictures` rows → `flex-direction: column`; the `sol_Lyft_2.png` image frame → height fit-image, aspect ratio removed.
- SmoothTabs container `project_1`: padding 8px. SmoothTabs: gap 0, containerPadding `0px`, font size **0.6rem** (Poppins regular, lh 1em).
- Footer → variant **light mode_phone** (`vDwdzi3iw`).

#### Phone (≤809.98; root width 390px)
- Title row: `padding: 68px 0 30px 0`.
- `picture`: height **50vh**; scroll transform changes to scale **1.1 → 0.86** with the end keyframe keyed to the `overview` section (`TfUUaQyRs`).
- Body `overview` wrapper: `flex-direction: column`, width 100%.
- `side nav`: **hidden** (visible false), height auto, min-height 0, z-index 4.
- `main`: `padding: 60px 30px 30px 30px`, width 1fr.
- Meta `table`: column, gap 29px.
- Interview-themes `table`: column, gap 40px; `text_2` gaps 10px.
- `hmw` row: column; the HMW card height auto.
- "Working Prototype" link icon: 12×12px.
- Both `pictures` rows: column.
- Assumptions `table` (4.2.13): column.
- SmoothTabs container: padding 5px. SmoothTabs: gap 0, tabPadding `3px 8px 3px 8px` (colours unchanged), font size **0.5rem**.
- Images `solution_a.png`, `solution_b.png`, `test_1.png`, `Tests_2.png`, `Test_3.png`: background position X 69.8% / Y 52.2%.
- "Next" card `project_1`: width 100%.
- Footer → **light mode_phone** (`vDwdzi3iw`).
- Note: no override shown for `nav_3` on Phone/Tablet for this page (it keeps variant `Lyft`).

#### Monitor (≥1440; root width 1440px)
- `picture` image swapped to https://framerusercontent.com/images/Euc7otuORvw2Fm8xvlwpLrP0JA8.jpg (`Lyft header.jpg`).
- FINDINGS body text (in `hmw` → `findings`) replaced with: "Lyft users can technically find their privacy setting,  but most don't bother. The information is scattered across 6+ screens with no clear entry point" (double space after the comma is in the source).
- SmoothTabs items reduced to `Components`, `Text content`, `Colours` (no "Profile pictures" tab).

### 6. Hidden / unused layers
- Side nav hidden on Phone only.
- Four 534×300 canvas frames (`component`, `info`, `colour`, `profile`) exist only as SmoothTabs panel sources — not rendered standalone.
- Dangling effect targets: `nav_3` scroll effect target `vMWOIw46y` (missing node); menu items 2/3 also reference `qLy5YNOBy`, a frame on a different page (`mwOU1_ii4`) — ignore in rebuild.

---

## /lyft_s — Lyft Data & Privacy case study (short version)

| Property | Value |
|---|---|
| Path | `/lyft_s` |
| Framer page name | `Pro9` (page id `gMiv0AR2f`) |
| Status | Published (not draft) |
| Breakpoints | Desktop **primary** 1200–1439.98 (1200px) · Tablet 810–1199.98 (810px) · Phone ≤809.98 (390px) · Monitor ≥1440 (1440px) |
| Page background | Root `Desktop` fill = `Light blue` #F7FCFF |
| Custom cursor (page) | FX1 → component **arrow** (`gL1kAKQMS`), variant id `i_CYhJ0i7`, follow false |
| Cursor on "Next" card | FX9 → component **case study** (`zP_I50P5q`), variant `case study`, follow false |
| Root transition | FX10 spring 0.4s bounce 0.2 |

This page is a trimmed copy of `/lyft` (see `docs/pages/lyft.md`). The structure, styling, shared shadows (FX19/FX20/FX21), effects (FX5, FX40), section-divider and callout patterns are **identical** unless listed here. Text presets: Heading 2, Heading 6, Heading 6b, Heading 5, Body.

---

### 1. Root frame `Desktop`
Flex column, center, gap 5px, `padding-top: 20px`, width 1200px, overflow clip, fill Light blue.

### 2. `nav_3` instance
Component `nav_3`, variant **`lyft summary`** (`ijWZ_Odg0`). scrollVariantEffect FX11 → variant `works` when dangling target `vMWOIw46y` in view (inert).

### 3. `header`
- Title row: flex row center, gap 10px, `padding: 100px 0 20px 0`.
  - **H2** (Heading 2, left aligned, width 80%): "Redesigning Lyft's scattered settings to a condensed privacy experience"
- `picture` (`id="picture"`): background https://framerusercontent.com/images/Euc7otuORvw2Fm8xvlwpLrP0JA8.jpg (`Lyft header.jpg`), center/top, fit-image height, width fill, radius 20px, overflow clip. Scroll transform: viewport end, scale 1 → 0.8 keyed to itself (`aAbE1EZCf`).

### 4. `overview` wrapper
Flex row, align start, justify center, gap 10px, width 80%.

#### 4.1 `side nav`
Identical styling to /lyft (sticky top 5px, height 99vh, padding-top 60px, flex 1, radius 20px, Light blue, z 2, FX5). Three `menu item`s (passive; Color darker grey, hover Black, active Black):

| # | Label | Link | Active while in view | Passive when in view |
|---|---|---|---|---|
| 1 | Overview | `/lyft_s#overview` | `overview` | `decisions` |
| 2 | Decisions | `/lyft_s#decisions` | (target `xSpzfCuRd` — **missing node**, so never activates) | `outcome` |
| 3 | User outcome | `/lyft_s#outcome` | `outcome` | `decisions` |

(FX41, FX42, FX43.) For a rebuild, wire item 2 to the `decisions` section.

#### 4.2 `main` (`id="project"`)
Flex column, align start, justify center, gap 60px, `padding: 60px 40px 30px 40px`, flex 5, radius 20px, shadow FX19, z 2, FX5.

1. **`overview`** (`id="overview"`, column, gap 5px): H6 "Creating a Data & Privacy page with a tabbed interface that centralizes access to data and privacy settings, allowing users to navigate **one page** while reducing the stress of searching through fragmented information"
2. **`image`** — Video (Light blue container, radius 20px, shadow FX20): https://framerusercontent.com/assets/DLzjmIXAS0XdBqC7IZDa4S4B2I.mp4 (`lyft demo.mp4`), radius 16px, no controls, volume 25, transparent bg.
3. **`table`** (row, gap 39px) — ROLE: "UI/UX Designer" / "Product Design"; DISCIPLINES: "Interaction design" / "UX research" / "Usability testing" / "Prototyping"; TOOLS: "Figma" / "Illustrator"; TIMELINE: "3 Weeks". Labels Body darker grey, values Body Black.
4. **`problem`** (divider pattern, padding `20px 0 0 0`, **no id / not a scroll target** here)
   - Body "THE PROBLEM"
   - H6 "Expanding on Lyft's existing Data transparency structure to lower user cognitive load."
   - Body "Research indicates users can find information about how their data is used and shared given enough time. However, it also showed how fragmented the current information architecture is."
5. **`original screenflow`** (column, gap 10px, Light blue, radius 20px): Body "Original screenflow"; images https://framerusercontent.com/images/EcFzmTe55uYK09DJcsAYeKKF14.png (`high_1.png`) and https://framerusercontent.com/images/OQPkdEs2U2eMa4JkvrE3NHVKZa0.png (`high_2.png`), width fill, fit-image, radius 16px.
6. **`hmw`** row (gap 10px):
   - `findings` card (Light blue, 1px solid Blue-gray border, radius 20px, padding `20px 20px 30px 20px`, shadow FX21): Body `rgba(108,117,140,0.5)` "FINDINGS"; Body "Research shows users can find their data information given enough time. However, the current information architecture is fragmented. "
   - `hmw` card (Dark blue fill, radius 20px, same padding, height fill, shadow FX21): Body `rgba(247,252,255,0.5)` "HOW MIGHT WE"; Body Light blue "Design a single, intuitive space where users can explore their data and privacy settings with clarity and confidence?"
7. **`Ideation`** (`id="decisions"`, divider pattern, padding `20px 10px 0 10px`, column align start, gap 5px)
   - Body "DECISIONS"
   - H6 "Data & Privacy page centralizing all user privacy concerns"
   - Body "Taking into consideration all iterations and usability testing, a final solution with reduced interaction was prioritized and prototyped. "
   - Link row (padding-top 20px, gap 5px): "Working Prototype" (Manrope 500 1rem, ls -0.01em, lh 1.4em, OT features cv01/cv09/cv11/cv05/ss03, Grey #8D99B3, link style `XNylX75vM`) → https://www.figma.com/proto/MrDRjycWGPnlcy5fFBUECb/Visual-Research-Project-3?node-id=62-710&viewport=787%2C-74%2C0.32&t=puXQxx9A5swRC7Sv-1&scaling=scale-down&content-scaling=fixed&page-id=62%3A638 (new tab) + icon "Link Anchor Chain 3" 19×19, Dark blue, weight 2.
8. **Final screenflow image**: https://framerusercontent.com/images/z3QhoJXOIEfYmWph43IjkZJ1kFM.png (`final screenflow_Lyft.png`), width fill, fit-image, radius 16px.
9. **`solution pictures`** (column, gap 15px; two rows gap 10px; boxes Light blue, padding 10px, radius 20px; image 200px tall, aspect 1.03, radius 15px; 10px spacer; H5; Body):
   - `sol_Lyft_1.png` https://framerusercontent.com/images/lnXd1KcWS0bG6VpiteUTzZTgvcQ.png — **Tabbed Interface** — "Which is intuitive to navigate and minimizes user cognitive load, dividing content into 2"
   - `sol_Lyft_2.png` https://framerusercontent.com/images/q0VTfxNKv7TY9YVtjgtwKAmZ9g.png — **Button styled tabbed interface** — "To maintain ease of navigation but creating a distinct difference between the subpages and the main 2 categories above."
   - `sol_Lyft_3.png` https://framerusercontent.com/images/NZAcOnWFgulXWU6i4LBkEc1w56o.png — **Mutually Exclusive Options** — "Clear colloquial language to clarify options for sharing data with third party companies, additionally utilizing **mutually exclusive options** to ensure users can’t chose both outcomes."
   - `sol_Lyft_4.png` https://framerusercontent.com/images/0dqn4fMrdISDguDNqJCdWzS8s.png — **Default state: open** — "Done to pique user interest and show how information is displayed in a simplified way. This is meant to encourage users to explore and open the following 2 banners. "
10. **`outcome`** (`id="outcome"`, divider, padding `20px 10px 0 10px`, column center, gap 5px)
    - Body "OUTCOME"
    - H6 "68% Users feel positively using the new "Data & Privacy" page"
    - Body "The final solution improves how users interact with Lyft’s privacy and data information by making it more structured, intuitive, and easier to navigate. "
11. **`project_1` Next card** — link `/transit` (same tab), cursor FX9, appear FX40; fill Dark blue-gray #22262F, radius 20px, padding `20px 20px 30px 20px`, gap 20px.
    - Body Grey "Next"
    - Image https://framerusercontent.com/images/CoiDoYOfKokfB9mjbWcTR6m7Sx0.png (`Project front page.png`), height 320px, radius 16px
    - Pill (Dark blue, padding `5px 15px`, radius 20px): H5 Blue-gray "Product design"
    - H6 (Heading 6b) Light blue "Rethinking Transit Accessibility for Older Adults"
    - Body Grey "Redesigning the Transit app with accessibility features to reduce user cognitive load while maintaining usability for older adults and everyone in between. "
12. **`Footer`** instance, variant light mode (`ojD3qzKeH`), width fill.

Sections removed vs /lyft: research plan + interview-themes table, IDEATION / research tables, AS-IS/TO-BE / concept model / benchmarking images, SmoothTabs gallery, USER DECISIONS + test images, outcome video, REFLECTION.

---

### 5. Responsive changes

#### Tablet (810px)
- `nav_3`: variant → `JSRP5yHo8` (id not found among nav_3's variants — unverified; probably a tablet Lyft-summary variant); scroll effect → FX22 (variant `tablet_works` `hindKwZ0F` when dangling target `vMWOIw46y` in view).
- `side nav`: `bottom: 52px`, centerAnchorX 47.78%.
- `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta `table`: column.
- `solution pictures`: gap 10px; both rows column; `sol_Lyft_2.png` frame → height fit-image, aspect ratio removed.
- Footer → light mode_phone (`vDwdzi3iw`).

#### Phone (390px)
- `nav_3`: `position: sticky; top: 0; bottom: 10px` (positionStickyBottom 10px, bottom 0), z-index 1, visible, variant `JSRP5yHo8` (unverified name).
- Title row: padding `68px 0 30px 0`.
- `picture`: height 50vh; scroll transform scale 1.1 → 0.86 keyed to the `overview` section (`iZ_GQzPUx`).
- `overview` wrapper: column, width 100%.
- `side nav`: hidden, height auto, min-height 0, z 4.
- `main`: padding `60px 30px 30px 30px`, width 1fr.
- Meta `table`: column, gap 29px.
- `hmw` row: column; HMW card height auto.
- Link icon: 12×12px.
- Both `pictures` rows: column.
- Next card: width 100%.
- Footer → light mode_phone.

#### Monitor (1440px)
- Root width 1440px.
- Side-nav item 2 "Decisions" hidden (visible false).

### 6. Hidden / unused layers
- Side nav hidden on Phone; "Decisions" menu item hidden on Monitor.
- Canvas frames `component`, `info`, `colour`, `profile` (534×300, `components.png`, `info.png`, `colour.png`, `profile.png`) remain on this page but no SmoothTabs references them here — unused.
- Dangling targets: `vMWOIw46y` (nav) and `xSpzfCuRd` (menu item 2).

---

## /foid — FOID design system & website case study (DRAFT)

| Property | Value |
|---|---|
| Path | `/foid` |
| Framer page name | `Pro3` (page id `Y7W41NMqE`) |
| Status | **DRAFT** (not published) |
| Breakpoints | Desktop **primary** ≥1200 (1200px) · Tablet 810–1199.98 (810px) · Phone ≤809.98 (390px). No Monitor breakpoint. |
| Page background | Root `Desktop` fill = **`Black` #12121A** (dark-themed page) |
| Custom cursor (page) | FX44 → component **case study** (`zP_I50P5q`), variant id `i_CYhJ0i7` (unresolved — unverified), follow false |
| Cursor on "Back" card | FX9 → **case study** component, variant `case study` |
| Root transition | FX10 spring 0.4s bounce 0.2 |

Shared values: FX5, FX40, FX19/FX20/FX21 — see `docs/pages/lyft.md` for exact CSS. Text presets: Heading 2, Heading 6, Heading 6b, Heading 5, Body. On this page body copy is mostly **Grey #8D99B3** and headings **Light blue #F7FCFF**.

**Dark card gradient** (used on many boxes): `linear-gradient(180deg, #12121A 0%, rgba(108, 117, 140, 0.5) 100%)`.

---

### 1. Root `Desktop`
Flex column, center, gap 5px, `padding: 5px 0 0 0`, width 1200px, overflow clip, fill Black.

### 2. `header`
Column, center/center, gap 10px, `padding-top: 20px`, width fill.
- **`nav_3`**, variant `QBqUecQqv` (unresolved id — unverified, presumably a dark/FOID variant), scroll effect FX11 (dangling → `works`).
- Title row (row center, gap 10px, padding `100px 0 20px 0`): **H2** (Heading 2, left, width 80%, colour Light blue): "Building FOID's Design system and website to reflect its community"
- **`picture`** (`id="picture"`): https://framerusercontent.com/images/mrhrY4lwBB09e2bpKw9ZKJcVjM.png (`FOID header.png`), center/top, fit-image, width fill, radius 20px, overflow clip. Scroll transform: viewport end, scale 1 → 0.8 keyed to itself.

### 3. `overview` wrapper
Row, align start, justify center, gap 10px, width 80%.

#### 3.1 `side nav`
Sticky top 5px, height 99vh, padding-top 60px, flex 1, radius 20px, **no fill**, z 2, FX5. Seven `menu item`s (variant passive) with Color = **Grey #8D99B3**, color hover = **Light blue**, color active = **Light blue**:

| Label | Link (as authored) | Active while in view | Passive when in view |
|---|---|---|---|
| Overview | `/transit#overview` | `overview` | `problem` |
| Mission | `/transit#problem` | `problem` | `hmw` (+ dangling `qLy5YNOBy`) |
| Solution | `/transit#hmw` | `hmw` | `ideation` + dangling |
| Research | `/transit` | `ideation` | `final` |
| Decisions | `/transit#final` | `final` | `outcome` + dangling |
| User outcome | `/transit#outcome` | `outcome` | `reflection` + dangling |
| Reflection | `/transit#reflection` | `reflection` | — |

(FX45–FX51.) Links still point at `/transit`; intended target is presumably `/foid#…` (unverified).

#### 3.2 `main` (`id="project"`)
Column, align start, justify center, gap 60px, padding `60px 40px 30px 40px`, flex 5, radius 20px, shadow FX19, z 2, FX5, no fill.

1. **`overview`** (`id="overview"`): H6 (Heading 6, Light blue): "FOID is a nonprofit Arts Collective focused on tackling mental health issues through performance and creative arts, having done community engagement throughout Canada and Northern America. "
2. **`image`** (fill Light blue, radius 20px, shadow FX20): Video, Upload https://framerusercontent.com/assets/KJoFlcHcERoGgtLmcP2Z79u8HnI.mp4 (`out.mp4`), **object-fit cover**, radius 16px, no controls, volume 25, transparent bg.
3. **`table`** meta (row, gap 39px; labels Body **Grey**, values Body **Light blue**, one `<p>` per line): ROLE "UI/UX Designer" / "Web Designer" / "Illustrator"; DISCIPLINES "Interaction design" / "Prototyping" / "Graphic design"; TOOLS "Figma" / "Illustrator" / "Framer" / "Procreate"; TIMELINE "3 months".
4. **`problem`** (`id="problem"`, `border-top: 2px solid darker grey #6C758C`, padding-top 20px)
   - Body Grey "THE PROBLEM"
   - H6 Light blue "Art-led advocacy wasn't reflected to users "
   - Body Grey "Mental health conversation, particularly surrounding Bipolar disorder are often clinical and uninviting. While FOID creates a space to approach difficult conversations through arts as an entry point, its existing branding and social media marketing didn't fully reflect its advocacy. Ineffective communication limits the visibility of the mission and reduces its impact."
5. **`pictures`** (row, center, gap 10px): 3 boxes — dark card gradient, padding 10px, radius 20px, gap 5px, height fill. Image 200px tall, aspect 1.03, radius 15px; caption Poppins 400 0.9rem lh 1.4em Light blue:
   - https://framerusercontent.com/images/hGVoyUjk9f315uUYxwpcghJg4.png (`prob1.png`) — "Inconsistent typographic style and margins within organizational branding material"
   - https://framerusercontent.com/images/jQamJ2ERcI7xFkKFP9MCfvn8oDU.png (`prob2.png`) — "Imagery style doesn't fully convey artistic nature of organisation"
   - https://framerusercontent.com/images/9AuV7199wFPaoK2UTiYfojnbgE.png (`prob3.png`) — "Inconsistent margins and padding within informational and marketing material"
6. **`research plan`** (column center, gap 5px, padding 0 10px): H6 Light blue "Research insight through Five Second Test to ascertain user thoughts and opinions"; Body Grey "Due to time and budgetary constraints from an organizational standpoint extensive UX research was avoided. Instead I focused on implementing simple, quick, and impactful method to gain more insight into areas of improvement. "
7. **`user journey map`** (dark card gradient, padding 10px, radius 20px, gap 5px, shadow FX20): image https://framerusercontent.com/images/17Pf1Q4tib2kcHu9HrgvVCmPNxg.png (`Color Pallette_V2.png`), height 300px, aspect 2.27, radius 16px; caption Poppins 0.9rem Light blue "Image shown for five second test".
8. **`table`** five-second results (row, align start, gap 20px; three columns, gap 6px/5px/5px):
   - Body Grey "Organizational Identity" → Body Light blue "Users understand the brand is about mental health and advocacy, however on average they didn't identify an association with artistic endeavours. "
   - Body Grey "Stand out elements" → Body Light blue bulleted list: "Bird motif was highly noticeable to users." • "Different fonts used to represent the brand."
   - Body Grey "Potential changes" → Body Light blue bulleted list: "Smaller text is difficult to read/identify." • "The wave motif frames the logo in a square shape, harder to adapt/represent in circular icons."
9. **`hmw`** (`id="hmw"`, row, gap 10px)
   - `findings` card: fill **darker grey #6C758C**, radius 20px, padding `20px 20px 30px 20px`, shadow FX21: Body Blue-gray "FINDINGS"; Body Light blue "Current branding doesn't highlight/identify art as part of the NGO, its signature."
   - `hmw` card: fill Dark blue #1C6BA0, same padding, height fill, shadow FX21: Body Blue-gray "HOW MIGHT WE"; Body Light blue "Create a website with a cohesive design system that highlights art-led mental health advocacy?"
10. Standalone H6 (Light blue): "The solution, a website reflects FOID's brand value, identity, and unique value proposition in the space of mental health awareness in Canada."
11. **`Ideation`** (`id="ideation"`, border-top 2px darker grey, padding `20px 0 0 0`): Body Grey "IDEATION"; H6 Light blue "Interviewing Stakeholders to uncover insights, needs, and constraints "; Body Grey "Conversations with Ishaa the founder highlighted information that should be included in the website, as well as design constraints to prioritize FOID's identity as an organization. "
12. **`Interview table`** — fill `linear-gradient(180deg, rgba(108, 117, 140, 0.5) 0%, rgb(0, 0, 0) 100%)`, padding 20px, radius 20px, column center, **gap 39px**; rows = flex rows gap 35px, three equal columns.
    - Header (Body Grey): "Insight" | "Needs " | "Identity (constraints)"
    - Row 1 (Body Light blue): "FOID has participated in events, conferences, and panel discussions all around the world." | "**Social media** channels including a Youtube channel, Spotify podcast, and instagram page." | "**Art based advocacy** to share and highlight works from community members"
    - Row 2: "As part of **engaging with the community**, dance videos, screenings, and more that should be included." | "The work Ishaa is doing is rooted in **academic** studies and publications" | "**Nuanced takes** on different experiences and narratives, all are welcome"
    - Row 3: "Highlighting the **members** that shape and built the organization to what it currently is." | "FOID is based on a **memoire** of the same name by the founder" | (preset colour, no override) "**Safe conversations** surrounding mental health and daily life. " followed by an empty paragraph.
13. Standalone H6 Light blue: "Exploring visual identity through benchmarking & moodboarding"
14. Two image cards (`user journey map`: fill Dark blue-gray #22262F, radius 20px, gap 5px, shadow FX20, no padding): images height 350px, aspect 1.95, radius 16px:
    - https://framerusercontent.com/images/4Hzhe2kcmYksGBFb66s51XC7Oiw.png (`benchmarking_2.png`)
    - https://framerusercontent.com/images/4VspoX5SiFxUYmlc7O4yIpF9RW4.png (`benchmarking.png`)
15. Standalone H6 Light blue: "Creating a concise site Map and simple navigation"
16. **SmoothTabs #1** (directly in `main`, width fill, **height 66vh**): items `Final proposal`, `Second proposal`, `Initial proposal` → panels:
    - `map_final` https://framerusercontent.com/images/wVE9vBnixklyGGqvSlv37Z2RI.png (`sidemap_after2.png`)
    - `map_second` https://framerusercontent.com/images/YzxhMn9IT0Iy3egFcJcD8WIV48.png (`sidemap_after.png`)
    - `map_initial` https://framerusercontent.com/images/1qD7ZCwwahf2nYghCs886wN0hCo.png (`site map_before.png`)
    - Config: align start, gap 2, panelGap 9, containerPadding 2px; uiBar barBg Blue-gray, barBorder Light blue, barPadding 4px, radius 20px, pillColor Light blue, pill shadow `0 1px 2px rgba(0,0,0,0.06)`; tabs padding `10px 15px`, inactive darker grey, active Black; Poppins regular 0.8rem; spring 600/40/0.4.
17. **`wireframes`** text (column center, gap 5px): H6 Light blue "Further developing imagery to strengthen mental health advocacy communication with users"; Body Grey "The bird is a key signifier for the organization's identity. Its cultural association with peace, calmness and gentle emotions are redesigned and reinforced by a sketch style to highlight FOID's artistic ties. "
18. **`imagery`** (column center, gap 10px): four `pictures` rows (row, gap 10px), each with two boxes (dark card gradient, padding 10px, radius 20px, gap 5px, shadow FX20, height fill). Image width fill, fit-image, radius 15px; caption Body Light blue.
    - Row 1: https://framerusercontent.com/images/pRKlAp0MZ53xNoXsCexv8NU2Q.png (`Background_A 2.png`) "Sketching different bird positions" | https://framerusercontent.com/images/m3xrmZ8ji4rhJei9pDX4z6Y9xc.png (`Background_A 3.png`) "Developing background imagery"
    - Row 2: https://framerusercontent.com/images/J9Ah8Qz4ZXzjfGrAdHcSZrQaRA.png (`Background_A 1.png`) "Reimagining wave imagery " | https://framerusercontent.com/images/x4avLDgjFMnhXavmfynwKTJI.png (`Background_A.png`) "Adding tree imagery to maintain theme"
    - Row 3: https://framerusercontent.com/images/pmwoPQVjJc0rjhtlmT332Oxl5M.jpg (`Background2.jpg`) "Second iteration bird imagery" | https://framerusercontent.com/images/NKbywClsRsWeNiGKB3bYvg5K44.jpg (`Background_1.jpg`) "Third iteration bird imagery"
    - Row 4: https://framerusercontent.com/images/8GV5FhxmBvOKi3SqXXKdLPWUVwQ.png (`Background_4.png`) "Reimagining wave imagery " | https://framerusercontent.com/images/4A32F7PqjS85W1wUQQpVPumdE.jpg (`Background_2.jpg`) "Adding tree imagery to maintain theme"
19. **`wireframes`** text: H6 Light blue "Modifying UI style guides"; Body Grey "The solution being proposed consist of a simplified version of the current Transit app design that enlarges text, removes buttons within banners, and utilizes clearer instructions to reduce user cognitive load. General design was done in Figma utilizing frames, auto layout, and spacing which is later imported into ProtoPie." (placeholder copy carried over from Transit — reproduce as-is)
20. **SmoothTabs #2** (width fill, height 66vh, same config as #1): items `Typography`, `Colours & Cards`, `Imagery` → panels `style_1` https://framerusercontent.com/images/Hra6bRopxYBU8iFTA7cy17IXO4.png (`UI Style Guide_1.png`), `style_2` https://framerusercontent.com/images/SW6JARkuN0zXQGVkXEZE8Lro9U.png (`UI Style Guide_2.png`), `style_3` https://framerusercontent.com/images/g5fjhVT0JLWAhh79sR10ETv7o.png (`UI Style Guide_4.png`).
21. **`text_2`** (`id="final"`, `border-top: 2px solid Dark grey #848B9A`, padding `20px 10px 0 10px`, column **align start**):
    - Body Grey "FINAL DESIGN"; H6 Light blue "A website reflecting FOID's core mission: nuanced narratives through art"
    - Body Grey "The final design includes several illustrations adapted from FOID's branding which subconsciously help user associate the organization with art. Additionally, cards were used to contain text to introduce colloquial language and a more interesting design while maintaining the minimalistic style."
    - Link row (padding-top 20px, gap 5px): "Check out the website" — Manrope 500 1rem, ls -0.01em, lh 1.4em, OT cv01/cv09/cv11/cv05/ss03, Grey, link style `sYLX8smPQ` → **https://findingorderindisorder.com/** (new tab); icon "Link Anchor Chain 3" 19×19, colour Blue-gray, weight 2.
22. **`video`** row (row, center, gap 10px): two Video instances (width 1fr each, object-fit cover, radius 16px, no controls, volume 25):
    - https://framerusercontent.com/assets/iYMzeiTSDOf32OH9JmElIL2t214.mp4 (`founder.mp4`)
    - https://framerusercontent.com/assets/WMEv9dUzXz7vo0Nd5SM4AZmgLdg.mp4 (`mission.mp4`)
23. **`text_2`** (`id="outcome"`, border-top 2px darker grey, padding `20px 0 0 0`): Body Grey "OUTCOME"; H6 Light blue "Positive feedback from the community"; Body Grey (2 paragraphs): "The website has been shared during mental health advocacy events throughout America and Canada, with many sharing positive feedback regarding the design, navigation, and layout of the website. In particular many have shared they've gained a clearer understanding of FOID's purpose and identity. " ¶ "Currently, the website is still being continuously improved as the organization expands its activities and engagement with the community. We are also continuously receiving feedback and iterating to make improvements. "
24. **`text_2`** (`id="reflection"`, border-top 2px darker grey, padding `20px 0 0 0`): Body Grey "REFLECTION"; H6 Light blue "Communication is key"; Body Grey "Creating this website and branding elements with Ishaa expanded my knowledge of communicating through visuals. Simple adjustments helped group content together or separate different categories which improved feedback received from the community. "
25. **`project_1`** "Back" card — link **`/lyft`** (same tab), cursor FX9, appear FX40; fill Dark blue-gray #22262F, radius 20px, padding `20px 20px 30px 20px`, gap 20px, width 100%.
    - Body Grey "Back"
    - Image https://framerusercontent.com/images/NZLZziVsrsP78Q3ZMNtwG3eSUE.png (`lyft front page.png`), height 366px, radius 16px.
    - Pill (Dark blue, padding `5px 15px`, radius 20px): H5 Blue-gray "Product design"
    - H6 (Heading 6b) Light blue "Giving Lyft Users Control Through Transparent Data"
    - Body Grey "Redesigns Lyft’s privacy experience by centralizing data information into one clear, accessible space, allowing users to see what data is collected, understand what is shared, and take control over their privacy settings without having to search across multiple areas."
26. **`Footer`**, variant **dark mode** (`HiH9N8zQJ`).

---

### 4. Responsive changes

#### Tablet (810px)
- `nav_3`: variant `JSRP5yHo8` (unresolved), scroll effect FX22.
- `side nav`: bottom 52px, centerAnchorX 47.78%. `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta table: column. Problem `pictures`: column, boxes height auto. Five-second `table`: column.
- `hmw` row: column; HMW card height auto.
- Both SmoothTabs: height 50vh.
- Footer → **dark mode_phone** (`FkqnPxltf`).

#### Phone (390px)
- `nav_3`: sticky top 0 / bottom 10px, z 1, visible, variant `JSRP5yHo8`.
- Title row padding `68px 0 30px 0`; `picture` height **40vh**, scroll transform scale 1.1 → 0.86 keyed to `overview`.
- `overview` wrapper column, width 100%; side nav hidden; `main` padding `60px 30px 30px 30px`, width 1fr.
- Meta table: column, gap 29px. Problem pictures: column (boxes height auto). Five-second table: column. `hmw`: column (card height auto).
- `Interview table`: gap 33px, padding 10px.
- SmoothTabs #1 (site map): height 250px, align center, gap 0, panelGap 8, containerPadding 0px, tabs padding `5px 8px`, inactive Grey, active Black, font Poppins variable wght 400, 0.6rem.
- `imagery`: all four rows column, boxes height auto.
- SmoothTabs #2 (style guide): height 250px, align center, gap 0, panelGap 8, tabs padding `5px 8px`, inactive Grey, active Black, font Poppins regular 0.6rem.
- "Check out the website" text: font-size 0.7rem; its icon 12×12px.
- `video` row: column.
- Footer → dark mode_phone.

### 5. Hidden / unused layers
- Side nav hidden on Phone.
- Two loose canvas frames named `primary` (nav-pill mock with "Home" text, hidden icons) — unused.
- Panel frames `map_*` and `style_*` exist only as SmoothTabs sources.
- Dangling scroll targets (`vMWOIw46y`, `qLy5YNOBy`).

---

## /prism — "Prism" case study (DRAFT)

| Property | Value |
|---|---|
| Path | `/prism` |
| Framer page name | `Prism` (page id `Ku2l4re_f`) |
| Status | **DRAFT** (not published) |
| Breakpoints | Desktop **primary** ≥1200 (1200px) · Tablet 810–1199.98 (810px) · Phone ≤809.98 (390px). No Monitor breakpoint. |
| Page background | Root `Desktop` fill = `Light blue` #F7FCFF |
| Custom cursor (page) | FX44 → component **case study** (`zP_I50P5q`), variant id `i_CYhJ0i7` (not among the listed variants `case study`/`cursor` — unverified), follow false |
| Cursor on "Next" card | FX9 → **case study** component, variant `case study` |
| Root transition | FX10 spring 0.4s bounce 0.2 |

Content note: this draft is a work-in-progress clone of the Transit case study. Only the H2, overview paragraph, video, ROLE/TIMELINE and THE CHALLENGE copy are Prism/Aritzia-specific; everything from the problem pictures down is Transit copy. Side-nav links also still point to `/transit#…`. Reproduce as-is.

Shared values: FX5 (on-mount fade up: opacity 0, y 10 → rest, spring 1s bounce 0.2), FX40 (in-view, threshold 0.5, once: opacity 0, y 10 → rest, spring 1s bounce 0.4), FX19/FX20/FX21 shadows — exact CSS in `docs/pages/lyft.md`. Additional shadows:
- **FX70**: `0px 0.5971439051427296px 1.0748590292569133px -0.1875px rgba(180, 197, 209, 0.18), 0px 1.8108796073283884px 3.259583293191099px -0.375px rgba(180, 197, 209, 0.23), 0px 4.786990141113346px 8.616582254004022px -0.5625px rgba(180, 197, 209, 0.37), 0px 15px 27px -0.75px rgba(180, 197, 209, 0.85)`
- **FX71** (inset, on tags): `inset -0.24087492070975713px 0.6021873017743928px 0.6485755729637492px -1.25px rgba(126, 137, 194, 0.58), inset -0.9154133212973828px 2.288533303243457px 2.4648258009163886px -2.5px rgba(126, 137, 194, 0.51), inset -4px 10px 10.77032961426901px -3.75px rgba(126, 137, 194, 0.2)`

Divider sections use `border-top: 2px solid Blue-gray #E1ECF4` unless stated (Outcome/Reflection use **5px solid Light blue** — effectively invisible on Light blue bg), padding-top 20px, scroll-margin-top 20px.

---

### 1. Root `Desktop`
Flex column, center, gap 5px, `padding: 5px 0 0 0`, width 1200px, overflow clip, fill Light blue.

### 2. `header`
Flex column, center/center, gap 10px, `padding: 20px 0 0 0`, width fill. (Here `nav_3` sits **inside** header.)
- **`nav_3`** instance, variant `JSRP5yHo8` (unresolved id — unverified), scroll effect FX11 (dangling target → `works`).
- Title row (row, center, gap 10px, padding `100px 0 20px 0`): **H2** (Heading 2, left, width 80%): "What if planning your entire trip came down to save or discard?"
- **`picture`** (`id="picture"`): https://framerusercontent.com/images/b6BshGUuxeU4Ur0J3GqTFNijbBY.png (`Headshot_prism.png`), center/top, fit-image height, width fill, radius 20px, overflow clip. Scroll transform: viewport end, scale 1 → 0.8 keyed to itself (`MtDdV2vkv`).

### 3. `overview` wrapper
Row, align start, justify center, gap 10px, width 80%.

#### 3.1 `side nav`
Sticky (top 5px), height 99vh, padding-top 60px, flex 1, radius 20px, Light blue, z 2, FX5. Seven `menu item`s (passive; colour darker grey, hover/active Black):

| Label | Link (as authored) | Active while in view | Passive when in view |
|---|---|---|---|
| Overview | `/transit#overview` | `overview` | `problem` |
| Mission | `/transit#problem` | `problem` | `hmw` (+ dangling `qLy5YNOBy`) |
| Solution | `/transit#hmw` | `hmw` | `ideation` + dangling |
| Research | `/transit` | `ideation` | `final` |
| Decisions | `/transit#final` | `final` | `outcome` + dangling |
| User outcome | `/transit#outcome` | `outcome` | `reflection` + dangling |
| Reflection | `/transit#reflection` | `reflection` | — |

(FX63–FX69.) For a rebuild these links should presumably be `/prism#…` (unverified intent).

#### 3.2 `main` (`id="project"`)
Column, align start, justify center, gap 60px, padding `60px 40px 30px 40px`, flex 5, radius 20px, shadow FX19, z 2, FX5.

1. **`overview`** (`id="overview"`): H6 (Heading 6): "Redesigning the Aritzia app to integrate a social inspired shopping experience and "Review Order" page which reinforces purchase confidence while encouraging continued product exploration. This creates an opportunity to increase overall sales and drive higher purchase values."
2. **`image`** (Light blue, radius 20px, shadow FX20): Video, Upload https://framerusercontent.com/assets/1aeOmZZYxv8WLWcEZuNvpec1IyU.mp4 (`Explore_demo.mp4`), radius 16px, no controls, volume 25, transparent bg.
3. **`table`** meta (row, gap 39px; labels Body darker grey, values Body Black, one `<p>` per line): ROLE "UI/UX Designer" / "Product Design" / "Service Design"; DISCIPLINES "Interaction design" / "UX research" / "Usability testing" / "Prototyping"; TOOLS "Figma" / "Illustrator"; TIMELINE "1 month".
4. **`problem`** (`id="problem"`, divider, padding `20px 0 0 0`)
   - Body "THE CHALLENGE"
   - H6 "Driving more purchases while keeping the experience intuitive, simple, and user-friendly"
   - Body "The challenge is to encourage users to naturally discover and consider additional products without disrupting their flow. This involves rethinking key touchpoints in the journey, particularly the review order stage and product browsing experience to feel more seamless, inspiring, and easy to navigate."
5. **`pictures`** (row, center, gap 10px). Three `box`es: Light blue, padding 10px, radius 20px, shadow FX20, gap 5px, height fill, width 1fr. Image frame 200px tall, aspect 1.03, radius 15px; Body caption.
   - https://framerusercontent.com/images/WF0PTYSUlVcZGig2Emh0EdmF4.png (`pro1.png`) — "Horizontal scroll within vertical scroll page confused users "
   - https://framerusercontent.com/images/jvyfcNLxSZovPllKIf3Kh48fkEI.png (`pro2.png`) — "Gesture based exits caused accidental exits"
   - https://framerusercontent.com/images/RLb1TJ21UVMji3jeQh1AMHPJswE.png (`pro3.png`) — "Smaller icons are difficult to identify"
6. **`research plan`** (column center, gap 5px, padding 0 10px)
   - H6 "Formulating a research plan to better understand users mismatched interaction"
   - Body "A **KWHL** **Table** was constructed to understand personal bias and re-evaluate key research points moving forward with the project. Key feature being evaluated was how cognitive constraints could affect the user journey flow. "
7. **`table`** KWHL (row, align start, gap 10px):
   - `findings` (Light blue, radius 20px, shadow FX20, height fill, gap 20px): text_2 (gap 10px, padding 0 10px): Body Black "What do I currently know?"; Body Small darker grey "Users who are older/unfamiliar with public transport struggle to understand icons and symbols that the younger generation do, this makes apps with complex designs like transit difficult and confusing to use. "
   - `hmw` (no fill, `border-left: 3px solid Light blue`, padding-left 20px, radius 0, shadow FX20): Body Black "What I need to find out?"; Body Small darker grey **bulleted list**: "Which part of the interface is difficult to understand?" • "What information is the most important for the user to know? " • "Which information is unnecessary in a simplified version of the app?"
   - `hmw` (same): Body Black "How will I find information?"; Body Small darker grey bulleted list: "Conducting usability testing through interviews" • "Researching different solutions for industry benchmarking"
8. **`hmw`** (`id="hmw"`, row, gap 10px)
   - `findings` card: Light blue, `border: 0.5px solid Grid BG`, radius 20px, padding `20px 20px 30px 20px`, shadow FX21: Body "FINDINGS"; Body "Users with cognitive challenges struggle to navigate the app due to multiple gesture based interactions."
   - `hmw` card: fill Blue-gray #E1ECF4, 0.5px Grid BG border, radius 20px, same padding, height fill, shadow FX21: Body "HOW MIGHT WE"; Body "Simplify the user interface of the transit app while retaining necessary information?"
9. **`Ideation`** (`id="ideation"`, divider, padding `20px 10px 0 10px`)
   - Body "IDEATION"; H6 "Implementing Moderated Usability Testing"
   - Body "Interviews were conducted to identify specific thoughts and opinions surrounding the usability and information architecture of the product. Participants were asked to simulate heavy cognitive load by holding items in their other hand and playing white noise in the background to increase their cognitive load. "
10. **`Interview tabke`** (sic) — `border: 3px solid Light blue`, radius 20px, padding 20px, column center, gap 10px. Rows are flex rows (gap 20px) with columns 1fr / 1fr / 2fr.
    - Header row (Body): "QUESTION" | "INFORMATION " | "RESULTS"
    - Row 1: Body Small darker grey "**What** do users immediately assume as the method of finding a route to a destination?" | Body Small darker grey "**Where** do participants navigate first? " | Body Small (preset colour) "**Search bar** " ¶ "Some users mistakenly deleted previous inputs by accidentally swiping down. "
    - Row 2: "**How** do users decide which route they go on?" | "**What** information do users perceive as important?" | (preset colour) "Time, method of transportation, How to get to different places, What mode of transportation they’re going to take. "
    - Row 3: "**How** do users identify buried information? " | "**What** gestures are intuitive to users and does this align with the app?" | (darker grey) "Scrolling down, Tapping different buttons was intuitive. " ¶ "Swiping down to exit a screen or scrolling horizontally for different routes was less intuitive and took some time to discover. "
11. **`user journey map`** (Light blue, padding 10px, radius 20px, gap 5px, shadow FX20)
    - Image https://framerusercontent.com/images/IK9l1qJKKfnj1xiRNjlsfXdJ0.svg (`User Journey Map_1.svg`), width fill, height 300px, aspect 2.27, radius 16px, `0.5px solid Grid BG` border.
    - Caption Poppins 400 0.9rem lh 1.4em, `rgb(86, 95, 115)`: " User Journey Map of combined user personas"
12. **`wireframes`** text: H6 "Planning developmental requirements for final ProtoPie prototype"; Body "The solution being proposed consist of a simplified version of the current Transit app design that enlarges text, removes buttons within banners, and utilizes clearer instructions to reduce user cognitive load. General design was done in Figma utilizing frames, auto layout, and spacing which is later imported into ProtoPie."
13. **`project_1`** SmoothTabs #1: container Light blue, padding 10px, radius 20px, shadow FX20, height 475px, aspect 1.48.
    - SmoothTabs items `Home page`, `Route page` → panels `dev_1` (https://framerusercontent.com/images/UIWhcM2oYxGV1g4RpvouuqeT7cE.png, `Developmental requirements.png`) and `dev_2` (https://framerusercontent.com/images/yTEn8a2bm0yvYZhugtNFKoVc4B0.png, `Developmental requirements_2.png`).
    - uiBar: barBg Blue-gray, barBorder Light blue, barPadding 4px, radius 20px, pillColor Light blue, pillInset 0, pill shadow `0 1px 2px rgba(0,0,0,0.06)` (focus 0.5, diffusion 0.5). uiTabs padding `10px 15px`, inactive darker grey, active Black. Font Poppins regular 0.8rem lh 1em. align start, gap 2, panelGap 9, containerPadding 2px, spring 600/40/0.4.
14. **`wireframes`** text: H6 "Creating new wireframes"; Body "Redesigning the Transit app with accessibility features to reduce user cognitive load while planning routes "
15. **`project_1`** SmoothTabs #2 (height 475.5px, same container/config): items `Mid-fidelity`, `High-fideliity` (sic) → panels https://framerusercontent.com/images/VymoYpEzqhY9tcFwVSzvIcG5nQ.png (`wireframe.png`) and https://framerusercontent.com/images/uDJ0C81Q0R8Erxkjxg5dDNEZ8.png (`wireframe_fial.png`) (panel frames have 0.5px Light blue border).
16. **`text_2`** (`id="final"`, divider 2px Blue-gray, padding `20px 10px 0 10px`): Body "FINAL DESIGN"; H6 "Accessibility features added"; Body "The final solution addresses a mismatched interaction surrounding situations or permanent conditions that reduces user’s cognitive load. The challenge was addressed by creating a simplified version of the Transit interface and adding a voice command feature. "
17. Image card (`image`: Light blue, padding 10px, radius 20px, gap 5px): https://framerusercontent.com/images/yTPS90CDPMBvW45joQ9PbzeomLQ.png (`sol1.png`), fit-image, radius 16px, 0.5px Grid BG border.
18. `solution` text: H6 "A simplified user interface to eliminate unnecessary cognitive load for older users "; Body "Banners were redesigned to eliminate necessary buttons. Initial user testing uncovered users didn’t understand their purpose and they often didn’t chose to tap on that specific section. "
19. Image card: https://framerusercontent.com/images/TPOa2MuwpPhV3icRY29PJrSz2p4.png (`sol2.png`), fit-image.
20. `solution` text: H6 "Reducing accidental user error when exiting a page"; Body (2 paragraphs): "A mismatched interaction discovered during usability testing was how often users mistakenly dismissed the page they needed by scrolling down. The original mobile interface has no clear exit button, instead relying on gestures to speed up the process. " ¶ "This created an unintended consequence that increased the number of times users needed to input their destination. Hence, the pages were redesigned with clear back buttons and the ability to exit with swiping down was disabled in the simple mode. "
21. Image card: https://framerusercontent.com/images/ilwc5rQcd8PL77OzkzU3FjxXs.png (`sol3.png`), height 300px, aspect 2.27.
22. `solution` text: H6 "Restructuring complex pages by adjusting typography and implementing clear content hierarchy"; Body "Pages were restructured so users could find all the important information in 1 scrolling motion. In the original design, users had to scroll horizontally in addition to vertically to uncover the time taken for different routes. This creates an additional complication that often leave users frustrated. "
23. Image card: https://framerusercontent.com/images/cCm8FADjKm0Tn5jax8rUgDCZE.png (`sol4.png`), height 300px, aspect 2.27.
24. `solution` text: H6 "Adding voice command feature to help users experiencing cognitive challenges"; Body (2 paragraphs): "An important accessibility feature was added, voice input. Usability testing revealed when users have reduced cognitive load because they’re multitasking they often don’t have the time or hands to type in the necessary input. " ¶ "Voice command was added as an option in addition to a textbox that updates following the  voice transcript of the user’s voice input for active feedback of system status. "
25. **`text_2`** (`id="outcome"`, border-top 5px Light blue, padding `20px 10px 0 10px`): Body "OUTCOME"; H6 "76% faster decision making times, 60% less mistakes"; Body "Post usability testing and interviews with participants revealed they could identify a route faster, answer post test questions more accurately, and made less user error compared to the original interface when an increased cognitive load is simulated. This highlights the benefits of accessible design suited for different situations users encounter on a daily basis."
26. Image card (shadow FX20): https://framerusercontent.com/images/5tHxTqFDMA9QRAaGgMqwls1Nwy0.png (`outcome.png`), fit-image, radius 16px (no border).
27. **`text_2`** (`id="reflection"`, border-top 5px Light blue, padding `20px 0 0 0`): Body "REFLECTION"; H6 "Reducing user cognitive mode: simple user input"; Body (3 paragraphs):
    > This project revealed the importance of usability research to create a truly functional solution. In early stages, primary and secondary research was conducted to understand which design features overwhelm users. Despite the aesthetic and personalization purpose of these features, the increased complexity affect user’s ability to evaluate different routes and make an informed decision.
    >
    > Reflecting on the final solution, beyond the adjustments to the user interface, an important accessibility feature was added, voice input. Usability testing revealed when users have reduced cognitive load because they’re multitasking they often don’t have the time or hands to type in the necessary input. Voice command was added as an option in addition to a textbox that updates following the  voice transcript of the user’s voice input for active feedback of system status.
    >
    > I learned the final iteration or deliverable can look impressive, work seamlessly, however if it doesn’t truly address the user’s need it creates an unpleasant experience that deters customers from using the product.
28. **`project_2`** Next card — link `/foid` (same tab), cursor FX9, appear FX40, shadow FX70; fill Dark blue-gray #22262F, radius 20px, padding `20px 20px 30px 20px`, gap 20px, width 100%.
    - Body Grey "Next"
    - Image https://framerusercontent.com/images/iEAved97DJ15KuDrEuYctZJIwFc.png (`pro_2.png`), height 355px, radius 16px.
    - Tag row (row, center, gap 10px): two pills (Dark blue fill, padding `5px 15px`, radius 20px, inset shadow FX71), H5 Light blue: "Web design", "Design systems".
    - H6 (Heading 6b) Light blue "Building FOID's Design system and website"; Body Grey "Centralizing complex and diverse organizational activities into a single digital platform to share the organization's important mission to celebrate mental health through art. "
29. **`Footer`**, variant light mode (`ojD3qzKeH`).

---

### 4. Responsive changes

#### Tablet (810px)
- `nav_3`: scroll effect FX22 (→ `tablet_works` on dangling target).
- `side nav`: bottom 52px, centerAnchorX 47.78%.
- `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta `table`: column.
- `Interview tabke`: padding 10px; the "INFORMATION " header and the three middle-column question cells width 1.5fr.
- Footer → light mode_phone.

#### Phone (390px)
- `nav_3`: sticky top 0 / bottom 10px, z 1, visible.
- Title row padding `68px 0 30px 0`; `picture` height 50vh, scroll transform scale 1.1 → 0.86 keyed to `overview`.
- `overview` wrapper column, width 100%; `side nav` hidden; `main` padding `60px 30px 30px 30px`, width 1fr.
- Meta table: column, gap 29px. Problem `pictures`: column, boxes height auto.
- KWHL table: column; `findings` height auto; both `hmw` cells: border-left 0, **border-top 3px** (Light blue), padding-top 20px (left 0), height auto.
- `hmw` (`id=hmw`) row: column; HMW card height auto.
- `Interview tabke`: overflow visible, padding 10px, radius 0; header row overflow visible; middle column cells width 1.5fr.
- SmoothTabs #1: rotation 0 (no visual change).
- Images: `sol1.png` bg position 69.8%/52.2%, height 36vh; `sol2.png` position 66.2%/52%, height 36vh; `sol3.png` aspect 1.01, height 305.5px; `sol4.png` height 36vh (aspect removed); `outcome.png` height 36vh.
- Footer → light mode_phone.

### 5. Hidden / unused layers
- Side nav hidden on Phone.
- Two loose canvas frames named `primary` (nav-pill mock: Light blue fill, 0.5px `rgba(222,226,227,0.8)` border, radius 20px, padding `8px 18px`, shadow FX21, text "Home" Bricolage Grotesque 1rem Dark blue-gray, hidden icons) — not placed on the page; unused.
- Panel frames `dev_1`, `dev_2`, `wireframe.png`, `wireframe_fial.png` exist only as SmoothTabs sources.
- Dangling scroll targets (`vMWOIw46y`, `qLy5YNOBy`).

---

## Old Home — `/old-home` (DRAFT)

- **Framer page name:** "Page" (page id `xNEupm35t`)
- **Status:** **DRAFT** (`draft: true`), not published. Legacy art-portfolio homepage; probably not part of the rebuild. Documented for completeness.
- **Breakpoints (3 only, no Monitor):** Desktop (primary) ≥1200px (1200px) · Tablet 810–1199.98px (810px) · Phone ≤809.98px (390px)
- **Page background:** white `rgb(255,255,255)` (root fill). Sections use `Grid BG` #DEE2E3 (dark-mode value #1B1D1F) as a 1px-gap "grid line" color.
- **Root frame ("Desktop"):** flex column, `align-items:center`, `overflow:visible`, height auto, no padding.
- **Page-level effects:** no page transition, no custom cursor. Root `transition`: spring stiffness 500, damping 60, mass 1.
- Fonts on this page differ from the live site: **Public Sans** (body), **Roboto** ("Read more"), Bricolage Grotesque ("hi! my name is").

Outline sizes are mostly placeholders; Desktop section heights render ≈815px (= 100vh in the editor).

---

### 1. `Header` (`<header>`) — CSS grid
- width 100%, `max-width:1600px`, `min-height:100vh`, height auto, background `Grid BG` #DEE2E3, **grid: 3 columns** (min col width 50px), 1 row (row height "fit"), `gap:1px`, items centered.

#### 1.1 `Profile` column (grid cell 1)
- width 1fr, height `100vh`, `position: sticky; top: 0; z-index: 1`, background `Light blue` #F7FCFF, flex column, `justify-content:space-between`, `align-items:flex-start`, `gap:10px`, `padding:40px`, `overflow:hidden`.
- **`Profile` component instance** (component `k_e4gB09d`): height 40px, width auto; Border control = `2px solid rgb(255,255,255)` (avatar-style badge; internals not audited).
- **`Name tag`** (flex row, `align-items:center`, `overflow:hidden`, hug):
  - `Name` (flex column, `gap:5px`, `justify-content:center`):
    - **"hi! my name is"** — `<p>`, Bricolage Grotesque 400, 1.2rem, left aligned, color `Grey` #8D99B3, `opacity:0.44`.
    - **SVG "Celine"** — hand-lettered wordmark, displayed 170×38 (intrinsic 255×57, aspect 4.47), `opacity:0.62`, all paths `fill="#8D99B3"`. Full inline SVG source is available in the Framer node (7 paths, viewBox `0 0 255 57`); export it from Framer rather than retyping.
  - **SVG "Vector 5 (Stroke)"** — decorative hand-drawn loop/stroke, displayed 42.09×72 (intrinsic 76×130, viewBox `-3 -3 76 130`, aspect 0.58), `opacity:0.6`, fill `#8D99B3`.
- **Bio block** (flex column, `gap:20px`, `overflow:hidden`, width 1fr):
  - Inner frame (flex column, `gap:10px`, `justify-content:center`):
    - Paragraph `<p>` — Public Sans 400, lh 1.4em, color `var(--token-4b255fa5…, rgba(0,0,0,0.8))` (token not in the current color list → use `rgba(0,0,0,0.8)`), `max-width:280px`, width 87.637%:
      "A designer with a background in fine art, specialising in watercolour, acrylic, and leather painting. I'm passionate about creating pieces that feel personal, vivid, and meaningful, a journey that's led to both national and international awards. "
    - **" Read more"** — `<p>`, Roboto 400, lh 1.4em, color `Grey`, `cursor:pointer`. **On tap → opens overlay** (FixedOverlay, z-index 1) containing **`Overlay / About`** component (min-height 100vh, width 100%; Click → dismiss overlay). Overlay "About" rich text:
      > As a watercolour enthusiast I was an active part of Surabaya's (@usksurabaya) Urban Sketchers community. Here, I learnt various techniques under artists I deeply admire, — leading to numerous opportunities joining exhibitions throughout Indonesia as well as internationally.
      >
      > Additionally I also worked on custom leather paintings on handbags and other leather items, capturing core memories and significant milestones.
      >
      > Over the years my artwork has been exhibited in various locations, including Surabaya (IDN), Jakarta (IDN), Malaysia, Edinburgh (UK), and Germany. I've received several awards including:
      > - **Hahnemühle Calendar** |2024, Amongst 13 selected from 1000+ entries
      > - **Indonesia Top Young Artist** |2023, First Place
      > - **Sketch for Survival** |2023, Shortlisted, Junior people's choice award
      > - **International Interior Architecture Freehand Sketch** Competition Universitas Ciputra |2021, First Place
      >
      > Today, I’m studying Interaction Design @Sheridan College, Oakville, ON and excited to connect with new opportunities where I can apply and expand my skills!
      Hover on "Read more": opacity 1/scale 1, tween 0.2s ease `[0.4,0,0.6,1]` (no visible transform change).
  - Paragraph `<p>` (same style as first, max-width 280px, width 87.637%): "I'm currently pursuing a degree in Interaction Design. Explore my "
  - **`back button`** pill (frame, not the component): flex row, `align-items:center`, `justify-content:center`, `gap:10px`, `padding: 5px 10px`, `border-radius:20px`, `border: 1px solid #8D99B3` (Grey), `overflow:clip`. **Hover:** background → `Blue-gray` #E1ECF4, spring 0.4s bounce 0.2. No link set (unverified).
    - Text **"Design Portfolio"** — Public Sans 400, 1rem, lh 1.4em, color `Dark grey` #848B9A.
    - Icon **"Next Arrow Forward"** (icon set `E1vFg1A6wcWAGuFi9Hz1`), 24×24, color `Grey`, stroke/weight control 1.

#### 1.2 `Content` (grid cell spanning 2 columns)
- `grid-column: span 2`, aligned start/start, width 1fr, flex column, `gap:96px`, centered, `overflow:hidden`.
- **CMS collection list** — collection **"Works"** (`cYLriuWmt`, 22 items; fields Title, Slug, Image, Description, Tools), **limit 8**. Rendered as CSS grid, **2 columns**, `gap:1px`, background `Blue-gray` #E1ECF4 (gap lines).
  - Each item: **`Thumbnail`** component (width 1fr) bound to Title + Image. Click → opens overlay (backdrop enter tween 0.2s ease `[0.5,0,0.88,0.77]`, exit tween 0.2s ease `[0.12,0.23,0.5,1]`; z-index 1) with **`Overlay / Work`** component (min-height 100vh, width 100%; bound Title, Image, Prompt = Description, Tool = Tools; Click → dismiss). While overlay open, thumbnail shows variant `Desktop` (`dxJmdRYL5`).

### 2. `Works` section
- width 100%, `max-width:1600px`, `min-height:100vh`, background `Grid BG`, flex row, `align-items:flex-start`, `overflow:hidden`.
- `Content` (width 3fr, flex column, centered, `overflow:hidden`):
  - **CMS collection list** "Works", **offset 8, pagination page size 9**: CSS grid **3 columns**, `gap:1px`, background `Blue-gray`, `padding: 1px 0 120px 0`.
    - Items: **`Thumbnail 2`** component (width 1fr) bound to Title + Image; click opens a FixedOverlay (z-index 1) with `Overlay / Work` (same bindings, dismiss on click). While open → variant `Phone` (`h28pW0yS8`).
    - **`Load More`** component: `position:absolute; bottom:0; width:100%; z-index:1`; Click → LOAD_MORE (Framer CMS pagination). Variants: Default / Loading / Hidden.

### 3. `Footer` instance
- Component `Footer` (`hkKHNlAt6` — the older Footer, variants Desktop/Phone), width 100%, `max-width:1600px`.

---

### Responsive changes

#### Tablet (810px)
- "Design Portfolio" text → **0.7rem**; arrow icon → **16×16**.
- Thumbnail (2-col list) while-open variant → `qUDk6HWJU`; Thumbnail 2 while-open variant → `lrg1zMABY`.

#### Phone (390px)
- `Header` grid: **2 columns**, `min-height` removed.
- `Profile`: spans 2 columns, height auto, `padding:20px` (no longer full-viewport).
- `Name tag`: `padding-top:20px`. "hi! my name is" → 1rem (height 4%). "Celine" SVG → 143.16×32. Stroke SVG → 36.83×63.
- Bio block: `padding-top:80px`. First paragraph → 12px. "Read more" → 14px. "Design Portfolio" → 0.64rem.
- Header `Content` (2-col CMS grid): **hidden**. Its list settings also change (offset 0, page size 8, 2 columns) but it's not rendered.
- Thumbnail 2: variant `Phone` (`h28pW0yS8`), while-open `lrg1zMABY`.
- Footer variant → `Phone` (`gBK52WqB1`).

---

### Hidden / unused layers
- Hidden **`Button Remix`** component at the top of the root: `position:fixed; bottom:20px; right:167px; z-index:10`, height 36px, link `https://framer.com/projects/new?duplicate=PKtdTTO6u0j79L1kbAJO&via=antrdnv` (template "remix" button; appear on mount from y 80 with 1s delay). Leftover from the Framer template — do not rebuild.
