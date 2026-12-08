# Home — `/`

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

## 1. Top navigation — `nav_3` component instance

- Size hugs content (≈372×48 on Desktop), `z-index: 1`, placed first in the root column (centered horizontally).
- Variant: none set on Desktop → component default variant (`home`, id `jHCEdbPTz`).
- **scrollVariantEffect (active-nav highlighting):** trigger `onScrollTarget`, threshold 0, replay true: while section **`work`** (node `Pf_59S1Zo`, the right column of the Intro section, `#work`) is in view, the nav switches to variant **`works`** (`mGNXBDs3H`); otherwise it stays on `home`.
- `nav_3` variants available (for reference): home, about, works, sandbox, trablet_home, tablet_about, tablet_works, tablet_sandbox, phone_close_home, phone_open_home, plus case-study variants (Lyft, lyft summary, Transit, Transit Summary, Pinch, tablet_*). Nav internals are documented with the component, not here.

## 2. Hero — frame `header`

- Outer frame: width `1fr` (fills 1200px), flex column, `align-items:center`, `gap:20px`, `padding: 20px 60px 0 60px`, `border-radius:20px`, `overflow:clip`, `z-index:0`.
- **Appear effect (FX5):** on mount: `opacity 0 → 1`, `y 10px → 0`, spring (duration 1s, bounce 0.2), delay 0. Exit mirrors it (opacity 0, y 10, same spring).

### 2.1 Gradient card (unnamed frame)
- width `1fr` (1080px), flex column, `align-items:center`, `gap:5px`, `padding: 60px 80px 100px 80px`, `border-radius:20px`, `overflow:clip`.
- **Background:** `linear-gradient(161deg, rgba(225,237,245,0.5) 19%, rgb(245,252,255) 46.966%, rgba(247,252,255,1) 64%)`.

#### 2.1.a Avatar row (frame, 920×178)
- flex **row**, `align-items:flex-end`, `justify-content:center`, width `1fr`, `overflow:clip`.
- **`icon` frame:** width `19%`, flex row, `align-items:center`, `overflow:visible`. Contains Icon **`avatar_cozy`** (set tn7AHMErv), width 100%, aspect-ratio 0.99 (renders ≈174×178).
- **Logo slot frame:** width `24px`, height fills row (`1fr`), `overflow:clip`, relative. Contains Icon **`logo`** (layer named "linkedin logo"), `position:absolute; bottom:8px;` horizontally centered at 45.83% (center anchor), height 32px, width auto (≈21×32).

#### 2.1.b Text block (frame, 920×171)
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

## 3. Intro section — frame `Intro` (`id="home"`, scroll target)

- width `1fr`, flex **row**, `align-items:flex-start`, `padding: 10px 60px 0 60px`, `overflow:clip`, height auto. HTML id `home`.

### 3.1 Left sticky column — frame `nav`
- width `23%` (≈248px), height `98vh`, flex column, `align-items:flex-start`, `justify-content:space-between`, `gap:20px`, `padding: 20px 0 39px 0`, `border-radius:20px`, `overflow:visible`.
- `position: sticky; top: 10px; z-index: 2`.
- Appear effect FX5 (on mount, opacity 0→1, y 10→0, spring 1s bounce 0.2).

#### 3.1.a Inner column (frame) — flex column, `gap:10px`, `align-items:flex-start`, width `1fr`.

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

### 3.2 Right column — frame `work` (`id="work"`, scroll target; drives nav highlight)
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

## Responsive changes

### Tablet (810–1199.98px; root width 810px)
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

### Phone (≤809.98px; root width 390px)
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

### Monitor (≥1440px; root width 1440px)
- Page transition removed.
- Gradient card (≈1320×561): background `linear-gradient(171deg, rgba(225,237,245,0.5) 0%, rgb(245,252,255) 46.966%, #F7FCFF 73%)`.
- Avatar row ≈1160×224. Logo slot frame width **36px**; `logo` icon height **50px**, center anchor X 44.83%.
- Name-row `arrow` icon height 28px.
- `nav` column width **20%** (≈264px).

---

## Hidden / unused layers
- `TypewriterEffect` code component (component `Fd1tlH9QCoFeIFvxah71`) inside the name row, hidden: words "Product Design", "UX Researcher", "Usability testing"; typing 100ms, deleting 60ms, pause 1000ms; cursor color `Dark blue`, cursor width 2, height 100; font Poppins 400 1.2rem, ls -0.01em, lh 1.4em; text color `darker grey`.
- Instagram button in `buttons` pill (hover rotate -8deg; link starts `https://www.instagram.com/celi…` — full URL unverified).
- `Name tag` frame in nav column: SVG hand-lettered "Celine" signature (73×25 vector paths, fill `Black`).
- Frame `project_2` in card row 1 (old project card with in-view appear spring bounce 0.4 and box-shadow FX70).
- Extra `card_2` (Lyft, button 2 hidden) in card row 2.
- Hidden frame in `Intro` containing text "I thrive on collaboration, continuous iteration, and pushing ideas beyond 'final_1.fig' to create meaningful solutions."
- Hidden `nav_3` instance (variant `phone_close_home`) at root bottom.
- Off-canvas ("OTHER") nodes on the page, not rendered in breakpoints: `arrow` instance (29×32), `hamburger` icon (109×62), `cross` icon (80×80), `case study` cursor instance (200×39), a `Footer` instance (794px), a `trail` instance (41×14), and a `card` instance (494×548, custom cursor = `case study` component variant "case study"; button "Product design"; title "Giving Lyft Users Control Through Transparent Data"; description "A centralized privacy experience, allowing users to see what data is collected, understand what is shared, and take control over their privacy settings without having to search across multiple areas."; text colour Grey, title colour Black).
