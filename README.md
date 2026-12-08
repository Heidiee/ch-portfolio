# Celine Hermanto — Portfolio

A code rebuild of the Framer site. The blueprint lives in `docs/`.

**Stack:** Next.js 16 (App Router, statically prerendered), TypeScript, Tailwind CSS v4, Motion.

```bash
npm install
npm run assets   # downloads all 166 Framer images/videos into public/assets (skips existing)
npm run dev      # http://localhost:3000
npm run build
```

## Where things are

| Path | What |
|---|---|
| `docs/` | Framer audit: tokens, site map, components, page-by-page specs (`docs/pages/*.md`) |
| `src/app/globals.css` | Tailwind theme: colors, breakpoints (`tablet` 810, `desktop` 1200, `monitor` 1440), shadows, Framer text styles (`.text-h2`, `.text-body`, …) |
| `src/components/` | `Nav` (pill nav and scroll-spy), `Footer`, `CustomCursor`, `ProjectCard`, `Experience`, `motion/Reveal`, `case-study/*` |
| `src/content/case-studies.ts` | Case-study registry: title, hero, table of contents, nav |
| `src/content/works.ts` | The "Works" CMS collection (`content/cms/works.json`) |
| `src/lib/assets.ts` | `asset("<framer-id>")` → local src and dimensions from `docs/assets.json` |
| `public/icons/` | Custom icon set exported from Framer (SVG) |

## Status

- **Built:**
  - the global shell, design tokens and Home page (desktop, tablet and phone)
  - all 5 case studies (`/transit`, `/transit_s`, `/pinch`, `/lyft`, `/lyft_s`), with content in `src/content/case-study-content/*.tsx` built from the shared blocks in `src/components/case-study/blocks.tsx`
  - `/about` and `/sandbox`, which share `src/components/SidebarPageLayout.tsx`
- **To do:**
  - the draft pages (`/foid`, `/prism`, `/old-home`) are not routed yet
- **Content note:** the `/transit` reflection paragraph ends mid-sentence ("…Voice") in the Framer source and is kept as-is.
- **Bugs fixed during the rebuild:**
  - the footer email now uses `mailto:`
  - the "Pinch" nav item links to `/pinch`
  - the Pinch "Reflection" item in the table of contents now has its anchor
  - the "effortless" typo is corrected
- **Still open:** the sidebar and footer link to different resume files (`src/lib/site.ts`).
