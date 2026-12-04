'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { nav, site } from '@/content/site'

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      setHidden(y > 240 && y > last)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      menuBtn.current?.focus()
    }
  }, [open])

  return (
    <>
      <header className="nav" data-hidden={hidden && !open} data-scrolled={scrolled}>
        <div className="container nav__inner">
          <Link href="/" className="wordmark" aria-current={pathname === '/' ? 'page' : undefined}>
            Nayan Kumar
          </Link>
          <nav aria-label="Main" className="nav__links">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
            <a className="btn btn--small" href={site.resume} target="_blank" rel="noopener">
              Resume
            </a>
          </nav>
          <button
            ref={menuBtn}
            type="button"
            className="nav__menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        className="sheet on-ink"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
      >
        <div className="sheet__top">
          <Link href="/" className="wordmark">
            Nayan Kumar
          </Link>
          <button ref={closeBtn} type="button" className="sheet__close" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="sheet__links">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
            Home
          </Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="sheet__foot">
          <a href={site.resume} target="_blank" rel="noopener">
            Download resume (PDF)
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </>
  )
}
