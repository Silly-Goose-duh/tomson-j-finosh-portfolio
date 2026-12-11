# Tomson J. Finosh — Portfolio

A multi-page editorial portfolio for **Tomson J. Finosh — Brand Engineer, Engineer, Builder & Strategist**.
Built with React 18, TypeScript, Vite, React Router, GSAP/ScrollTrigger, Lenis and a code-split
Three.js hero scene. The near-black + warm cream `#E3E0B4` identity, Anton/Poppins/Inter type stack
and grain texture are preserved from the previous portfolio and evolved into a routed site.

All biographical facts, metrics, roles, projects, research, education, skills and certifications come
from the supplied resume (`reports/resume-extracted.txt`). Public open-source entries come from
verified GitHub repositories (`RESEARCH.md`). Nothing is invented.

## Routes

| Route | Page |
| --- | --- |
| `/` | Single-frame hero — name, identity, voice, portrait, optional 3D |
| `/about` | One frame: small header and three paragraphs |
| `/projects` | Interactive circular panels with hover previews and click-to-expand |
| `/projects/:slug` | Compact `makeyourpass`, `nyayaai`, `neuroad` case studies |
| `/events` | Event/Leadership tabs; each event shows its own metrics |
| `/research` | Two idea panels with in-frame expansion |
| `/education` | Compact timeline with a separate Certifications tab |
| `/skills` | One-frame evidence-based capability map |
| `/contact` | One frame: email, phone, LinkedIn, GitHub, Instagram, PDF |

Every route is served by the Vite SPA shell; the client router renders the correct
page for `/about`, `/projects`, etc. A catch-all rewrite in `vercel.json` sends all
unmatched paths to `index.html` so deep links work on Vercel.

## Run locally

- `npm install`
- `npm run dev` (port 3000)
- `npm run build` (typecheck + Vite build)
- `npm run preview` (port 3000)
- `node scripts/static-server.mjs` (serves the SPA shell for all routes on port 3100)

## Quality checks

- `node scripts/qa.mjs` — 11-route smoke test, console errors, one `h1` per route, axe scans,
  mobile overflow at 390px, mobile menu and desktop navigation.
- `node scripts/spacing-check.mjs` — word/letter spacing, nav alignment, one-frame height and
  hero-portrait centring at 1440×900.
- `node scripts/transition-check.mjs` — cream wipe phases and route swap timing.
- `node scripts/interaction-check.mjs` — hover previews, expansions, Escape handling and tabs.
- `node scripts/screenshots.mjs` — desktop and mobile screenshots in `reports/screenshots/`.
  Set `QA_BASE` to choose origin for all checks.
- `node scripts/generate-pdf.mjs` — regenerates `public/portfolio.pdf` from a running site
  (`PDF_URL` overrides the live default).

Latest QA result: 11/11 routes HTTP 200, zero console errors, zero axe violations on scanned pages,
no horizontal overflow at 390px, navigation and mobile menu verified.

## Deployment

The Vercel CLI is not installed globally; use `npx vercel`. The project is already linked to
`tomson-j-finosh`. After authenticating with `npx vercel login`:

```
npx vercel --prod
```

`vercel.json` uses `npm ci`, `npm run build` and `dist/`. A catch-all rewrite serves the app shell for every route, so direct visits to `/about`, `/projects` etc. load the SPA and let the client router render the right page.

## Editing content

`src/content/content.ts` is the single source of truth. `src/content/types.ts` defines its shape.
Shared UI lives in `src/components/ui.tsx`; page-specific styles live beside each page in
`src/styles/`. The Three.js scene is in `src/components/HeroScene.ts` and is dynamically imported,
guarded by reduced-motion preference and WebGL availability, with a complete CSS-only fallback.
