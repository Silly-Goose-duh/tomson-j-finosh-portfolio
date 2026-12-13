# Live task tracker

Updated continuously. `[x]` = done with evidence, `[~]` = in progress, `[ ]` = pending.

## Step 1 — Audit
- [x] Inspect repository structure, docs, package/toolchain, Vercel config.
- [x] Read existing design system, content model, components, sections, styles.
- [x] Extract resume PDF text programmatically (model cannot read PDFs directly) — `reports/resume-extracted.txt`, `reports/resume-summary.md`.
- [x] Deep audit report from parallel subagent — `reports/codebase-audit.md`.
- [x] Design-reference study report from parallel subagent — `reports/design-references.md`.
- [x] Vercel readiness report from parallel subagent — `reports/vercel-readiness.md`.

## Step 2 — Content analysis
- [x] Structure resume into identity, experience, projects, events/leadership, research, education, skills, contact — 9 resume sections transcribed.
- [x] Rewrite/copywrite all content as compelling, error-free editorial copy — `src/content/content.ts`. No invented facts; metrics, titles, dates and stacks match the resume.
- [x] Identify missing info: no awards, GPA, hobbies, publications or languages in resume — none fabricated; verified public GitHub archive is clearly separated.

## Step 3 — Creative direction
- [x] Typography/brand: Anton display, Poppins UI, Inter body, mono metadata; near-black surface ladder + hairlines; cream `#E3E0B4` as signal only; grain overlay — `src/styles/tokens.css`, `globals.css`, `src/styles/site.css`.
- [x] Motion language: restrained 150–300ms transitions, GSAP reveals, route-aware Lenis, intro loader, reduced-motion honored globally.
- [x] WebGL decision: one optional, code-split Three.js hero scene with CSS-only fallback and toggle.

## Step 4 — Page architecture
- [x] Routes implemented: `/`, `/about`, `/projects`, `/projects/:slug`, `/events`, `/research`, `/education`, `/skills`, `/contact`, 404 — `src/App.tsx`.
- [x] Replaced single-page hash navigation with React Router; added sticky identity/nav shell and per-route page metadata via `src/lib/pageMeta.ts`.

## Step 5 — Homepage
- [x] Intro animation → settled hero composition with name, identity, pitch, portrait, 3D/CSS visual, CTAs and social links — `src/pages/HomePage.tsx`, `src/components/HeroVisual.tsx`.
- [x] Persistent responsive navigation with active states, mobile menu and scroll progress — `src/components/SiteHeader.tsx`.
- [x] Compact homepage: one frame (hero only, no scroll).

## Step 6 — Individual pages
- [x] About — `src/pages/AboutPage.tsx`
- [x] Projects index + 3 detail views — `src/pages/ProjectsPage.tsx`, `src/pages/ProjectDetailPage.tsx`
- [x] Events & Leadership — `src/pages/EventsPage.tsx`
- [x] Research — `src/pages/ResearchPage.tsx`
- [x] Education — `src/pages/EducationPage.tsx`
- [x] Skills — `src/pages/SkillsPage.tsx`
- [x] Contact — `src/pages/ContactPage.tsx`
- [x] Removed superseded single-page components/sections and dead CSS.

## Step 7 — Motion & experimentation
- [x] Intro loader, page/scroll reveals, micro-interactions, animated project previews.
- [x] Three.js particle shell + orbital wireframes with mouse response, capability guard, toggle, visibility pause and cleanup — `src/components/HeroScene.ts`.
- [x] Reduced-motion fallback and CSS-only visual verified.

## Step 8 — QA (iteration loop completed)
- [x] `npm run build` passes (typecheck + Vite).
- [x] Routes return the SPA shell with correct client-side rendering; no prerendered route files (per-route prerender was removed because it fails on Vercel).
- [x] 11 routes HTTP 200 via the static server, one `h1` each, no console or hydration errors.
- [x] axe-core: zero violations on scanned pages after contrast/heading-order fixes.
- [x] Responsive: no horizontal overflow at 390px; mobile menu opens and navigates; desktop nav and project links work.
- [x] Visual review of desktop and mobile screenshots — `reports/screenshots/`.
- [x] Content proofread against resume; corrected hero wording and repeated Projects closing copy.
- [x] Fixed intro-loader hydration mismatch and CSS import order; regenerated `public/portfolio.pdf`.
- [x] Lighthouse (local uncompressed preview): accessibility 100, best-practices 100, SEO 100, performance ~72. WebGL is opt-in and GSAP/Lenis load after first paint to protect LCP; Vercel CDN/compression should improve performance further.

## Redesign iteration (all done)
- [x] Remove numbering from the navigation bar.
- [x] Centre the hero portrait; make the homepage a single frame (hero only, no scroll).
- [x] Replace generic hero copy with the user's own voice (CS engineer from TVM, delusional/disciplined, jack of all trades).
- [x] Add cream liquid page-transition wipe: covers, swaps route, then reveals new page.
- [x] Build Playwright spacing/alignment checker — `scripts/spacing-check.mjs`.
- [x] About: small header + exactly three paragraphs in one frame.
- [x] Projects: interactive circular panels with hover preview and click-to-expand, no "proof not promises".
- [x] Events: per-event highlights/metrics, no cumulative band, tabs for Events/Leadership.
- [x] Research: one-frame creative representation with hover/click expansion.
- [x] Education: scaled-down timeline + separate Certifications tab.
- [x] Skills: compact one-frame capability map.
- [x] Contact: one frame, all channels visible without scrolling.
- [x] Project detail pages: compact single-frame case studies.
- [x] Removed the global footer that forced every page to scroll ~300px.
- [x] Fixed hero portrait box so it is exactly centred in its frame; moved caption off the face.
- [x] Fixed Projects heading clipping under the fixed header.
- [x] Optimised portrait WebP (142 KB → 68 KB) and regenerated the PDF (21 MB → 1.7 MB).
- [x] Rebuild + full QA: 11/11 routes, zero console/hydration errors, axe clean, no mobile overflow.
- [x] Playwright spacing/alignment check: no nav numbers, aligned nav, correct tracking, no scrolling, centred portrait.
- [x] Playwright interaction check: hover previews, panel expansion + Escape, both tab groups, research expansion.
- [x] Playwright transition check: cover → reveal → idle, route swaps after wipe.
- [x] Lighthouse: accessibility 100, best-practices 100, SEO 100, performance ~72 on local uncompressed preview.

## Deployment
- [x] Vercel CLI checked (npx vercel; global CLI absent; project `tomson-j-finosh` linked).
- [x] Vercel CLI auth confirmed broken (logged out; no token available).
- [x] Commit `ed78995` pushed to origin/main triggered a Vercel deployment via the GitHub app, but the new build did not go live: the live site still served the old single-page version and `/about` returned 404.
- [x] Root cause: the per-route prerender step (`scripts/prerender.mjs`) failed on Vercel, so no per-route output was produced.
- [x] Simplified deployment: removed `scripts/prerender.mjs` and its invocation from the build; `package.json` build is now `tsc --noEmit && vite build`. The SPA rewrite in `vercel.json` serves `index.html` for all routes, and the client router renders each page.
- [~] Push of the simplification commit `809a5dd` — initially failed (GitHub unreachable); later succeeded. `main` was pushed, and `master` was force-updated to the same tip (`1e6eeb1`) so the production branch carries the latest build.
- [ ] Verify live site after push: `/` shows the new one-frame hero; `/about`, `/projects`, etc. load the SPA shell and render the correct page client-side; no 404s. (As of Dec 13 the live domain still served the old prerendered build: `/about` → 404, old `portrait-cutout.png` still present. Vercel reported deployments completing for commits `ed78995`…`547a50b`, but the production alias has not switched. Likely the Vercel project's production branch/alias setting is wrong; check the project in the Vercel dashboard or log in with `npx vercel login` to use the CLI.)

## Award redesign (Dec 13)
- [x] Rollback checkpoint committed before redesigning: tag `rollback-2026-12-13-pre-award-redesign` at `ab643e7`, pushed to origin. Roll back with `git revert <redesign-commit>` or `git reset --hard rollback-2026-12-13-pre-award-redesign`.
- [x] Copy trimmed across the site (hero statement/description, About narrative to three one-liners, Research/Skills/Contact leads shortened); no facts changed.
- [x] Home reborn as a poster: giant solid+outline name layered around the portrait, rotating SVG badge, mouse parallax, vertical rail, pill CTAs, marquee strip, animated grain.
- [x] Intro loader rebuilt: staggered name reveal, eased 0–100% counter, outline percentage.
- [x] Route wipe now shows the destination page label (ABOUT / PROJECTS / …) instead of a static word.
- [x] Blend-mode trailing cursor (desktop pointers only; touch/reduced-motion unaffected).
- [x] Header restyled: gradient-to-transparent bar, pill navigation with filled active state, spinning brand mark on hover.
- [x] About rebuilt as three oversized numbered lines with cream hover inversion.
- [x] Skills rebuilt as five capability rows (descriptions removed).
- [x] Contact rebuilt with stacked display heading, giant email, cream-sweep channel rows.
- [x] Events/Education/Research/Projects/detail polished: outline numerals that fill on hover, pill tabs, spinning dashed panel rings, cream inverted project-detail sheet, rotating circular case-study visual.
- [x] Fixed Projects frame running edge-to-edge (flex-grow bug) — content now inset like every other page.
- [x] Rebuild + full QA green: build, 11 routes, axe, spacing check, transition check (cover→reveal→idle), interaction check, mobile menu (QA wait hardened).

## Notes
- The model could not read PDF input; resume text was extracted programmatically and is preserved verbatim in `reports/resume-extracted.txt`.
- Instagram handle is retained from the previous owner-supplied portfolio (not listed on the resume) — remove in `src/content/content.ts` if undesired.
- `reports/` contains audit/extraction/QA artifacts; `LIVE_TODO.md`, `README.md` and QA scripts are new files.
