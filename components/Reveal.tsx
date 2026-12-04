'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Adds the hidden state only once scripting runs, so content is always visible without JavaScript.
export function Reveal() {
  const pathname = usePathname()
  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('js')
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    for (const el of items) {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight) el.classList.add('is-in')
      else io.observe(el)
    }
    return () => io.disconnect()
  }, [pathname])
  return null
}
