import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { brand, navLinks } from '../data/content'
import { scrollToHash } from '../lib/scroll'

gsap.registerPlugin(useGSAP)

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useGSAP(
    () => {
      if (!panelRef.current) return
      if (open) {
        gsap.fromTo(
          panelRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.35, ease: 'power2.out' },
        )
        gsap.fromTo(
          '.mobile-nav-item',
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out', delay: 0.05 },
        )
      }
    },
    { dependencies: [open], scope: panelRef },
  )

  const handleNav = (href: string) => {
    setOpen(false)
    scrollToHash(href)
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-midnight/95 py-3 shadow-[0_10px_40px_rgba(11,21,48,0.45)] backdrop-blur-md'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="content-width flex items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#home')
            }}
            className="group relative z-[70] inline-flex items-center rounded-2xl bg-white px-2.5 py-1.5 shadow-[0_6px_20px_rgba(11,21,48,0.16)] transition duration-300 hover:shadow-[0_8px_24px_rgba(11,21,48,0.2)] sm:rounded-[1.15rem] sm:px-3 sm:py-1.5"
            aria-label="Winsora Trading home"
          >
            <img
              src="/logo-stacked.png"
              alt="Winsora Trading"
              className="h-10 w-auto max-w-[168px] object-contain object-left sm:h-11 sm:max-w-[190px] lg:h-12 lg:max-w-[220px]"
            />
            <span className="sr-only">Winsora Trading</span>
          </a>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNav(link.href)
                }}
                className={`text-[0.78rem] font-medium uppercase tracking-[0.14em] transition ${
                  active === link.href
                    ? 'text-gold'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleNav('#contact')
              }}
              className="hidden h-11 items-center rounded-full bg-gold px-5 text-[0.9rem] font-semibold text-midnight shadow-[0_8px_22px_rgba(225,187,67,0.2)] transition hover:bg-warm-gold md:inline-flex"
            >
              Partner With Us
            </a>
            <button
              type="button"
              className="relative z-[70] inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="fixed inset-0 z-[65] flex flex-col bg-midnight/98 px-6 pb-10 pt-28 backdrop-blur-xl xl:hidden"
        >
          <p className="mb-8 text-sm text-white/50">{brand.tagline}</p>
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`mobile-nav-item border-b border-white/10 py-4 text-2xl font-semibold tracking-tight ${
                  active === link.href ? 'text-gold' : 'text-white'
                }`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNav(link.href)
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="mobile-nav-item btn-primary mt-10"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#contact')
            }}
          >
            Request a Quote
          </a>
        </div>
      )}
    </>
  )
}
