# Celine Hermanto — Portfolio

A code rebuild of the Framer site. The original Framer audit lives in `docs/`.

**Stack:** Next.js 16 (App Router, statically prerendered), TypeScript, Tailwind CSS v4, Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run assets   # re-downloads any Framer images/videos in docs/assets.json missing from public/assets
```

## Deploying

The site is fully static. On Vercel it works with no settings. Share images use the Vercel production
domain automatically; to use a custom domain instead, set `NEXT_PUBLIC_SITE_URL` (e.g.
`https://celinehermanto.com`).

## Where things are

| Path | What |
|---|---|
| `src/app/` | Routes: `/` (home), `/about`, `/sandbox`, `/[slug]` (case studies) |
| `src/app/globals.css` | Tailwind theme: colors, breakpoints (`tablet` 810, `desktop` 1200, `monitor` 1440), text styles, animations |
| `src/content/home-projects.ts` | Home page case study cards (title, description, tags) |
| `src/content/case-studies.ts` | Case-study registry: title, hero, table of contents, Full/Summary versions |
| `src/content/case-study-content/` | Case-study page bodies, built from `src/components/case-study/blocks.tsx` |
| `src/components/` | `Nav`, `Footer`, `IntroOverlay` (loading animation), `ProjectCard`, `home/*` (hero, pour line), `case-study/*` |
| `src/lib/site.ts` | Contact links (email, LinkedIn, resumes, Devpost) and site title/description |
| `src/lib/assets.ts` | `asset("<framer-id>")` → local src and dimensions from `docs/assets.json` |
| `public/` | Icons and the downloaded Framer images/videos |
