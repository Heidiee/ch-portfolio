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

Hosted on Cloudflare Workers through the OpenNext adapter (`wrangler.jsonc`, `open-next.config.ts`).
Every page is prerendered at build time. Cloudflare builds and deploys each push to `main` with:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

Locally, `npm run preview` builds and serves the Cloudflare version; `npm run deploy` deploys from
your machine. Share images use `https://www.celinehermanto.com`; set `NEXT_PUBLIC_SITE_URL` to override.
Cloudflare caps each static file at 25 MB, so keep videos under that.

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
