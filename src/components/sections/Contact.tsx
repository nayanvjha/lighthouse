import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowUpRight } from 'lucide-react'
import { personal } from '../../content/personal'
import { socials } from '../../content/socials'
import { SplitText } from '../ui/SplitText'
import { MagneticButton } from '../ui/MagneticButton'
import { useMagnetic } from '../../hooks/useMagnetic'
import { useIsTouch } from '../../hooks/useMediaQuery'

function SocialLink({ href, label, handle, Icon }: { href: string; label: string; handle: string; Icon: typeof Mail }) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>(0.3)
  return (
    <a
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center justify-between rounded-2xl border px-5 py-4 transition-colors hover:border-[color:var(--border-strong)]"
      style={{ borderColor: 'var(--border)', transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)' }}
    >
      <span className="flex items-center gap-3">
        <Icon size={18} className="text-[color:var(--fg-muted)]" />
        <span className="text-[color:var(--fg)]">{label}</span>
        <span className="font-mono text-xs text-[color:var(--fg-dim)]">{handle}</span>
      </span>
      <ArrowUpRight
        size={16}
        className="text-[color:var(--fg-dim)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const isTouch = useIsTouch()

  const onMove = (e: React.MouseEvent) => {
    if (isTouch || !glowRef.current || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    glowRef.current.style.transform = `translate(${e.clientX - rect.left}px, ${e.clientY - rect.top}px) translate(-50%, -50%)`
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative scroll-mt-24 overflow-hidden py-32 md:py-44"
    >
      <div
        ref={glowRef}
        aria-hidden
        className="aurora"
        style={{
          width: '34vw',
          height: '34vw',
          left: '50%',
          top: '30%',
          background: 'var(--glow-1)',
          opacity: isTouch ? 1 : 0.9,
        }}
      />

      <div className="section-shell relative">
        <div className="flex items-center gap-3 eyebrow">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: 'var(--accent-2)' }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent-2)' }} />
          </span>
          {personal.status.available ? 'Available for select work' : 'Currently heads-down'}
        </div>

        <SplitText
          lines={["Let's build", 'something', 'incredible.']}
          as="h2"
          className="mt-6 text-[clamp(2.6rem,9vw,7rem)] leading-[0.95] text-gradient"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-[color:var(--fg-muted)]"
        >
          Have a hard problem? An AI product, a security challenge, or a startup that needs a
          technical founder’s eye. I reply within a day.
        </motion.p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href={`mailto:${personal.email}`} arrow={false}>
            <Mail size={16} /> {personal.email}
          </MagneticButton>
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2">
          {socials.map((s) => (
            <SocialLink key={s.label} href={s.href} label={s.label} handle={s.handle} Icon={s.icon} />
          ))}
        </div>
      </div>
    </section>
  )
}
