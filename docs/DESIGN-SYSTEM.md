# Design system

All tokens live in `app/tokens.css`, and nothing outside that file uses a literal colour or font. Components use the semantic names only.

## Colour

| Token | Value | Use |
|---|---|---|
| `--color-paper` | #F7F6F2 | Page ground |
| `--color-paper-2` | #EFEEE8 | Image wells, quiet panels |
| `--color-ink` | #171917 | Text, the contact band |
| `--color-graphite` | #242724 | Secondary dark surface |
| `--color-muted` | #5D5F59 | Secondary text (6.0:1 on paper) |
| `--color-faint` | #898B85 | Secondary text on the ink band (5.1:1); on paper only for large type and rules (3.2:1) |
| `--color-rule` | #D9D7CF | Hairlines |
| `--color-accent` | #D4F04A | Accent. Used only as a fill behind ink text, or as a mark on ink. Never as text on paper. |

Dark band (contact, footer): ink ground, paper text, `--color-faint` for secondary text, the accent for the active mark.

## Type

- **Display:** Instrument Serif 400, roman only. Used for the name, headlines and venture names. Never mixed with an italic word.
- **Text:** Geist Variable, 400 and 500. Body 17px, line height 1.6. Labels are 14px sentence case, untracked, `--color-muted`.
- **Numbers:** Geist tabular numerals for dates and indexes.

| Step | Size (clamp) | Use |
|---|---|---|
| `--text-hero` | 64px to 144px | The name |
| `--text-1` | 40px to 80px | Section heads |
| `--text-2` | 30px to 48px | Venture and project titles |
| `--text-3` | 22px to 28px | Sub heads, statements |
| `--text-md` | 17px | Body |
| `--text-sm` | 14px | Labels, captions |

## Space

A 4px base: `--space-1` 4, `--space-2` 8, `--space-3` 12, `--space-4` 16, `--space-5` 24, `--space-6` 32, `--space-7` 48, `--space-8` 64, `--space-9` 96, `--space-10` 144. Sections are separated by `--space-10` on desktop and `--space-9` on phones.

## Grid

The container is capped at 1360px and centred, with 20px gutters on phones, 32px on tablets, 48px on desktop and 64px from 1700px. It has 12 columns with a 24px gap. The reading measure is capped at 64ch. At 1920px the gutters grow while the measure and grid stay fixed. Image tracks use `minmax(0, 1fr)`.

## Components

- **Nav:** wordmark, links, Resume. It sits sticky at the top, hides on scroll down and returns on scroll up. On phones it becomes a full-screen sheet with large serif links and the contact details at the thumb.
- **Button:** one primary style (ink fill, paper text) and one quiet link style (underline that thickens on hover). Each has eight states: rest, hover, focus-visible, active, disabled, loading (not used), visited for links and current.
- **Ledger row:** label column and value column separated by a hairline. Used in the hero, case study facts and the record.
- **Index row:** number, title, field and summary, year. On hover the row takes the quiet panel colour and the title moves 8px right. On touch devices it is a plain link.
- **Screen figure:** a real screenshot in a `--color-paper-2` well with a caption. No drawn device frames.
- **Diagram:** HTML tiers of hairline nodes with one dark core node, built from tokens. It is real text, so it reads without the drawing and reflows to one column on phones.

## Motion

- **Reveal:** fade and 12px rise, 600ms `cubic-bezier(.2,.7,.2,1)`, once per element, triggered by IntersectionObserver. Content is visible when scripting is off; the hidden state is added only after JavaScript runs.
- **Nav:** a translate transition on hide and show.
- **Page transitions:** a 320ms opacity fade on each route change (`app/template.tsx`). No library.
- **Reduced motion:** `prefers-reduced-motion: reduce` removes the reveal, the nav translation, the page fade and the hover nudge. Google Flow videos never play.
- Only `transform` and `opacity` animate, and `transition: all` is never used.

## Imagery

Real screenshots only. The portrait is shown in black and white (CSS `grayscale(1)`) on the paper ground so that it sits with the type. Google Flow videos, once supplied, go into `public/flow/` and fall back to static posters (see `GOOGLE-FLOW-ASSET-BRIEF.md`).
