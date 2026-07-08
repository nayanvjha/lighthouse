import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, FileText } from 'lucide-react'
import { navLinks } from '../../content/socials'
import { personal } from '../../content/personal'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useTheme } from '../../providers/ThemeProvider'
import { cn } from '../../lib/cn'

const sectionIds = navLinks.map((l) => l.href.slice(1))

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(sectionIds)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="fixed inset-x-0 top-0 z-[80] flex justify-center px-4"
      >
        <nav
          className={cn(
            'glass mt-3 flex w-full max-w-4xl items-center justify-between rounded-full transition-all duration-500',
            scrolled ? 'px-4 py-2' : 'px-5 py-3',
          )}
        >
          <a href="#top" className="group flex items-center gap-2 pl-1" aria-label="Home">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: 'var(--accent)', boxShadow: '0 0 12px var(--accent)' }}
            />
            <span className="font-display text-sm tracking-tight">Nayan Kumar</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      'relative rounded-full px-3 py-1.5 text-[13px] transition-colors duration-300',
                      isActive
                        ? 'text-[color:var(--fg)]'
                        : 'text-[color:var(--fg-muted)] hover:text-[color:var(--fg)]',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{ background: 'color-mix(in oklab, var(--accent) 16%, transparent)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-full text-[color:var(--fg-muted)] transition-colors hover:text-[color:var(--fg)]"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href={personal.resume}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] text-[color:var(--fg)] transition-colors hover:bg-[color:var(--color-elevated)] sm:flex"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <FileText size={14} /> Résumé
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-9 w-9 place-items-center rounded-full text-[color:var(--fg)] md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex flex-col bg-[color:var(--bg)]/95 px-6 py-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm">Nayan Kumar</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2">
                <X size={20} />
              </button>
            </div>
            <ul className="mt-10 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-[color:var(--fg)]"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={personal.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-auto flex items-center gap-2 text-[color:var(--fg-muted)]"
            >
              <FileText size={16} /> Download résumé
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
