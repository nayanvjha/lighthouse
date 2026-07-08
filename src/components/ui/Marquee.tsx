import { useRef } from 'react'
import {
  motion,
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion'

interface MarqueeProps {
  items: string[]
  baseSpeed?: number
}

/**
 * Infinite marquee whose speed reacts to scroll velocity (Framer showcase style).
 * Falls back to a steady drift when idle.
 */
export function Marquee({ items, baseSpeed = 40 }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })

  const directionFactor = useRef(1)

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseSpeed * (delta / 1000)
    const v = velocityFactor.get()
    if (v < 0) directionFactor.current = -1
    else if (v > 0) directionFactor.current = 1
    moveBy += directionFactor.current * moveBy * v
    let next = baseX.get() + moveBy
    // wrap within [-50%, 0]
    if (next <= -50) next += 50
    if (next > 0) next -= 50
    baseX.set(next)
  })

  const x = useTransform(baseX, (v) => `${v}%`)

  return (
    <div className="relative flex overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <motion.div ref={trackRef} style={{ x }} className="flex shrink-0 whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-8 flex items-center gap-8 font-display text-[clamp(1.4rem,3vw,2.4rem)] font-medium text-[color:var(--fg-dim)]"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" aria-hidden />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
