# Old Home — `/old-home` (DRAFT)

- **Framer page name:** "Page" (page id `xNEupm35t`)
- **Status:** **DRAFT** (`draft: true`), not published. Legacy art-portfolio homepage; probably not part of the rebuild. Documented for completeness.
- **Breakpoints (3 only, no Monitor):** Desktop (primary) ≥1200px (1200px) · Tablet 810–1199.98px (810px) · Phone ≤809.98px (390px)
- **Page background:** white `rgb(255,255,255)` (root fill). Sections use `Grid BG` #DEE2E3 (dark-mode value #1B1D1F) as a 1px-gap "grid line" color.
- **Root frame ("Desktop"):** flex column, `align-items:center`, `overflow:visible`, height auto, no padding.
- **Page-level effects:** no page transition, no custom cursor. Root `transition`: spring stiffness 500, damping 60, mass 1.
- Fonts on this page differ from the live site: **Public Sans** (body), **Roboto** ("Read more"), Bricolage Grotesque ("hi! my name is").

Outline sizes are mostly placeholders; Desktop section heights render ≈815px (= 100vh in the editor).

---

## 1. `Header` (`<header>`) — CSS grid
- width 100%, `max-width:1600px`, `min-height:100vh`, height auto, background `Grid BG` #DEE2E3, **grid: 3 columns** (min col width 50px), 1 row (row height "fit"), `gap:1px`, items centered.

### 1.1 `Profile` column (grid cell 1)
- width 1fr, height `100vh`, `position: sticky; top: 0; z-index: 1`, background `Light blue` #F7FCFF, flex column, `justify-content:space-between`, `align-items:flex-start`, `gap:10px`, `padding:40px`, `overflow:hidden`.
- **`Profile` component instance** (component `k_e4gB09d`): height 40px, width auto; Border control = `2px solid rgb(255,255,255)` (avatar-style badge; internals not audited).
- **`Name tag`** (flex row, `align-items:center`, `overflow:hidden`, hug):
  - `Name` (flex column, `gap:5px`, `justify-content:center`):
    - **"hi! my name is"** — `<p>`, Bricolage Grotesque 400, 1.2rem, left aligned, color `Grey` #8D99B3, `opacity:0.44`.
    - **SVG "Celine"** — hand-lettered wordmark, displayed 170×38 (intrinsic 255×57, aspect 4.47), `opacity:0.62`, all paths `fill="#8D99B3"`. Full inline SVG source is available in the Framer node (7 paths, viewBox `0 0 255 57`); export it from Framer rather than retyping.
  - **SVG "Vector 5 (Stroke)"** — decorative hand-drawn loop/stroke, displayed 42.09×72 (intrinsic 76×130, viewBox `-3 -3 76 130`, aspect 0.58), `opacity:0.6`, fill `#8D99B3`.
- **Bio block** (flex column, `gap:20px`, `overflow:hidden`, width 1fr):
  - Inner frame (flex column, `gap:10px`, `justify-content:center`):
    - Paragraph `<p>` — Public Sans 400, lh 1.4em, color `var(--token-4b255fa5…, rgba(0,0,0,0.8))` (token not in the current color list → use `rgba(0,0,0,0.8)`), `max-width:280px`, width 87.637%:
      "A designer with a background in fine art, specialising in watercolour, acrylic, and leather painting. I'm passionate about creating pieces that feel personal, vivid, and meaningful, a journey that's led to both national and international awards. "
    - **" Read more"** — `<p>`, Roboto 400, lh 1.4em, color `Grey`, `cursor:pointer`. **On tap → opens overlay** (FixedOverlay, z-index 1) containing **`Overlay / About`** component (min-height 100vh, width 100%; Click → dismiss overlay). Overlay "About" rich text:
      > As a watercolour enthusiast I was an active part of Surabaya's (@usksurabaya) Urban Sketchers community. Here, I learnt various techniques under artists I deeply admire, — leading to numerous opportunities joining exhibitions throughout Indonesia as well as internationally.
      >
      > Additionally I also worked on custom leather paintings on handbags and other leather items, capturing core memories and significant milestones.
      >
      > Over the years my artwork has been exhibited in various locations, including Surabaya (IDN), Jakarta (IDN), Malaysia, Edinburgh (UK), and Germany. I've received several awards including:
      > - **Hahnemühle Calendar** |2024, Amongst 13 selected from 1000+ entries
      > - **Indonesia Top Young Artist** |2023, First Place
      > - **Sketch for Survival** |2023, Shortlisted, Junior people's choice award
      > - **International Interior Architecture Freehand Sketch** Competition Universitas Ciputra |2021, First Place
      >
      > Today, I’m studying Interaction Design @Sheridan College, Oakville, ON and excited to connect with new opportunities where I can apply and expand my skills!
      Hover on "Read more": opacity 1/scale 1, tween 0.2s ease `[0.4,0,0.6,1]` (no visible transform change).
  - Paragraph `<p>` (same style as first, max-width 280px, width 87.637%): "I'm currently pursuing a degree in Interaction Design. Explore my "
  - **`back button`** pill (frame, not the component): flex row, `align-items:center`, `justify-content:center`, `gap:10px`, `padding: 5px 10px`, `border-radius:20px`, `border: 1px solid #8D99B3` (Grey), `overflow:clip`. **Hover:** background → `Blue-gray` #E1ECF4, spring 0.4s bounce 0.2. No link set (unverified).
    - Text **"Design Portfolio"** — Public Sans 400, 1rem, lh 1.4em, color `Dark grey` #848B9A.
    - Icon **"Next Arrow Forward"** (icon set `E1vFg1A6wcWAGuFi9Hz1`), 24×24, color `Grey`, stroke/weight control 1.

### 1.2 `Content` (grid cell spanning 2 columns)
- `grid-column: span 2`, aligned start/start, width 1fr, flex column, `gap:96px`, centered, `overflow:hidden`.
- **CMS collection list** — collection **"Works"** (`cYLriuWmt`, 22 items; fields Title, Slug, Image, Description, Tools), **limit 8**. Rendered as CSS grid, **2 columns**, `gap:1px`, background `Blue-gray` #E1ECF4 (gap lines).
  - Each item: **`Thumbnail`** component (width 1fr) bound to Title + Image. Click → opens overlay (backdrop enter tween 0.2s ease `[0.5,0,0.88,0.77]`, exit tween 0.2s ease `[0.12,0.23,0.5,1]`; z-index 1) with **`Overlay / Work`** component (min-height 100vh, width 100%; bound Title, Image, Prompt = Description, Tool = Tools; Click → dismiss). While overlay open, thumbnail shows variant `Desktop` (`dxJmdRYL5`).

## 2. `Works` section
- width 100%, `max-width:1600px`, `min-height:100vh`, background `Grid BG`, flex row, `align-items:flex-start`, `overflow:hidden`.
- `Content` (width 3fr, flex column, centered, `overflow:hidden`):
  - **CMS collection list** "Works", **offset 8, pagination page size 9**: CSS grid **3 columns**, `gap:1px`, background `Blue-gray`, `padding: 1px 0 120px 0`.
    - Items: **`Thumbnail 2`** component (width 1fr) bound to Title + Image; click opens a FixedOverlay (z-index 1) with `Overlay / Work` (same bindings, dismiss on click). While open → variant `Phone` (`h28pW0yS8`).
    - **`Load More`** component: `position:absolute; bottom:0; width:100%; z-index:1`; Click → LOAD_MORE (Framer CMS pagination). Variants: Default / Loading / Hidden.

## 3. `Footer` instance
- Component `Footer` (`hkKHNlAt6` — the older Footer, variants Desktop/Phone), width 100%, `max-width:1600px`.

---

## Responsive changes

### Tablet (810px)
- "Design Portfolio" text → **0.7rem**; arrow icon → **16×16**.
- Thumbnail (2-col list) while-open variant → `qUDk6HWJU`; Thumbnail 2 while-open variant → `lrg1zMABY`.

### Phone (390px)
- `Header` grid: **2 columns**, `min-height` removed.
- `Profile`: spans 2 columns, height auto, `padding:20px` (no longer full-viewport).
- `Name tag`: `padding-top:20px`. "hi! my name is" → 1rem (height 4%). "Celine" SVG → 143.16×32. Stroke SVG → 36.83×63.
- Bio block: `padding-top:80px`. First paragraph → 12px. "Read more" → 14px. "Design Portfolio" → 0.64rem.
- Header `Content` (2-col CMS grid): **hidden**. Its list settings also change (offset 0, page size 8, 2 columns) but it's not rendered.
- Thumbnail 2: variant `Phone` (`h28pW0yS8`), while-open `lrg1zMABY`.
- Footer variant → `Phone` (`gBK52WqB1`).

---

## Hidden / unused layers
- Hidden **`Button Remix`** component at the top of the root: `position:fixed; bottom:20px; right:167px; z-index:10`, height 36px, link `https://framer.com/projects/new?duplicate=PKtdTTO6u0j79L1kbAJO&via=antrdnv` (template "remix" button; appear on mount from y 80 with 1s delay). Leftover from the Framer template — do not rebuild.
