import { ArrowUp } from 'lucide-react'
import { brand, contactPlaceholders, navLinks, productCategories } from '../data/content'
import { scrollToHash } from '../lib/scroll'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-midnight text-white">
      <div className="section-pad pb-12">
        <div className="content-width grid gap-12 lg:grid-cols-12 lg:gap-14 lg:items-start">
          <div className="lg:col-span-4">
            <div className="inline-flex max-w-full rounded-[1.15rem] bg-white px-3.5 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.18)]">
              <img
                src="/logo-stacked.png"
                alt="Winsora Trading"
                className="h-[4.75rem] w-auto max-w-full object-contain sm:h-[5.25rem]"
              />
            </div>
            <p className="mt-5 text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-gold">
              {brand.tagline}
            </p>
            <p className="mt-5 max-w-sm text-[0.975rem] leading-relaxed text-white/78">
              A Dubai-based fresh food importing and distribution partner focused on considered
              sourcing, quality-minded selection, and commercially clear supply conversations.
            </p>
            <a
              href="#contact"
              className="btn-primary mt-8"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#contact')
              }}
            >
              Business Enquiry
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pt-2">
            <div>
              <p className="mb-5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-gold">
                Navigate
              </p>
              <ul className="space-y-3.5 text-[0.975rem] text-white/78">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition hover:text-gold"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToHash(link.href)
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-gold">
                Categories
              </p>
              <ul className="space-y-3.5 text-[0.975rem] text-white/78">
                {productCategories.map((category) => (
                  <li key={category.id}>
                    <a
                      href="#contact"
                      className="transition hover:text-gold"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToHash('#contact')
                      }}
                    >
                      {category.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-gold">
                Contact
              </p>
              <ul className="space-y-3.5 text-[0.975rem] leading-relaxed text-white/78">
                <li>{brand.location}</li>
                <li>{contactPlaceholders.email}</li>
                <li>{contactPlaceholders.phone}</li>
                <li>{contactPlaceholders.address}</li>
              </ul>
              <p className="mt-5 text-[0.875rem] leading-relaxed text-cyan/80">
                Social profiles will be linked here once official company channels are confirmed.
              </p>
            </div>
          </div>
        </div>

        <div className="content-width mt-16 flex flex-col gap-4 border-t border-white/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.875rem] text-white/60">
            © {year} Winsora Trading. All rights reserved. · {brand.location}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[0.875rem] text-white/65">
            <a href="#privacy" className="transition hover:text-gold">
              Privacy Policy
            </a>
            <a href="#terms" className="transition hover:text-gold">
              Terms
            </a>
            <button
              type="button"
              className="inline-flex items-center gap-2 transition hover:text-gold"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to top
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>

      <div id="privacy" className="sr-only">
        Privacy Policy placeholder — replace with verified legal content.
      </div>
      <div id="terms" className="sr-only">
        Terms placeholder — replace with verified legal content.
      </div>
    </footer>
  )
}
