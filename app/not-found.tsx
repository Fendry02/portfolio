import type { Metadata } from 'next'

import { ButtonGroup, ButtonLink, container } from './components/apso'
import { buildPageMetadata } from './lib/seo'

const notFoundMetadata = buildPageMetadata({
  title: 'Page introuvable',
  description:
    'La page demandée est introuvable. Retrouvez les services et réalisations de Benoit Bruynbroeck, développeur web freelance à Lyon.',
  path: '/404',
  index: false,
})

// A missing page has no canonical URL: point it nowhere rather than at /404.
export const metadata: Metadata = {
  ...notFoundMetadata,
  alternates: { canonical: null },
  openGraph: { ...notFoundMetadata.openGraph, url: undefined },
}

export default function NotFound() {
  return (
    <main className="text-base-content">
      <section
        aria-labelledby="not-found-heading"
        className="apso-hero -mt-[4.5rem] flex min-h-[80vh] items-center pb-20 pt-36 lg:pb-28 lg:pt-44"
      >
        <span className="apso-hero-lamp" aria-hidden="true" />
        <div className={`${container} flex flex-col items-center text-center`}>
          <h1 id="not-found-heading" className="apso-h1 max-w-3xl">
            Cette page n’existe pas ou plus.
          </h1>
          <ButtonGroup className="mt-9">
            <ButtonLink href="/" icon="right">
              Retour à l’accueil
            </ButtonLink>
            <ButtonLink href="/#offres" variant="ghost" icon={false}>
              Voir les services
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost" icon={false}>
              Me contacter
            </ButtonLink>
          </ButtonGroup>
        </div>
      </section>
    </main>
  )
}
