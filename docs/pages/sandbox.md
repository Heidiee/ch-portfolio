# Sandbox — `/sandbox`

- **Framer page name:** "About" (page id `JwjN2w4xT`) — the name is misleading; this is the Sandbox / side-projects page.
- **Status:** published (not a draft)
- **Breakpoints:** Desktop (primary) 1200–1439.98px (1200px) · Tablet 810–1199.98px (810px) · Phone ≤809.98px (390px) · Monitor ≥1440px (1440px)
- **Page background:** `Light blue` #F7FCFF
- **Root frame ("Desktop"):** flex column, `align-items:center`, `padding: 20px 0 10px 0`, `overflow:clip`, height auto.
- **Page-level effects:** no page transition; root `transition` spring 0.4s bounce 0.2; **custom cursor** = `arrow` component (`gL1kAKQMS`, variant id `i_CYhJ0i7`, unverified → default), `follow:false`.

The layout is a structural clone of `/about` (same header + sticky-left-menu + right content card pattern). Outline sizes are placeholders; only explicit values are given.

---

## 1. Top navigation — `nav_3` instance
- Hug size, variant **`sandbox`** (`bSGgdJzs2`). No scroll-variant effect on Desktop.

## 2. Hero — frame `header`
- width `1fr`, flex column, `align-items:center`, `gap:20px`, `padding: 20px 60px 0 60px`, `border-radius:20px`, `overflow:clip`, `z-index:0`.
- Appear on mount: `opacity 0→1`, `y 10px→0`, spring 1s bounce 0.2 (exit mirrors).

### 2.1 Gradient card
- width `1fr`, flex column, `align-items:center`, `gap:5px`, `padding: 60px 80px 80px 80px`, `border-radius:20px`, `overflow:clip`.
- **Background:** `radial-gradient(35% 25% at 72.8% 47.4%, #F7FCFF 0%, rgb(245,252,255) 46.966%, rgba(225,237,245,0.5) 100%)` (first stop = `Light blue`).
- **`canvas`** (`id="canvas"`, scroll target): flex row, `align-items:flex-start`, `gap:5px`, width 1fr, `overflow:visible`. Contains Icon **`mouse`** (Icon Set `tn7AHMErv`), width 20%, height 228px.
- Empty frame (flex column, gap 10px).
- **`header`** text frame (`id="about"`, scroll target): flex column, `align-items:flex-start`, width 1fr.
  - **"A curated collection"** — `<h2>`, Heading 2.
  - **"Projects I loved tinkering with…"** — `<h6>` tag but custom style: Poppins 400, 1.2rem, lh 1.4em, color `darker grey` #6C758C.
  - Spacer frame: height 20px, width 1fr.

## 3. Main two-column section
- width `1fr`, flex row, `align-items:flex-start`, `justify-content:center`, `gap:10px`, `padding: 0 60px`, `overflow:clip`.

### 3.1 Left sticky menu — frame `box`
- width `23%`, height `98vh`, flex column, `justify-content:space-between`, `align-items:flex-start`, `gap:20px`, `padding: 80px 0 39px 0`, `border-radius:20px`, `overflow:clip`, `position:sticky; top:10px; z-index:2`. Appear on mount (opacity 0→1, y 10→0, spring 1s bounce 0.2).
- **`upper`** (flex column, gap 10px):
  - `back button` instance — variant **`blue`** (`qxSfofykU`), Link `/`.
  - **`buttons`** (flex column, gap 10px):
    1. `menu item` **"Web Design"** → `/sandbox#web`; initial variant `passive`; Color `darker grey`, color hover `Black`, color active `Black`. Scroll effect: `#web` in view → `active`; `#motion` in view → `passive`; `#graphic` in view → `passive`.
    2. `menu item` **"3D & Motion"** → `/sandbox#motion` (default variant); same colors. Scroll: `#motion` → `active`; `#graphic` → `passive`.
    3. `menu item` **"Graphic design"** → `/sandbox#graphic` (default variant); same colors. Scroll: `#graphic` → `active`.
- **`nav`** — empty flex column.

### 3.2 Right content card — frame `box`
- width `2fr`, flex column, `align-items:flex-start`, `justify-content:center`, `gap:200px`, `padding:30px`, `border-radius:20px`, `overflow:clip`, `z-index:2`, background `Light blue`. No box-shadow. Appear on mount (same FX as above).

**Shared tile style ("box"):** background `Light blue`, `border-radius:10px`, flex column, `align-items:flex-start`, `justify-content:center`, `gap:5px`, `overflow:visible`, width 1fr, **box-shadow** `0px 0.6021873017743928px 0.6021873017743928px -1.0833333333333333px rgba(196, 233, 255, 0.33), 0px 2.288533303243457px 2.288533303243457px -2.1666666666666665px rgba(196, 233, 255, 0.31), 0px 10px 10px -3.25px rgba(196, 233, 255, 0.19)`. Inner image frames have `border-radius:6px`. Captions: `<p>`, Poppins 400, 0.9rem, lh 1.4em, color `rgb(86,95,115)`.

#### 3.2.a `web design` (`id="web"`, scroll target)
- flex column, `gap:20px`, centered, width 1fr.
- **`image`** wrapper (radius 20px, `Light blue`, same light-blue box-shadow, flex column centered, gap 5px, width 1fr) containing a Framer **`Video`** component: width 1fr, height auto, source = uploaded file `https://framerusercontent.com/assets/x65meV8fqSTLn8r5mYf6JQrWPHM.mp4` (susan kare.mp4), border-radius 16px, background transparent, controls off, volume 25. Autoplay/loop/muted use Video component defaults (unverified).
- **`sandbox`** row: flex row, `gap:20px`, `align-items:flex-start`, width 1fr. Two `experience_1` columns (width `0.5fr` each, flex column, gap 20px, centered):
  - Column 1 tile: height **425px** (aspect 1.31), no padding. Image frame height 400px, `https://framerusercontent.com/images/z79E9DDZEsRu4QF3VK4m7bhBM.png` (high fidelity_Landing page.png), `background-position: 51.8% 39.4%`. Caption: "Grocery list mobile app landing page".
  - Column 2: *(hidden tile)*, then tile height **621.5px**, `padding:10px`. Image (fit-image height) `https://framerusercontent.com/images/kDcl642CZV0TOuTwi7MVX37VA.png` (High-fi Laptop version 2.png). Caption: "**Hackville 2026**" (inline link → `https://hackville.io/`, new tab, link style preset `XNylX75vM`) + " web design in collaboration with design team,".

#### 3.2.b `3D & Motion` (`id="motion"`, scroll target)
- flex column, `gap:20px`, centered, width 1fr.
- **`image`** wrapper (same as 3.2.a) with `Video`: `https://framerusercontent.com/assets/CRSPpVfzlB8RFs11pUrjFkJo.mp4` (google doodle_2.mp4), radius 16px, transparent bg, controls off, volume 25.
- *(hidden)* `spline google doodle` frame.
- **`sandbox`** row (flex row, gap 20px), two `experience_1` columns (0.5fr):
  - Tile height **365px**: **Embed** component (type url) `https://my.spline.design/smiski-XyWgWTWr3TEhrdoeX1Z9g0YS/` — height 300px, width 1fr, radius 6px, zoom 1 (iframe). Caption: "3D model of a Smiski Figurine, built with Cinema 4D".
  - Tile height **254.5px**: **YouTube** component `https://youtu.be/KXqNGATGGtA` — width/height fill, play Off, muted, thumbnail Medium Quality, red play button, radius 6px. Caption: "Projection Mapping with Adobe After Effects".

#### 3.2.c `graphic` (`id="graphic"`, scroll target)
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

#### 3.2.d `Footer` instance — inside content card, width 1fr, variant **`light mode`**.

---

## Responsive changes

### Tablet (810px)
- `nav_3` variant → **`tablet_works`** (`hindKwZ0F`) (note: not `tablet_sandbox`; as configured).
- `header` padding 20px; gradient card padding `60px 60px 80px 60px`; `canvas` `justify-content:center`.
- Left sticky `box`: width **38%**, appear effect removed (absolute hints bottom 52px / center 47.78%).
- Right content `box`: appear effect removed.
- Footer variant → **`light mode_phone`**.

### Phone (390px)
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

### Monitor (1440px)
- Left sticky `box`: width **20%**.
- 3D & Motion `Video` source → `https://framerusercontent.com/assets/NB6q3wGtwzQ0QLSDhucV1jhOaL8.mp4` (google doodle.mp4).

---

## Hidden / unused layers
- Hidden 1px horizontal divider path (stroke `Grey`, 513.5px) inside menu `buttons`.
- Hidden first tile in web design column 2 (light-blue tile with shadow; content unverified).
- Hidden `spline google doodle` frame: Embed `https://my.spline.design/liptint-g29HJdjyQcEgkuUrcHWXsEVA/` (height 500px, radius 6px) plus a caption beginning "Google Doodle | Invention of the first fridge | …" (radius 10px tile).
- Off-canvas `menu item` instance ("Menu Item", Color `Dark blue-gray`, hover/active `darker grey`).
