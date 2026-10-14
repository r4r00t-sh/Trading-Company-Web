import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { brand, images } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { scrollToHash } from '../lib/scroll'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { reduceMotion } = context.conditions as {
            isDesktop: boolean
            reduceMotion: boolean
          }

          if (reduceMotion) {
            gsap.set(
              ['.hero-eyebrow', '.hero-title', '.hero-copy', '.hero-cta', '.hero-visual', '.hero-scroll'],
              { autoAlpha: 1, y: 0, scale: 1 },
            )
            return
          }

          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

          gsap.set(['.hero-eyebrow', '.hero-title', '.hero-copy', '.hero-cta', '.hero-scroll'], {
            autoAlpha: 0,
            y: 28,
          })
          gsap.set('.hero-visual', { autoAlpha: 0, scale: 1.08 })
          gsap.set('.hero-glow', { autoAlpha: 0, y: 16 })

          tl.to('.hero-visual', { autoAlpha: 1, scale: 1, duration: 1.35 }, 0.15)
            .to('.hero-eyebrow', { autoAlpha: 1, y: 0, duration: 0.7 }, 0.35)
            .to('.hero-title', { autoAlpha: 1, y: 0, duration: 0.9 }, 0.5)
            .to('.hero-copy', { autoAlpha: 1, y: 0, duration: 0.75 }, 0.75)
            .to('.hero-cta', { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.95)
            .to('.hero-glow', { autoAlpha: 0.9, y: 0, duration: 1, stagger: 0.12 }, 1.05)
            .to('.hero-scroll', { autoAlpha: 1, y: 0, duration: 0.6 }, 1.2)

          gsap.to('.hero-parallax', {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })

          gsap.to('.hero-glow', {
            y: '+=18',
            duration: 4.5,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            stagger: 0.4,
          })
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reduced] },
  )

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-midnight text-white"
    >
      <div className="hero-visual hero-parallax absolute inset-0">
        <img
          src={images.hero.src}
          alt={images.hero.alt}
          className="h-full w-full object-cover object-[68%_center] md:object-[60%_center]"
          fetchPriority="high"
        />
        {/* Localized left scrim for type; keep produce vibrant on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/72 to-transparent md:via-midnight/55 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-midnight/25" />
        <div className="absolute inset-0 bg-gradient-to-br from-royal/20 via-transparent to-cyan/10" />
      </div>

      <div
        className="hero-glow pointer-events-none absolute left-[12%] top-[28%] hidden h-16 w-16 rounded-full bg-cyan/20 blur-xl lg:block"
        aria-hidden="true"
      />
      <div
        className="hero-glow pointer-events-none absolute bottom-[22%] left-[42%] hidden h-24 w-24 rounded-full bg-gold/12 blur-2xl lg:block"
        aria-hidden="true"
      />

      <div className="content-width relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-24 pt-36 sm:px-8 md:justify-center md:pb-20 lg:px-12">
        <div className="max-w-2xl">
          <p className="hero-eyebrow eyebrow mb-5 sm:mb-6">Global Sourcing · Fresh Food Distribution</p>
          <h1 className="hero-title display text-[clamp(2.75rem,7.5vw,6.25rem)] text-white drop-shadow-[0_2px_24px_rgba(11,21,48,0.35)]">
            {brand.tagline}
          </h1>
          <p className="hero-copy mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/90 sm:text-lg md:text-xl md:leading-relaxed">
            Your trusted partner for quality fresh produce, international sourcing, and dependable
            food supply across Dubai and beyond.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#products"
              className="hero-cta btn-primary"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#products')
              }}
            >
              Explore Our Products
            </a>
            <a
              href="#contact"
              className="hero-cta btn-secondary"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#contact')
              }}
            >
              Partner With Us
            </a>
          </div>
        </div>

        <button
          type="button"
          className="hero-scroll absolute bottom-8 left-5 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/75 transition hover:text-gold sm:left-8 lg:left-12"
          onClick={() => scrollToHash('#about')}
          aria-label="Scroll to about section"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25">
            <ArrowDown size={16} />
          </span>
          Scroll
        </button>
      </div>
    </section>
  )
}
