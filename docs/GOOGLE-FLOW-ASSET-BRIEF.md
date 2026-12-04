# Google Flow asset brief

The site is complete without these videos. Each one plugs into a slot that renders nothing until you supply the file. On phones, under reduced motion and in data-saver mode, a slot shows only the still poster, never the video.

## How to integrate any asset

1. Export the video at the specified size and frame rate. Export a poster JPG from a calm frame.
2. Compress the MP4 (H.264, CRF 23 to 26, no audio track) to under the size target. Optionally add a WebM (VP9) as well.
3. Put the files in `public/flow/` using the filenames below.
4. Open `content/flow.ts` and set `video`, `poster` and optionally `videoWebm` for that slot.
5. Run `npm run build` and check the page.

Example for FLOW-01:

```ts
hero: { id: 'FLOW-01', label: 'Connected systems, abstract', ratio: '21 / 9',
  video: '/flow/flow-01-hero-systems.mp4', videoWebm: '/flow/flow-01-hero-systems.webm',
  poster: '/flow/flow-01-hero-systems.jpg' },
```

**House style for every asset:** warm off-white and charcoal, natural light, real materials (paper, concrete, timber, brushed metal, linen). There is no text, no logo, no screen UI and no people's faces. Motion is slow and deliberate, and the camera never shakes. The grade is low saturation with soft contrast and leans warm, so it sits on the site's paper colour (#F7F6F2).

**Shared negative prompt (append to every prompt):**
> no text, no letters, no numbers, no logos, no watermarks, no user interface, no screens with readable content, no holograms, no glowing blue or purple light, no neon, no particles, no lens flares, no robots, no humanoid AI, no circuit-board patterns, no binary code, no sci-fi, no cartoon, no fast cuts, no camera shake, no people's faces

---

## FLOW-01: Hero systems band

- **Section:** home page, a full-width band directly below the credits strip (`content/flow.ts` key `hero`).
- **Objective:** a quiet, physical metaphor for connected systems and engineering. It sets a calm, considered tone before the ventures.
- **Aspect ratio:** 21:9. Generate at 16:9 and crop to 21:9, keeping the subject in the middle 70%.
- **Duration:** 8 seconds, seamless loop.
- **Style:** architectural still life, natural window light, matte materials.
- **Prompt:**
> A slow cinematic dolly shot across a long architect's worktable in soft morning daylight. Thin brushed-steel rods and taut charcoal threads connect small blocks of pale concrete, timber and paper, forming a precise, orderly network like a physical system diagram. The camera glides sideways at a constant slow speed, lens at table height, shallow depth of field, focus passing gently from one joint to the next. Shadows from a tall window fall in long soft lines across the table. Warm off-white paper surface, charcoal threads, one tiny pale chartreuse marker clip on a single joint. Minimal composition, generous negative space, calm and precise. Muted, low-saturation, soft-contrast colour grade. The first and last frames match for a seamless loop.
- **Loop:** match the first and last frames. Keep camera motion linear so a 0.5 second cross-fade at the seam is invisible.
- **Mobile crop:** not shown on phones (the poster is shown instead). Keep a calm frame near second 2 for the poster.
- **Export:** MP4 H.264, 2560x1097 (21:9), 24 fps, no audio, under 3.5 MB. WebM VP9 optional. Poster JPG 1600px wide, under 160 KB.
- **Filenames:** `flow-01-hero-systems.mp4`, `flow-01-hero-systems.webm`, `flow-01-hero-systems.jpg`

## FLOW-02: Tatva, from plan to room

- **Section:** Tatva case study, under the overview (`tatva`).
- **Objective:** show the core idea of Tatva, from a measured plan to a believable finished interior, as a controlled and realistic transformation.
- **Aspect ratio:** 16:9.
- **Duration:** 10 seconds. It can play once and hold on the last frame, or loop with a cross-fade.
- **Style:** architectural visualisation, photoreal, Indian apartment interior, natural light.
- **Prompt:**
> Top-down view of a clean architectural floor plan of a living room drawn in fine charcoal lines on warm off-white paper. The camera slowly tilts from directly overhead to a low eye-level perspective while the drawing rises into a real, finished living room of a modern Indian apartment: lime-plaster walls, a light oak floor, a low linen sofa, a jute rug, a brass floor lamp, indoor plants and tall windows with sheer curtains. Walls extrude exactly along the drawn lines; furniture appears in the positions marked on the plan. The transformation is gradual, precise and physically plausible, never magical, with no sparkles or light bursts. Soft late-afternoon daylight enters from the window. Calm, restrained, photoreal. Muted warm grade with soft contrast.
- **Loop:** hold the final frame for 2 seconds. If looping, add a 1 second cross-fade from the last frame back to the plan.
- **Mobile crop:** poster only on phones. Choose a frame around 70% through, where both plan lines and the room are visible.
- **Export:** MP4 H.264, 1920x1080, 24 fps, no audio, under 4 MB. Poster JPG 1600px, under 180 KB.
- **Filenames:** `flow-02-tatva-plan-to-room.mp4`, `flow-02-tatva-plan-to-room.webm`, `flow-02-tatva-plan-to-room.jpg`

## FLOW-03: Rapidry, the journey of an order

- **Section:** Rapidry case study, under the overview (`rapidry`).
- **Objective:** make the 22-state order lifecycle feel physical: hand-offs, labels, care and precision. This is not an app mockup.
- **Aspect ratio:** 16:9.
- **Duration:** 12 seconds, loop.
- **Style:** documentary macro photography, clean modern laundry facility, natural and practical light.
- **Prompt:**
> A sequence of slow, smooth macro shots following one bundle of clothes through a clean, modern laundry facility, all in one continuous gentle camera movement. A small white thermal-printed label with a blank QR-style square is pressed onto a canvas laundry bag. The bag rests on a steel counter. A white cotton shirt turns slowly inside a front-loading washer behind glass. A steam iron glides across crisp linen with soft steam. Hands in a dark green apron fold the shirt precisely and place it into a paper wrap. The finished parcel sits on a wooden shelf by a door in soft daylight. Warm off-white walls, brushed steel, deep green and cream accents. Calm, precise, tactile, documentary feel. Muted natural grade.
- **Loop:** end on the parcel shelf and begin on the label so the cycle reads as continuous. Use a 0.5 second cross-fade at the seam.
- **Mobile crop:** poster only on phones. Use the folding frame.
- **Export:** MP4 H.264, 1920x1080, 24 fps, no audio, under 4.5 MB. Poster JPG 1600px, under 180 KB.
- **Filenames:** `flow-03-rapidry-order-journey.mp4`, `flow-03-rapidry-order-journey.webm`, `flow-03-rapidry-order-journey.jpg`

## FLOW-04: Technology systems

- **Section:** Work page, under the page heading (`systems`).
- **Objective:** a restrained, architectural picture of software systems and data flow. It should be precise and sophisticated, and should not look like science fiction.
- **Aspect ratio:** 21:9.
- **Duration:** 8 seconds, seamless loop.
- **Style:** a physical model, like an architect's massing model, lit by daylight.
- **Prompt:**
> A precise architectural massing model of a small city of plain white and pale-grey blocks on a large sheet of warm off-white paper, viewed from a slow, high orbiting camera. Thin charcoal lines inked on the paper connect the blocks like routes. Small pale chartreuse beads travel slowly and steadily along a few of the lines from block to block, like data moving between services. Soft overcast daylight from above, gentle shadows, matte materials, no glow. Orderly, calm, engineered, minimal. Muted low-saturation grade. The orbit is slow and constant, and the first and last frames align for a seamless loop.
- **Loop:** a constant-speed orbit of about 20 degrees, then reverse, or design the shot to match its ends. No speed ramps.
- **Mobile crop:** poster only on phones. Keep the densest cluster of blocks in the centre third.
- **Export:** MP4 H.264, 2560x1097, 24 fps, no audio, under 3.5 MB. Poster JPG 1600px, under 160 KB.
- **Filenames:** `flow-04-systems-model.mp4`, `flow-04-systems-model.webm`, `flow-04-systems-model.jpg`

## FLOW-05: Section transition

- **Section:** home page, between Ventures and Selected engineering work (`transition`).
- **Objective:** a thin, quiet visual pause between two major sections. It should be almost subliminal.
- **Aspect ratio:** 32:9, a thin band.
- **Duration:** 6 seconds, seamless loop.
- **Style:** abstract material texture.
- **Prompt:**
> An extreme close-up of warm off-white handmade paper as a soft band of natural daylight slowly sweeps across it from left to right, revealing the fibres and a single fine charcoal pencil line running horizontally across the frame. The camera is locked off. Only the light moves, slowly and evenly. Very shallow depth of field, matte texture, calm and minimal, almost still. Muted warm grade with soft contrast. The first and last frames are identical for a seamless loop.
- **Loop:** identical first and last frames, with the light sweep timed to exit and re-enter.
- **Mobile crop:** poster only on phones. Any frame works.
- **Export:** MP4 H.264, 2560x720, 24 fps, no audio, under 1.5 MB. Poster JPG 1600px, under 80 KB.
- **Filenames:** `flow-05-transition-paper.mp4`, `flow-05-transition-paper.webm`, `flow-05-transition-paper.jpg`

---

## Rules

- Never invent an image URL. Only files placed in `public/flow/` are referenced.
- The site must never depend on an animation. Every slot is optional, and the page layout does not change when a slot is empty.
- Videos are muted, loop, start only when on screen, pause when off screen, and never autoplay on phones.
