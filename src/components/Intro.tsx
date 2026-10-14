import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { images } from '../data/content'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { scrollToHash } from '../lib/scroll'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Intro() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveal({ scope: sectionRef, selector: '.reveal' })

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.intro-image', {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  return (
    <section id="about" ref={sectionRef} className="section-pad bg-cloud text-ink">
      <div className="content-width grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="reveal relative lg:col-span-6">
          <div className="media-frame relative">
            <img
              src={images.intro.src}
              alt={images.intro.alt}
              className="intro-image h-[420px] w-full object-cover sm:h-[520px] lg:h-[640px]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 right-4 max-w-[240px] rounded-[1.5rem] bg-royal p-5 text-white shadow-xl sm:right-8 sm:p-6">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Dubai Hub
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/90">
              Connecting international freshness with commercial buyers across the region.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <img
            src="/logo.png"
            alt="Winsora Trading"
            className="reveal mb-8 h-28 w-auto max-w-[240px] object-contain object-left sm:mb-10 sm:h-32 sm:max-w-[280px] lg:h-36 lg:max-w-[320px]"
          />
          <p className="reveal eyebrow-dark mb-4">Who We Are</p>
          <h2 className="reveal section-heading">
            Good Food Travels Far. Quality Brings It Together.
          </h2>
          <p className="reveal section-copy mt-6 max-w-xl">
            At Winsora Trading, we aim to connect trusted sources of fresh food with the businesses
            that serve communities every day. Through considered sourcing, quality-focused handling,
            and dependable coordination, we work to make fresh food supply simpler for our partners.
          </p>
          <p className="reveal mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-ink/55">
            Final operational details remain editable as the company’s verified capabilities are
            confirmed.
          </p>
          <a
            href="#sourcing"
            className="reveal btn-navy mt-10"
            onClick={(e) => {
              e.preventDefault()
              scrollToHash('#sourcing')
            }}
          >
            Discover Winsora
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
