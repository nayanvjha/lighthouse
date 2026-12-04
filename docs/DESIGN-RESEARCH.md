# Design research

Date: 4 Dec 2026. All five sources were rendered in a real browser at 1024px and 375px. Computed fonts and colours were read from the live pages.

## 1. The existing site (nayanvjha.dev), technical audit

**Stack.** Vite 8, React 18, TypeScript, Tailwind v4, Framer Motion, GSAP, Lenis, Three.js with React Three Fiber and postprocessing. It is a single page, and every section is an anchor (`#about`, `#work` and so on).

**Routes.** Only `/`. The sitemap lists one URL, and `robots.txt` allows all crawlers. Assets that must keep their URLs: `/Nayan_Kumar_Resume.pdf`, `/nayan.jpeg`, `/favicon.svg`.

**Components.** Hero, TrustStrip, About, Expertise, Projects, Ctf, Experience, TechConstellation, GitHub, Research and Contact. Supporting pieces: the layout (Navbar, Footer, LoadingScreen) and UI primitives (MagneticButton, SplitText, Cursor, Counter, Marquee, DeviceFrame, ProjectVisual).

**SEO.** One title, description and keywords block, all hard-coded in `index.html`. The Open Graph image is an SVG, which most social platforms do not render. There is no structured data. The canonical URL is the apex domain.

**Analytics.** None found.

**External links.** GitHub, LinkedIn, X, Instagram, rapidry.in and a `mailto:` link. Every "Case study" link pointed to `#contact`, so it went nowhere useful.

**Performance problems.**
- three.js plus postprocessing, GSAP and Lenis all ship to every visitor.
- A loading screen holds back the first paint.
- Counters show "0" until their animation fires.
- Headings are split into per-word spans, which run together in the accessibility tree ("Buildingthenext").

**Technical debt and content risk.**
- Synthetic UI mocks are presented as product visuals.
- Hero stat rows and counters carried most of the credibility instead of the work.
- Tatva Environment, the main venture, is missing entirely.

## 2. Priyanshu Urmaliya (upriyanshu.tech)

Next.js on Vercel. A narrow centred column of about 700px. Geist throughout, with a green-tinted near-black on white. The hero follows a social-profile pattern: cover photo, avatar, verified tick and a rotating role line. Below sit widgets: a song player, a cursor cat and a contribution graph.

- **Works:** a narrow reading measure; a floating bottom dock on mobile.
- **Does not work:** personality gimmicks crowd out the proposition, and there is little scale contrast.
- **Adapt:** a narrow measure for reading pages, and thumb-reachable navigation on phones.
- **Avoid:** widget collages and shadcn chip clutter.

## 3. Hardik Malviya (colehardik.in)

Hand-written static HTML with Lenis, a 3D hero object, sound effects and click sparks. Inter Tight at 600 weight, black on white with a #CBCBCB secondary grey. Work appears as very large uncaptioned image panels.

- **Works:** a two-tone statement (ink, then grey) builds hierarchy at no cost in colour, and images are shown at confident scale.
- **Does not work:** there are no headings, the alt text reads "Project 1", and nothing says what each project was or what it achieved.
- **Adapt:** the two-tone sentence and large image moments.
- **Avoid:** sound, sparks and uncaptioned showreels.

## 4. Akshat Singh (akshatsingh.site)

Next.js. The headline is 106px, then the page steps straight down to a 15px body. The faces are Public Sans, Instrument Serif and Geist Mono, on white with a single blue accent used only for live state. Work is a numbered index of hairline rows that reveal a preview on hover. The hero is a live collaborative text editor, so it proves the owner's work rather than describing it.

- **Works:** one extreme scale jump, an index-first project list, a scarce accent and a hero that serves as proof.
- **Does not work:** the hidden system cursor, and cursor flags that overlap the headline on mobile.
- **Adapt:** the scale contrast, the numbered index rows and the scarce accent.
- **Avoid:** the black "available" pill, the command palette and the giant footer name, which have become tropes.

## 5. LinkedIn (content source, not design)

The headline positions Nayan by outcome and by company: "Ex-KPMG, EY, Bosch | Co-founder & CTO at Tatva | CTO @Rapidry". The About section frames him as a builder who goes from 0 to 1. His own posts carry the best evidence of engineering depth, such as the 22-state Rapidry order lifecycle and the QR labels on a thermal printer. The site uses these, credited.

## 6. Directions considered

| Direction | Verdict |
|---|---|
| A. Editorial Swiss, expressive type | Strong fit for a founder who writes and reasons. Risk: it can read cold. |
| B. Premium technology studio | It drifts toward the dark, glowing look the brief rules out. |
| C. Monochrome with one accent | A good discipline, but too spare on its own to carry two ventures. |
| D. Contemporary publication, asymmetric | Good for case studies, but busy across a whole site. |

**Chosen: A, disciplined by C.** Editorial typography and a strict grid carry the identity. One chartreuse accent marks state only: the current role and the active navigation item. The case studies borrow D's asymmetric image placement, inside the same grid.

## 7. How the references combine into something original

1. **The hero is proof.** It shows the name, one statement, the real portrait and a "now building" ledger listing two live ventures with roles. There are no particles and no stats.
2. **One scale jump.** A serif display of up to 144px, then a 17px sans body.
3. **Each face has one job.** Instrument Serif (roman only) for display and names. Geist for everything else.
4. **Ventures are chapters, and work is an index.** Tatva and Rapidry each get a full-width chapter with real screens. Projects are numbered rows that lead to their own pages.
5. **Credentials appear once,** in a dated record, set as type rather than logos.
6. **Warm paper and ink,** with a closing contact section in ink, which is the one full-bleed dark moment.
7. **Motion is quiet.** A single reveal, a navigation bar that recedes, a hover preview on the work index, and cross-fades between pages where the browser supports them.
