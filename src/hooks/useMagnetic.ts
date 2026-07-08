import { useRef, useCallback } from 'react'
import { useIsTouch } from './useMediaQuery'

/**
 * Magnetic hover: element eases toward the cursor while hovered,
 * springs back on leave. Returns handlers + a ref to spread on a wrapper.
 */
export function useMagnetic<T extends HTMLElement = HTMLDivElement>(strength = 0.35) {
  const ref = useRef<T>(null)
  const raf = useRef<number>(0)
  const isTouch = useIsTouch()

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouch || !ref.current) return
      const el = ref.current
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * strength
      const y = (e.clientY - rect.top - rect.height / 2) * strength
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      })
    },
    [isTouch, strength],
  )

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return
    cancelAnimationFrame(raf.current)
    ref.current.style.transform = 'translate3d(0, 0, 0)'
  }, [])

  return { ref, onMouseMove, onMouseLeave }
}
