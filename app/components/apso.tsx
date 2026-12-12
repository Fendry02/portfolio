/**
 * Building blocks of the dark studio theme, shared by every page so headings,
 * buttons, FAQ and calls to action look and behave the same everywhere.
 * Styles live in app/styles/apso.css.
 */
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { siteConfig } from '@/app/lib/seo'

export const container = 'mx-auto w-full max-w-6xl px-6 lg:px-10'

/* ─── Buttons ─── */

const buttonIcons = {
  'up-right': ArrowUpRightIcon,
  down: ArrowDownIcon,
  right: ArrowRightIcon,
} as const

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'light'
  icon?: keyof typeof buttonIcons | false
  external?: boolean
  className?: string
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  icon = 'up-right',
  external = false,
  className = '',
}: ButtonLinkProps) {
  const IconComponent = icon ? buttonIcons[icon] : null
  const classes = `apso-btn interactive ${
    variant === 'ghost' ? 'apso-btn--ghost' : ''
  } ${variant === 'light' ? 'apso-btn--light' : ''} ${
    IconComponent ? '' : 'apso-btn--plain'
  } ${className}`
  const content = (
    <>
      {children}
      {IconComponent && (
        <span className="apso-btn-icon" aria-hidden="true">
          <IconComponent size={16} weight="bold" />
        </span>
      )}
    </>
  )

  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}

export function ButtonGroup({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`apso-btn-group ${className}`}>{children}</div>
}

/* ─── Breadcrumbs ─── */

export type Crumb = { name: string; href?: string }

export function Breadcrumbs({
  items,
  className = '',
}: {
  items: readonly Crumb[]
  className?: string
}) {
  return (
    <nav
      aria-label="Fil d’Ariane"
      className={`text-sm text-base-content/55 ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => (
          <li key={item.name} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-base-content/30">
                /
              </span>
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="interactive hover:text-base-content"
              >
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-base-content/80">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* ─── Page hero ─── */

type PageHeroProps = {
  title: ReactNode
  intro?: ReactNode
  breadcrumbs?: readonly Crumb[]
  /** Pills under the intro (short proofs). */
  pills?: readonly string[]
  /** Buttons, usually a ButtonGroup. */
  actions?: ReactNode
  /** Optional visual on the right; without it the hero is centred. */
  aside?: ReactNode
  /** Rendered under the hero text, full container width. */
  children?: ReactNode
  headingId?: string
}

export function PageHero({
  title,
  intro,
  breadcrumbs,
  pills,
  actions,
  aside,
  children,
  headingId = 'page-heading',
}: PageHeroProps) {
  const centered = !aside

  const text = (
    <div
      className={
        centered
          ? 'flex flex-col items-center text-center'
          : 'flex flex-col items-start'
      }
    >
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
      <h1
        id={headingId}
        className={`apso-h1 ${centered ? 'max-w-4xl' : 'max-w-2xl'}`}
      >
        {title}
      </h1>
      {intro && (
        <p
          className={`apso-lead apso-rise mt-6 [--rise-delay:70ms] ${centered ? 'max-w-2xl' : 'max-w-xl'}`}
        >
          {intro}
        </p>
      )}
      {pills && pills.length > 0 && (
        <ul
          className={`apso-rise mt-7 flex flex-wrap gap-2 [--rise-delay:120ms] ${centered ? 'justify-center' : ''}`}
        >
          {pills.map((pill) => (
            <li key={pill} className="apso-pill">
              <span className="apso-check" aria-hidden="true">
                <CheckIcon size={11} weight="bold" />
              </span>
              {pill}
            </li>
          ))}
        </ul>
      )}
      {actions && (
        <div className="apso-rise mt-9 [--rise-delay:160ms]">{actions}</div>
      )}
    </div>
  )

  return (
    <section
      aria-labelledby={headingId}
      className={`apso-hero -mt-[4.5rem] pb-16 pt-36 lg:pb-24 lg:pt-44 ${centered ? '' : 'apso-hero--split'}`}
    >
      <span className="apso-hero-lamp" aria-hidden="true" />
      <div
        className={`${container} ${
          centered
            ? ''
            : 'grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16'
        }`}
      >
        {text}
        {aside && (
          <div className="apso-rise min-w-0 [--rise-delay:140ms]">{aside}</div>
        )}
      </div>
      {children && (
        <div
          className={`${container} apso-rise mt-14 [--rise-delay:200ms] lg:mt-20`}
        >
          {children}
        </div>
      )}
    </section>
  )
}

/* ─── Sections ─── */

type SectionProps = {
  children: ReactNode
  id?: string
  labelledBy?: string
  className?: string
}

export function Section({
  children,
  id,
  labelledBy,
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-20 lg:py-28 ${className}`}
    >
      <div className={container}>{children}</div>
    </section>
  )
}

type SectionHeaderProps = {
  id?: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  as?: 'h2' | 'h1'
  className?: string
  children?: ReactNode
}

export function SectionHeader({
  id,
  title,
  lead,
  align = 'left',
  as: Heading = 'h2',
  className = '',
  children,
}: SectionHeaderProps) {
  const centered = align === 'center'
  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <Heading id={id} className="apso-h2">
        {title}
      </Heading>
      {lead && (
        <p className={`apso-lead mt-5 ${centered ? 'mx-auto max-w-2xl' : ''}`}>
          {lead}
        </p>
      )}
      {children}
    </div>
  )
}

/* ─── Lists ─── */

export function CheckList({
  items,
  columns = 2,
  className = '',
}: {
  items: readonly string[]
  columns?: 1 | 2 | 3
  className?: string
}) {
  const cols =
    columns === 3
      ? 'sm:grid-cols-2 lg:grid-cols-3'
      : columns === 2
        ? 'sm:grid-cols-2'
        : ''
  return (
    <ul className={`grid gap-x-10 gap-y-3 ${cols} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-7">
          <span className="apso-check mt-1" aria-hidden="true">
            <CheckIcon size={11} weight="bold" />
          </span>
          <span className="text-base-content/85">{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Numbered steps, as cards. */
export function StepCards({
  steps,
}: {
  steps: ReadonlyArray<{ title: string; text: string }>
}) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {steps.map((step, index) => (
        <li key={step.title} className="apso-card flex flex-col p-7">
          <span className="apso-step-index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-6 text-xl font-semibold tracking-tight">
            <span className="sr-only">Étape {index + 1}&nbsp;: </span>
            {step.title}
          </h3>
          <p className="mt-2 leading-7 text-base-content/65">{step.text}</p>
        </li>
      ))}
    </ol>
  )
}

/* ─── FAQ ─── */

export function FaqList({
  items,
  className = '',
}: {
  items: ReadonlyArray<{ question: string; answer: string }>
  className?: string
}) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="apso-faq">
          <summary>
            <span className="apso-faq-icon" aria-hidden="true" />
            <h3 className="text-base font-medium">{item.question}</h3>
          </summary>
          <p className="apso-faq-answer">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function FaqSection({
  items,
  title = 'Questions fréquentes',
  id = 'faq-heading',
}: {
  items: ReadonlyArray<{ question: string; answer: string }>
  title?: ReactNode
  id?: string
}) {
  return (
    <section aria-labelledby={id} className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 id={id} className="apso-h2 text-center">
          {title}
        </h2>
        <FaqList items={items} className="mt-12" />
      </div>
    </section>
  )
}

/* ─── Call to action ─── */

export function ContactBand({
  title = 'Parlons de votre projet.',
  text = 'Quelques lignes sur votre activité, votre objectif et vos contraintes suffisent. Je vous réponds sous 24 h ouvrées avec une première lecture, sans engagement.',
  id = 'contact-band-heading',
  ctaLabel = 'Discuter de mon projet',
}: {
  title?: ReactNode
  text?: ReactNode
  id?: string
  ctaLabel?: string
}) {
  return (
    <section
      aria-labelledby={id}
      className="surface-light mt-10 py-20 lg:py-28"
    >
      <div
        className={`${container} grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]`}
      >
        <div>
          <h2 id={id} className="apso-h2 text-[clamp(2.4rem,5vw,3.75rem)]">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-base-content/70 md:text-lg md:leading-8">
            {text}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href="/#contact">{ctaLabel}</ButtonLink>
            <a
              href={`mailto:${siteConfig.email}`}
              className="interactive text-sm font-medium text-base-content/70 hover:text-base-content hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
        <div className="rounded-2xl bg-[color:var(--surface-page)] p-7 text-[color:oklch(96.5%_0.003_265)]">
          <p className="text-sm opacity-60">Comment ça se passe</p>
          <ol className="mt-4 grid gap-3 text-base">
            {[
              'Vous décrivez le besoin en quelques lignes',
              'Je vous réponds sous 24 h ouvrées',
              'On cadre ensemble un premier périmètre',
            ].map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="font-medium text-[color:oklch(72%_0.15_256)]">
                  {index + 1}.
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
