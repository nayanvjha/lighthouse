import { motion, type HTMLMotionProps } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motion'

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
}

/** Simple scroll-into-view fade + rise. */
export function Reveal({ delay = 0, children, ...rest }: RevealProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
