import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { images, partnershipPoints } from '../data/content'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { scrollToHash } from '../lib/scroll'

export function Partner() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveal({ scope: sectionRef, selector: '.reveal' })

  return (
    <section id="partner" ref={sectionRef} className="section-pad bg-cloud text-ink">
      <div className="content-width grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="reveal media-frame relative lg:col-span-6">
          <img
            src={images.partner.src}
            alt={images.partner.alt}
            className="h-full min-h-[420px] w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/15 to-transparent" />
          <p className="absolute bottom-8 left-8 right-8 text-lg font-semibold leading-snug text-white sm:text-xl">
            Built for supermarkets, hospitality, and wholesale buyers who need a thoughtful supply
            conversation.
          </p>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="reveal eyebrow-dark mb-4">Why Partner With Us</p>
          <h2 className="reveal section-heading">Built Around the Way Your Business Buys.</h2>
          <ul className="reveal mt-8 space-y-4">
            {partnershipPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 border-b border-royal/10 pb-4 text-[1.0125rem] leading-relaxed text-ink/80"
              >
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="reveal btn-navy mt-10 self-start"
            onClick={(e) => {
              e.preventDefault()
              scrollToHash('#contact')
            }}
          >
            Let’s Discuss Your Requirements
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
