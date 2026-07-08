import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personal } from '../../content/personal'

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const dur = 1400
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => setGone(true), 260)
        setTimeout(onDone, 900)
      }
    }
    raf = requestAnimationFrame(tick)
    // Safety net: reveal the site even if rAF is throttled (e.g. backgrounded tab).
    const safety = setTimeout(() => {
      setCount(100)
      setGone(true)
      onDone()
    }, 2600)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(safety)
    }
  }, [onDone])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[color:var(--bg)]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-6"
          >
            <span className="font-display text-2xl tracking-tight text-[color:var(--fg)]">
              {personal.name}
            </span>
            <div className="relative h-px w-56 overflow-hidden bg-[color:var(--border)]">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,var(--accent),var(--accent-2))]"
                style={{ width: `${count}%` }}
              />
            </div>
            <span className="font-mono text-xs tracking-[0.3em] text-[color:var(--fg-dim)]">
              {String(count).padStart(3, '0')} · INITIALIZING
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
