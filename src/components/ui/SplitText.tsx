import { motion } from 'framer-motion'
import { maskChild } from '../../lib/motion'
import { cn } from '../../lib/cn'

interface SplitTextProps {
  /** Each string is a line; lines animate word-by-word behind a mask. */
  lines: string[]
  className?: string
  /** delay before the whole thing starts */
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p'
}

/**
 * Cinematic word reveal. Each mask is itself the motion element that observes
 * the viewport (the inner word is clipped, so it can't observe itself), and it
 * propagates the reveal to its direct motion child.
 */
export function SplitText({ lines, className, delay = 0, as = 'h2' }: SplitTextProps) {
  const Tag = motion[as]
  let wordIndex = 0

  return (
    <Tag className={cn('font-display', className)}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(' ').map((word, wi) => {
            const i = wordIndex++
            return (
              <motion.span
                key={wi}
                className="reveal-mask mr-[0.25em]"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                variants={{ hidden: {}, show: {} }}
              >
                <motion.span variants={maskChild} custom={i + delay * 10}>
                  {word}
                </motion.span>
              </motion.span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
