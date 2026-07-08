import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Browser-chrome frame. Content area is a drop-in slot for a real screenshot. */
export function BrowserFrame({
  url,
  accent,
  children,
  className,
}: {
  url: string
  accent: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-2xl border bg-[color:var(--color-abyss)] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]',
        className,
      )}
      style={{ borderColor: 'var(--border)' }}
    >
      <div
        className="flex items-center gap-3 border-b px-4 py-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--fg-dim)]/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--fg-dim)]/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--fg-dim)]/50" />
        </div>
        <div
          className="mx-auto flex w-1/2 items-center justify-center gap-2 rounded-md border px-3 py-1 font-mono text-[10px] text-[color:var(--fg-dim)]"
          style={{ borderColor: 'var(--border)' }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          {url}
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full">{children}</div>
    </div>
  )
}

/** Phone frame. Content area is a drop-in slot for a real app screenshot. */
export function PhoneFrame({
  accent,
  children,
  className,
}: {
  accent: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'mx-auto w-[248px] overflow-hidden rounded-[2.4rem] border-[6px] bg-[color:var(--color-abyss)] p-0 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)]',
        className,
      )}
      style={{ borderColor: 'var(--color-elevated)' }}
    >
      <div className="relative aspect-[9/19] w-full">
        <div
          className="absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full"
          style={{ background: 'var(--color-elevated)' }}
          aria-hidden
        />
        <span
          className="absolute right-5 top-2 z-10 h-1.5 w-1.5 rounded-full"
          style={{ background: accent }}
          aria-hidden
        />
        {children}
      </div>
    </div>
  )
}
