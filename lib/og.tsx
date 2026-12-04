import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

// Share card in the site's own palette. Colours are repeated here because ImageResponse cannot read CSS tokens;
// they must match app/tokens.css.
const PAPER = '#f7f6f2'
const INK = '#171917'
const MUTED = '#5d5f59'
const ACCENT = '#d4f04a'

export async function ogImage(title: string, kicker: string) {
  const serif = await readFile(path.join(process.cwd(), 'assets/InstrumentSerif-Regular.ttf'))
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: PAPER, padding: '64px 72px', color: INK }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, fontFamily: 'Serif' }}>
          <span>Nayan Kumar</span>
          <span style={{ color: MUTED }}>nayanvjha.dev</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, color: MUTED, marginBottom: 20 }}>
            <div style={{ width: 16, height: 16, background: ACCENT, border: `2px solid ${INK}`, marginRight: 14 }} />
            {kicker}
          </div>
          <div style={{ fontFamily: 'Serif', fontSize: title.length > 28 ? 92 : 124, lineHeight: 1, letterSpacing: -2 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', borderTop: `2px solid ${INK}`, paddingTop: 20, fontSize: 26, color: MUTED }}>
          Co-founder and CTO, Tatva Environment. CTO, Rapidry.
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: 'Serif', data: serif, style: 'normal', weight: 400 }] },
  )
}
