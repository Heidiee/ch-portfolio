# /prism — "Prism" case study (DRAFT)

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

## 1. Root `Desktop`
Flex column, center, gap 5px, `padding: 5px 0 0 0`, width 1200px, overflow clip, fill Light blue.

## 2. `header`
Flex column, center/center, gap 10px, `padding: 20px 0 0 0`, width fill. (Here `nav_3` sits **inside** header.)
- **`nav_3`** instance, variant `JSRP5yHo8` (unresolved id — unverified), scroll effect FX11 (dangling target → `works`).
- Title row (row, center, gap 10px, padding `100px 0 20px 0`): **H2** (Heading 2, left, width 80%): "What if planning your entire trip came down to save or discard?"
- **`picture`** (`id="picture"`): https://framerusercontent.com/images/b6BshGUuxeU4Ur0J3GqTFNijbBY.png (`Headshot_prism.png`), center/top, fit-image height, width fill, radius 20px, overflow clip. Scroll transform: viewport end, scale 1 → 0.8 keyed to itself (`MtDdV2vkv`).

## 3. `overview` wrapper
Row, align start, justify center, gap 10px, width 80%.

### 3.1 `side nav`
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

### 3.2 `main` (`id="project"`)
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

## 4. Responsive changes

### Tablet (810px)
- `nav_3`: scroll effect FX22 (→ `tablet_works` on dangling target).
- `side nav`: bottom 52px, centerAnchorX 47.78%.
- `main`: padding `25px 40px 30px 40px`, width 2fr.
- Meta `table`: column.
- `Interview tabke`: padding 10px; the "INFORMATION " header and the three middle-column question cells width 1.5fr.
- Footer → light mode_phone.

### Phone (390px)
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

## 5. Hidden / unused layers
- Side nav hidden on Phone.
- Two loose canvas frames named `primary` (nav-pill mock: Light blue fill, 0.5px `rgba(222,226,227,0.8)` border, radius 20px, padding `8px 18px`, shadow FX21, text "Home" Bricolage Grotesque 1rem Dark blue-gray, hidden icons) — not placed on the page; unused.
- Panel frames `dev_1`, `dev_2`, `wireframe.png`, `wireframe_fial.png` exist only as SmoothTabs sources.
- Dangling scroll targets (`vMWOIw46y`, `qLy5YNOBy`).
