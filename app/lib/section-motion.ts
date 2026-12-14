'use client'

import { gsap, SplitText } from '@/app/lib/gsap'

/**
 * Scroll entrances for section headings: each heading rises line by line
 * from a mask and pulls its lead paragraph in after it.
 *
 * Every entrance fires once, when the heading's top reaches 88% of the
 * viewport. Anything already on screen when the page loads is left alone, so
 * nothing painted on the first frame disappears to be animated back in. The
 * hidden states only exist once this script runs, so content stays visible
 * without JavaScript, and the caller skips all of it under reduced motion.
 */

const enterAt = 'top 88%'
// power4.out is GSAP's match for the site's CSS ease-out (--apso-ease-out).
const reveal = { duration: 0.8, ease: 'power4.out' } as const

const startsBelowFold = (element: Element) =>
  element.getBoundingClientRect().top >= window.innerHeight

const belowFold = (selector: string) =>
  gsap.utils.toArray<HTMLElement>(selector).filter(startsBelowFold)

function revealHeadings() {
  belowFold('main h1, main h2')
    .filter(
      (heading) =>
        !heading.closest('.prose') &&
        // Splitting into lines moves a link's text out of the <a>, leaving
        // an empty link: card titles that carry the link are left alone.
        !heading.querySelector('a'),
    )
    .forEach((heading) => {
      const next = heading.nextElementSibling
      const lead = next instanceof HTMLParagraphElement ? next : null
      let hasPlayed = false

      SplitText.create(heading, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) => {
          // A re-split after the entrance (fonts, resize) must not replay it.
          if (hasPlayed) return

          const timeline = gsap.timeline({
            scrollTrigger: { trigger: heading, start: enterAt, once: true },
            onStart: () => {
              hasPlayed = true
            },
          })

          timeline.from(self.lines, {
            yPercent: 110,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.06,
          })

          if (lead) {
            timeline.from(lead, { y: 20, autoAlpha: 0, ...reveal }, '-=0.7')
          }

          return timeline
        },
      })
    })
}

export function choreographSections() {
  revealHeadings()
}
