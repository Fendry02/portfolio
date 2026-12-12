'use client'

import { gsap } from '@/app/lib/gsap'
import { choreographSections } from '@/app/lib/section-motion'

/**
 * Sets up the site-wide scroll motion and returns its teardown. Loaded with a
 * dynamic import by QClayMotion so GSAP stays out of the first-load bundle.
 */
export function setupSiteMotion(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  const context = gsap.context(() => {
    choreographSections()
  })

  return () => context.revert()
}
