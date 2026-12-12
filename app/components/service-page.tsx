import Link from 'next/link'
import type { ReactNode } from 'react'

import {
  ButtonGroup,
  ButtonLink,
  CheckList,
  ContactBand,
  FaqSection,
  PageHero,
  Section,
  SectionHeader,
  StepCards,
} from './apso'
import ProjectGrid from './project-grid'

import type { CaseStudy } from '@/app/lib/case-studies'
import type { ServicePath } from '@/app/lib/service-navigation'
import JsonLd from './json-ld'
import { RelatedServiceLinks, ServiceResources } from './service-navigation'
import {
  createBreadcrumbJsonLd,
  createFaqPageJsonLd,
  createJsonLdGraph,
  createServiceJsonLd,
  createWebPageJsonLd,
} from '@/app/lib/seo'

type ServicePageProps = {
  path: ServicePath
  title: string
  description: string
  hero: string
  intro: string
  problemTitle: string
  problem: string[]
  deliverables: readonly string[]
  processSteps: ReadonlyArray<{ title: string; text: string }>
  audiences: ReadonlyArray<{ title: string; text: string }>
  faqItems: ReadonlyArray<{ question: string; answer: string }>
  visual: ReactNode
  relatedCaseStudies: readonly CaseStudy[]
}

export default function ServicePage({
  path,
  title,
  description,
  hero,
  intro,
  problemTitle,
  problem,
  deliverables,
  processSteps,
  audiences,
  faqItems,
  visual,
  relatedCaseStudies,
}: ServicePageProps) {
  const pageJsonLd = createJsonLdGraph([
    createWebPageJsonLd({ path, name: title, description }),
    createServiceJsonLd({
      path,
      name: title,
      description,
      serviceType: title,
    }),
    createFaqPageJsonLd([...faqItems]),
    createBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: 'Services', path: '/services' },
      { name: title, path },
    ]),
  ])

  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <PageHero
        breadcrumbs={[
          { name: 'Accueil', href: '/' },
          { name: 'Services', href: '/services' },
          { name: title },
        ]}
        title={hero}
        intro={intro}
        actions={
          <ButtonGroup>
            <ButtonLink href="/#contact">Discuter de mon projet</ButtonLink>
            <ButtonLink href="/services" variant="ghost" icon="right">
              Tous les services
            </ButtonLink>
          </ButtonGroup>
        }
        aside={
          <div className="apso-card flex min-h-72 items-center justify-center p-6 text-[color:var(--brand-blue-strong)] sm:min-h-80 sm:p-8 lg:min-h-96">
            {visual}
          </div>
        }
      />

      <Section labelledBy="service-problem-heading">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <h2 id="service-problem-heading" className="apso-h2">
            {problemTitle}
          </h2>
          <div className="space-y-6">
            {problem.map((paragraph) => (
              <p key={paragraph} className="apso-lead">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="service-deliverables-heading">
        <div className="apso-card px-6 py-12 sm:px-12 lg:py-16">
          <SectionHeader
            id="service-deliverables-heading"
            title="Ce qui est inclus"
            align="center"
          />
          <CheckList
            items={deliverables}
            columns={2}
            className="mx-auto mt-10 max-w-3xl"
          />
        </div>
      </Section>

      <Section labelledBy="service-steps-heading">
        <SectionHeader
          id="service-steps-heading"
          title="Comment on avance, étape par étape"
          lead="Des étapes courtes, validées avec vous, pour savoir à chaque moment où en est le projet."
        />
        <div className="mt-12">
          <StepCards steps={processSteps} />
        </div>
      </Section>

      <Section labelledBy="service-audience-heading">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <h2 id="service-audience-heading" className="apso-h2">
            À qui ça s’adresse
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((audience) => (
              <article key={audience.title} className="apso-card p-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {audience.title}
                </h3>
                <p className="mt-2 leading-7 text-base-content/65">
                  {audience.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {relatedCaseStudies.length > 0 && (
        <Section labelledBy="service-projects-heading">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 id="service-projects-heading" className="apso-h2 max-w-2xl">
              {relatedCaseStudies.length > 1
                ? 'Des projets menés avec cette approche'
                : 'Un projet mené avec cette approche'}
            </h2>
            <Link
              href="/realisations"
              className="interactive text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
            >
              Toutes les réalisations →
            </Link>
          </div>
          <div className="mt-12">
            <ProjectGrid caseStudies={relatedCaseStudies} />
          </div>
        </Section>
      )}

      <RelatedServiceLinks servicePath={path} />
      <ServiceResources servicePath={path} />

      <FaqSection
        items={faqItems}
        title="Questions avant de démarrer"
        id="service-faq-heading"
      />

      <ContactBand
        title="Parlons du problème à résoudre."
        text="Quelques lignes sur le contexte, les personnes concernées et le résultat attendu suffisent pour démarrer une première lecture. Réponse sous 24 h ouvrées, sans engagement."
      />
    </main>
  )
}
