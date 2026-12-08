# /pinch — Pinch case study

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

## 1. Header — `header`
Flex column, align center, justify center, gap 10px, padding `20px 0 0 0`, width fill, overflow clip. **The nav lives inside the header on this page.**

### 1a. `nav_3` instance
Variant **`Pinch`** (`azg8eAv6q`). scrollVariantEffect FX11 (→ `works` when dangling target `vMWOIw46y` in view; no-op).

### 1b. Title row
Flex row center, gap 10px, padding `100px 0 20px 0`.
- **H2** Heading 2, left, width 80%, link style `sYLX8smPQ`: “Pinch: A wish-list app that encourages mindful purchases you won't regret”

### 1c. `picture` (`id="picture"`)
Width fill, height fit-image, radius 20px, overflow clip; image https://framerusercontent.com/images/28YYwJrmwtypq1DgqngscP7XI.png (`pinch header.png`), position center/top. Scroll transform (viewport edge "end"): scale 1 → 0.8, where the end target on desktop is the picture node itself (`zd9Iclxbm`) rather than `#overview` as on the transit pages — likely a copy slip; on phone the target is `#overview`. Exact scroll range unverified.

## 2. Body — `overview` wrapper
Flex row, align start, gap 10px, width 80% (no justify set → start).

### 2a. Sticky `side nav`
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

### 2b. `main` card
No element id. Width 5fr, flex column, **align center**, gap 60px, padding **`60px 0 30px 0`** (no side padding on desktop), radius 20px, overflow clip, z 2, shadow SH-main, FX5 appear. Section anchors have scroll-margin-top 20px. Children with fractional widths (`0.85fr`, `0.8fr`, `0.6fr`) are Framer cross-axis fractions ≈ that share of the column width.

#### 2b-1. `overview` (`id="overview"`)
Column, align start, gap 5px, width fill.
- h6 Heading 6: “As customers, we value speed because its convenient. But with speed comes certain challenges, accidental presses, and impulse purchases. Pinch encourages users to take their time, think through their choices, and make thoughtful decisions. By inputing their wish-list items and locking them for a period of time, users are encouraged to reflect on their choice and reduce unnecessary spending.”

#### 2b-2. `image`
Width fill, height fit-image, radius 0, background https://framerusercontent.com/images/S1mefL4wIgIXUtIcev1tU0tGAw.png (`pinch header.png` — a different asset from the hero).

#### 2b-3. (hidden) `video` — see Hidden layers.

#### 2b-4. `table` (meta)
Row, align start, gap 39px, width fill. Four columns (column, align start, justify center, **gap 30px**, width 1fr). Label p Body darker grey; values p Body Black inside a `roles` sub-stack (column, gap 10px, width auto; first one align center, others align start).
- ROLE — “UI/UX Designer” / “Product Design” / “Service Design”
- DISCIPLINES — “UX research” / “Usability testing” / “Prototyping”
- TOOLS — “Figma” / “Illustrator”
- TIMELINE — “2 Weeks” (directly in column, no sub-stack)

#### 2b-5. `problem` (`id="challenge"`)
Border-top 2px solid Blue-gray, padding-top **40px**, column center, gap 10px, width fill.
- h5 Heading 5, color Grey: “The Challenge”
- h6 Heading 6: “In a digital world of impulse purchases and instant gratification, encouraging users to slow down and think about their choices.”
- p Body: “Investigating users shopping habits and online e-commerce sites revealed manipulative tactics that encourage users to stay in a feedback loop of endless scrolling. ”

#### 2b-6. `pictures` (3 video cards)
Row, align center, justify center, gap 10px, width 0.85fr. Each `box`: fill rgba(225,236,244,0.5), radius 20px, padding 5px, column align start, gap 5px, height 1fr, width 1fr.
Each contains a `Video` (width fill, radius 16px, transparent bg, controls off, volume 25, **startTime 2s**) then a caption frame (column, align start, padding `10px 0 10px 10px` — box 2 is `10px 0 0 10px`) with an h2 numeral in Heading 2 (width auto) and a p Body in Dark blue.
1. Video https://framerusercontent.com/assets/L6zz9JR2kd6cVyW2afgNIIj3GE.mp4 (`vid_1.mp4`). “1.” / “Satisfying feedback encourage Impulse purchases, becoming an emotional outlet ” (text-align start)
2. Video https://framerusercontent.com/assets/Rpv8vHIgfn0TrAzC6w2i37NkXYg.mp4 (`vid_2.mp4`), **loop: true** explicitly. “2.” / “Platforms manipulate emotional triggers & create artificial needs”
3. Video https://framerusercontent.com/assets/0Ld5DhCEuPyHzZrCZgMF0PL0s.mp4 (`vid_3.mp4`). “3.” / “Pushy prompts pressures users to take action without much thought”
(Autoplay/muted not overridden → Framer Video defaults; unverified. srcUrl placeholder MLWPbW1dUQawJLhhun3dBwpgJak.mp4 unused.)

#### 2b-7. `Ideation` (`id="solution"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Heading 5 Grey: “Key Solution”
- h6 Heading 6: “Creating meaningful breaks and categorization that encourages natural pauses in the decision making process”
- p Body: “By encouraging a brief pause, this user flow invites users to step out of autopilot and make conscious decisions regarding their personal goals. ”

#### 2b-8. `image`
Width 0.8fr, height fit-image, radius 20px; https://framerusercontent.com/images/s6iyEl5sNybWnI82XqAwIcqhLz0.jpg (`key_solution_1.jpg`).

#### 2b-9. `pictures` (key solutions #2/#3)
Row, center, gap 10px, width fill. Two `box`es (fill rgba(225,236,244,0.5), radius 20px, padding 5px, gap 5px, height 1fr). Each: image (width fill, fit-image, radius 20px) + text frame (column, gap 8px, padding `10px 0 10px 10px` / second `10px 0 0 10px`).
1. https://framerusercontent.com/images/sQIddncT2FBcyZX6UoJuDjbmxNY.jpg (`key_solution_2_1.jpg`)
   - h5 Heading 5 Grey “#2 Key Solution”
   - h6 Heading 6 “Artificial lock on items for a specified time”
   - p Body “Several prompts were added for users to categorize their feelings and consider how certain purchases make them feel without implicitly mentioning financial goals. Additionally a summary page so users are aware of what information they shared. ”
2. https://framerusercontent.com/images/Es1TraMPyHY8rTApKbxvtNF2Xk.jpg (`key_solution_3_1.jpg`)
   - h5 Grey “#3 Key Solution”
   - h6 “Encouraging reflection helps users process their choice and experience more clearly”
   - p Body (identical copy to #2, verbatim): “Several prompts were added for users to categorize their feelings and consider how certain purchases make them feel without implicitly mentioning financial goals. Additionally a summary page so users are aware of what information they shared. ”

#### 2b-10. `Ideation` (`id="research"`) — User Research
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, **row**, align center, justify center, gap 8px.
- Text column (width 1.5fr, column center, gap 8px):
  - h5 Grey “User Research”
  - h6 Heading 6 “Overall, all users make multiple unplanned purchases in a month”
  - p Body “A survey of 18-30 Year olds revealed…”
- Image (width 1fr, fit-image, radius 20px): https://framerusercontent.com/images/wPErTSKHW0YcqT1CjiqD63UGWk8.jpg (`user research_1.jpg`)

#### 2b-11. `hmw` — dark stats card
Fill Dark blue-gray #22262F, radius 20px, padding `40px 40px 40px 20px`, column align start, gap 20px, width fill. Three label + stat-row pairs. Labels: h5 Heading 5 color rgb(201, 228, 246). Stat rows: row, align center, gap 20px (third row 30px). Numbers: h2, Bricolage Grotesque 400, 5rem, letter-spacing -0.06em, centered, Blue-gray, width auto. Descriptions: h6 Heading 6, Blue-gray, width fill.
1. “Tracking purchases ” — “43.5%” — “The majority 43.5% of users only use their bank or credit card statement to track their purchases. ”
2. “Common wait times” — “40.9%” — “Most users (40.9%) wait around 1 week before making a non-essential purchase over $50 CAD.”
3. “User satisfaction” — “1 h” — “Those who waited for longer periods of time reported they were satisfied with their purchase unlike those who waited only 1 hour.”

#### 2b-12. `Ideation` (also `id="research"` — duplicate id) — quote
Row, align **end**, justify center, gap 8px, padding `0 10px`.
- Image (width 0.6fr, fit-image, radius 20px): https://framerusercontent.com/images/rI4zjLtSvz2vhqZxfX2mrseAjvw.jpg (`user research_2.jpg`)
- Text (width 1.5fr, column center, gap 8px, padding-bottom 10px), all text-align start:
  - h4 Heading 4: “"Trying to save money or I didn’t have space to put it.." ”
  - p Body Small: “— Anonymous 19 year old user ”
  - p Body: “Most user sentiment reveal cost and clutter are the main reasons they worry about spending unneccessarily. They feel it could be allocated more productively such as housing, tuition, and meals. ”

#### 2b-13. `hmw` — How Might We
Fill Dark blue-gray, radius 20px, padding `40px 20px`, column align start, gap 20px.
- p Body Blue-gray: “HOW MIGHT WE”
- h6 Heading 6 (no explicit color; unverified — must read on dark bg, likely Light blue/Blue-gray in live site): “Design an experience that encourages pause, reflection, and purchases that align with personal goals?”

#### 2b-14. `Ideation` — The Idea (no id)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “The Idea”
- h6 “Designing a step by step data-input process that prioritizes a calm and confident user experience”
- p Body “By breaking down the data input process users are able to take measured steps to input an item, think about how it makes them feel, and exercise self-discipline without explicitly considering its value relative to one's goals.”

#### 2b-15. `image`
Width fill, fit-image, radius 0: https://framerusercontent.com/images/ZkrN55PDcbP5jfLHo5dLSxvIonA.png (`Wireframe copy.png`)

#### 2b-16. `Ideation` (no border)
Column center, gap 8px, padding `0 10px`.
- h6 “Subtly encouraging users to consider the opportunity cost of an item”
- p Body “Opportunity cost measures the value of the next best alternative sacrificed. When users are choosing between purchasing an item or not, they consider where else the value could be spent. This could be anything from housing, food, clothing, even another fun purchase. Filtering items to different categories such as essentials, fun, work, and other custom inputs adds an implicit value to the object in that person’s life. If the item is valuable and necessary, the users are less likely to regret their purchase decision.”

#### 2b-17. `image`
Width fill, fit-image, radius 0: https://framerusercontent.com/images/vH8AhgVg7VQuGVPnHpR9ORWj8.png (`Wireframe.png`)

#### 2b-18. `Ideation` (`id="usability-testing"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “Usability testing”
- h6 “Gathering insights from 4 participants through static evaluation markup of high-fidelity wireframes”
- p Body “4 undergraduate students were asked to annotate on a static screen what they thought different elements did. Each participant was given five minutes to capture their first impressions of the UI without overthinking.”

#### 2b-19. `images` (grid)
CSS grid, 2 columns (min column width 50px), 2 rows auto height, gap 60px, align center, width fill. Four images (width fill, fit-image, radius 0):
- https://framerusercontent.com/images/Vj5zb73w9UDH00sLf26wQezGoD8.jpg (`participant_1.jpg`)
- https://framerusercontent.com/images/T5mpE6oQOTdHnPHSmP6CoqZk0M.jpg (`participant_2.jpg`)
- https://framerusercontent.com/images/T7kr3LQMgqmAZsNGRpIw0b036kw.jpg (`participant_3.jpg`)
- https://framerusercontent.com/images/aempNevrMxE13dVbtO18WtW6UAQ.jpg (`participant_4.jpg`)

#### 2b-20. `pictures` — what went right / wrong
Row, center, gap 10px, width fill. Boxes: fill rgba(225,236,244,0.5), radius 20px, padding `20px 20px 30px 20px`, column align start, gap 8px (first height 1fr, second height auto).
- h6 “What went right” / text (no preset/tag set — default paragraph; unverified): “Core calendar functions and locking mechanism are understood Filter/tags and their function is clear to user. Navigation bar and what each button does.”
- h6 “What went wrong” / “Users don’t implicitly understand what true cost indicates. Currency conversion user interface confuses users. Calendar is lacking information and clarity.”
(Each body is one text node; likely line-broken per sentence in Framer — unverified.)

#### 2b-21. `Ideation` (`id="user-outcome"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “Redesign”
- h6 “Adjusting UI based on user insights by restructuring or adding information and evaluating its format”
- p Body “Taking into consideration usability testing to adjust design for calendar, item card, and home page. Main objective is to clarify information architecture and provide more flexibility in options while still keeping the design simple and condensed.”

#### 2b-22. (hidden on desktop/tablet) `images redesign` — see Phone.

#### 2b-23. `project_1` (tabs)
Fill Light blue, radius 20px, padding 10px, height 550px, column, gap 20px, overflow visible (no shadow).
- **SmoothTabs** code component, width/height fill. items: “Item card”, “Item bottom sheet”, “Calendar”, “Onboarding”. align start, gap 2, panelGap 9, containerPadding **0px**, uiBar (barBg Blue-gray, barBorder Light blue, barPadding 4px, radius 20px, no bar shadow, pillColor Light blue, pillInset 0, **no pill shadow**), uiTabs (tabPadding `10px 15px`, inactive darker grey, active Black), font Poppins regular 0.8rem lh 1em, transition spring stiffness 600 / damping 40 / mass 0.4.
- Panels (563.5px wide, fit-image, radius 20px):
  1. https://framerusercontent.com/images/2hCRbwdeOEg4AMrmknf40qQsa7s.jpg (`item card.jpg`, 1834×976)
  2. https://framerusercontent.com/images/twzEYqOqTUdUYSABruhWdk5txqI.jpg (`bottom sheet.jpg`)
  3. https://framerusercontent.com/images/7L6Iu0kkg6Kuh23CTBi4kSndsGU.jpg (`calendar.jpg`)
  4. https://framerusercontent.com/images/r3lU1gX5tBetWLrFsXRefdl5Ck.jpg (`onboarding.jpg`)

#### 2b-24. `image` — prototype video + link
Fill Light blue, radius 20px, column center, width fill.
- `Video`: https://framerusercontent.com/assets/OxOdAFJ3QPF2iqHajzjrq27y2w.mp4 (`Pinch_demo copy.mp4`), radius 16px, transparent bg, controls off, volume 25.
- Link row (`Ideation`): row, center/center, gap 8px, padding `20px 10px 0 10px`:
  - Icon “Link” (icon set `E1vFg1A6wcWAGuFi9Hz1`, unverified library), 24×24, color Dark blue, stroke/weight control = 2.
  - h5 Heading 5 Dark blue, link style `Link 2` (Dark blue): “Working prototype” → https://pinch-hermanto.vercel.app/ (new tab).

#### 2b-25. `Ideation` (`id="reflection"`)
Border-top 2px Blue-gray, padding `40px 10px 0 10px`, column center, gap 8px.
- h5 Grey “Reflection”
- h6 “Integrating AI into my design workflow”
- p Body “Experimenting with Figma MCP allowed different agents to create a 1 to 1 recreation of my design, this freed up more bandwidth to approach the project from a more user-centric approach. I focused heavily on the user experience, drawing on existing research which showed that slowing down the way users engage with content can help them engage with it more deeply. Through this, I was able to create a flow that encourages a mindful reflection in every stage of the project.”

#### 2b-26. `dev_4`
Width fill, fit-image, radius 20px: https://framerusercontent.com/images/LlaHl6ol5M0KL3GSjrUMk5aB30c.jpg (`AI workflow.jpg`).

#### 2b-27. `Ideation` (no border)
Column center, gap 8px, padding `10px 10px 0 10px`.
- h6 “Slowing down encourages reflection”
- p Body “Designing this experience revealed how deliberate decision making with clear thoughtful steps can create a more fulfilling experience. Slowing down the way content is presented can help users engage more deeply and promote their well being.”

#### 2b-28. `Footer` — variant light mode (`ojD3qzKeH`), width fill.

---

## Responsive changes

### Tablet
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

### Phone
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

### Monitor
- None.

---

## Hidden / unused layers
- `video` (after the intro image, hidden): Video https://framerusercontent.com/assets/1aeOmZZYxv8WLWcEZuNvpec1IyU.mp4 (`Explore_demo.mp4`, 1440×1024), radius 16px; wrapper radius 20px with SH-card shadow.
- `images redesign` (hidden on Desktop/Tablet; phone-only replacement for the SmoothTabs block — see Phone).
- Off-canvas `dev_1`–`dev_4` frames used only as SmoothTabs panels.
