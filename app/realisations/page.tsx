import Image from 'next/image'
import Link from 'next/link'

import { ContactBand, PageHero, container } from '@/app/components/apso'
import JsonLd from '@/app/components/json-ld'
import { caseStudies } from '@/app/lib/case-studies'
import {
  absoluteUrl,
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createJsonLdGraph,
  siteConfig,
} from '@/app/lib/seo'

const pagePath = '/realisations'
const pageTitle = 'Réalisations web et applications'
const pageDescription =
  'Études de cas de Benoit Bruynbroeck : sites web, applications et expériences numériques conçus pour clarifier une offre et aider une activité à avancer.'

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
})

const pageJsonLd = createJsonLdGraph([
  {
    '@type': 'CollectionPage',
    '@id': `${absoluteUrl(pagePath)}#collection-page`,
    url: absoluteUrl(pagePath),
    name: pageTitle,
    description: pageDescription,
    inLanguage: siteConfig.language,
  },
  {
    '@type': 'ItemList',
    name: 'Études de cas',
    itemListElement: caseStudies.map((caseStudy, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: caseStudy.title,
      url: absoluteUrl(`/realisations/${caseStudy.slug}`),
    })),
  },
  createBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Réalisations', path: pagePath },
  ]),
])

export default function CaseStudiesPage() {
  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <PageHero
        breadcrumbs={[{ name: 'Accueil', href: '/' }, { name: 'Réalisations' }]}
        title="Des réalisations concrètes."
      />

      {/* Not ProjectGrid: each card keeps its challenge text and links to the
          case study itself (ProjectGrid sends QuoiPorter to its product page).
          Cards sit directly under the h1, so their titles are h2. */}
      <section aria-label="Études de cas" className="pb-20 lg:pb-28">
        <div className={`${container} grid gap-4 md:grid-cols-2`}>
          {caseStudies.map((caseStudy) => (
            <article
              key={caseStudy.slug}
              className="apso-card apso-project apso-link-card flex flex-col p-3"
            >
              <div className="apso-shot aspect-[16/10]">
                <Image
                  src={caseStudy.image}
                  alt={caseStudy.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className={
                    'portraitImage' in caseStudy
                      ? 'object-contain py-4'
                      : 'object-cover object-top'
                  }
                />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
                <h2 className="apso-card-title">
                  <Link
                    href={`/realisations/${caseStudy.slug}`}
                    className="apso-stretched focus-visible:outline-none"
                  >
                    {caseStudy.client}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-7 text-base-content/65">
                  {caseStudy.challenge}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactBand title={'Un projet à clarifier ou à construire ?'} />
    </main>
  )
}
