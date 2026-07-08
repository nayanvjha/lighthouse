import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function Chip({
  children,
  className,
  accent,
}: {
  children: ReactNode
  className?: string
  accent?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-mono tracking-tight text-[color:var(--fg-muted)]',
        className,
      )}
      style={{ borderColor: 'var(--border)' }}
    >
      {accent && (
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} aria-hidden />
      )}
      {children}
    </span>
  )
}
