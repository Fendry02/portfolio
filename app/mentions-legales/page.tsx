import Link from 'next/link'

import { Breadcrumbs } from '@/app/components/apso'
import { buildPageMetadata, siteConfig } from '@/app/lib/seo'

const pageTitle = 'Mentions légales'
const pageDescription =
  'Mentions légales du site de Benoit Bruynbroeck\u00a0: éditeur, hébergeur et informations légales.'
const pagePath = '/mentions-legales'

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  index: false,
})

const heading = 'apso-h3 text-2xl md:text-[1.625rem]'
const body = 'text-base leading-7 text-base-content/70'
const section =
  'grid gap-3 border-t border-[color:var(--surface-line)] py-8 md:grid-cols-[13rem_1fr] md:gap-10 md:py-10'
const term = 'font-medium text-base-content'
const legalAddress = `${siteConfig.legal.address.street}, ${siteConfig.legal.address.postalCode} ${siteConfig.legal.address.city}, ${siteConfig.legal.address.country}`

export default function MentionsLegalesPage() {
  return (
    <main className="text-base-content">
      <div className="mx-auto max-w-4xl px-6 pb-20 pt-10 lg:px-10 lg:pb-28 lg:pt-14">
        <Breadcrumbs
          items={[{ name: 'Accueil', href: '/' }, { name: pageTitle }]}
        />
        <p className="mt-12 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-blue-strong)]">
          Informations légales
        </p>
        <h1 className="apso-h1 mt-4 text-[clamp(2.4rem,5vw,3.75rem)]">
          Mentions légales
        </h1>
        <p className="mt-5 text-sm text-base-content/60">
          Dernière mise à jour&nbsp;: juillet 2026
        </p>

        <div className="apso-card mt-12 px-6 sm:px-10 [&>section:first-child]:border-t-0">
          <section className={section}>
            <h2 className={heading}>Éditeur du site</h2>
            <p className={body}>
              <span className={term}>{siteConfig.legal.name}</span>
              <br />
              Statut&nbsp;: {siteConfig.legal.status}
              <br />
              Adresse&nbsp;: {legalAddress}
              <br />
              E-mail&nbsp;:{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                {siteConfig.email}
              </a>
              <br />
              Téléphone&nbsp;:{' '}
              <a
                href={siteConfig.phone.href}
                className="font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                {siteConfig.phone.display}
              </a>
              <br />
              SIREN&nbsp;: {siteConfig.legal.siren}
              <br />
              SIRET&nbsp;: {siteConfig.legal.siret}
              <br />
              TVA&nbsp;: {siteConfig.legal.vatStatement}
            </p>
          </section>

          <section className={section}>
            <h2 className={heading}>Directeur de la publication</h2>
            <p className={body}>{siteConfig.name}</p>
          </section>

          <section className={section}>
            <h2 className={heading}>Hébergeur</h2>
            <p className={body}>
              <span className={term}>Vercel Inc.</span>
              <br />
              340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis
              <br />
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                vercel.com
              </a>
            </p>
          </section>

          <section className={section}>
            <h2 className={heading}>Propriété intellectuelle</h2>
            <p className={body}>
              L’ensemble des contenus présents sur ce site (textes, images, mise
              en page, code) est protégé par le droit d’auteur. Toute
              reproduction ou réutilisation sans autorisation préalable est
              interdite. Les marques, logos et captures de sites clients restent
              la propriété de leurs titulaires respectifs et sont utilisés à
              titre d’illustration avec leur accord.
            </p>
          </section>

          <section className={section}>
            <h2 className={heading}>Données personnelles</h2>
            <p className={body}>
              Le formulaire de contact collecte des données personnelles
              traitées uniquement pour répondre à votre demande. Le détail des
              traitements, de leur durée de conservation et de vos droits figure
              dans la{' '}
              <Link
                href="/confidentialite"
                className="font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                politique de confidentialité
              </Link>
              .
            </p>
          </section>

          <section className={section}>
            <h2 className={heading}>Droit applicable</h2>
            <p className={body}>
              Le présent site et ses mentions légales sont régis par le droit
              français. En cas de litige, et à défaut de résolution amiable, les
              tribunaux français seront seuls compétents.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
