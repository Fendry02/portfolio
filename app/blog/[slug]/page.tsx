import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumbs, ButtonLink, ContactBand } from '@/app/components/apso'
import JsonLd from '@/app/components/json-ld'
import { getBlogPost, getBlogPosts } from '@/app/lib/blog'
import {
  absoluteUrl,
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createJsonLdGraph,
  serviceOffers,
  siteConfig,
} from '@/app/lib/seo'

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await getBlogPosts()

  return posts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return {}
  }

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: {
      url: `/blog/${post.slug}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: post.title,
    },
    article: {
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
    },
  })
}

/* Article body on the dark surface: typography's inverted palette, retuned to
   the theme tokens (blue links and bullets, card-coloured code blocks). */
const proseClasses = [
  'prose prose-lg prose-code:[overflow-wrap:anywhere] prose-invert mx-auto max-w-3xl',
  // Headings in the display face, like every other title on the site.
  'prose-headings:font-[family-name:var(--font-display)] prose-headings:font-normal prose-headings:tracking-[-0.03em]',
  '[--tw-prose-invert-body:color-mix(in_oklch,var(--color-base-content)_76%,transparent)]',
  '[--tw-prose-invert-headings:var(--color-base-content)]',
  '[--tw-prose-invert-lead:color-mix(in_oklch,var(--color-base-content)_80%,transparent)]',
  '[--tw-prose-invert-links:var(--brand-blue-strong)]',
  '[--tw-prose-invert-bold:var(--color-base-content)]',
  '[--tw-prose-invert-counters:color-mix(in_oklch,var(--color-base-content)_55%,transparent)]',
  '[--tw-prose-invert-bullets:var(--brand-blue-strong)]',
  '[--tw-prose-invert-hr:var(--surface-line)]',
  '[--tw-prose-invert-quotes:var(--color-base-content)]',
  '[--tw-prose-invert-quote-borders:var(--brand-blue)]',
  '[--tw-prose-invert-captions:color-mix(in_oklch,var(--color-base-content)_55%,transparent)]',
  '[--tw-prose-invert-code:var(--color-base-content)]',
  '[--tw-prose-invert-pre-code:color-mix(in_oklch,var(--color-base-content)_85%,transparent)]',
  '[--tw-prose-invert-pre-bg:var(--surface-card)]',
  '[--tw-prose-invert-th-borders:var(--surface-line)]',
  '[--tw-prose-invert-td-borders:var(--surface-line)]',
  'prose-headings:font-display prose-headings:font-normal prose-headings:tracking-[-0.03em]',
  'prose-h2:mt-16 prose-h2:text-[clamp(1.75rem,3vw,2.25rem)] prose-h2:leading-[1.15]',
  'prose-h3:text-2xl',
  'prose-p:leading-8',
  'prose-a:font-medium prose-a:underline-offset-4 prose-a:no-underline prose-a:hover:underline',
  'prose-strong:font-semibold',
  'prose-code:rounded-md prose-code:bg-[color:var(--surface-raised)] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:before:content-none prose-code:after:content-none',
  'prose-pre:rounded-xl prose-pre:border prose-pre:border-[color:var(--surface-line)]',
  '[&_pre_code]:bg-transparent [&_pre_code]:p-0',
  'prose-blockquote:font-normal prose-blockquote:not-italic',
  'prose-th:text-base-content',
].join(' ')

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'long',
  }).format(new Date(`${date}T12:00:00.000Z`))
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const { default: Post } = await import(`@/content/blog/${post.slug}.mdx`)
  const pagePath = `/blog/${post.slug}`
  const pageUrl = absoluteUrl(pagePath)
  const pageJsonLd = createJsonLdGraph([
    {
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#blog-posting`,
      mainEntityOfPage: pageUrl,
      headline: post.title,
      description: post.description,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      author: { '@id': absoluteUrl('/#person') },
      publisher: { '@id': absoluteUrl('/#person') },
      inLanguage: siteConfig.language,
    },
    createBreadcrumbJsonLd([
      { name: 'Accueil', path: '/' },
      { name: 'Guides', path: '/blog' },
      { name: post.title, path: pagePath },
    ]),
  ])

  const serviceName = serviceOffers.find(
    (offer) => offer.url === post.servicePath,
  )?.name
  const clusterLabel =
    post.cluster === 'automation'
      ? 'n8n et automatisation'
      : 'Création de site web'

  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <article aria-labelledby="post-heading">
        <header className="apso-hero -mt-[4.5rem] px-6 pb-12 pt-36 lg:px-10 lg:pb-16 lg:pt-44">
          <span className="apso-hero-lamp" aria-hidden="true" />
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs
              items={[
                { name: 'Accueil', href: '/' },
                { name: 'Guides', href: '/blog' },
                { name: post.title },
              ]}
            />
            <h1
              id="post-heading"
              className="apso-h1 mt-8 text-[clamp(2.3rem,5vw,3.75rem)]"
            >
              {post.title}
            </h1>
            <p className="apso-lead mt-6 md:text-lg md:leading-8">
              {post.description}
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[color:var(--surface-line)] pt-5 text-sm text-base-content/60">
              <span className="font-medium text-[color:var(--brand-blue-strong)]">
                {clusterLabel}
              </span>
              <span aria-hidden="true" className="text-base-content/30">
                ·
              </span>
              <span>
                Publié le{' '}
                <time dateTime={post.datePublished}>
                  {formatDate(post.datePublished)}
                </time>
              </span>
              {post.dateModified !== post.datePublished && (
                <>
                  <span aria-hidden="true" className="text-base-content/30">
                    ·
                  </span>
                  <span>
                    Mis à jour le{' '}
                    <time dateTime={post.dateModified}>
                      {formatDate(post.dateModified)}
                    </time>
                  </span>
                </>
              )}
            </p>
          </div>
        </header>

        <div className="px-6 lg:px-10">
          <div className={proseClasses}>
            <Post />
          </div>

          <aside
            aria-labelledby="post-related-heading"
            className="apso-card mx-auto mt-16 max-w-3xl p-8 sm:p-10"
          >
            <h2 id="post-related-heading" className="apso-h3 text-3xl">
              Aller plus loin sur ce sujet
            </h2>
            <p className="mt-4 text-base leading-7 text-base-content/65">
              Si ce sujet rejoint un problème concret dans votre activité, le
              meilleur point de départ est d’en examiner le contexte et les
              contraintes.
            </p>
            <ButtonLink href={post.servicePath} icon="right" className="mt-7">
              {serviceName} à Lyon
            </ButtonLink>
          </aside>

          <p className="mx-auto mt-10 max-w-3xl">
            <Link
              href="/blog"
              className="interactive text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
            >
              ← Tous les guides
            </Link>
          </p>
        </div>
      </article>

      <ContactBand />
    </main>
  )
}
