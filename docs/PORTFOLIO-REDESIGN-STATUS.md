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

1. Updated resume PDF that includes Tatva Environment and matches the dates on the site.
2. Rapidry agent app and admin dashboard screenshots with dummy data (only customer app store images are public).
3. Ransomware detection project: repo, report or paper, if it should appear.
4. Google Flow videos FLOW-01 to FLOW-05 (see `GOOGLE-FLOW-ASSET-BRIEF.md`).

## 6. Testing results (4 Dec 2026)

- `tsc --noEmit`: pass. `next build`: pass, 30 routes static.
- Playwright sweep, production server, 14 routes at 360, 375, 390, 430, 768, 1024, 1440 and 1920px (112 page renders): no horizontal overflow, no broken images, no console errors. The deliberate 404 route returns status 404.
- Visual check by screenshot: home at 1280x800 (hero headline, sentence and primary action above the fold), full home and Rapidry case study at 375px, Tatva case study at 1440px. Contact heading too narrow at 375px: fixed.
- Hallmark sloplint (static): 0 FAIL, 0 REFLEX. One rule (58, lede length on inner pages) dismissed on the record.
- Contrast: muted text 6.0:1 on paper, 5.6:1 on the quiet panel; faint text 5.1:1 on ink; accent behind ink text 13.8:1.
- Not yet run: Lighthouse on the deployed URL (see section 7).

## 7. Deployment status

- Vercel project: `my_portfolio` (serves nayanvjha.dev). Rollback target: the current production deployment `myportfolio-gf9tvcg7f-jhavatsak217-6627s-projects.vercel.app`.
- Project setting to change for the new stack: framework preset Vite with output `dist`. `vercel.json` now sets the framework to Next.js.

## 8. Progress log

- 4 Dec 2026: research, facts ledger, design docs, full build, responsive sweep, Flow brief.
