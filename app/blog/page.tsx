import Link from 'next/link'

import {
  ContactBand,
  PageHero,
  Section,
  SectionHeader,
} from '@/app/components/apso'
import JsonLd from '@/app/components/json-ld'
import { getBlogPosts } from '@/app/lib/blog'
import {
  absoluteUrl,
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createJsonLdGraph,
  siteConfig,
} from '@/app/lib/seo'

const pagePath = '/blog'
const pageTitle = 'Guides n8n et création de site web'
const pageDescription =
  'Guides concrets sur l’automatisation n8n et la création de site web\u00a0: des méthodes pour clarifier un processus, une offre et les prochaines actions.'

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
})

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'long',
  }).format(new Date(`${date}T12:00:00.000Z`))
}

export default async function BlogIndexPage() {
  const posts = await getBlogPosts()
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
      name: 'Guides sur l’automatisation et la création de site web',
      itemListElement: posts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
      })),
    },
    createBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: 'Guides', path: pagePath },
    ]),
  ])

  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <PageHero
        headingId="blog-heading"
        breadcrumbs={[{ name: 'Accueil', href: '/' }, { name: 'Guides' }]}
        title="Guides n8n et création de site web."
        intro={
          <>
            Des méthodes concrètes pour décider plus simplement&nbsp;: rendre un
            processus plus fiable, clarifier une présence en ligne et savoir où
            l’automatisation peut réellement aider.
          </>
        }
      />

      <Section labelledBy="blog-posts-heading" className="pt-4 lg:pt-8">
        <SectionHeader id="blog-posts-heading" title="Les derniers guides" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="apso-card apso-link-card flex flex-col p-7 sm:p-8"
            >
              <p className="text-sm font-medium text-[color:var(--brand-blue-strong)]">
                {post.cluster === 'automation'
                  ? 'n8n et automatisation'
                  : 'Création de site web'}
              </p>
              <h3 className="apso-h3 mt-4 text-2xl sm:text-[1.75rem]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="apso-stretched interactive focus-visible:outline-none"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="mt-4 text-base leading-7 text-base-content/65">
                {post.description}
              </p>
              <div className="mt-auto pt-7">
                <div className="flex items-center justify-between gap-4 border-t border-[color:var(--surface-line)] pt-5">
                  <time
                    dateTime={post.datePublished}
                    className="text-sm text-base-content/55"
                  >
                    {formatDate(post.datePublished)}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    aria-label={`Lire le guide\u00a0: ${post.title}`}
                    className="interactive relative z-10 shrink-0 text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
                  >
                    Lire le guide →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <ContactBand />
    </main>
  )
}
