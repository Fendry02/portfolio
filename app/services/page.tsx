import Link from 'next/link'
import {
  ArrowUpRightIcon,
  DeviceMobileIcon,
  GlobeHemisphereWestIcon,
  GraduationCapIcon,
  MagnifyingGlassIcon,
  SparkleIcon,
} from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'

import {
  ButtonLink,
  ContactBand,
  PageHero,
  Section,
  SectionHeader,
} from '@/app/components/apso'
import JsonLd from '@/app/components/json-ld'
import {
  absoluteUrl,
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createJsonLdGraph,
  serviceOffers,
  serviceRoutes,
  siteConfig,
} from '@/app/lib/seo'

const pageTitle = 'Services web et automatisation à Lyon'
const pageDescription =
  'Développeur freelance à Lyon : création de site web, application métier sur mesure, automatisation n8n et formation IA. Choisissez selon votre besoin.'

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: '/services',
})

const situations: Record<string, string> = {
  [serviceRoutes.websiteCreationLyon]:
    'Votre activité manque de visibilité ou votre site explique mal ce que vous proposez. Vous voulez présenter vos services et faciliter la prise de contact.',
  [serviceRoutes.customAppLyon]:
    'Vos fichiers et logiciels ne suffisent plus pour suivre votre activité. Vous avez besoin d’un espace de travail adapté à vos utilisateurs et à vos règles métier.',
  [serviceRoutes.automationN8nLyon]:
    'Votre équipe recopie des informations entre plusieurs outils, relance manuellement les demandes ou prépare toujours les mêmes rapports.',
  [serviceRoutes.aiTrainingLyon]:
    'Votre équipe veut utiliser l’IA dans son travail. Vous cherchez des ateliers pratiques, des cas d’usage adaptés et une méthode pour vérifier les résultats.',
  [serviceRoutes.itAuditLyon]:
    'Vos logiciels se sont accumulés et personne ne sait plus quelle tâche automatiser en premier. Vous voulez un diagnostic avant d’investir.',
}

const serviceIcons: Record<string, Icon> = {
  [serviceRoutes.automationN8nLyon]: SparkleIcon,
  [serviceRoutes.websiteCreationLyon]: GlobeHemisphereWestIcon,
  [serviceRoutes.customAppLyon]: DeviceMobileIcon,
  [serviceRoutes.aiTrainingLyon]: GraduationCapIcon,
  [serviceRoutes.itAuditLyon]: MagnifyingGlassIcon,
}

const pageJsonLd = createJsonLdGraph([
  {
    '@type': 'CollectionPage',
    '@id': `${absoluteUrl('/services')}#collection-page`,
    url: absoluteUrl('/services'),
    name: pageTitle,
    description: pageDescription,
    inLanguage: siteConfig.language,
    isPartOf: { '@id': absoluteUrl('/#website') },
  },
  {
    '@type': 'ItemList',
    name: pageTitle,
    itemListElement: serviceOffers.map((offer, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: offer.name,
      url: absoluteUrl(offer.url),
    })),
  },
  createBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
  ]),
])

export default function ServicesPage() {
  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <PageHero
        breadcrumbs={[{ name: 'Accueil', href: '/' }, { name: 'Services' }]}
        title="Services web et automatisation à Lyon."
        intro="Je suis Benoit Bruynbroeck, développeur web freelance à Lyon. J’accompagne les PME, artisans et indépendants pour créer leur présence en ligne, développer un outil métier ou connecter leurs logiciels. Voici les cinq façons de travailler ensemble."
      />

      <Section labelledBy="services-problem-heading" className="pt-4! lg:pt-8!">
        <SectionHeader
          id="services-problem-heading"
          title={<>Quel problème voulez-vous résoudre&nbsp;?</>}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {serviceOffers.map((offer, index) => {
            const ServiceIcon = serviceIcons[offer.url] ?? SparkleIcon
            const isLastOdd =
              index === serviceOffers.length - 1 &&
              serviceOffers.length % 2 === 1
            return (
              <article
                key={offer.url}
                className={`apso-card apso-link-card flex flex-col p-7 sm:p-8 ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <span className="grid size-11 place-items-center rounded-xl bg-[color:var(--brand-blue)] text-white">
                  <ServiceIcon aria-hidden="true" size={22} />
                </span>
                <h3 className="apso-h3 mt-6 text-2xl">
                  <Link
                    href={offer.url}
                    className="apso-stretched interactive focus-visible:outline-none"
                  >
                    {offer.name}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-7 text-base-content/70">
                  {situations[offer.url]}
                </p>
                <p className="mt-3 text-base leading-7 text-base-content/55">
                  {offer.description}
                </p>
                <Link
                  href={offer.url}
                  className="interactive relative z-10 mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
                >
                  {offer.name} à Lyon
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    size={14}
                    weight="bold"
                  />
                </Link>
              </article>
            )
          })}
        </div>
      </Section>

      <Section className="pt-0!">
        <div className="grid gap-4 lg:grid-cols-2">
          <section
            aria-labelledby="services-combined-heading"
            className="apso-card flex flex-col p-7 sm:p-10"
          >
            <h2
              id="services-combined-heading"
              className="apso-h2 text-[clamp(1.75rem,3vw,2.375rem)]"
            >
              Un projet qui touche plusieurs services&nbsp;?
            </h2>
            <p className="mt-5 text-base leading-7 text-base-content/70">
              Un site peut alimenter votre CRM, une application peut déclencher
              un workflow n8n et une formation peut préparer l’adoption de ces
              outils. On commence par votre priorité, puis on délimite une
              première étape réalisable. Je travaille depuis Lyon, avec des
              échanges à distance selon le projet.
            </p>
            <div className="mt-auto pt-8">
              <ButtonLink href="/#contact">Discuter de mon projet</ButtonLink>
            </div>
          </section>
          <section
            aria-labelledby="services-decision-heading"
            className="apso-card flex flex-col p-7 sm:p-10"
          >
            <h2
              id="services-decision-heading"
              className="apso-h2 text-[clamp(1.75rem,3vw,2.375rem)]"
            >
              Préparer votre décision
            </h2>
            <p className="mt-5 text-base leading-7 text-base-content/70">
              Les réalisations montrent les projets livrés. Les guides
              détaillent les questions à poser avant de choisir une solution ou
              de demander un devis.
            </p>
            <div className="mt-auto grid gap-3 pt-8 text-sm font-medium text-[color:var(--brand-blue-strong)]">
              <Link
                href="/realisations"
                className="interactive w-fit hover:underline"
              >
                Voir les réalisations web et applications →
              </Link>
              <Link href="/blog" className="interactive w-fit hover:underline">
                Lire les guides web et n8n →
              </Link>
            </div>
          </section>
        </div>
      </Section>

      <ContactBand />
    </main>
  )
}
