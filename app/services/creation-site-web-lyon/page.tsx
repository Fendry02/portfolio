import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'

import electreauCapture from '@/public/works/electreau-capture.webp'
import petitNidCapture from '@/public/works/petitnid-capture.webp'
import vikoCapture from '@/public/works/chezviko-capture.webp'
import {
  ButtonGroup,
  ButtonLink,
  CheckList,
  ContactBand,
  FaqSection,
  PageHero,
  Section,
  SectionHeader,
  StepCards,
} from '@/app/components/apso'
import JsonLd from '@/app/components/json-ld'
import {
  RelatedServiceLinks,
  ServiceResources,
} from '@/app/components/service-navigation'
import {
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createFaqPageJsonLd,
  createJsonLdGraph,
  createServiceJsonLd,
  createWebPageJsonLd,
  serviceRoutes,
} from '@/app/lib/seo'

const pagePath = serviceRoutes.websiteCreationLyon
const pageTitle = 'Création de site web à Lyon'
const pageDescription =
  'Création de site web à Lyon pour indépendants, artisans, cabinets et PME\u00a0: stratégie, design, développement Next.js, SEO local et mise en ligne.'

const faqItems = [
  {
    question:
      'Combien de temps faut-il pour créer un site web professionnel\u00a0?',
    answer:
      'Pour un site vitrine clair avec quelques pages, le délai dépend surtout de la préparation des contenus et des validations. Je travaille généralement par étapes courtes\u00a0: cadrage, structure, design, développement, mise en ligne et ajustements.',
  },
  {
    question:
      'Est-ce qu’un site sur mesure est utile pour une petite activité\u00a0?',
    answer:
      'Oui quand le site doit inspirer confiance, expliquer une offre et convertir des visiteurs en prises de contact. L’objectif n’est pas d’ajouter de la complexité, mais de construire une base rapide, lisible, durable et adaptée à l’activité.',
  },
  {
    question: 'Le référencement local est-il inclus\u00a0?',
    answer:
      'La base SEO est intégrée dès la conception\u00a0: structure de page, titres, contenus, performance, données structurées, sitemap et balises sociales. Pour le référencement local, le contenu doit aussi utiliser les mots et contextes que vos clients recherchent réellement.',
  },
  {
    question: 'Peut-on faire évoluer le site après la mise en ligne\u00a0?',
    answer:
      'Oui. Je privilégie une base technique qui peut évoluer\u00a0: ajout de pages services, cas clients, formulaire plus avancé, espace admin ou connexion à des outils métier.',
  },
] as const

const deliverables = [
  'Arborescence et messages clés',
  'Design responsive adapté à votre activité',
  'Développement Next.js rapide et maintenable',
  'Optimisation SEO technique et locale',
  'Formulaire de contact et tracking',
  'Mise en ligne, domaine et suivi post-lancement',
]

const processSteps = [
  {
    title: 'Clarifier l’objectif',
    text: 'On commence par le rôle réel du site\u00a0: générer des demandes, présenter une activité, rassurer avant un rendez-vous ou soutenir une offre déjà vendue ailleurs.',
  },
  {
    title: 'Structurer le contenu',
    text: 'Je transforme les informations importantes en pages lisibles\u00a0: offre, preuves, zone d’intervention, questions fréquentes, contact et éléments de confiance.',
  },
  {
    title: 'Construire une base fiable',
    text: 'Le site est développé avec une attention particulière à la performance, à l’accessibilité, au responsive et à la facilité d’évolution.',
  },
  {
    title: 'Publier et mesurer',
    text: 'La mise en ligne inclut les balises SEO, le sitemap, les données structurées et les outils de mesure pour suivre les contacts générés.',
  },
]

const examples = [
  {
    name: 'Chez Viko',
    type: 'Site vitrine pour restaurant',
    text: 'Un site public qui rend l’adresse plus crédible, facilite la découverte et donne rapidement les informations utiles.',
    image: vikoCapture,
    href: 'https://chezviko.fr',
  },
  {
    name: 'Electreau Lyon',
    type: 'Présence web locale',
    text: 'Un site pensé pour présenter une activité locale avec des informations claires et faciles à parcourir.',
    image: electreauCapture,
    href: 'https://electreau-lyon.fr/',
  },
  {
    name: 'Petit Nid',
    type: 'Produit web',
    text: 'Une expérience web plus orientée produit, avec une logique de confiance, de parcours et d’explication.',
    image: petitNidCapture,
    href: 'https://petitnid.app',
  },
]

const audiences = [
  {
    title: 'Cabinets, professions libérales et indépendants',
    text: 'Rassurer avant un premier rendez-vous, avec une offre claire, des preuves visibles et un contact simple.',
  },
  {
    title: 'Artisans et entreprises locales',
    text: 'Être trouvé sur votre zone d’intervention et déclencher des demandes de devis plus qualifiées.',
  },
  {
    title: 'Restaurants, lieux et activités de proximité',
    text: 'Donner envie dès les premières secondes et rendre les infos pratiques immédiates.',
  },
  {
    title: 'PME qui veulent clarifier une offre ou un service',
    text: 'Clarifier votre proposition pour appuyer la prospection et faciliter les premiers échanges commerciaux.',
  },
]

const caseStudyLinks = [
  {
    href: '/realisations/electreau-lyon',
    label: 'Étude de cas Electreau Lyon',
  },
  { href: '/realisations/chez-viko', label: 'Étude de cas Chez Viko' },
]

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
})

const pageJsonLd = createJsonLdGraph([
  createWebPageJsonLd({
    path: pagePath,
    name: pageTitle,
    description: pageDescription,
  }),
  createServiceJsonLd({
    path: pagePath,
    name: pageTitle,
    description: pageDescription,
  }),
  createFaqPageJsonLd([...faqItems]),
  createBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Création de site web à Lyon', path: pagePath },
  ]),
])

export default function WebsiteCreationLyonPage() {
  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <PageHero
        breadcrumbs={[
          { name: 'Accueil', href: '/' },
          { name: 'Services', href: '/services' },
          { name: pageTitle },
        ]}
        title="Création de site web à Lyon."
        intro="Je suis Benoit Bruynbroeck, développeur web freelance à Lyon. Je conçois des sites professionnels pour les indépendants, artisans, cabinets et PME qui veulent une présence en ligne claire, rapide et orientée prise de contact."
        actions={
          <ButtonGroup>
            <ButtonLink href="/#contact">Discuter de mon projet</ButtonLink>
            <ButtonLink href="/services" variant="ghost" icon="right">
              Voir les offres
            </ButtonLink>
          </ButtonGroup>
        }
        aside={
          <div className="grid gap-3 sm:grid-cols-2">
            {examples.map((example, index) => (
              <a
                key={example.name}
                href={example.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visiter le site ${example.name}`}
                className={`apso-card apso-project apso-link-card interactive group flex flex-col p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--brand-blue-strong)] ${
                  index === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="apso-shot aspect-[16/9]">
                  <Image
                    src={example.image}
                    alt={`${example.name} - exemple de projet web`}
                    fill
                    sizes={
                      index === 0
                        ? '(max-width: 1024px) 100vw, 560px'
                        : '(max-width: 1024px) 50vw, 280px'
                    }
                    className="object-cover object-top"
                    priority={index === 0}
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <p className="text-sm font-medium text-[color:var(--brand-blue-strong)]">
                    {example.type}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight">
                    {example.name}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-base-content/65">
                    {example.text}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-[color:var(--brand-blue-strong)]">
                    Visiter le site
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      size={14}
                      weight="bold"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        }
      />

      <Section labelledBy="website-problem-heading">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <h2 id="website-problem-heading" className="apso-h2">
            Un site doit donner envie d’appeler
          </h2>
          <div className="space-y-6">
            <p className="apso-lead">
              Beaucoup de sites vitrines donnent une impression correcte, mais
              ne répondent pas aux questions qui bloquent une prise de
              contact&nbsp;: est-ce que cette personne comprend mon besoin,
              est-ce que son offre est claire, est-ce que je peux lui faire
              confiance, et quelle est la prochaine étape&nbsp;?
            </p>
            <p className="apso-lead">
              Mon travail consiste à relier le fond et la technique. Le contenu
              doit parler à vos clients, la navigation doit être évidente, et le
              socle technique doit aider le référencement au lieu de le
              freiner&nbsp;: pages rapides, structure propre, balises
              cohérentes, responsive et données structurées.
            </p>
            <p className="apso-lead">
              Pour une activité lyonnaise, le référencement local commence par
              une page qui explique précisément ce que vous proposez, à qui vous
              vous adressez et pourquoi vous êtes un choix crédible. Le site
              devient alors un support commercial, pas seulement une carte de
              visite.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="website-deliverables-heading">
        <div className="apso-card px-6 py-12 sm:px-12 lg:py-16">
          <SectionHeader
            id="website-deliverables-heading"
            title="Ce qui est inclus"
            align="center"
          />
          <CheckList
            items={deliverables}
            columns={2}
            className="mx-auto mt-10 max-w-3xl"
          />
        </div>
      </Section>

      <Section labelledBy="website-steps-heading">
        <SectionHeader
          id="website-steps-heading"
          title="Du cadrage à la mise en ligne"
        />
        <div className="mt-12">
          <StepCards steps={processSteps} />
        </div>
      </Section>

      <Section labelledBy="website-audience-heading">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <h2 id="website-audience-heading" className="apso-h2">
            Pour qui c’est fait
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((audience) => (
              <article key={audience.title} className="apso-card p-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {audience.title}
                </h3>
                <p className="mt-2 leading-7 text-base-content/65">
                  {audience.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="website-cases-heading">
        <div className="apso-card flex flex-col justify-between gap-8 p-7 sm:p-10 lg:flex-row lg:items-center">
          <h2 id="website-cases-heading" className="apso-h2 max-w-xl">
            Des sites livrés à Lyon
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:min-w-[28rem]">
            {caseStudyLinks.map((caseStudy) => (
              <li key={caseStudy.href}>
                <Link
                  href={caseStudy.href}
                  className="apso-chip interactive flex items-center justify-between gap-3 text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
                >
                  {caseStudy.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <RelatedServiceLinks servicePath={pagePath} />
      <ServiceResources servicePath={pagePath} />

      <FaqSection
        items={faqItems}
        title="Les points à clarifier avant de lancer un site"
        id="website-faq-heading"
      />

      <ContactBand
        title="Parlons de votre site."
        text="Envoyez-moi quelques lignes sur votre activité, vos clients et ce que le site doit changer pour vous. Je vous réponds sous 24 h ouvrées avec une première lecture concrète."
      />
    </main>
  )
}
