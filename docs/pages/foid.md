# /foid — FOID design system & website case study (DRAFT)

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

## 1. Root `Desktop`
Flex column, center, gap 5px, `padding: 5px 0 0 0`, width 1200px, overflow clip, fill Black.

## 2. `header`
Column, center/center, gap 10px, `padding-top: 20px`, width fill.
- **`nav_3`**, variant `QBqUecQqv` (unresolved id — unverified, presumably a dark/FOID variant), scroll effect FX11 (dangling → `works`).
- Title row (row center, gap 10px, padding `100px 0 20px 0`): **H2** (Heading 2, left, width 80%, colour Light blue): "Building FOID's Design system and website to reflect its community"
- **`picture`** (`id="picture"`): https://framerusercontent.com/images/mrhrY4lwBB09e2bpKw9ZKJcVjM.png (`FOID header.png`), center/top, fit-image, width fill, radius 20px, overflow clip. Scroll transform: viewport end, scale 1 → 0.8 keyed to itself.

## 3. `overview` wrapper
Row, align start, justify center, gap 10px, width 80%.

### 3.1 `side nav`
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

### 3.2 `main` (`id="project"`)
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

## 4. Responsive changes

### Tablet (810px)
- `nav_3`: variant `JSRP5yHo8` (unresolved), scroll effect FX22.
- `side nav`: bottom 52px, centerAnchorX 47.78%. `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta table: column. Problem `pictures`: column, boxes height auto. Five-second `table`: column.
- `hmw` row: column; HMW card height auto.
- Both SmoothTabs: height 50vh.
- Footer → **dark mode_phone** (`FkqnPxltf`).

### Phone (390px)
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

## 5. Hidden / unused layers
- Side nav hidden on Phone.
- Two loose canvas frames named `primary` (nav-pill mock with "Home" text, hidden icons) — unused.
- Panel frames `map_*` and `style_*` exist only as SmoothTabs sources.
- Dangling scroll targets (`vMWOIw46y`, `qLy5YNOBy`).
