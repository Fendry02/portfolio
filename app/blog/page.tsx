import Link from 'next/link'

import { ContactBand, PageHero, Section } from '@/app/components/apso'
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
      />

      {/* Cards sit directly under the h1, so their titles are h2. */}
      <Section className="pt-0! lg:pt-0!">
        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className={`apso-card apso-link-card flex flex-col p-7 sm:p-8 ${
                index === posts.length - 1 && posts.length % 2 === 1
                  ? 'md:col-span-2'
                  : ''
              }`}
            >
              <h2 className="apso-card-title">
                <Link
                  href={`/blog/${post.slug}`}
                  className="apso-stretched focus-visible:outline-none"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-4 text-base leading-7 text-base-content/65">
                {post.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <ContactBand />
    </main>
  )
}
