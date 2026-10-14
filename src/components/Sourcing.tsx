import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { images, sourcingSteps } from '../data/content'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { scrollToHash } from '../lib/scroll'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Sourcing() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveal({ scope: sectionRef, selector: '.reveal' })

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.sourcing-main-img', {
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.sourcing-visual',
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
    <section id="sourcing" ref={sectionRef} className="overflow-hidden bg-cloud text-ink">
      <div className="section-pad pb-10 lg:pb-14">
        <div className="content-width grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="reveal eyebrow-dark mb-4">Our Sourcing</p>
            <h2 className="reveal section-heading">From Trusted Origins to Your Market.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="reveal section-copy">
              International fresh food trading is a journey — from origin selection through careful
              coordination to market-ready supply. Dubai sits at the centre of our distribution
              conversations.
            </p>
          </div>
        </div>
      </div>

      <div className="sourcing-visual content-width relative px-5 sm:px-8 lg:px-16">
        <div className="reveal media-frame relative">
          <img
            src={images.sourcingOrigin.src}
            alt={images.sourcingOrigin.alt}
            className="sourcing-main-img h-[360px] w-full object-cover sm:h-[480px] lg:h-[560px]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 max-w-sm text-[0.95rem] text-white/92 sm:bottom-8 sm:left-8 sm:text-base">
            Agricultural origins and harvest contexts — illustrative of the supply story, not
            specific supplier claims.
          </p>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:absolute lg:-bottom-16 lg:right-16 lg:mt-0 lg:w-[42%] lg:grid-cols-2">
          <div className="reveal overflow-hidden rounded-[1.5rem]">
            <img
              src={images.sourcingHarvest.src}
              alt={images.sourcingHarvest.alt}
              className="h-48 w-full object-cover sm:h-56"
              loading="lazy"
            />
          </div>
          <div className="reveal overflow-hidden rounded-[1.5rem]">
            <img
              src={images.sourcingPack.src}
              alt={images.sourcingPack.alt}
              className="h-48 w-full object-cover sm:h-56"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="section-pad pt-20 lg:pt-36">
        <div className="content-width">
          <div className="reveal mb-10 flex flex-wrap items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-royal sm:text-sm">
            {sourcingSteps.map((step, i) => (
              <span key={step.title} className="inline-flex items-center gap-3">
                {step.title}
                {i < sourcingSteps.length - 1 && (
                  <span className="text-cyan/70" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {sourcingSteps.map((step, index) => (
              <div key={step.title} className="reveal border-t border-royal/15 pt-6">
                <span className="text-sm font-bold text-cyan">0{index + 1}</span>
                <h3 className="mt-3 text-xl font-bold text-midnight">{step.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/75 sm:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="reveal btn-navy mt-12"
            onClick={(e) => {
              e.preventDefault()
              scrollToHash('#contact')
            }}
          >
            Discuss Your Sourcing Requirements
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
