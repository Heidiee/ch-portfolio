# Components — Framer audit for 1:1 rebuild

Source: Framer project "Celine Hermanto's Portfolio" (read-only audit). 35 local ComponentNodes plus 2 VectorSets.
Icons exported to `assets/icons/*.svg` (see section 9).

## 0. Conventions used in this doc

### Color tokens (Framer id → name → value)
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

### Text style presets (desktop ≥1200 / tablet ≥810 / phone <810)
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

### Effects / transitions (FX ids decoded)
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

## 1. Navigation

### 1.1 `nav_3` (id `yIBCF_xtb`) — MAIN NAV, ACTIVE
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

### 1.2 `button` (id `l2MbtCig4`) — nav pill button, ACTIVE (inside nav_3 only)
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

### 1.3 `nav_compressed` (id `Vpg7GqFVG`) — UNUSED alternative nav (sliding highlight)
No props, no instances on pages. Root `home`: horizontal, center, `gap:60px`, `padding:20px`, `height:30px`, `radius:10px`, bg Light blue, overflow clip. 4 `section` frames (vertical stack) with Poppins 300 1rem/1.4em text Dark grey "Home", "About" (link /about), "Work", "Sandbox"; each onTap → set variant. Absolute `highlight` pill: 78×30, `radius:10px`, bg Blue-gray, vertically centered, z-index 0 (moves between items).
Variants: home (Ga4JhXXK5), about (a89rvgW4L, height 40), work (Wmp5hJxI4, highlight right 129px), sandbox (hCdmnTvSw, highlight width 98 right 5px), tablet_home/about/work/sandbox (gap 40; work highlight right 109px). Transition FX10 animates the highlight sliding. Useful as reference only.

### 1.4 `Menu` (id `wYCjbzvIv`) — LEGACY/UNUSED (older glass nav)
No instances on pages. Root: horizontal, `gap:70px`, `padding:12px 30px`, `radius:200px`, `border:2px solid #E1ECF4`, bg `rgba(242,248,252,.84)`. Absolute `background` highlight (height 43px, radius 22px, bg Light blue, border 1px rgba(255,255,255,.25), shadow FX73, opacity 0) slides under the active item. Items are sub-components `About`, `Project` ("Works"), `Resume`, `LinkedIn`, `Email` (gap 69px); Logo vector 22×35. Variants: Variant 1–6 (highlight width 90/93/97/100/79px), Tablet, Tablet_A/P/R/L/E (padding 10/24, highlight height 39), Mobile open/closed + Mobile_A/P/R/L/E (width 300px, vertical, radius 35px, cross/menu icon 44×44, links stack gap 35px, highlight 286×41 positioned by `bottom`).

### 1.5 Menu-item sub-components `About` (qJP5YHKqD), `Project` (SlON9DF6w), `Resume` (i2WdGmRSr), `LinkedIn` (MaehCCrga), `Email` (YX8K7U4W1) — LEGACY (only inside Menu)
Each: single text in Bricolage Grotesque 500, color Grey; hover gesture → text Black. Prop: one event handler (Click / "active section"). Transition FX10.

### 1.6 `Navigation 3` (Pu5CXSiYV), `Trigger` (Ry7XBXtjk) — LEGACY Framer template, UNUSED
`Navigation 3`: white 1200×64 `<nav>` with Framer logo + Inter links "Features/Discover/Gallery/Templates/Updates", Phone/Phone Open variants with animated burger (lines rotate ±45deg). `Trigger`: Inter dropdown trigger with Caret sub-component (Closed/Open). Do not rebuild.

---

## 2. Case-study side nav

### 2.1 `menu item` (id `fiQ4yH29K`) — OWNS variants `ieApPYYxk` (active) and `B4nY7ibs9` (passive)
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

## 3. Cards

### 3.1 `card_2` (id `vIa9cZMdZ`) — HOME PROJECT CARD, ACTIVE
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

### 3.2 `card` (id `NxknjVt1D`) — OLDER PROJECT CARD (only an off-canvas instance on Home; not in the live layout)
Props: `button` (string, "Product design") → tag 1; `Title`; `Description`; `Image` (default lyft front page.png); `Link`; `Button Visibility` (bool) → tag 2 visible; `button 2` (string "text"); `text colour` (color, default Grey) → description color; `title colour` (color, default Black) → title color; `Video` / `video_2` (control refs → Video srcType, default "Upload"); `vid` (file, default transit demo.mp4 → Video srcFile).

Primary `Picture` (xK8sKkEhK): vertical, `gap:10px`, `padding:10px 10px 20px`, `radius:20px`, bg `rgba(225,237,245,.5)`, width 494, transition FX79. Image frame 300px tall, fill width, `radius:14px`, bg = Image prop. Tags row: `padding:0 10px`, gap 10, pills `padding:5px 15px; radius:20px; bg Dark blue;` text Heading 5 in Light blue. Text block `padding:0 15px`: title Heading 6b (color prop) → 15px spacer → description Body (color prop).
| Variant | id | Differences |
|---|---|---|
| Picture (hover) | CcBvFOM1c | root bg Dark blue-gray `#22262F`; text color in image Light blue |
| Video | SmOgGD_S5 | image fill removed; Video component (fill 100%) visible |
| Video (hover) | LhmjSBNwW | as Video + bg Dark blue-gray, link smoothScroll |
Instance on Home carries custom cursor `case study`.

### 3.3 `Experience` (id `N2p_KTqQh`) — experience row, ACTIVE (Home ×5)
Props: `Logo` (image, default adobe logo.png) → 39×39 logo; `Company` (string "Adobe ") → line 1; `Position` (string) → line 2; `Second position` (bool, false) → shows line 3; `Second position Text` (string) → line 3; `Color text` (color, default Black) → text color in `phone` variant only.
Primary `Current` (izwZRP4ms): horizontal, align start, `gap:10px`, `padding:3px 15px 3px 5px`, `radius:30px`, overflow clip, transition FX10. Logo frame 39×39, `radius:10px`, image fill. Text column (vertical, centered, height fill): Company — Poppins 500 1rem, letter-spacing -0.02em, Black; Position — Poppins 400 0.8rem / 1.4em, Black; second line same as Position.
| Variant | id | Differences |
|---|---|---|
| Past | M3rfl_TjL | all three texts Grey `#8D99B3` |
| phone | iv2w5RorX | Company 0.8rem, Position/second 0.7rem; colors = `Color text` prop |
Home data: Adobe – Student Ambassador (Current), Sheridan College – Tutor & Academic Integrity (Current), Hackville – President (Current), FOID – Web design (Past), Founded in Canada – Product Design (Past).

### 3.4 `Title Project` (id `ISHSGCNXF`) — UNUSED
Props: `Title` (string, "Rethinking Transit Accessibility for Older Adults") → h4; `Short description` (richtext, unbound in layout). Layout: horizontal, width 234px, gap 10; text Poppins 400 1.6rem, Light blue, h4. Variants: Variant 1 (LrUiOYhum), Variant 2 (uTi3p1m_1, identical). No instances on pages.

### 3.5 `Thumbnail` (ZcKpCOohf) and `Thumbnail 2` (a61t1e7Jo) — LEGACY (/old-home only), duplicates
Props: `Title`, `Image`, `Prompt` (string), `Click` (event → open overlay). Layout: white 399px vertical card; square image area 500px tall `padding:40px` with square image (aspect 1); caption row (Roboto 14px, `padding:0 10px 10px`, mask `linear-gradient(90deg,#000 87.55%,transparent 100%)`) at opacity 0. Hover gesture → caption opacity 1. Phone variant: image padding 20px, caption always visible. Transition FX3. Thumbnail 2 is an exact duplicate.

---

## 4. Buttons

### 4.1 `back button` (id `fAOX44iXE`) — ACTIVE (/about, /sandbox; instances use `blue`)
Prop: `Link` (link) → root href. Primary `black` (hRnvaveM1): horizontal center, `gap:10px`, `padding:5px 10px`, `radius:20px`, bg Black, overflow clip; custom icon `back button` 24×17 (Light blue stroke); hidden text "Back". Transition FX10.
| Variant | id | Differences |
|---|---|---|
| grey | tN0tR3q8T | bg Grey |
| blue | qxSfofykU | bg Blue-gray; icon `back button_black`; text Black |
| black (hover) | T2akNvUNz | "Back" text appears |
| grey (hover) | HgJqigH8C | bg Grey; "Back" text appears |
| blue (hover) | J3meSEBNv | bg Blue-gray, icon black, "Back" text (Black) appears |
Hover = pill expands to show the "Back" label (spring 0.4s bounce .2). Text uses default font (not specified → inherits).

### 4.2 `next button` (id `Vbsfqrowc`) — "Next Case Study" pill (not placed on any page as instance in current tree; likely used in CMS/case pages or planned)
No props (no link prop — link must be on wrapper). Primary `grey blue` (vWLQ4JEDT): horizontal center, `gap:5px`, `padding:5px 10px`, `radius:20px`, bg Blue-gray; text "Next Case Study" Body Small in Black; icon `next arrow` 27×20 (black stroke). Transition FX10.
| Variant | id | Differences |
|---|---|---|
| grey blue (hover) | vlYLOtU9N | gap 5 → 15px (arrow slides right) |
| black | GXFt5M7G0 | bg Dark blue-gray `#22262F`; text Light blue; icon `next arrow_blue` (Light blue stroke) |
| black (hover) | JVnrMIle_ | as black + gap 15px |

### 4.3 `button_styled` (rNARWfctb), `button_r` (yg9jhYoyQ), `button_cs` (EwcDzqO6Y), `button_r` (q452onoki) — UNUSED neumorphic CTA set
"Case Study" / "Reflection" pills. Shared look: Light blue bg, `border:1px solid rgba(255,255,255,.25)`, shadow FX73, `radius:22px` (styled/r: absolute bg 122×43 inside 128×50) or `radius:40px; padding:10px 20px` (cs/r2). Text Bricolage Grotesque 500, Grey. Hover → text Black. Pressed → bg Dark blue, text Light blue. Transition FX10. No instances.

### 4.4 `Load More` (XimbnUjNr) — LEGACY (/old-home)
Prop `Click` (event). `<button>` 120px tall, full width, bg Light blue, `border-top:1px solid Grid BG`, text "Show more" Roboto 14px. Variants: Loading (text hidden, 20×20 spinner visible: conic gradient `rgba(0,0,0,.6)→rgba(0,0,0,.1) 342deg` masked by Spinner Mask.svg, loop rotate 360), Hidden (display none), Default hover (text color `$47639b34`). Transition FX77 (instant).

### 4.5 `Button Remix` (ymN2_SiDA) — LEGACY (/old-home)
Prop `Link`. Black 36px pill, `radius:10px`, `padding:0 10px`, gap 5, shadow FX76, Phosphor icon 20×20; hover reveals hidden "Remix" text. Framer-template leftover.

---

## 5. Custom cursors & decoration

### 5.1 `case study` (id `zP_I50P5q`) — CUSTOM CURSOR over project cards
No props. Primary `case study` (vuxNFOdcg): horizontal, align center, `gap:10px`, `padding:8px 18px`, `radius:20px`, bg Light blue, overflow clip; custom `arrow` icon 21×24 (filled Dark blue blob arrow); text "View Case Study" Body preset in Dark blue `#1C6BA0`. Transition FX10.
Variant `cursor` (nvrACbWrM): no fill, text hidden (arrow only).
Usage: `customCursor = {component: case study, variant: vuxNFOdcg, follow: false}` on `project_2` frames (Home work section and case-study "next project" blocks on /transit, /lyft, /prism…) and on the `card` instance. I.e. hovering a project shows the pill "➤ View Case Study" as the cursor. `follow:false` = cursor is positioned at the pointer (no lagging follow animation). On /prism the page-level cursor references `zP_I50P5q` variant `i_CYhJ0i7` (stale id → falls back to primary pill).

### 5.2 `arrow` (id `gL1kAKQMS`) — DEFAULT CUSTOM CURSOR
No props, single variant (tzTvPxDd1): horizontal center, `padding:2px`, `radius:20px`, overflow clip; custom `arrow` icon 25×28 (aspect 0.91). Applied as `customCursor` on every breakpoint root frame of Home, /transit, /lyft, /about, /sandbox, etc. (`variant: i_CYhJ0i7` — stale id, renders primary). Rebuild: hide native cursor (`cursor:none` on body, except text inputs) and render arrow.svg at pointer (hotspot top-left), swapping to the "View Case Study" pill over project cards.

### 5.3 `LinkedIn` (id `bwL12OG9e`) — DUPLICATE of `arrow`, UNUSED
Identical layout (arrow icon 25×28). Misnamed duplicate.

### 5.4 `trail` (id `ySCfhrGfh`) — decorative sparkle text, effectively UNUSED
41×14 frame, `padding:2px`, `radius:20px`; text "✻・✦٭" Poppins 500 0.7rem, letter-spacing -0.02em, line-height 1.4em, Grey. One instance sits off-canvas on Home (top -466px) next to the cursor components — not referenced by any cursor or effect. Probably intended as a cursor trail; optional.

---

## 6. Footers

### 6.1 `Footer` (id `JabVPpd2s`) — ACTIVE footer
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

### 6.2 `Footer` (id `hkKHNlAt6`) — LEGACY footer (/old-home)
`<footer>` max-width 1600, bg Light blue, padding `80px 40px 40px`, gap 40: `Profile` chip, 14px blurb "Let's keep in touch!…", Phosphor icon row (LinkedinLogo, InstagramLogo, Envelope; 20px, Grey, opacity 0.8, hover FX75), "Thanks for tuning in -" (Public Sans 14px, Grey) + signature SVG (Vector 5 stroke, `#8D99B3`, 16×27, opacity .6). Phone variant: padding `80px 10px 20px 20px`.

---

## 7. Overlays / profile (legacy /old-home template)

### 7.1 `Overlay / About` (id `XfIlWUol3`) — LEGACY modal
Props: `Click` (event → close), `Title`, `Image`, `Prompt`, `Tool` (strings, unused in layout), `About` (richtext, bio + awards list). Layout: 3-column grid (gap 1px, max-height 100vh, overflow auto). `Window` spans 2 columns: white, min-height 100vh; top `Navigation` bar (`padding:20px 40px`, bottom border Grid BG) with "Close" text (Roboto 14px) whose tap fires `Click`; `Content` (`padding:40px 40px 80px`, gap 40): `Profile` chip, rich text (max-width 600, uses Heading/Body presets), social Phosphor icons (LinkedinLogo, InstagramLogo, Envelope; opacity .4 → hover 1 via FX75). Third column = `Overlay` scrim: sticky top 0, height 100vh, `backdrop-filter: blur(8px)`, fill `$3380f2c5` (orphan token), tap → Click (close). Phone: 1 column, scrim hidden, nav padding 10, content padding `40px 10px 80px`. Transition FX3. Opened from /old-home via an overlay interaction on a thumbnail/profile.

### 7.2 `Overlay / Work` (id `FvX0j7jpG`) — LEGACY modal
Props: `Click` (close), `Title` (h1), `Image` (800px square), `Prompt` (description), `Tool`. Grid 3 columns: column 1 = blurred sticky scrim (tap closes), columns 2–3 = white `Window` with Close bar, image (`padding:40px 10px`), details table rows "Resolution 2900 x 2100px", "Tools", "Description" (Roboto, label 1fr / value 2fr, border-bottom Grid BG). Phone: single column, rows stacked. Two instances on /old-home (opened by Thumbnail Click).

### 7.3 `Profile` (id `k_e4gB09d`) — LEGACY chip
Props: `Click` (event), `Border` (border, default `2px solid #fff`) → avatar border. Link `/old-home`. Horizontal, gap 10, height 40: avatar 40×40 `radius:20px` (Celine_cropped.png) + "Celine Heidie. H" Bricolage Grotesque 300, Black (h1). Hover: avatar shrinks to 38×38. Transition FX3.

---

## 8. Usage summary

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

## 9. Icons

### 9.1 Custom VectorSet `tn7AHMErv` ("Icon Set") — exported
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
| avatar_cozy | src/components/home/avatar-cozy-svg.ts | illustrated avatar (2 uses) |
| knowledge | knowledge.svg | Blue-gray circle + Dark blue doodle |
| use case | use-case.svg | circle + heart doodle |
| pink circle | pink-circle.svg | circle + loop doodle |
| grey arrow | grey-arrow.svg | Dark grey stroke |
| small arrow | small-arrow.svg | Dark grey — `menu item` hover/active indicator |
| logo (bafbZhFbB) | logo-2.svg | Dark blue version of the logo |
| avatar_thin | avatar-thin.svg | thinner-stroke avatar, gradient to Dark grey |

A second VectorSet `neV5eoa95` ("Icon Set") is empty.

### 9.2 External icon sets
- **Basicons** (set id `E1vFg1A6wcWAGuFi9Hz1`): "Previous Arrow Back" (9 — hidden icon in every nav `button`), "Link Anchor Chain 3" (3), "Arrow Chevron Down" (1), "Next Arrow Forward" (1), "Link" (1) — on pages.
- **Phosphor** (code component `tYScH7LTqUtz5KUaUAYP` and `codeFile/O9euDvL:Icon`, weight bold, 20px): LinkedinLogo, InstagramLogo, Envelope — only in legacy Overlay / About, Footer (hkKHNlAt6), Button Remix.
- No Lucide/Material icons found in components.

---

## 10. Problems / quirks found
- Custom cursor and some nav instances reference non-existent variant ids (`i_CYhJ0i7` for cursors; `QBqUecQqv` on /foid and `JSRP5yHo8` on /prism for nav_3) → Framer falls back to primary variant.
- Footer email link lacks `mailto:`.
- card_2 caption overlay is never visible (opacity 0 at rest, `visible:false` on hover); `Fill`, `Link to case study page`, `caption` props are unbound.
- nav_3 variant name typo `trablet_home`; duplicate variant name `Pinch` (two different variants); hidden crumb button labels don't match links.
- Duplicate components: Thumbnail/Thumbnail 2, button_r ×2, arrow/LinkedIn (bwL12OG9e), two Footers.
- Several legacy components use orphan color tokens not defined in this project.
