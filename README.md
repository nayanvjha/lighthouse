# Nayan Kumar — Portfolio

A dark-premium, cinematic personal site for an engineer, founder, AI builder and
cybersecurity researcher. Built as an original, handcrafted product experience —
not a template.

## Tech Stack

- **React 18 + TypeScript + Vite 8**
- **Tailwind CSS v4** (CSS-first `@theme` tokens)
- **Framer Motion** — reveals, magnetic CTAs, layout accordions, word masks
- **GSAP** — reserved for heavier scroll choreography
- **Lenis** — smooth scroll, wired through the GSAP ticker
- **Three.js / React Three Fiber** (+ postprocessing bloom) — the hero "intelligence mesh"
- **lucide-react** icons, self-hosted variable fonts (Sora / Inter / JetBrains Mono via `@fontsource`)

## Structure

```
src/
  content/     Typed single-source-of-truth data (personal, projects, experience, …)
  components/
    three/     IntelligenceMesh (WebGL) + CSS fallback + error boundary
    ui/         Primitives: MagneticButton, SplitText, Reveal, Counter, Marquee,
                Cursor, ScrollProgress, DeviceFrame, ProjectVisual
    layout/     Navbar, Footer, LoadingScreen
    sections/   Hero, TrustStrip, About, Expertise, Projects, Ctf, Experience,
                TechConstellation, GitHub, Research, Contact
  providers/   ThemeProvider (dark/light), SmoothScrollProvider (Lenis + GSAP)
  hooks/       useMediaQuery, useMagnetic, useScrollSpy
  lib/         cn (clsx + tailwind-merge), motion variants
```

### Swapping in real project screenshots

Each project's visual is a coded, product-accurate mockup inside a device frame.
To drop in a real screenshot with **no layout/animation changes**, pass a
`screenshot` URL to `<ProjectVisual>` (see `components/ui/ProjectVisual.tsx`) — the
image fills the exact same frame the mockup used.

## Local Development

```bash
npm install
npm run dev        # dev server on :5173
npm run build      # typecheck + production bundle
npm run preview    # preview the built output
npm run typecheck  # tsc --noEmit
```

## Environment Variables

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id   # optional
```

Contact currently uses a `mailto:` CTA; the Formspree endpoint is reserved for a
future inline form.

## Deployment (Vercel)

`vercel.json` sets the Vite framework, `npm run build`, and `dist` output.
Deploys to **nayanvjha.dev**.

## Notes

- Fully responsive; graceful fallbacks for mobile, low-end GPUs and
  `prefers-reduced-motion` (WebGL → static aurora; motion respected via
  `MotionConfig reducedMotion="user"`).
- GitHub section fetches live repos/contributions client-side with a curated
  fallback on rate-limit.
