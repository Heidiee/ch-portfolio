# /transit_s — Transit case study (short / summary version)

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

## 1. Top nav — `nav_3`
Variant **`Transit Summary`** (`VRBjvhW9u`). scrollVariantEffect FX11 (→ `works` when dangling target `vMWOIw46y` in view; no-op).

## 2. Header
- Title row: flex row center, padding `100px 0 20px 0`, gap 10px.
  - **H2** Heading 2, left, width 80%, link style `sYLX8smPQ`: “Transit, redesigned for the overwhelming moments”
- `picture` (`id="picture"`): width fill, height fit-image, radius 20px, overflow clip, image https://framerusercontent.com/images/Dk5RaEZBizzqKJ2zeyAJKE9fuA0.jpg (`transit header.jpg`), position center/top. Scroll transform: scale 1 → 0.8 by the time `#overview` (main intro) is reached.

## 3. Body — `overview` wrapper
Flex row, align start, justify center, gap 10px, width 80%.

### 3a. Sticky `side nav`
Same styling as `/transit` (1fr, 99vh, sticky top 5px, z 2, Light blue, radius 20px, padding-top 60px, gap 10px, FX5). Three `menu item`s (passive by default; Color darker grey, hover Black, active Black):

| Label | Link | Active when in view | Passive when |
|---|---|---|---|
| Overview | `/transit_s#overview` | `#overview` | `#decisions` |
| Decisions | `/transit_s#decisions` | `#decisions` | `#outcome` |
| User outcome | `/transit_s#outcome` | `#outcome` | `#decisions` |

### 3b. `main` card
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

## Responsive changes

### Tablet
- Root width 810px.
- `nav_3`: scrollVariantEffect → FX22 (`tablet_works` on dangling target; no-op). Variant **not** overridden → stays `Transit Summary`.
- `side nav`: bottom 52px, centerAnchorX 47.78%.
- `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta `table`: column.
- `Footer`: `light mode_phone` (`vDwdzi3iw`).
- (Unlike `/transit`, `pictures` stays a row on tablet.)

### Phone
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

### Monitor
- None.

---

## Hidden / unused layers
- `project_2` (hidden): “Next” card → `/foid`, identical to the one on `/transit` (copy: “Next” / “Web design” / “Design systems” / “Building FOID's Design system and website” / “Centralizing complex and diverse organizational activities into a single digital platform to share the organization's important mission to celebrate mental health through art. ”).
- Two off-canvas `primary` “Home” pill frames (unused).
- Off-canvas RichText “multitasking” with link style `sYLX8smPQ` (orphan, unused).
