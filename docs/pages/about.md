# About — `/about`

- **Framer page name:** "Experiment 2" (page id `mwOU1_ii4`)
- **Status:** published (not a draft)
- **Breakpoints:** Desktop (primary) 1200–1439.98px (1200px) · Tablet 810–1199.98px (810px) · Phone ≤809.98px (390px) · Monitor ≥1440px (1440px)
- **Page background:** `Light blue` #F7FCFF
- **Root frame ("Desktop"):** flex column, `align-items:center`, `padding: 20px 0 10px 0`, `overflow: clip`, height auto.
- **Page-level effects**
  - No page transition (`pageEffects` not set).
  - Root `transition`: spring, duration 0.4s, bounce 0.2.
  - **Custom cursor:** `arrow` component (`gL1kAKQMS`, variant id `i_CYhJ0i7`, unverified → default), `follow:false` — same as Home.

Note: the outline for this page reports placeholder sizes (200×200), so pixel sizes below come from explicit width/height values only. Icons come from the custom vector **Icon Set `tn7AHMErv`** (export from Framer).

---

## 1. Top navigation — `nav_3` instance
- Hug size, variant **`about`** (`i4y7QdM9h`). No scroll-variant effect on Desktop.

## 2. Hero — frame `header`
- width `1fr`, flex column, `align-items:center`, `gap:20px`, `padding: 20px 60px 0 60px`, `border-radius:20px`, `overflow:clip`, `z-index:0`.
- **Appear effect:** on mount, `opacity 0→1`, `y 10px→0`, spring 1s bounce 0.2 (exit mirrors).

### 2.1 Gradient card (unnamed frame)
- width `1fr`, flex column, `align-items:center`, `gap:5px`, `padding: 60px 80px 80px 80px`, `border-radius:20px`, `overflow:clip`.
- **Background:** `linear-gradient(180deg, #F7FCFF 0%, rgb(245,252,255) 46.966%, rgba(225,237,245,0.5) 100%)` (first stop = `Light blue` token).

#### 2.1.a `canvas` frame (`id="canvas"`, scroll target)
- width `1fr`, flex **row**, `align-items:flex-start`, `justify-content:center`, `gap:5px`, `overflow:visible`.
- Icon **`avatar`** — width 20%, height 228px.
- **`container`** (photo pill): width 50%, flex row, `align-items:center`, `justify-content:center`, `gap:10px`, `padding: 10px 7px`, `border-radius:100px`, background `Blue-gray` #E1ECF4, `overflow:visible`.
  - Three `picture` frames (image as background fill, height = image aspect ("fit-image"), `overflow:hidden`, flex column, `gap:10px`):
    1. `https://framerusercontent.com/images/5c2ELcm5m0n4OrQmt84QbjAE.jpeg` (toronto.jpeg) — width 31.288%, radius **85px**.
    2. `https://framerusercontent.com/images/YX5sIphqV2Z9YX0cyqlmZ4saI.jpeg` (DSC04466.jpeg) — width 31.135%, radius **100px**.
    3. `https://framerusercontent.com/images/0Bb4vkoJHv05SYdWq22LOntPg.jpeg` (hirono.jpeg) — width 31.288%, radius **85px**.
  - Each picture: **box-shadow** `0px 0.602px 0.602px -1.25px rgba(255,255,255,0.72), 0px 2.289px 2.289px -2.5px rgba(255,255,255,0.64), 0px 10px 10px -3.75px rgba(255,255,255,0.25)` (exact: `0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(255, 255, 255, 0.72), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(255, 255, 255, 0.64), 0px 10px 10px -3.75px rgba(255, 255, 255, 0.25)`).
  - **Hover:** `scale 1.05`, spring 0.4s bounce 0.2.

#### 2.1.b Empty frame — width `1fr`, flex column, `gap:10px`, no children.

#### 2.1.c `header` text frame (`id="about"`, scroll target)
- width `1fr`, flex column, `align-items:flex-start`, `overflow:clip`.
- **"Meet Celine, "** — `<h2>`, **Heading 2**.
- **"Toronto based designer and illustrator"** — `<h6>`, **Heading 6**.
- Spacer frame: width 1fr, height 20px.
- Paragraph — `<p>`, **Body**, `text-align:left`, width **60%**:
  "Currently in my third year of Interaction Design (IxD) at Sheridan College, I’m a naturally curious person who enjoys exploring creative hobbies. Growing up in Indonesia and adapting to new environments has shaped my belief that design should be straightforward, work across diverse contexts, and consider everyone."
- (All rich texts on this page use link style preset `sYLX8smPQ`; no inline links present.)

## 3. Main two-column section (unnamed frame)
- width `1fr`, flex **row**, `align-items:flex-start`, `justify-content:center`, `gap:10px`, `padding: 0 60px`, `overflow:clip`.

### 3.1 Left sticky menu — frame `box`
- width `23%`, height `98vh`, flex column, `align-items:flex-start`, `justify-content:space-between`, `gap:20px`, `padding: 80px 0 39px 0`, `border-radius:20px`, `overflow:clip`, `position:sticky; top:10px; z-index:2`.
- Appear effect on mount (opacity 0→1, y 10→0, spring 1s bounce 0.2).
- **`upper`** — flex column, `gap:10px`, `justify-content:center`, width 1fr:
  - `back button` instance — variant **`blue`** (`qxSfofykU`), Link = `/`.
  - **`buttons`** — flex column, `gap:10px`, `align-items:flex-start`:
    1. `menu item` — text **"About me"**, link `/about`, initial variant `passive`; Color `darker grey` #6C758C, color hover `Black`, color active `Black`.
       Scroll effect: when node `tfJucH5tP` is in view → `active` (**target node no longer exists in the project** — so "About me" likely never activates via scroll; unverified), when `#value` in view → `passive`, when `#interest` in view → `passive`.
    2. `menu item` — **"Design values"**, link `/about#value`, colors as above. Scroll effect: `#value` (`value_large`) in view → `active`; `#interest` in view → `passive`.
    3. `menu item` — **"Interest"**, link `/about#interest`, colors as above. Scroll effect: `#interest` in view → `active`.
  - `menu item` component: variants passive / active / passive_light; controls Link, menu item (label), Color, Icon hover, color hover, icon active, color active.
- **`nav`** — empty flex column (`gap:10px`, centered).

### 3.2 Right content card — frame `box`
- width `2fr`, flex column, `align-items:flex-start`, `justify-content:center`, `gap:80px`, `padding: 80px 30px 30px 30px`, `border-radius:20px`, `overflow:clip`, `z-index:2`, background `Light blue` #F7FCFF.
- **box-shadow:** `0px 0.5419685715969536px 0.32518114295817213px -1.0833333333333333px rgba(33, 43, 128, 0.16), 0px 2.0596799729191115px 1.2358079837514668px -2.1666666666666665px rgba(33, 43, 128, 0.15), 0px 9px 5.4px -3.25px rgba(33, 43, 128, 0.09)`.
- Appear effect on mount (opacity 0→1, y 10→0, spring 1s bounce 0.2).

#### 3.2.a `experience` (`id="experience"`, scroll target)
- flex column, `gap:10px`, width 1fr.
- Heading **"Experiences that shaped me, "** — `<h6>`, Heading 6.
- Row frame: flex **row**, `gap:10px`, `align-items:flex-start`, `justify-content:center`, width 1fr. Two columns `experience_1` and `experience_2`, each width 1fr, flex column, `gap:10px`, centered.
- **Experience entry pattern (`box`):** background `rgba(225,236,244,0.5)`, `padding:10px`, `border-radius:10px`, flex row, `align-items:center`, `justify-content:center`, width 1fr, `overflow:visible`.
  - Logo `image 1`: 50×50, aspect 1, `border-radius:10px`, `border: 1px solid #E1ECF4` (Blue-gray), image as cover fill.
  - `text_2`: flex column, `padding: 0 10px`, width 1fr, centered vertically. Company name `<p>` **Body Bold**. Then one or more `mini` rows: flex row, `justify-content:space-between`, `align-items:center`, `gap:10px`; role text (width 1fr) and date (hug) — both Poppins 400, **0.9rem**, lh 1.4em, color `rgb(86,95,115)`.
- Column `experience_1`:
  1. Logo `https://framerusercontent.com/images/2DvMRMPH7O5RhdGfeybcKbNb99g.png` (adobe+logo.png) — **"Adobe"** / "Student Ambassador" · "2026-Present"
  2. Logo `https://framerusercontent.com/images/OSwfE6Jh3KtfSELfdSSYjV8Pvlw.jpeg` (sheridan.jpeg) — **"Sheridan College"** / "Peer Tutor & Academic Integrity" · "2026-Present"
  3. Logo `https://framerusercontent.com/images/AJqtgiZVEuWIGxYwHPhjNk4RVo.png` (hackville.png) — **"Hackville"** / "President" · "2026-Present" / "Design Team Member" · "2025-2026"
- Column `experience_2`:
  4. Logo `https://framerusercontent.com/images/Rq9SccCTENQyeAS6kelq557yKTk.png` (FOID.png) — **"Finding Order in Disorder"** / "Web Designer" · "2025-Present"
  5. Logo `https://framerusercontent.com/images/53M1ldNljIyGbaOfBMUYGQ4MYzc.png` (women.png) — **"Women in Business & Tech"** / "Design Executive" · "2025-2026"
  6. Logo `https://framerusercontent.com/images/17vQPw9IqT31cDJfbsfDOGdM20.jpeg` (fic+logo.jpeg) — **"Founded In Canada"** / "Product Design" · "2025-2026"

#### 3.2.b `value_large` (`id="value"`, scroll target)
- flex column, `gap:35px`, `align-items:flex-start`, `justify-content:center`, width 1fr.
- Heading **"I prioritize several things, "** — `<h6>`, Heading 6.
- Three `value` rows: flex row, `gap:20px`, `align-items:flex-start`, `justify-content:center`, width 1fr. Icon on the left (width `1fr` → takes remaining ≈8.5%, height auto), text column `value` width **91.5%**, flex column `gap:10px`.
  1. Icon **`knowledge`** — title **"Clear, intentional communication"** (`<h6>`, Heading 6); body (`<p>`, Body): "When working, I believe clear communication and regular updates leads to better alignment. I've learned it’s always better to ask questions than to stay unsure, avoiding assumptions as much as possible. "
  2. Icon **`use case`** — **"Designing for every use case"**; body: "I've noticed how subtle design choices often shape our experience, for better or worse. Keeping an open mind while designing is incredibly important to encompass the diverse group of people we design for. "
  3. Icon **`pink circle`** — **"Feedback as growth opportunities"**; body: "I love asking for feedback and what other's think about my designs! What matters most is that users understand how to get from point A to B without having to ask. "

#### 3.2.c Interest (`id="interest"`, scroll target; unnamed frame)
- flex column, `gap:35px`, `align-items:center`, `justify-content:center`, `padding-top:40px`, width 1fr.
- **"Outside of digital work, I love experimenting with watercolour, photography, and reading."** — `<h6>`, Heading 6, width 1fr.
- Body `<p>` (width 1fr): "I love the storytelling aspect of design. It still amazes me how tiny changes can affect the overall perception of your art. My fine arts background influences how I perceive design, I notice focal points and the visual hierarchy of content before anything else. Watercolour is my favourite medium, but I can also paint on leather!"
- **`container` grid:** CSS grid, 2 columns (min col width 50px), 2 rows, row height auto, `gap:15px`, items centered, `border-radius:20px`, width 100%, `overflow:visible`.
  - Four `picture` frames (width 1fr, height = image aspect, `border-radius:20px`, `overflow:hidden`), each **box-shadow** `0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(83, 123, 184, 0.22), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(83, 123, 184, 0.19), 0px 10px 10px -3.75px rgba(83, 123, 184, 0.08)`:
    1. `https://framerusercontent.com/images/mJGojouLMk3n0IeWlomluooGTDA.jpg` (moth 2.jpg)
    2. `https://framerusercontent.com/images/2hleMfzh2e16JkSaneFbKaA08.jpg` (IMG_2093.jpg)
    3. `https://framerusercontent.com/images/DpWUvJ0tHesdRyYs49Xmo93itk.jpeg` (IMG_6644.jpeg)
    4. `https://framerusercontent.com/images/LLpJOzHWUBqkNmOlho7qZLLRp0.png` (CelineHeidieHermanto_NewTalent_ASnowyAfternoon.png)

#### 3.2.d `Footer` instance — inside the content card, width 1fr, variant **`light mode`** (`ojD3qzKeH`).

---

## Responsive changes

### Tablet (810px)
- `nav_3` variant → **`tablet_about`** (`XF8igAb51`).
- `header`: padding 20px. Gradient card: padding `60px 60px 80px 60px`.
- Hero paragraph: width **100%**.
- Left sticky `box`: width **38%** (absolute hints bottom 52px / center 47.78% also set; unverified effect on a sticky node).
- Experience row (`experience_1`/`experience_2` container): `flex-direction: column` (columns stack).
- All `mini` rows: `flex-direction: column`, `align-items:flex-start`. Date texts → **0.7rem**; in the two-line/later entries (Hackville "Design Team Member", FOID, Women in Business & Tech, Founded In Canada) both role and date → 0.7rem. (Adobe/Sheridan/Hackville-President rows: only the "2026-Present" date shrinks.)
- The three value text columns: width **80%**.
- Footer variant → **`light mode_phone`** (`vDwdzi3iw`).

### Phone (390px)
- `nav_3`: `position: sticky; top: 20px; z-index: 1`, variant `tablet_about`.
- `header`: padding 20px. Gradient card padding `60px 60px 80px 60px`.
- `avatar` icon width **37%**. Photo `container`: `gap:5px`, `padding: 5px 7px`, width `1fr`.
- Subtitle "Toronto based designer and illustrator": width 1fr. Paragraph: width 100%.
- Main two-column frame: `padding: 20px 20px 0 20px`, `flex-direction: column`, `z-index:0`.
- Left sticky menu `box`: **hidden** (also gap 0, height auto, padding 20px 0, centered, width 1fr).
- Right content `box`: `padding: 0 30px 30px 30px`, width 1fr.
- Experience row: column. `mini` rows: column, align start; font sizes as Tablet (0.7rem).
- `value_large`: `z-index:0`. Value text columns width 80%.
- Interest frame: padding 0. The four grid pictures: `border-radius:10px`.
- Footer variant `light mode_phone`.

### Monitor (1440px)
- Hero photo pills 1 (toronto) and 3 (hirono): radius **100px** (all three now 100px).
- Left sticky `box`: width **20%**.
- (Interest picture 1 rotation 0deg — no visual change.)

---

## Hidden / unused layers
- Hidden `nav_3` instance directly under root (after header).
- Interest section: hidden text "Made with a combination or all of " and hidden frame `experience_1` (height 63px on Tablet/Phone).
- Hidden frame `freelancing` inside the content card.
