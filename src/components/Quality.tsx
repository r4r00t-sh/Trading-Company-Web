import { CheckCircle2, Handshake, PackageSearch, MessagesSquare } from 'lucide-react'
import { useRef } from 'react'
import { images, qualityPrinciples } from '../data/content'
import { useSectionReveal } from '../hooks/useSectionReveal'

const icons = [PackageSearch, CheckCircle2, MessagesSquare, Handshake]

export function Quality() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveal({ scope: sectionRef, selector: '.reveal' })

  return (
    <section
      id="quality"
      ref={sectionRef}
      className="section-pad relative overflow-hidden text-white brand-gradient-soft"
    >
      <div
        className="pointer-events-none absolute -right-20 top-8 h-64 w-64 rounded-full bg-cyan/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-12 bottom-0 h-56 w-56 rounded-full bg-gold/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="content-width relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="reveal eyebrow mb-4">Quality & Logistics</p>
          <h2 className="reveal display text-[clamp(2.15rem,4.2vw,3.75rem)]">
            Quality Is Never an Afterthought.
          </h2>
          <p className="reveal mt-6 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
            Commercial buyers need clarity, consistency, and care. These principles guide how we
            approach every supply conversation — without unverified operational claims.
          </p>
          <div className="reveal media-frame mt-10">
            <img
              src={images.quality.src}
              alt={images.quality.alt}
              className="h-56 w-full object-cover sm:h-72"
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:gap-x-8 lg:gap-y-10">
          {qualityPrinciples.map((principle, index) => {
            const Icon = icons[index]
            return (
              <article key={principle.title} className="reveal border-t border-white/20 pt-6">
                <Icon className="mb-4 text-gold" size={26} strokeWidth={1.6} aria-hidden="true" />
                <h3 className="text-xl font-bold tracking-tight sm:text-[1.35rem]">{principle.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/78 sm:text-base">
                  {principle.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
