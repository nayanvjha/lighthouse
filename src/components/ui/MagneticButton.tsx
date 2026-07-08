import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useMagnetic } from '../../hooks/useMagnetic'
import { cn } from '../../lib/cn'

interface MagneticButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  arrow?: boolean
  external?: boolean
  className?: string
  ariaLabel?: string
}

/**
 * Magnetic, morphing CTA. Renders an anchor or button, eases toward the cursor,
 * and reveals a sweeping aurora fill on hover.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  arrow = true,
  external,
  className,
  ariaLabel,
}: MagneticButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLDivElement>(0.4)

  const inner = (
    <span className="relative z-10 flex items-center gap-2">
      {children}
      {arrow && (
        <ArrowUpRight
          size={17}
          className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </span>
  )

  const base = cn(
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-tight transition-colors duration-500',
    variant === 'primary'
      ? 'bg-[color:var(--fg)] text-[color:var(--bg)]'
      : 'glass text-[color:var(--fg)] hover:text-[color:var(--fg)]',
    className,
  )

  const sweep =
    variant === 'primary' ? (
      <span
        aria-hidden
        className="absolute inset-0 z-0 translate-y-full bg-[linear-gradient(100deg,var(--accent),var(--color-violet),var(--accent-2))] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      />
    ) : (
      <span
        aria-hidden
        className="absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'color-mix(in oklab, var(--accent) 16%, transparent)' }}
      />
    )

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="inline-block will-change-transform"
      style={{ transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)' }}
    >
      {href ? (
        <a
          href={href}
          className={base}
          aria-label={ariaLabel}
          {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        >
          {sweep}
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={base} aria-label={ariaLabel}>
          {sweep}
          {inner}
        </button>
      )}
    </div>
  )
}
