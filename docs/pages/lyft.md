# /lyft — Lyft Data & Privacy case study (long version)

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

## 1. Root frame `Desktop`

Flex column, `align-items: center`, gap 5px, `padding: 20px 0 0 0`, width 1200px, height auto, overflow clip, fill Light blue.

Children in order: `nav_3` instance → `header` → `overview` (two-column body).

## 2. Top navigation — `nav_3` component instance

- Component `nav_3` (`yIBCF_xtb`), variant **`Lyft`** (`ks9mtpbDh`). Width/height auto.
- scrollVariantEffect FX11: `onScrollTarget`, threshold 0, replay true → switch to variant **`works`** (`mGNXBDs3H`) when target `vMWOIw46y` is in view. **That target node no longer exists** (dangling reference) — effectively inert.

## 3. `header`

Flex column, center/center, gap 10px, width fill, overflow clip.

### 3.1 Title row (unnamed frame)
Flex row, center/center, gap 10px, `padding: 100px 0 20px 0`, width fill.

- **H2** (Heading 2, `text-align:left`, width 80%):
  > From 6 touchpoints to one: redesigning Lyft's privacy settings flow

### 3.2 `picture` (hero image, `id="picture"`)
- Background image: https://framerusercontent.com/images/9vjUwaWyuSvHQjOAAOzFpVTE.png (`Lyft header.png`), position center/top; height = fit image (natural aspect ratio), width fill.
- `border-radius: 20px`, overflow clip, flex column (align start), gap 10px. Scroll target.
- **Scroll transform (styleTransformEffect)**: `trigger:onScrollTarget`, viewport `end`; keyframe 1 = `scale 1`, keyframe 2 (when target = this picture itself, `GcHRvxd3t`) = `scale 0.8`; opacity stays 1, no translation/rotation. I.e. the hero shrinks from 1 → 0.8 as it scrolls past the viewport end.

## 4. `overview` (body wrapper)

Flex row, `align-items: flex-start`, `justify-content: center`, gap 10px, width 80% (960px at 1200), overflow clip.

### 4.1 `side nav` (sticky table of contents)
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

### 4.2 `main` (content card, `id="project"`)
- Flex column, `align-items:flex-start`, `justify-content:center`, **gap 60px**, `padding: 60px 40px 30px 40px`, width `5fr` (flex 5 vs side nav flex 1), height auto, `border-radius: 20px`, overflow clip, z-index 2, box-shadow FX19. No fill (transparent over Light blue). Appear: FX5.

Children top → bottom:

#### 4.2.1 `overview` (`id="overview"`)
Flex column, align start, gap 5px, scroll-margin-top 20px.
- **H6** (Heading 6): "Creating a Data & Privacy page with a tabbed interface that centralizes access to data and privacy settings, allowing users to navigate **one page** while reducing the stress of searching through fragmented information" — "one page" is bold.

#### 4.2.2 `image` (demo video)
Flex column center/center, width fill, fill Light blue, radius 20px, overflow visible, box-shadow FX20.
- **Video** (Framer built-in Video component), width fill, height auto. Source type Upload: https://framerusercontent.com/assets/DLzjmIXAS0XdBqC7IZDa4S4B2I.mp4 (`lyft demo.mp4`). `border-radius: 16px`, background transparent, controls **off**, volume 25. Autoplay/loop/muted not overridden → Framer Video defaults (autoplay, loop, muted — unverified).

#### 4.2.3 `table` (project meta)
Flex row, align start, gap 39px, width fill. Four `column`s (flex column, align start, justify center, gap 5px; last column gap 6px, width 1fr). Label = Body, darker grey #6C758C; value = Body, Black #12121A, each line a separate `<p>`.

| Label | Value lines |
|---|---|
| ROLE | UI/UX Designer · Product Design |
| DISCIPLINES | Interaction design · UX research · Usability testing · Prototyping |
| TOOLS | Figma · Illustrator |
| TIMELINE | 3 Weeks |

#### 4.2.4 `problem` (`id="problem"`) — section divider pattern, padding `20px 0 0 0`, flex column center, gap 5px
- Body: "THE PROBLEM"
- H6 (Heading 6): "Expanding on Lyft's existing Data transparency structure to lower user cognitive load."
- Body: "Research indicates users can find information about how their data is used and shared given enough time. However, it also showed how fragmented the current information architecture is."

#### 4.2.5 `original screenflow`
Flex column center, gap 10px, fill Light blue, radius 20px, overflow visible.
- Body: "Original screenflow"
- Image: https://framerusercontent.com/images/EcFzmTe55uYK09DJcsAYeKKF14.png (`high_1.png`), width fill, height fit-image, radius 16px.
- Image: https://framerusercontent.com/images/OQPkdEs2U2eMa4JkvrE3NHVKZa0.png (`high_2.png`), same sizing.

#### 4.2.6 `research plan`
Flex column center, gap 5px, `padding-left: 10px`.
- H6: "Informal interviews to understanding user privacy concerns"
- Body: "Initial interviews helped understand what information users seek from Lyft about their data and protection. "

#### 4.2.7 `table` (interview themes) — flex row, align start, gap 30px, padding 10px
Three `text_2` columns (flex column center, gap 15px, width 1fr). Each starts with a callout (`table insert`, left border 2px Dark blue) containing an **H5** (Heading 5, Black), followed by Body lines in darker grey #6C758C:

1. **What information is recorded** — "How user data is used, " / "Option to opt out of certain information being collected is buried under multiple interactions"
2. **Data transparency and reporting** — "Can the other party identify them after a safety incident?" / "What details are shared during the report"
3. **Protection with calls and messaging** (callout radius 0) — "What information the driver will be able to retain and vice versa" / "Voice recordings during calls" / "Data while messaging"

#### 4.2.8 `hmw` row
Flex row, center/center, gap 10px, overflow visible.
- **`findings` card**: fill Light blue, `border: 1px solid Blue-gray #E1ECF4`, radius 20px, `padding: 20px 20px 30px 20px`, flex row (align start, justify center), gap 20px, box-shadow FX21, width 1fr. Inner `text_2` (column, gap 5px, padding 0 10px):
  - Body, colour `rgba(108, 117, 140, 0.5)`: "FINDINGS"
  - Body: "Research shows users can find their data information given enough time. However, the current information architecture is fragmented. "
- **`hmw` card**: fill **Dark blue #1C6BA0**, radius 20px, padding `20px 20px 30px 20px`, height fill (stretches to match), gap 20px, box-shadow FX21, width 1fr. Inner `text_2`:
  - Body, colour `rgba(247, 252, 255, 0.5)`: "HOW MIGHT WE"
  - Body, Light blue: "Design a single, intuitive space where users can explore their data and privacy settings with clarity and confidence?"

#### 4.2.9 `Ideation` (`id="solution"`) — section divider, padding `20px 10px 0 10px`, flex column align start, gap 5px
- Body: "FINAL SOLUTION"
- H6: "Data & Privacy page centralizing all user privacy concerns"
- Body: "Taking into consideration all iterations and usability testing, a final solution with reduced interaction was prioritized and prototyped. "
- Link row (flex row, center, gap 5px, `padding-top: 20px`, width auto):
  - Text "Working Prototype" — Manrope 500, 1rem, letter-spacing -0.01em, line-height 1.4em, OpenType features `cv01, cv09, cv11, cv05, ss03` on, colour Grey #8D99B3, link style `XNylX75vM`. **Link**: https://www.figma.com/proto/MrDRjycWGPnlcy5fFBUECb/Visual-Research-Project-3?node-id=62-710&viewport=787%2C-74%2C0.32&t=puXQxx9A5swRC7Sv-1&scaling=scale-down&content-scaling=fixed&page-id=62%3A638 — opens in **new tab**.
  - Icon "Link Anchor Chain 3" (icon set `E1vFg1A6wcWAGuFi9Hz1`), 19×19px, colour Dark blue #1C6BA0, stroke/weight control = 2.

#### 4.2.10 Final screenflow image (`image 1`)
https://framerusercontent.com/images/z3QhoJXOIEfYmWph43IjkZJ1kFM.png (`final screenflow_Lyft.png`), width fill, height fit-image, radius 16px.

#### 4.2.11 `solution pictures`
Flex column center, gap 15px. Two `pictures` rows (flex row, align start, justify center, gap 10px). Each `box`: fill Light blue, padding 10px, radius 20px, flex column align start, overflow visible, width 1fr (gap 5px in row 1, 10px in row 2). Each box: image frame (width fill, **height 200px**, aspect ratio 1.03, radius 15px, background-image cover) → 10px spacer → H5 (Heading 5) → Body.

| Image | H5 | Body |
|---|---|---|
| https://framerusercontent.com/images/lnXd1KcWS0bG6VpiteUTzZTgvcQ.png (`sol_Lyft_1.png`) | Tabbed Interface | Which is intuitive to navigate and minimizes user cognitive load, dividing content into 2 |
| https://framerusercontent.com/images/q0VTfxNKv7TY9YVtjgtwKAmZ9g.png (`sol_Lyft_2.png`) | Button styled tabbed interface | To maintain ease of navigation but creating a distinct difference between the subpages and the main 2 categories above. |
| https://framerusercontent.com/images/NZAcOnWFgulXWU6i4LBkEc1w56o.png (`sol_Lyft_3.png`) | Mutually Exclusive Options | Clear colloquial language to clarify options for sharing data with third party companies, additionally utilizing **mutually exclusive options** to ensure users can’t chose both outcomes. |
| https://framerusercontent.com/images/0dqn4fMrdISDguDNqJCdWzS8s.png (`sol_Lyft_4.png`) | Default state: open | Done to pique user interest and show how information is displayed in a simplified way. This is meant to encourage users to explore and open the following 2 banners. |

Row 1 = first two boxes, row 2 = last two.

#### 4.2.12 `Ideation` (`id="research"`) — section divider, padding `20px 10px 0 10px`, flex column center, gap 5px
- Body: "IDEATION"
- H6: "Defining the research direction and methodology"
- Body: "Identifying initial research assumptions and knowledge gaps."

#### 4.2.13 `table` (assumptions / methods / insights) — flex row, align start, gap 30px, padding 10px
Same 3-column callout pattern as 4.2.7 (H5 Black in callout, body lines Body darker grey):

1. **Assumptions** — "Based on initial understanding of the ride-sharing experience, users’ privacy-related concerns tend to fall into 2 main areas:" / "What data drivers see" / "What data Lyft stores"
2. **Research Methods** — "**AS-IS, TO-BE Analysis** to identify gaps in clarity, structure, and access" / "**Concept modeling** to understand relationships between the platform, passengers, and drivers" / "**Emotion-based evaluation** to assess user sentiment toward proposed solutions" (bold lead-ins)
3. **Early Insights** — "Privacy and data information is available however distributed across multiple touchpoints" / "When information is condensed, users may not fully engage with it"

#### 4.2.14 `wireframes` (text block; flex column center, gap 5px, padding 0 10px)
- H6: "Conducted Qualitative research to identify areas for improvement"
- Body: "AS-IS, TO-BE Analysis and Concept Modelling."

#### 4.2.15 `user journey map` (AS-IS / TO-BE)
Flex column center, gap 20px, padding 10px, fill Light blue, radius 20px, overflow visible, shadow FX20.
- https://framerusercontent.com/images/wtkYEeK7GiHzzFM0UKac9kUU.png (`As_is.png`) — width fill, fit-image, radius 16px
- https://framerusercontent.com/images/58AQ8Tr0CcdHl0vFS3nZVYTq2c.png (`To_be.png`) — same

#### 4.2.16 `user journey map` (concept model) — same container styling
- https://framerusercontent.com/images/1eqy2Sp3okTUxQCq078WCp6SRY.png (`concept model process.png`)

#### 4.2.17 `wireframes` text
- H6: "Using Benchmarking to Guide Solution Exploration"
- Body: "One of the biggest proponents of data transparency lately and empowering users is Apple, specifically how the app store details which data is linked to users and which are collected. "

#### 4.2.18 `user journey map` (benchmarking) — same container styling
Each image has `border: 0.5px solid Grid BG` (#DEE2E3 light / #1B1D1F dark), radius 16px, width fill, fit-image:
- https://framerusercontent.com/images/QQU6HDVXK0s5jkMkze6f0TVXA.png (`benchmarking_1.png`)
- https://framerusercontent.com/images/3FLAahgqsOrKZEdjMvcWHI.png (`benchmarking_2.png`)

#### 4.2.19 `wireframes` text
- H6: "Creating new wireframes"
- Body: "Developing solution based on existing Lyft design system, creating components and consolidating privacy information from various external web pages to include. "

#### 4.2.20 `project_1` — SmoothTabs gallery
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

#### 4.2.21 `decisions` (`id="decision"`) — section divider, padding `20px 10px 0 10px`, flex column center, gap 5px
- Body: "USER DECISIONS"
- H6: "2 Solutions were developed based on UX research"
- Body: "Two different iterations were considered for the final solution, the first focused on a condensed privacy statement while the second organizes the information with icons inspired by the Apple app store interface."

#### 4.2.22 `image` (solutions A/B)
Flex column center, gap 5px, padding 10px, fill Light blue, radius 20px, overflow visible (no shadow).
- https://framerusercontent.com/images/oHg3rZ2lmBjIIuAYfs0Fa2TZIo.png (`solution_a.png`) — fill width, fit-image, radius 16px
- https://framerusercontent.com/images/rancVuZP198NbsasnqoC9YV5c0.png (`solution_b.png`)

#### 4.2.23 `emoticon` text (flex column center, gap 5px, padding 0 10px)
- H6: "Conducted usability testing through emoticon score method with 50 participants aged 17-65"
- Body: "Used to determine which layout was more engaging and encourage users to read sensitive information. Three different screens are tested, 1 of the main interface to test intuitive navigation, and 2 different layout of data collection information."

#### 4.2.24 `image` (tests) — same container as 4.2.22
- https://framerusercontent.com/images/kCxVQKhbLM584xfQH62eyj0KQo.png (`test_1.png`)
- https://framerusercontent.com/images/iM4e1tGCpJetEiL0LQiNBfajomo.png (`Tests_2.png`)
- https://framerusercontent.com/images/2WFkjeoyNqiMwAvSSC2uDzuv8.png (`Test_3.png`)

#### 4.2.25 `outcome` (`id="outcome"`) — section divider, padding `20px 10px 0 10px`, flex column center, gap 5px
- Body: "OUTCOME"
- H6: "68% Users feel positively using the new "Data & Privacy" page"
- Body (2 paragraphs):
  > The final solution improves how users interact with Lyft’s privacy and data information by making it more structured, intuitive, and easier to navigate. By organizing content into clearly defined tabs and simplified decision points, users can quickly understand what data is collected, how it is used, and what control they have over it without feeling overwhelmed.
  >
  > This reduces cognitive load by breaking complex information into smaller, recognizable sections, allowing users to focus on one type of information at a time. Clear labeling and familiar interaction patterns, such as tabbed navigation and radio buttons with plain language, help users make decisions with greater confidence and less ambiguity.

#### 4.2.26 `image` (outcome video)
Flex column center, gap 5px, padding 10px, fill Light blue, radius 20px, overflow visible, shadow FX20.
- Video component — identical config to 4.2.2 (`lyft demo.mp4`, https://framerusercontent.com/assets/DLzjmIXAS0XdBqC7IZDa4S4B2I.mp4, radius 16px, no controls, volume 25).

#### 4.2.27 `reflectionm` (`id="reflection"`) — section divider, padding `20px 0 0 0`, flex column center, gap 5px
- Body: "REFLECTION"
- H6: "Reducing user cognitive load across different jurisdictions"
- Body (2 paragraphs):
  > This project highlights how improving data transparency is less about adding more information and more about how that information is structured and presented. By focusing on centralization, clear hierarchy, and familiar interaction patterns, the solution demonstrates how complex privacy concepts can be made more approachable and easier to navigate.
  >
  > The next meaningful iteration would also need to grapple with regulatory context. Lyft operates across multiple jurisdictions, and the privacy controls that make sense for a US user don't map cleanly onto what GDPR requires for users in the EU, where consent must be explicit, granular, and revocable in ways that go beyond what the current design accounts for. Designing a system that's compliant across frameworks, not just intuitive in one market, would be a significantly harder and more interesting problem.

#### 4.2.28 `project_1` — "Next" project card (link)
- Whole card is a link → `/transit` (same tab). Custom cursor FX9 (`case study` cursor). Appear FX40 (in-view fade/slide, spring bounce 0.4).
- Flex column (align start, justify center), gap 20px, `padding: 20px 20px 30px 20px`, width fill, fill **Dark blue-gray #22262F**, radius 20px, overflow visible.
- Body, Grey #8D99B3: "Next"
- Image: https://framerusercontent.com/images/CoiDoYOfKokfB9mjbWcTR6m7Sx0.png (`Project front page.png`), width fill, **height 320px**, radius 16px (cover).
- `text` (column, align start, gap 10px):
  - Pill (flex column center, padding `5px 15px`, radius 20px, fill Dark blue #1C6BA0, width auto): H5 (Heading 5), colour Blue-gray: "Product design"
  - `text_2` (column center, padding 0 10px):
    - H6 (Heading 6b), Light blue: "Rethinking Transit Accessibility for Older Adults"
    - Body, Grey #8D99B3: "Redesigning the Transit app with accessibility features to reduce user cognitive load while maintaining usability for older adults and everyone in between. "

#### 4.2.29 `Footer` component instance
Component `Footer` (`JabVPpd2s`), variant **light mode** (`ojD3qzKeH`), width fill, height auto. (Footer lives *inside* `main`.)

---

## 5. Responsive changes

### Tablet (810–1199.98; root width 810px)
- `side nav`: adds `bottom: 52px`, `centerAnchorX: 47.78%` (positioning hints; still sticky).
- `main`: `padding: 25px 40px 30px 40px`; width `2fr` (side nav 1fr : main 2fr).
- Meta `table` (ROLE/…): `flex-direction: column`.
- Interview-themes `table` (4.2.7): `flex-direction: column`, gap 40px; its three `text_2` columns gap 10px.
- `solution pictures`: gap 10px; both `pictures` rows → `flex-direction: column`; the `sol_Lyft_2.png` image frame → height fit-image, aspect ratio removed.
- SmoothTabs container `project_1`: padding 8px. SmoothTabs: gap 0, containerPadding `0px`, font size **0.6rem** (Poppins regular, lh 1em).
- Footer → variant **light mode_phone** (`vDwdzi3iw`).

### Phone (≤809.98; root width 390px)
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

### Monitor (≥1440; root width 1440px)
- `picture` image swapped to https://framerusercontent.com/images/Euc7otuORvw2Fm8xvlwpLrP0JA8.jpg (`Lyft header.jpg`).
- FINDINGS body text (in `hmw` → `findings`) replaced with: "Lyft users can technically find their privacy setting,  but most don't bother. The information is scattered across 6+ screens with no clear entry point" (double space after the comma is in the source).
- SmoothTabs items reduced to `Components`, `Text content`, `Colours` (no "Profile pictures" tab).

## 6. Hidden / unused layers
- Side nav hidden on Phone only.
- Four 534×300 canvas frames (`component`, `info`, `colour`, `profile`) exist only as SmoothTabs panel sources — not rendered standalone.
- Dangling effect targets: `nav_3` scroll effect target `vMWOIw46y` (missing node); menu items 2/3 also reference `qLy5YNOBy`, a frame on a different page (`mwOU1_ii4`) — ignore in rebuild.
