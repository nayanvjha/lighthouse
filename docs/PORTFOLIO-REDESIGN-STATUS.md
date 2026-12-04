# Portfolio redesign: status

Branch: `redesign` (repo `nayanvjha/lighthouse`). Started 4 Dec 2026.
Production today: Vite single page app at https://nayanvjha.dev (apex returns 200; `www` currently returns a Vercel SSO redirect, so the apex stays canonical).

## 1. Research completed

- [x] Existing site source audit (see `DESIGN-RESEARCH.md` section 1)
- [x] Live render of the current site and the three references (`DESIGN-RESEARCH.md` sections 2 to 5)
- [x] LinkedIn profile read (experience, about, featured posts) on 4 Dec 2026
- [x] Resume PDF read (`public/Nayan_Kumar_Resume.pdf`)
- [x] GitHub repositories reviewed for project evidence
- [x] rapidry.in, App Store and Play listings read; tatvaenvironment.com public assets reviewed

## 2. Content sources

Every fact on the site lives in `content/site.ts` or `content/work.ts`, and each comes from one of these sources: Nayan's LinkedIn profile and posts, his resume, his public GitHub repositories, the public sites tatvaenvironment.com and rapidry.in, and the Rapidry App Store and Google Play listings. Where sources differed, Nayan chose the wording on 4 Dec 2026. A private working copy of the source audit is kept outside this repository.

| Content | Source |
|---|---|
| Roles, titles and dates | LinkedIn experience section |
| Tatva Environment description | LinkedIn, tatvaenvironment.com, public `tatva-platform` README |
| Rapidry order lifecycle (22 states), launch dates | Nayan's and the founder's LinkedIn posts |
| Rapidry 2,600 kg figure | Founder's LinkedIn post, about Sep 2026, credited on the page |
| Recognition | LinkedIn posts and resume |
| Project figures (MAYASEC, SPECTRA) | Resume, labelled on each page |
| Project architecture | Each project's repository README |
| Product screenshots | tatvaenvironment.com public assets, Rapidry store listings |

Rules kept: no invented metric, no stat rows, "Rapidry" spelled as the brand does, Tatva's assistant written "Tatva AI".

## 3. Design decisions

See `DESIGN-SYSTEM.md`. Summary: editorial direction, warm off-white ground, charcoal ink, one chartreuse accent used only for state. Instrument Serif display, Geist body, Geist Mono metadata.

## 4. Build

Stack migration: Vite SPA to Next.js App Router with static generation. Reason: a single page app serves one HTML document, so each case study cannot carry its own title, description, Open Graph image or structured data without client rendering. Only `/` is indexed today, and `/Nayan_Kumar_Resume.pdf` keeps its URL.

Removed: Vite, Tailwind, Framer Motion, GSAP, Lenis, Three.js, React Three Fiber, postprocessing, clsx, tailwind-merge, lucide-react and fontsource. Dependencies now: next, react, react-dom.

**Pages built (all prerendered static):**
`/`, `/about`, `/experience`, `/ventures`, `/ventures/tatva`, `/ventures/rapidry`, `/work`, `/work/mayasec`, `/work/spectra`, `/work/atlas`, `/work/ev-simulator`, `/writing`, `/contact`, plus a custom 404.

**Components:** `Nav` (sticky, hides on scroll down, full-screen sheet on phones with Escape and focus return), `ContactBand` (closing invitation and footer), `Reveal` (one IntersectionObserver reveal; content visible without JavaScript), `Sections` (venture chapter, project index, role rows, recognition rows, capabilities, JSON-LD), `CaseStudy` (header facts, contents rail, numbered sections, gallery, HTML diagram), `FlowMedia` (optional Google Flow slots).

**SEO:** per-page title, description and canonical URL; per-page Open Graph PNG rendered at build in the site's own typeface; `sitemap.xml`; `robots.txt`; JSON-LD `Person` on the home page, `Article` on case studies, `CreativeWork` on projects. Redirects: `/resume` to the PDF, `/projects` to `/work`.

**Security headers:** nosniff, referrer policy, frame denial, permissions policy.

**Analytics:** none existed before, none added.

## 5. Missing assets (needed from Nayan)

1. Done 4 Dec 2026: the resume PDF was replaced with the rebuilt master resume (Tatva Environment included, dates and degree matching the site). Project results that cited figures the new resume dropped were replaced with results the repositories support.
2. Done 4 Dec 2026: the Rapidry agent app (home, onboarding) and admin dashboard (orders, analytics) are recreated from Nayan's screenshots with sample names, numbers and addresses, and captioned as sample data. Sources are in `design/rapidry-screens/` (HTML and CSS); regenerate with `cdt-python design/rapidry-screens/render.py <out-dir>`, then convert to WebP into `public/work/rapidry/`.
3. Ransomware detection project: repo, report or paper, if it should appear.
4. Google Flow videos FLOW-01 to FLOW-05 (see `GOOGLE-FLOW-ASSET-BRIEF.md`).

## 6. Testing results (4 Dec 2026)

- `tsc --noEmit`: pass. `next build`: pass, 30 routes static.
- Playwright sweep, production server, 14 routes at 360, 375, 390, 430, 768, 1024, 1440 and 1920px (112 page renders), scrolling each page with motion on: no horizontal overflow, no broken images, no console errors, every reveal element shown. The deliberate 404 route returns status 404.
- Reduced motion: no reveal element is hidden.
- Phone menu: at 375px locally, Escape closes it and returns focus to the Menu button. On the live domain at 390px, the sheet is hidden before opening, visible when open, and hidden again after following a link.
- Visual check by screenshot of the shipped build: About, Work and Contact at 1024; Writing at 768; Experience at 1024; home at 1024 and 1920 (full page, structure only at that scale); the live home first screen at 1280x800 and 390. Earlier in the day, before the final copy edits: home and Rapidry case study at 375, Tatva case study at 1440.
- Per-page share metadata: every page has its own og:title, og:url, twitter:title and share image (checked with curl locally and on the live domain).
- Hallmark sloplint (static): 0 FAIL, 0 WARN. Rule 58 (lede length on three inner pages) dismissed on the record.
- Lighthouse, local production server, mobile simulation, run before the final copy and metadata edits: home 96 performance and 100 for accessibility, best practices and SEO; Tatva case study 94/100/100/100; SPECTRA 93/100/100/100. CLS 0. LCP about 2.6 to 2.7s in the simulated mobile profile.
- Contrast: muted text 6.0:1 on paper, 5.6:1 on the quiet panel; faint text 5.1:1 on ink; accent behind ink text 13.8:1.
- Not run: Lighthouse against the live domain, and a check on a real phone.

## 7. Deployment status

- Live on nayanvjha.dev since 4 Dec 2026. Current deployment `myportfolio-1t1kt7l64`, built from the latest `main`.
- Verified on the apex with curl: all routes 200, unknown route 404, `/resume` redirects to the PDF, `/projects` redirects to `/work`, sitemap lists 13 URLs, robots served, security headers present, resume PDF byte-identical to the repository file (SHA-256 match).
- Rollback target: `myportfolio-gf9tvcg7f` (the previous Vite site). `vercel promote` or the dashboard's Instant Rollback restores it.
- The project's dashboard preset is still Vite with output `dist`; `vercel.json` overrides it, so builds work. Switching the preset to Next.js in the dashboard is tidier but optional.
- Pushing to `main` did not start a deployment by itself, so the Git integration may be off. Deploy with `vercel deploy --prod` from `main`.
- Known and older than this work: www.nayanvjha.dev shows a Vercel login page.

## 8. Quality check against the references

| Question | Answer |
|---|---|
| Does the first screen say who he is and what he does? | Yes: name, statement, roles and one primary action at 1280x800. |
| Is every claim sourced? | Yes, see section 2. No metrics without a source. |
| Do the ventures show real product? | Yes. Tatva and the Rapidry customer app use real screenshots; the Rapidry agent and admin screens are recreations with sample data, labelled as such. |
| Can a visitor reach a case study in one click? | Yes, from the home ventures chapters and the nav. |
| Is the type distinctive? | One serif display and one sans text face, with one big scale jump. |
| Is motion restrained and optional? | One reveal, nav hide, page fade; all off under reduced motion. |
| Is it fast? | Static pages, no animation or 3D libraries; Lighthouse 93 to 96 on mobile simulation. |
| Does it work on phones? | Yes, swept at 360 to 430px; menu is keyboard and touch usable. |
| Is it shareable? | Per-page titles, descriptions and share images. |
| What is weaker than the references? | No moving imagery yet (Flow slots empty), and the writing notes are not linked post by post; one link opens all LinkedIn posts. |

## 9. Progress log

- 4 Dec 2026: research, content sources, design docs, full build, responsive sweep, Flow brief.
- 4 Dec 2026: per-page share metadata, Writing rows made plain text with one LinkedIn link, final sweep, merged to `main` and deployed to production.
