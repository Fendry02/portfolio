'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export default function QClayMotion() {
  const pathname = usePathname()

  // GSAP is ~50 kB gzipped: load it after hydration instead of shipping it in
  // the first-load bundle of every page. Content stays visible until then.
  useEffect(() => {
    let cancelled = false
    let teardown: (() => void) | undefined

    import('@/app/lib/site-motion').then(({ setupSiteMotion }) => {
      if (!cancelled) teardown = setupSiteMotion()
    })

    return () => {
      cancelled = true
      teardown?.()
    }
  }, [pathname])

  return null
}
