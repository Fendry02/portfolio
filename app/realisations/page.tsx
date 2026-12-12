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
        intro="Chaque étude de cas part d’un problème réel et montre le contexte, le blocage et la réponse apportée, sans en faire une recette universelle."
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
                <p className="text-sm font-medium text-[color:var(--brand-blue-strong)]">
                  {caseStudy.sector} · {caseStudy.city}
                </p>
                <h2 className="apso-h3 mt-2 text-[1.75rem]">
                  <Link
                    href={`/realisations/${caseStudy.slug}`}
                    className="apso-stretched interactive focus-visible:outline-none"
                  >
                    {caseStudy.client}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-7 text-base-content/65">
                  {caseStudy.challenge}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {caseStudy.stack.map((item) => (
                    <li
                      key={item}
                      className="apso-chip px-3 py-1.5 text-sm text-base-content/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className="mt-auto pt-6 text-sm font-medium text-[color:var(--brand-blue-strong)]"
                >
                  Lire l’étude de cas →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactBand
        title={'Un projet à clarifier ou à construire ?'}
        text="Décrivez le point qui bloque aujourd’hui. Nous verrons ensemble si un site, une application ou une automatisation peut vraiment le faire avancer."
      />
    </main>
  )
}
