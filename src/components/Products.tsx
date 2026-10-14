import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { productCategories } from '../data/content'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { scrollToHash } from '../lib/scroll'

export function Products() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionReveal({ scope: sectionRef, selector: '.reveal' })

  return (
    <section id="products" ref={sectionRef} className="section-pad bg-white text-ink">
      <div className="content-width">
        <div className="mb-12 max-w-3xl lg:mb-16">
          <p className="reveal eyebrow-dark mb-4">Product Categories</p>
          <h2 className="reveal section-heading">Nature’s Best, Carefully Sourced.</h2>
          <p className="reveal section-copy mt-5 max-w-2xl">
            Explore our fresh food categories and discover sourcing options tailored to your
            business. Categories are configurable and intended for enquiry — not a confirmed
            inventory list.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {productCategories.map((category, index) => (
            <a
              key={category.id}
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#contact')
              }}
              className={`reveal group relative overflow-hidden rounded-[2rem] ${
                index === 0 ? 'md:col-span-2 lg:min-h-[440px]' : 'min-h-[340px] lg:min-h-[400px]'
              }`}
            >
              <img
                src={category.image}
                alt={category.alt}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/92 via-midnight/35 to-transparent transition duration-500 group-hover:from-midnight/95 group-hover:via-midnight/40" />
              <div className="relative z-10 flex h-full min-h-[inherit] flex-col justify-end p-6 sm:p-8 lg:p-10">
                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[1.85rem]">
                  {category.name}
                </h3>
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-white/85 transition duration-500 sm:text-base">
                  {category.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-gold">
                  Enquire About Category
                  <ArrowUpRight
                    size={18}
                    className="transition duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
