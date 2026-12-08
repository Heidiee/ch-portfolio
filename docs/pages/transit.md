# /transit — Transit case study (long version)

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

## 1. Top nav — `nav_3` component instance
- Child 1 of root. width/height auto, position relative (Desktop).
- Component `nav_3` (id `yIBCF_xtb`), variant **`Transit`** (`SZawZNGX6`).
- `scrollVariantEffect` (FX11): switch to variant `works` (`mGNXBDs3H`) when target `vMWOIw46y` is in view — **that target node does not exist** → effectively a no-op. Replay true, threshold 0.

## 2. Header — `header`
Flex column, align center, justify center, gap 10px, width 1fr (fills), height auto, overflow clip.

### 2a. Title row (unnamed frame)
Flex row, align center, justify center, gap 10px, padding `100px 0 20px 0`, width fill, overflow clip.
- **H2** (style Heading 2, left-aligned, width 80%, link style `sYLX8smPQ` = links Blue-gray, hover Light blue):
  > Transit: How reducing interaction cost cut decision time by 76%

### 2b. Hero image — `picture`
- `id="picture"` (scroll target), width fill, height = fit image (natural aspect; image 4000×2760), radius 20px, overflow clip; flex column align start, gap 10px.
- Background image: https://framerusercontent.com/images/l2olIN47faJkEFMZxj6HnJ0Srg0.png (`transit header.png`), position center / top (cover).
- **Scroll transform:** scroll-linked, viewport edge "end": scale 1 at start → scale 0.8 by the time target `overview` (the intro paragraph block `a5GtKSRRv`, `#overview`) is reached. Opacity stays 1.

## 3. Body — `overview` wrapper
Flex row, align-items flex-start, justify center, gap 10px, width 80% (960px on desktop), height auto, overflow clip.

### 3a. Sticky side TOC — `side nav`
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

### 3b. Main card — `main`
- `id="project"`, width 5fr, flex column, align-items flex-start, justify center, gap **60px**, padding `60px 40px 30px 40px`, radius 20px, overflow clip, z-index 2, box-shadow SH-main, no fill (transparent over Light blue). Appear effect FX5.
- All section anchors below have `scroll-margin-top: 20px`.

Children in order:

#### 3b-1. `overview` (`id="overview"`)
Flex column, align start, gap 5px, width fill.
- **h6** (Heading 6): “Simple mode aims to reclaim independence for older adults in their daily lives. It offers a simplified interface that highlights critical information and minimizes mistakes. Older adults can navigate more easily and make quicker, more confident decisions with a reduced cognitive load.”

#### 3b-2. `image` (demo video)
Flex column, center/center, width fill, height auto, radius 20px, fill Light blue, shadow SH-card, overflow visible.
- `Video` component, width fill, height auto: source Upload → https://framerusercontent.com/assets/wd3Pe5zCk9HmXvuQv55lfhnKuc.mp4 (`transit demo (video-converter.com).mp4`). borderRadius 16px, background transparent, controls false, volume 25. (srcUrl control holds a placeholder `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`, unused because srcType=Upload.) Autoplay/loop/muted not overridden → Framer Video defaults (autoplay, muted, loop — unverified).

#### 3b-3. `research plan` (result highlight)
Flex column, center, gap 5px, padding `0 10px`, width fill.
- **h6** Heading 6, color Dark blue: “Users experienced 76% faster outcomes and 60% fewer errors”
- **p** Body: “Post usability walkthrough revealed users ages 18-65 were able to navigate the app faster and find their chosen routes with less accidental errors. ”

#### 3b-4. `table` (project meta)
Flex row, align start, gap 39px, width fill. Four `column`s (flex column, align start, justify center, gap 5px — last one 6px, width 1fr). Each: label `p` Body in darker grey, value `p` Body in Black.
- ROLE — “UI/UX Designer Product Design” (single text node; in Framer likely line-broken — unverified)
- DISCIPLINES — “Interaction design UX research Prototyping”
- TOOLS — “Figma Illustrator ProtoPie”
- TIMELINE — “3 months”

#### 3b-5. `problem` (`id="problem"`)
Border-top 2px solid Blue-gray (other sides 0), padding-top 20px, flex column center, gap 5px, width fill.
- p Body: “THE PROBLEM”
- h6 Heading 6: “The interaction-heavy interface makes evaluating multiple routes and quick decision making difficult with constraints”
- p Body: “Despite its innovative graphics, usability testing and interviews revealed how different features make it difficult to process information and choose a route under constraints that affect their cognitive load. ”

#### 3b-6. `pictures` (3 pain-point cards)
Flex row, align center, justify center, gap 10px, width fill. Each `box`: width 1fr, height 1fr (equal heights), fill Light blue, shadow SH-card, radius 20px, padding 10px, flex column align start, gap 5px, overflow visible. Image: width fill, height 200px, aspect-ratio 1.03, radius 15px, background-image cover.
1. https://framerusercontent.com/images/WF0PTYSUlVcZGig2Emh0EdmF4.png (`pro1.png`) — p Body “Horizontal scroll within vertical scroll page confused users ”
2. https://framerusercontent.com/images/jvyfcNLxSZovPllKIf3Kh48fkEI.png (`pro2.png`) — “Gesture based exits caused accidental exits”
3. https://framerusercontent.com/images/RLb1TJ21UVMji3jeQh1AMHPJswE.png (`pro3.png`) — “Smaller icons are difficult to identify”

#### 3b-7. `research plan`
Flex column center, gap 5px, padding `0 10px`, width fill.
- h6 Heading 6: “Formulating a research plan to better understand users mismatched interaction”
- p Body: “Understanding personal bias and re-evaluate key research points moving forward with the project.”

#### 3b-8. `table` (research plan columns)
Flex row, align start, gap 30px, padding 10px, width fill. Three `text_2` columns (flex column center, gap 15px, width 1fr). Each starts with a `table insert` header: border-left 2px solid Dark blue, padding-left 10px, containing an **h5** Heading 5 in Black. Body lines are p Body in darker grey.
- **User insight** — “Users who are older/unfamiliar with public transport struggle to understand icons and symbols that the younger generation do.”
- **Research questions** — “Which part of the interface is difficult to understand?” / “What information is the most important for the user to know?” / “Which information is unnecessary in a simplified version of the app?”
- **UX Methods** — “Conducting usability testing ” / “Researching different solutions for industry benchmarking”

#### 3b-9. `hmw` (`id="hmw"`)
Flex row, align center, justify center, gap 10px, width fill, overflow visible. Two cards, both: border 0.5px solid Grid BG, shadow SH-soft, radius 20px, padding `20px 20px 30px 20px`, flex row, gap 20px, width 1fr. Inner `text_2`: flex column, gap 5px, padding `0 10px`.
- `findings` — fill Light blue, height auto. p Body “FINDINGS” / p Body “Users with cognitive challenges struggle to navigate the app due to multiple gesture based interactions.”
- `hmw` — fill Blue-gray, height 1fr (stretches). p Body “HOW MIGHT WE” / p Body “Simplify the user interface of the transit app while retaining necessary information?”

#### 3b-10. `Ideation` (`id="ideation"`)
Border-top 2px Blue-gray, padding `20px 10px 0 10px`, flex column center, gap 5px.
- p Body “IDEATION”
- h6 Heading 6 “Implementing Moderated Usability Testing”
- p Body “Interviews with 5 participants identified specific thoughts and opinions surrounding the information architecture of the product. Participants were asked to simulate heavy cognitive load by holding items in their other hand and playing white noise in the background to increase their cognitive load. ”

#### 3b-11. `Interview tabke` (interview table)
Border 3px solid Light blue, radius 20px, padding 20px, flex column center, gap 19px, overflow clip, width fill. Rows are flex row, align start, gap 20px. Column widths 1fr / 1fr / 2fr.
- Header row (h5 Heading 5, Black): Question | Information | Results
- Rows (p Body, darker grey):
  1. “What do users immediately assume as the method of finding a route?” | “Where do participants navigate first? ” | “Search bar, some users mistakenly deleted previous inputs by accidentally swiping down.”
  2. “How do users decide which route they go on?” | “What information do users perceive as important?” | “Time, method of transportation, How to get to different places, What mode of transportation they’re going to take. ”
  3. “How do users identify buried information? ” | “What gestures are intuitive to users and does this align with the app?” | “Scrolling down, Tapping different buttons was intuitive. Swiping down to exit a screen or scrolling horizontally for different routes was less intuitive and took some time to discover. ”

#### 3b-12. `user journey map`
Fill Light blue, shadow SH-card, radius 20px, padding 10px, flex column center, gap 5px.
- Image: border 0.5px solid Grid BG, radius 16px, width fill, height 300px, aspect-ratio 2.27, bg https://framerusercontent.com/images/IK9l1qJKKfnj1xiRNjlsfXdJ0.svg (`User Journey Map_1.svg`).
- Caption p: Poppins 400, 0.9rem, line-height 1.4em, color rgb(86, 95, 115): “ User Journey Map of combined user personas”

#### 3b-13. `wireframes`
Flex column center, gap 5px, padding `0 10px`.
- h6 Heading 6 “Planning developmental requirements for final ProtoPie prototype”
- p Body “The solution being proposed consist of a simplified version of the current Transit app design that enlarges text, removes buttons within banners, and utilizes clearer instructions to reduce user cognitive load. General design was done in Figma utilizing frames, auto layout, and spacing which is later imported into ProtoPie.”

#### 3b-14. `project_1` (tabs: dev requirements)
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

#### 3b-15. `wireframes`
- h6 Heading 6 “Creating new wireframes”
- p Body “Redesigning the Transit app with accessibility features to reduce user cognitive load while planning routes ”

#### 3b-16. `project_1` (tabs: wireframes)
Same container as 3b-14 but height 475.5px. SmoothTabs identical except items “Mid-fidelity”, “High-fideliity” (typo verbatim). Panels (534×300, border 0.5px solid Light blue):
1. https://framerusercontent.com/images/VymoYpEzqhY9tcFwVSzvIcG5nQ.png (`wireframe.png`)
2. https://framerusercontent.com/images/uDJ0C81Q0R8Erxkjxg5dDNEZ8.png (`wireframe_fial.png`)

#### 3b-17. `text_2` (`id="final"`)
Border-top 2px Blue-gray, padding `20px 10px 0 10px`, column center, gap 5px.
- p Body “DECISIONS”
- h6 Heading 6 “Accessibility features added”
- p Body “The final solution addresses a mismatched interaction surrounding situations or permanent conditions that reduces user’s cognitive load. The challenge was addressed by creating a simplified version of the Transit interface and adding a voice command feature. ”

#### 3b-18 → 3b-25. Solution image + text pairs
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

#### 3b-26. `text_2` (`id="outcome"`)
Border-top 2px Blue-gray, padding `20px 10px 0 10px`, column center, gap 5px.
- p Body “OUTCOME”
- h6 Heading 6 “76% faster decision making times, 60% less mistakes”
- p Body “Post usability testing and interviews with participants revealed they could identify a route faster, answer post test questions more accurately, and made less user error compared to the original interface when an increased cognitive load is simulated. This highlights the benefits of accessible design suited for different situations users encounter on a daily basis.”

#### 3b-27. `image` (outcome)
Fill Light blue, shadow SH-card, radius 20px, padding 10px. Inner image: https://framerusercontent.com/images/5tHxTqFDMA9QRAaGgMqwls1Nwy0.png (`outcome.png`), height fit-image, radius 16px, no border.

#### 3b-28. `text_2` (`id="reflection"`)
Border-top 2px Blue-gray, padding `20px 0 0 0`, column center, gap 5px.
- p Body “REFLECTION”
- h6 Heading 6 “Reducing user cognitive mode: simple user input”
- p Body (verbatim, ends mid-sentence in source): “This project revealed the importance of usability research to create a truly functional solution. In early stages, primary and secondary research was conducted to understand which design features overwhelm users. Despite the aesthetic and personalization purpose of these features, the increased complexity affect user’s ability to evaluate different routes and make an informed decision. Reflecting on the final solution, beyond the adjustments to the user interface, an important accessibility feature was added, voice input. Usability testing revealed when users have reduced cognitive load because they’re multitasking they often don’t have the time or hands to type in the necessary input. Voice”

#### 3b-29. (hidden) `project_2` — see Hidden layers.

#### 3b-30. `Footer` component
Component `Footer` (id `JabVPpd2s`), variant **light mode** (`ojD3qzKeH`), width fill, height auto. (Lives inside the main card.)

---

## Responsive changes

### Tablet (810–1199.98)
- Root `Desktop`: width 810px.
- `nav_3`: variant → `Lyft` (`ks9mtpbDh`) — almost certainly a mistake in the Framer file (expected `tablet_transit` `pHWky6dV6`); scrollVariantEffect → FX22 (switch to `tablet_works` when dangling target `vMWOIw46y` in view → no-op).
- `side nav`: bottom 52px, centerAnchorX 47.78% (positioning metadata; still sticky top 5px).
- `main`: padding `25px 40px 30px 40px`; width 2fr (side nav 1fr : main 2fr).
- Meta `table` (3b-4): flex-direction column.
- `pictures` (3b-6): flex-direction column; each `box` height auto.
- `Interview tabke`: padding 10px. The “Information” answer cells of each row (“Where do participants navigate first? ”, “What information do users perceive as important?”, “What gestures are intuitive…”) width → 1.5fr (header “Information” stays 1fr).
- `Footer`: variant → `light mode_phone` (`vDwdzi3iw`).

### Phone (≤809.98)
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

### Monitor
- No Monitor breakpoint on this page.

---

## Hidden / unused layers
- `project_2` (in main, before Footer, hidden on all breakpoints): “Next project” card linking to `/foid` (same tab). Fill Dark blue-gray, radius 20px, padding `20px 20px 30px 20px`, gap 20px, own custom cursor (component `zP_I50P5q`, variant `vuxNFOdcg`), appear on-in-view (opacity 0, y 10 → 1/0, spring 1s bounce 0.4, threshold 0.5, no replay), 4-layer shadow `0px 0.597px 1.075px -0.1875px rgba(180,197,209,0.18), 0px 1.811px 3.26px -0.375px rgba(180,197,209,0.23), 0px 4.787px 8.617px -0.5625px rgba(180,197,209,0.37), 0px 15px 27px -0.75px rgba(180,197,209,0.85)`. Text: “Next” / “Web design” / “Design systems” / “Building FOID's Design system and website” / “Centralizing complex and diverse organizational activities into a single digital platform to share the organization's important mission to celebrate mental health through art. ”
- Off-canvas `primary` button frames ×2 (“Home” in Bricolage 1rem Dark blue-gray, pill: fill Light blue, border 0.5px rgba(222,226,227,0.8), radius 20px, padding `8px 18px`, shadow SH-soft; hidden icons) — not placed in the page flow.
- The four SmoothTabs panel frames (dev_1, dev_2, wireframe, wireframe_fial) sit off-canvas; they are only rendered inside the tabs.
