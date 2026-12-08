# /lyft_s — Lyft Data & Privacy case study (short version)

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

## 1. Root frame `Desktop`
Flex column, center, gap 5px, `padding-top: 20px`, width 1200px, overflow clip, fill Light blue.

## 2. `nav_3` instance
Component `nav_3`, variant **`lyft summary`** (`ijWZ_Odg0`). scrollVariantEffect FX11 → variant `works` when dangling target `vMWOIw46y` in view (inert).

## 3. `header`
- Title row: flex row center, gap 10px, `padding: 100px 0 20px 0`.
  - **H2** (Heading 2, left aligned, width 80%): "Redesigning Lyft's scattered settings to a condensed privacy experience"
- `picture` (`id="picture"`): background https://framerusercontent.com/images/Euc7otuORvw2Fm8xvlwpLrP0JA8.jpg (`Lyft header.jpg`), center/top, fit-image height, width fill, radius 20px, overflow clip. Scroll transform: viewport end, scale 1 → 0.8 keyed to itself (`aAbE1EZCf`).

## 4. `overview` wrapper
Flex row, align start, justify center, gap 10px, width 80%.

### 4.1 `side nav`
Identical styling to /lyft (sticky top 5px, height 99vh, padding-top 60px, flex 1, radius 20px, Light blue, z 2, FX5). Three `menu item`s (passive; Color darker grey, hover Black, active Black):

| # | Label | Link | Active while in view | Passive when in view |
|---|---|---|---|---|
| 1 | Overview | `/lyft_s#overview` | `overview` | `decisions` |
| 2 | Decisions | `/lyft_s#decisions` | (target `xSpzfCuRd` — **missing node**, so never activates) | `outcome` |
| 3 | User outcome | `/lyft_s#outcome` | `outcome` | `decisions` |

(FX41, FX42, FX43.) For a rebuild, wire item 2 to the `decisions` section.

### 4.2 `main` (`id="project"`)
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

## 5. Responsive changes

### Tablet (810px)
- `nav_3`: variant → `JSRP5yHo8` (id not found among nav_3's variants — unverified; probably a tablet Lyft-summary variant); scroll effect → FX22 (variant `tablet_works` `hindKwZ0F` when dangling target `vMWOIw46y` in view).
- `side nav`: `bottom: 52px`, centerAnchorX 47.78%.
- `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta `table`: column.
- `solution pictures`: gap 10px; both rows column; `sol_Lyft_2.png` frame → height fit-image, aspect ratio removed.
- Footer → light mode_phone (`vDwdzi3iw`).

### Phone (390px)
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

### Monitor (1440px)
- Root width 1440px.
- Side-nav item 2 "Decisions" hidden (visible false).

## 6. Hidden / unused layers
- Side nav hidden on Phone; "Decisions" menu item hidden on Monitor.
- Canvas frames `component`, `info`, `colour`, `profile` (534×300, `components.png`, `info.png`, `colour.png`, `profile.png`) remain on this page but no SmoothTabs references them here — unused.
- Dangling targets: `vMWOIw46y` (nav) and `xSpzfCuRd` (menu item 2).
