'use client'

import {
  ArrowRight,
  CaretDown,
  Check,
  DeviceMobile,
  GlobeHemisphereWest,
  GraduationCap,
  Sparkle,
  type Icon,
} from '@phosphor-icons/react'
import Link from 'next/link'
import { useState } from 'react'

import OfferDemo from './offer-demos'

type OfferIcon = 'ai' | 'website' | 'app' | 'training'

type Offer = {
  accent: string
  ink: string
  icon: OfferIcon
  href: string
  linkLabel: string
  title: string
  desc: string
  detail: string
  bullets: string[]
}

const offerIcons: Record<OfferIcon, Icon> = {
  ai: Sparkle,
  website: GlobeHemisphereWest,
  app: DeviceMobile,
  training: GraduationCap,
}

const desktopQuery = '(min-width: 1024px)'

/**
 * One list, two layouts. Below `lg` each offer is an accordion card. From
 * `lg` the items become `display: contents`: triggers stack in the left
 * column and every panel shares one cell on the right, so switching offers
 * crossfades in place without moving the page.
 */
export default function OffersAccordion({ offers }: { offers: Offer[] }) {
  const [openIndex, setOpenIndex] = useState(0)

  const select = (index: number) => {
    const isDesktop = window.matchMedia(desktopQuery).matches
    // On desktop one offer always stays open; on mobile a card can close.
    setOpenIndex((current) => (current === index && !isDesktop ? -1 : index))
  }

  return (
    <div className="qclay-svc mt-12 flex flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:grid-rows-[repeat(4,auto)_1fr] lg:items-start lg:gap-x-10 lg:gap-y-2">
      {offers.map((offer, index) => {
        const isOpen = openIndex === index
        const panelId = `offer-panel-${index}`
        const triggerId = `offer-trigger-${index}`
        const Icon = offerIcons[offer.icon]

        return (
          <div
            key={offer.title}
            style={{ '--accent': offer.accent } as React.CSSProperties}
            className={`qclay-svc-item rounded-2xl border lg:contents ${
              isOpen ? 'is-open' : ''
            }`}
          >
            <button
              id={triggerId}
              type="button"
              onClick={() => select(index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="qclay-svc-trigger flex w-full items-center gap-4 rounded-2xl p-4 text-left sm:p-5 lg:col-start-1"
              style={{ '--accent': offer.accent } as React.CSSProperties}
            >
              <span
                aria-hidden="true"
                className="qclay-svc-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              >
                <Icon size={24} weight="regular" color="currentColor" />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className="qclay-svc-title block text-lg font-semibold leading-snug tracking-tight"
                  style={{ '--ink': offer.ink } as React.CSSProperties}
                >
                  {offer.title}
                </span>
                <span className="mt-0.5 block text-sm leading-6 text-base-content/70">
                  {offer.desc}
                </span>
              </span>
              <CaretDown
                aria-hidden="true"
                size={18}
                weight="bold"
                className="qclay-svc-caret shrink-0 text-base-content/50 lg:hidden"
              />
              <ArrowRight
                aria-hidden="true"
                size={18}
                weight="bold"
                className="qclay-svc-arrow hidden shrink-0 lg:block"
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="qclay-svc-panel grid lg:col-start-2 lg:row-span-5 lg:row-start-1"
              style={{ '--accent': offer.accent } as React.CSSProperties}
            >
              <div className="min-h-0 overflow-hidden lg:overflow-visible">
                <div className="qclay-svc-sheet px-4 pb-6 sm:px-5 lg:rounded-3xl lg:border lg:bg-base-100 lg:p-8">
                  <h3
                    className="font-display hidden text-[clamp(1.5rem,2vw,1.875rem)] font-semibold leading-[1.1] tracking-[-0.03em] lg:block"
                    style={{ color: offer.ink }}
                  >
                    {offer.title}
                  </h3>
                  <p className="max-w-[60ch] text-base leading-7 text-base-content/75 lg:mt-3">
                    {offer.detail}
                  </p>

                  <OfferDemo kind={offer.icon} active={isOpen} />

                  <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {offer.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[15px] leading-6 text-base-content/85"
                      >
                        <span
                          aria-hidden="true"
                          className="qclay-svc-check mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        >
                          <Check size={12} weight="bold" color="currentColor" />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <a
                      href="#contact"
                      className="interactive qclay-button inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-medium text-white hover:bg-[color:var(--brand-blue-strong)]"
                    >
                      Discuter de mon projet
                      <ArrowRight aria-hidden="true" size={16} weight="bold" />
                    </a>
                    <Link
                      href={offer.href}
                      className="interactive inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                      style={{ color: offer.ink }}
                    >
                      {offer.linkLabel}
                      <ArrowRight aria-hidden="true" size={14} weight="bold" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
