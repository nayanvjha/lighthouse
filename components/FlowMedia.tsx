'use client'

import { useEffect, useRef, useState } from 'react'
import type { FlowAsset } from '@/content/flow'

// Plays a Google Flow loop only on wide screens, when motion is allowed and the element is on screen.
// Falls back to the poster image; renders nothing when no asset has been supplied.
export function FlowMedia({ asset, className }: { asset: FlowAsset; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [play, setPlay] = useState(false)

  useEffect(() => {
    if (!asset.video) return
    const wide = window.matchMedia('(min-width: 768px)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!wide || calm || saver) return
    setPlay(true)
  }, [asset.video])

  useEffect(() => {
    const v = ref.current
    if (!v || !play) return
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) void v.play().catch(() => undefined)
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [play])

  if (!asset.video && !asset.poster) return null

  return (
    <figure className={`flow ${className ?? ''}`} style={{ aspectRatio: asset.ratio }} aria-hidden="true">
      {play && asset.video ? (
        <video ref={ref} muted loop playsInline preload="none" poster={asset.poster ?? undefined}>
          {asset.videoWebm ? <source src={asset.videoWebm} type="video/webm" /> : null}
          <source src={asset.video} type="video/mp4" />
        </video>
      ) : asset.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset.poster} alt="" loading="lazy" decoding="async" />
      ) : null}
    </figure>
  )
}
