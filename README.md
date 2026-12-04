# nayanvjha.dev

Personal site of Nayan Kumar: co-founder and CTO at Tatva Environment, CTO at Rapidry.

Next.js (App Router, fully static), React, TypeScript, plain CSS with design tokens. No UI or animation libraries.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, every route prerendered
npm run typecheck
```

## Where things live

- `content/site.ts`: every fact on the site (roles, recognition, capabilities, notes). Sources are in `docs/PORTFOLIO-REDESIGN-STATUS.md`.
- `content/work.ts`: ventures and projects.
- `content/flow.ts`: optional Google Flow video slots (see `docs/GOOGLE-FLOW-ASSET-BRIEF.md`).
- `app/tokens.css`: colours, type, spacing and motion tokens. `app/globals.css`: all styles.
- `app/**/opengraph-image.tsx`: per-page share images rendered at build time.
- `docs/`: design research, design system, Flow brief and status, including content sources.

## Editing content

Change a fact in `content/`, then rebuild. Never add a figure without a source.

## Deploy

Vercel, framework preset Next.js. Production domain: nayanvjha.dev.
