'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, ViewTransition } from 'react'

import BrandLogo from './brand-logo'

type NavItem = {
  label: string
  href: string
  key: 'home' | 'services' | 'portfolio' | 'blog' | 'jobs' | 'contact'
  primary?: boolean
}

const navItems: NavItem[] = [
  { label: 'Accueil', href: '/', key: 'home' },
  { label: 'Services', href: '/services', key: 'services' },
  { label: 'Réalisations', href: '/realisations', key: 'portfolio' },
  { label: 'Guides', href: '/blog', key: 'blog' },
  { label: 'Parcours', href: '/jobs', key: 'jobs' },
  {
    label: 'Discuter de mon projet',
    href: '/#contact',
    key: 'contact',
    primary: true,
  },
]

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // An open menu gets out of the way: a tap outside it, Escape, or scrolling
  // the page past a small threshold closes it, as a native sheet would.
  useEffect(() => {
    if (!menuOpen) return

    const startY = window.scrollY
    const close = () => setMenuOpen(false)
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      toggleRef.current?.focus()
    }
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 48) close()
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [menuOpen])
  const activeKey =
    pathname === '/'
      ? 'home'
      : pathname?.startsWith('/services')
        ? 'services'
        : pathname?.startsWith('/jobs')
          ? 'jobs'
          : pathname?.startsWith('/realisations')
            ? 'portfolio'
            : pathname?.startsWith('/blog')
              ? 'blog'
              : undefined

  return (
    <header ref={headerRef} className="apso-header">
      <div className="apso-header-shell mx-auto flex max-w-6xl items-stretch gap-1.5">
        <div className="apso-nav-box flex items-center px-3">
          <BrandLogo size="sm" />
        </div>

        <nav
          aria-label="Navigation principale"
          className="apso-nav-box hidden flex-1 items-center gap-1 px-2 py-1.5 lg:flex"
        >
          {navItems
            .filter((item) => !item.primary)
            .map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={activeKey === item.key ? 'page' : undefined}
                className="apso-nav-link interactive"
              >
                {activeKey === item.key && (
                  <ViewTransition name="nav-pill">
                    <span aria-hidden="true" className="apso-nav-pill" />
                  </ViewTransition>
                )}
                <span className="relative">{item.label}</span>
              </Link>
            ))}
        </nav>

        <Link
          href="/#contact"
          className="apso-btn apso-btn--light interactive ml-auto hidden items-center rounded-[0.875rem] px-5 sm:inline-flex"
        >
          Discuter de mon projet
        </Link>

        <button
          ref={toggleRef}
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          className="apso-nav-box interactive inline-flex min-h-11 w-12 max-sm:ml-auto cursor-pointer items-center justify-center lg:hidden"
        >
          <span className="sr-only">
            {menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          </span>
          <span
            aria-hidden="true"
            className={`relative block h-4 w-5 text-base-content transition-transform duration-300 ease-[var(--ease-qclay)] motion-reduce:transition-none ${
              menuOpen ? 'rotate-90' : 'rotate-0'
            }`}
          >
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 origin-center rounded-full bg-current transition-[transform,width] duration-300 ease-[var(--ease-qclay)] motion-reduce:transition-none ${
                menuOpen ? 'w-5 translate-y-[7px] rotate-45' : 'w-5'
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 rounded-full bg-current transition-[opacity,transform,width] duration-200 ease-[var(--ease-qclay)] motion-reduce:transition-none ${
                menuOpen
                  ? 'w-2 translate-x-3 opacity-0'
                  : 'w-5 translate-x-0 opacity-100'
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-5 origin-center rounded-full bg-current transition-transform duration-300 ease-[var(--ease-qclay)] motion-reduce:transition-none ${
                menuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* Opens over the page, under the header: in the flow it pushed the
          whole page down by its height. */}
      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        aria-hidden={!menuOpen}
        className={`absolute inset-x-4 top-full mx-auto mt-2 grid max-w-6xl overflow-hidden transition-[grid-template-rows,opacity,transform] ease-[var(--ease-qclay)] motion-reduce:transition-none lg:hidden ${
          menuOpen
            ? 'grid-rows-[1fr] translate-y-0 opacity-100 duration-300'
            : 'pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0 duration-200'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="apso-nav-box grid gap-1 p-2">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? undefined : -1}
                aria-current={activeKey === item.key ? 'page' : undefined}
                className={
                  item.primary
                    ? 'apso-btn interactive mt-1 justify-center py-3'
                    : 'apso-nav-link interactive py-3'
                }
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
