import CaseStudyImage from '@/app/components/case-study-image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import JsonLd from '@/app/components/json-ld'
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

const sectionTitle =
  'font-display text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em]'
const bodyText = 'max-w-[68ch] text-base leading-7 text-base-content/65'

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

  return (
    <main className="bg-base-100 text-base-content">
      <JsonLd data={pageJsonLd} />

      <section className="qclay-hero pb-16 pt-16 lg:pb-24 lg:pt-24">
        <div className="mx-auto grid max-w-6xl px-6 lg:px-10 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <h1 className="text-[clamp(2.4rem,4.4vw,4rem)] font-semibold leading-[1] tracking-[-0.035em]">
              {caseStudy.client},{' '}
              {/* Lowercase the first letter only: product names keep their case. */}
              {caseStudy.sector.charAt(0).toLocaleLowerCase('fr') +
                caseStudy.sector.slice(1)}
            </h1>
            <p className="mt-4 text-base font-medium text-[color:var(--brand-blue-strong)]">
              {caseStudy.city}
            </p>
            <p className={`mt-7 ${bodyText} md:text-lg md:leading-8`}>
              {caseStudy.scope}
            </p>
          </div>
          <figure className="relative aspect-[16/10] overflow-hidden rounded-xl bg-base-200">
            <CaseStudyImage
              caseStudy={caseStudy}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </figure>
        </div>
      </section>

      <section
        aria-labelledby="case-study-heading"
        className="qclay-section qclay-scroll-reveal cv-auto py-20 lg:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12 lg:px-10">
          <h2 id="case-study-heading" className={sectionTitle}>
            Le projet en bref
          </h2>
          <dl className="border-t border-base-300">
            {[
              ['Le blocage', caseStudy.challenge],
              ['La réponse', caseStudy.solution],
              ['Ce que cela change', caseStudy.impact],
            ].map(([label, text]) => (
              <div
                key={label}
                className="grid gap-2 border-b border-base-300 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
              >
                <dt className="text-sm font-semibold text-base-content">
                  {label}
                </dt>
                <dd className={`${bodyText} md:text-lg md:leading-8`}>
                  {text}
                </dd>
              </div>
            ))}
            <div className="grid gap-3 border-b border-base-300 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <dt className="text-sm font-semibold text-base-content">
                Le socle
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {caseStudy.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-base-200/70 px-3 py-1.5 text-sm font-medium text-base-content/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          {caseStudy.testimonial ? (
            <figure className="lg:col-start-2">
              <blockquote className="font-display text-[clamp(1.375rem,2.2vw,1.75rem)] font-medium leading-snug tracking-[-0.015em] text-base-content">
                «&nbsp;{caseStudy.testimonial.quote}&nbsp;»
              </blockquote>
              <figcaption className="mt-4 text-sm font-medium text-base-content/65">
                {caseStudy.testimonial.name}
              </figcaption>
            </figure>
          ) : null}
          <div className="flex flex-wrap gap-x-6 gap-y-3 lg:col-start-2">
            <a
              href={caseStudy.href}
              target="_blank"
              rel="noreferrer"
              className="interactive text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
            >
              Voir le site en ligne ↗
            </a>
            {caseStudy.productPage ? (
              <Link
                href={caseStudy.productPage}
                className="interactive text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                Découvrir la page {caseStudy.title} →
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="qclay-section qclay-scroll-reveal cv-auto px-6 py-20 text-center lg:px-10 lg:py-24">
        <div className="qclay-reveal-stack mx-auto max-w-2xl">
          <h2 className={sectionTitle}>Un besoin comparable&nbsp;?</h2>
          <p className={`mx-auto mt-5 ${bodyText}`}>
            Découvrez l’accompagnement qui correspond à ce type de projet, ou
            partagez directement le contexte du vôtre.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Link
              href={caseStudy.relatedService}
              className="interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-medium text-white hover:bg-[color:var(--brand-blue-strong)]"
            >
              Découvrir le service associé
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/realisations"
              className="interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-base-content/70 hover:bg-base-200 hover:text-base-content"
            >
              Voir les autres réalisations
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
