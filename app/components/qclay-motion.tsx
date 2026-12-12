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

  useEffect(() => {
    const canUsePointerEffects = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !canUsePointerEffects
    ) {
      return
    }

    const interactiveTargets = Array.from(
      document.querySelectorAll<HTMLElement>('.qclay-tilt, .qclay-hero'),
    )
    let frame = 0

    const updatePointer = (event: MouseEvent | PointerEvent) => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        frame = 0

        interactiveTargets.forEach((target) => {
          const rect = target.getBoundingClientRect()
          const x = event.clientX - rect.left
          const y = event.clientY - rect.top

          if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
            return
          }

          const xPercent = (x / rect.width) * 100
          const yPercent = (y / rect.height) * 100
          const tiltX = ((y / rect.height - 0.5) * -5).toFixed(2)
          const tiltY = ((x / rect.width - 0.5) * 5).toFixed(2)

          target.style.setProperty('--spot-x', `${xPercent.toFixed(2)}%`)
          target.style.setProperty('--spot-y', `${yPercent.toFixed(2)}%`)
          target.style.setProperty('--tilt-x', `${tiltX}deg`)
          target.style.setProperty('--tilt-y', `${tiltY}deg`)
        })
      })
    }

    window.addEventListener('pointermove', updatePointer, { passive: true })
    window.addEventListener('mousemove', updatePointer, { passive: true })

    return () => {
      window.removeEventListener('pointermove', updatePointer)
      window.removeEventListener('mousemove', updatePointer)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [pathname])

  return null
}
