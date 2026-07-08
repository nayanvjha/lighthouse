import { useEffect, useRef } from 'react'
import { useIsTouch, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

/** Custom cursor: instant dot + eased ring that expands over interactive targets. */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const isTouch = useIsTouch()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (isTouch || reduced) return
    const dot = dotRef.current!
    const ring = ringRef.current!
    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
      const t = e.target as HTMLElement
      const interactive = t.closest('a, button, [data-cursor="hover"]')
      ring.style.width = interactive ? '58px' : '34px'
      ring.style.height = interactive ? '58px' : '34px'
      ring.style.borderColor = interactive
        ? 'color-mix(in oklab, var(--accent) 90%, white)'
        : 'rgba(255,255,255,0.6)'
    }

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [isTouch, reduced])

  if (isTouch || reduced) return null
  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  )
}
