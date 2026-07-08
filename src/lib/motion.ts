import type { Variants, Transition } from 'framer-motion'

export const easeOutExpo = [0.16, 1, 0.3, 1] as const
export const easeInOutQuart = [0.76, 0, 0.24, 1] as const

export const springSoft: Transition = { type: 'spring', stiffness: 120, damping: 20, mass: 0.6 }
export const springSnappy: Transition = { type: 'spring', stiffness: 300, damping: 30 }

/** Fade + rise, staggered when applied to a container */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOutExpo },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

/** Word/line reveal: child starts pushed down inside an overflow-hidden mask */
export const maskChild: Variants = {
  hidden: { y: '110%' },
  show: (i: number = 0) => ({
    y: '0%',
    transition: { duration: 0.9, ease: easeOutExpo, delay: i * 0.06 },
  }),
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: easeOutExpo } },
}

/** Shared viewport config for scroll reveals */
export const viewportOnce = { once: true, margin: '0px 0px -12% 0px' } as const
