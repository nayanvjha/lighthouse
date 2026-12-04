// Google Flow assets. See docs/GOOGLE-FLOW-ASSET-BRIEF.md.
// Each slot renders nothing until `video` (and ideally `poster`) point at files in /public/flow.
// To enable one: export the files with the names below, place them in public/flow, then set the paths.

export interface FlowAsset {
  id: string
  label: string
  ratio: string
  video: string | null // e.g. '/flow/flow-01-hero-systems.mp4'
  videoWebm?: string | null
  poster: string | null // e.g. '/flow/flow-01-hero-systems.jpg'
}

export const flow: Record<string, FlowAsset> = {
  hero: { id: 'FLOW-01', label: 'Connected systems, abstract', ratio: '21 / 9', video: null, poster: null },
  tatva: { id: 'FLOW-02', label: 'A floor plan becoming a finished interior', ratio: '16 / 9', video: null, poster: null },
  rapidry: { id: 'FLOW-03', label: 'A laundry order moving through its stages', ratio: '16 / 9', video: null, poster: null },
  systems: { id: 'FLOW-04', label: 'Connected software systems and data flows', ratio: '21 / 9', video: null, poster: null },
  transition: { id: 'FLOW-05', label: 'Section transition', ratio: '32 / 9', video: null, poster: null },
}
