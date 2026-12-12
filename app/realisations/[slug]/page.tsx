import Image from 'next/image'
import { notFound } from 'next/navigation'

import {
  ButtonGroup,
  ButtonLink,
  ContactBand,
  Section,
  SectionHeader,
  PageHero,
} from '@/app/components/apso'
import JsonLd from '@/app/components/json-ld'
import ProjectGrid from '@/app/components/project-grid'
import { caseStudies, getCaseStudyBySlug } from '@/app/lib/case-studies'
import {
  absoluteUrl,
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createJsonLdGraph,
  siteConfig,
} from '@/app/lib/seo'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const caseStudy = getCaseStudyBySlug(slug)

  if (!caseStudy) {
    return {}
  }

  return buildPageMetadata({
    title: `${caseStudy.client} — ${caseStudy.sector}`,
    description: caseStudy.metaDescription,
    path: `/realisations/${caseStudy.slug}`,
    image: {
      url: `/realisations/${caseStudy.slug}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: caseStudy.imageAlt,
    },
  })
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const caseStudy = getCaseStudyBySlug(slug)

  if (!caseStudy) {
    notFound()
  }

  const pagePath = `/realisations/${caseStudy.slug}`
  const pageUrl = absoluteUrl(pagePath)
  const imageId = `${pageUrl}#image`
  const pageJsonLd = createJsonLdGraph([
    {
      '@type': 'Article',
      '@id': `${pageUrl}#article`,
      mainEntityOfPage: pageUrl,
      headline: `${caseStudy.client} — ${caseStudy.sector}`,
      description: caseStudy.challenge,
      datePublished: caseStudy.publishedAt,
      dateModified: caseStudy.publishedAt,
      image: { '@id': imageId },
      author: { '@id': absoluteUrl('/#person') },
      publisher: { '@id': absoluteUrl('/#person') },
      inLanguage: siteConfig.language,
    },
    {
      '@type': 'ImageObject',
      '@id': imageId,
      contentUrl: absoluteUrl(caseStudy.image),
      caption: caseStudy.imageAlt,
    },
    createBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: 'Réalisations', path: '/realisations' },
      { name: caseStudy.client, path: pagePath },
    ]),
  ])

  // The two projects that follow this one, wrapping around the list.
  const index = caseStudies.findIndex(({ slug: s }) => s === caseStudy.slug)
  const otherProjects = [1, 2].map(
    (offset) => caseStudies[(index + offset) % caseStudies.length],
  )

  const portrait = caseStudy.portraitImage

  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <PageHero
        breadcrumbs={[
          { name: 'Accueil', href: '/' },
          { name: 'Réalisations', href: '/realisations' },
          { name: caseStudy.client },
        ]}
        title={
          <>
            {caseStudy.client},{' '}
            {/* Lowercase the first letter only: product names keep their case. */}
            {caseStudy.sector.charAt(0).toLocaleLowerCase('fr') +
              caseStudy.sector.slice(1)}
          </>
        }
        intro={
          <>
            <span className="block text-base font-medium text-[color:var(--brand-blue-strong)]">
              {caseStudy.city}
            </span>
            <span className="mt-3 block">{caseStudy.scope}</span>
          </>
        }
        actions={
          <ButtonGroup>
            <ButtonLink href={caseStudy.href} external>
              Voir le site en ligne
            </ButtonLink>
            {caseStudy.productPage ? (
              <ButtonLink
                href={caseStudy.productPage}
                variant="ghost"
                icon="right"
              >
                Découvrir la page {caseStudy.title}
              </ButtonLink>
            ) : null}
          </ButtonGroup>
        }
      >
        <figure className="apso-card p-2 sm:p-3">
          <div
            className={`apso-shot ${
              portrait
                ? 'flex aspect-[4/5] items-center justify-center p-6 sm:aspect-[16/9]'
                : 'aspect-[16/10]'
            }`}
          >
            {portrait ? (
              <Image
                src={caseStudy.image}
                alt={caseStudy.imageAlt}
                width={portrait.width}
                height={portrait.height}
                priority
                sizes="(min-width: 640px) 300px, 55vw"
                className="h-full w-auto rounded-[1.1rem] shadow-[0_18px_40px_rgba(15,23,42,0.18)] ring-1 ring-black/5"
              />
            ) : (
              <Image
                src={caseStudy.image}
                alt={caseStudy.imageAlt}
                fill
                priority
                sizes="(min-width: 1152px) 1048px, calc(100vw - 4.5rem)"
                className="object-cover object-top"
              />
            )}
          </div>
        </figure>
      </PageHero>

      <Section labelledBy="case-study-heading">
        <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="case-study-heading" className="apso-h2">
              Le projet en bref
            </h2>
          </div>
          <dl className="grid gap-4">
            {[
              ['Le blocage', caseStudy.challenge],
              ['La réponse', caseStudy.solution],
              ['Ce que cela change', caseStudy.impact],
            ].map(([label, text]) => (
              <div key={label} className="apso-card p-6 sm:p-8">
                <dt className="text-sm font-medium text-[color:var(--brand-blue-strong)]">
                  {label}
                </dt>
                <dd className="apso-lead mt-3 max-w-[60ch] text-base-content/80 md:text-lg md:leading-8">
                  {text}
                </dd>
              </div>
            ))}
            <div className="apso-card p-6 sm:p-8">
              <dt className="text-sm font-medium text-[color:var(--brand-blue-strong)]">
                Le socle
              </dt>
              <dd className="mt-4">
                <ul className="flex flex-wrap gap-2">
                  {caseStudy.stack.map((item) => (
                    <li
                      key={item}
                      className="apso-chip px-3 py-1.5 text-sm text-base-content/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          {caseStudy.testimonial ? (
            <figure className="apso-card p-7 sm:p-10 lg:col-start-2">
              <blockquote className="apso-h3 text-[clamp(1.375rem,2.2vw,1.75rem)] leading-snug text-base-content/90">
                «&nbsp;{caseStudy.testimonial.quote}&nbsp;»
              </blockquote>
              <figcaption className="mt-6 border-t border-[color:var(--surface-line)] pt-5 text-sm font-medium text-base-content/65">
                {caseStudy.testimonial.name}
              </figcaption>
            </figure>
          ) : null}
        </div>
      </Section>

      <Section labelledBy="related-service-heading">
        <div className="apso-card px-6 py-12 text-center sm:px-12 lg:py-16">
          <SectionHeader
            id="related-service-heading"
            title={'Un besoin comparable\u00a0?'}
            lead="Découvrez l’accompagnement qui correspond à ce type de projet, ou partagez directement le contexte du vôtre."
            align="center"
          />
          <ButtonGroup className="mt-9">
            <ButtonLink href={caseStudy.relatedService} icon="right">
              Découvrir le service associé
            </ButtonLink>
            <ButtonLink href="/realisations" variant="ghost" icon={false}>
              Voir les autres réalisations
            </ButtonLink>
          </ButtonGroup>
        </div>
      </Section>

      <Section labelledBy="other-projects-heading" className="pt-0!">
        <h2 id="other-projects-heading" className="apso-h2 max-w-2xl">
          D’autres projets
        </h2>
        <div className="mt-12">
          <ProjectGrid caseStudies={otherProjects} />
        </div>
      </Section>

      <ContactBand />
    </main>
  )
}
