import { cn } from '../../lib/cn'
import { SplitText } from './SplitText'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  index?: string
  eyebrow: string
  title: string[]
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <Reveal>
        <div className="flex items-center gap-3 eyebrow">
          {index && <span className="text-[color:var(--accent)]">{index}</span>}
          <span className="h-px w-8 bg-[color:var(--border-strong)]" />
          <span>{eyebrow}</span>
        </div>
      </Reveal>
      <SplitText
        lines={title}
        as="h2"
        className="text-[clamp(2.1rem,5.5vw,4.2rem)] text-[color:var(--fg)]"
      />
      {description && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              'max-w-2xl text-[color:var(--fg-muted)] text-lg leading-relaxed',
              align === 'center' && 'mx-auto',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
