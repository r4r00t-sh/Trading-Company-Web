import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type RevealOptions = {
  scope: RefObject<HTMLElement | null>
  selector?: string
  y?: number
  stagger?: number
  start?: string
}

/**
 * Scroll reveal with reduced-motion support.
 * Content is revealed immediately if already in view (e.g. hash navigation).
 */
export function useSectionReveal({
  scope,
  selector = '.reveal',
  y = 24,
  stagger = 0.06,
  start = 'top 90%',
}: RevealOptions) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root) return

      const items = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(selector))
      if (!items.length) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(items, { clearProps: 'all' })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        items.forEach((item, index) => {
          gsap.fromTo(
            item,
            { autoAlpha: 0, y },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              delay: Math.min(index * stagger, 0.28),
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start,
                once: true,
                toggleActions: 'play none none none',
              },
            },
          )
        })

        requestAnimationFrame(() => ScrollTrigger.refresh())
      })

      return () => mm.revert()
    },
    { scope, dependencies: [selector, y, stagger, start] },
  )
}
