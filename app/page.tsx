import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import citizenplane from '@/public/works/citizenplane.webp'
import businessDecision from '@/public/works/business-decision-mark.webp'
import openclassrooms from '@/public/works/openclassrooms.webp'
import electreau from '@/public/works/electreau.png'
import maraLogo from '@/public/works/mara-logo.webp'
import viko from '@/public/works/viko.jpg'
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DeviceMobileIcon,
  GlobeHemisphereWestIcon,
  GraduationCapIcon,
  SparkleIcon,
} from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'

import { FaqSection } from './components/apso'
import ContactForm from './components/contact-form'
import ProjectGrid from './components/project-grid'
import Showreel from './components/showreel'
import JsonLd from './components/json-ld'
import { getBlogPosts } from './lib/blog'
import { caseStudies } from './lib/case-studies'
import {
  absoluteUrl,
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createFaqPageJsonLd,
  createJsonLdGraph,
  createWebPageJsonLd,
  serviceRoutes,
  siteConfig,
} from './lib/seo'
import { createShowreelVideoJsonLd } from './lib/showreel'

type Offer = {
  accent: string
  /** Text-safe shade of the accent (≥4.5:1 on the tinted open row). */
  ink: string
  icon: 'ai' | 'website' | 'app' | 'training'
  /** The service page this offer details, for visitors and crawlers. */
  href: string
  title: string
  detail: string
  bullets: string[]
}

const offers: Offer[] = [
  {
    accent: 'var(--brand-violet)',
    ink: 'var(--brand-violet-ink)',
    icon: 'ai',
    href: serviceRoutes.automationN8nLyon,
    title: 'Solutions IA et automatisation n8n',
    detail:
      'Je me sers de l’IA tous les jours en production. Je regarde vos tâches, puis je construis des assistants et des automatisations reliés à vos outils, pour une entreprise comme pour un particulier.',
    bullets: [
      'Audit des usages et gains attendus',
      'Assistants IA sur vos propres données',
      'Workflows n8n et intégrations API',
      'Suivi, documentation et maintenance',
    ],
  },
  {
    accent: 'var(--brand-blue)',
    ink: 'var(--brand-blue-strong)',
    icon: 'website',
    href: serviceRoutes.websiteCreationLyon,
    title: 'Site web vitrine',
    detail:
      'Un site rapide et lisible, pensé pour qu’on vous contacte. Je m’occupe de tout, du design à la mise en ligne, référencement compris.',
    bullets: [
      'Design sur mesure, adapté au mobile',
      'Référencement et performance',
      'Formulaire de contact et statistiques',
      'Hébergement et mise en ligne',
    ],
  },
  {
    accent: 'var(--brand-mint)',
    ink: 'var(--brand-mint-ink)',
    icon: 'app',
    href: serviceRoutes.customAppLyon,
    title: 'Application web et mobile',
    detail:
      'Un outil fait pour votre métier, relié à vos logiciels, qui marche aussi bien au bureau que sur le terrain. L’IA y entre quand elle sert vraiment.',
    bullets: [
      'Cadrage du besoin et des parcours',
      'Espace utilisateur et back-office',
      'Intégrations, API et fonctions IA',
      'Déploiement web et mobile',
    ],
  },
  {
    accent: 'var(--brand-amber)',
    ink: 'var(--brand-amber-ink)',
    icon: 'training',
    href: serviceRoutes.aiTrainingLyon,
    title: 'Formation IA',
    detail:
      'Des séances pratiques, en équipe ou en individuel, pour savoir quoi demander à l’IA, comment vérifier ses réponses et quand s’en passer.',
    bullets: [
      'Ateliers en équipe ou en individuel',
      'Vos cas d’usage réels',
      'Bonnes pratiques et limites',
      'Suivi après la formation',
    ],
  },
]

type TrustEntry = {
  name: string
  href: string
  src: typeof citizenplane
  /** Transparent or non-square mark: show it whole on a white tile. */
  contain?: boolean
}

const trustLogos: TrustEntry[] = [
  {
    name: 'CitizenPlane',
    src: citizenplane,
    href: 'https://citizenplane.com',
  },
  {
    name: 'OpenClassrooms',
    src: openclassrooms,
    href: 'https://openclassrooms.com',
  },
  {
    name: 'Business & Decision',
    src: businessDecision,
    href: 'https://www.businessdecision.com/',
  },
  {
    name: 'Electreau Lyon',
    src: electreau,
    contain: true,
    href: 'https://electreau-lyon.fr/',
  },
  {
    name: 'Chez Viko',
    src: viko,
    href: 'https://chezviko.fr',
  },
  {
    name: 'Mara Lingerie',
    src: maraLogo,
    href: 'https://mara-lingerie.fr',
  },
]

const testimonials = [
  {
    quote:
      'Je suis super contente d’avoir rencontré Benoit, qui m’a aidée au-delà de la simple demande et m’a accompagnée sur la stratégie de lancement d’entreprise.',
    name: 'Sandra',
    company: 'Mara Lingerie',
    logo: maraLogo,
    href: 'https://mara-lingerie.fr',
  },
  {
    quote:
      'Le site nous donne une image plus professionnelle et facilite les premiers échanges avec les clients.',
    name: 'Thibaut Cuny',
    company: 'Electreau Lyon',
    logo: electreau,
    href: 'https://electreau-lyon.fr/',
  },
  {
    quote:
      'Benoit a cadré le besoin rapidement, puis livré une solution claire et facile à gérer.',
    name: 'Victor Cavrois',
    company: 'Chez Viko',
    logo: viko,
    href: 'https://chezviko.fr',
  },
]

const offerIcons: Record<Offer['icon'], Icon> = {
  ai: SparkleIcon,
  website: GlobeHemisphereWestIcon,
  app: DeviceMobileIcon,
  training: GraduationCapIcon,
}

const faqItems = [
  {
    question: 'Avec quels outils travaillez-vous ?',
    answer:
      'Next.js, React et TypeScript pour les sites et les applications web, Expo et React Native pour le mobile, Shopify pour la boutique en ligne, et n8n pour les automatisations. Je choisis l’outil selon votre besoin, pas l’inverse.',
  },
  {
    question: 'Travaillez-vous uniquement à Lyon ?',
    answer:
      'Je suis basé à Lyon et je me déplace volontiers pour les ateliers et les formations. Le reste du projet se fait très bien à distance, partout en France.',
  },
  {
    question: 'Combien de temps faut-il pour créer un site web ?',
    answer:
      'Pour un site vitrine de quelques pages, le délai dépend surtout de la préparation des contenus et des validations. Je travaille par étapes courtes : cadrage, structure, design, développement, mise en ligne et ajustements.',
  },
  {
    question: 'Le référencement est-il inclus ?',
    answer:
      'La base SEO est intégrée dès la conception : structure des pages, titres, contenus, performance, données structurées, sitemap et balises sociales. Pour le référencement local, les textes reprennent aussi les mots que vos clients cherchent vraiment.',
  },
  {
    question: 'Je ne sais pas quoi automatiser. Par où commencer ?',
    answer:
      'Par un audit de vos outils et de vos processus. On repère ensemble les tâches répétitives qui coûtent le plus de temps, puis on décide de ce qui vaut la peine d’être automatisé, et de ce qui ne l’est pas.',
  },
  {
    question: 'Combien coûte un projet ?',
    answer:
      'Cela dépend du périmètre. Après un premier échange, je vous envoie un devis détaillé, étape par étape. Mes guides sur le prix d’un site vitrine et d’une automatisation n8n vous donnent déjà des repères.',
  },
] as const

const homeTitle = siteConfig.defaultTitle
const homeDescription = siteConfig.description

export const metadata = buildPageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: '/',
})

// Person, WebSite and ProfessionalService come from the root layout.
const homeJsonLd = createJsonLdGraph([
  createWebPageJsonLd({
    path: '/',
    name: homeTitle,
    description: homeDescription,
  }),
  createBreadcrumbJsonLd([{ name: 'Accueil', path: '/' }]),
  createShowreelVideoJsonLd(absoluteUrl, siteConfig.language),
  createFaqPageJsonLd([...faqItems]),
])

const container = 'mx-auto max-w-6xl px-6 lg:px-10'

function LogoTiles({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="apso-marquee-track" aria-hidden={hidden || undefined}>
      {trustLogos.map((entry) => (
        <li key={entry.name}>
          <a
            href={entry.href}
            target="_blank"
            rel="noreferrer"
            tabIndex={hidden ? -1 : undefined}
            className="apso-card interactive flex h-20 items-center gap-3 pl-4 pr-6 hover:border-[color:var(--brand-blue-strong)]/40"
          >
            <span className="flex h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white">
              <Image
                src={entry.src}
                alt=""
                width={44}
                height={44}
                className={
                  entry.contain
                    ? 'h-full w-full object-contain p-1'
                    : 'h-full w-full object-cover'
                }
              />
            </span>
            <span className="whitespace-nowrap font-medium">{entry.name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

// The hero title arrives word by word. The gaps shrink as it goes (an
// ease-out on the delays), so it reads as one wave that settles rather than
// a metronome. "Lyon :" stays one word so the colon never wraps alone.
const heroTitleWords = [
  'Développeur',
  'web',
  'freelance',
  'à',
  'Lyon\u00a0:',
  'sites,',
  'applications',
  'et',
  'IA',
  'sur',
  'mesure',
]
const heroTitleSpread = 320

function heroWordDelay(index: number) {
  const t = index / (heroTitleWords.length - 1)
  return Math.round(heroTitleSpread * (1 - (1 - t) ** 2))
}

export default async function Home() {
  const latestPosts = (await getBlogPosts()).slice(0, 3)

  return (
    <main className="relative isolate -mt-[4.5rem] text-base-content">
      <JsonLd data={homeJsonLd} />

      {/* ──────────────────── HERO ──────────────────── */}
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="apso-hero pb-16 pt-40 lg:pb-24 lg:pt-48"
      >
        <span className="apso-hero-lamp" aria-hidden="true" />
        <div className={`${container} flex flex-col items-center text-center`}>
          <h1 id="hero-heading" className="apso-h1 max-w-4xl">
            {heroTitleWords.map((word, index) => (
              <span key={word}>
                {index > 0 && ' '}
                <span
                  className="apso-word"
                  style={
                    {
                      '--word-delay': `${heroWordDelay(index)}ms`,
                    } as CSSProperties
                  }
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <div className="apso-btn-group apso-rise mt-10 [--rise-delay:300ms]">
            <a href="#contact" className="apso-btn interactive">
              Parlons de votre projet
              <span className="apso-btn-icon" aria-hidden="true">
                <ArrowUpRightIcon size={16} weight="bold" />
              </span>
            </a>
            <a
              href="#realisations"
              className="apso-btn apso-btn--ghost interactive"
            >
              Voir les réalisations
              <span className="apso-btn-icon" aria-hidden="true">
                <ArrowDownIcon size={16} weight="bold" />
              </span>
            </a>
          </div>
        </div>

        <div
          id="video"
          className={`${container} apso-rise mt-16 [--rise-delay:380ms] lg:mt-20`}
          aria-label="Mon travail en 30 secondes"
          role="region"
        >
          <div className="apso-card p-2 sm:p-3">
            <Showreel />
          </div>
        </div>
      </section>

      {/* ──────────────────── LOGOS ──────────────────── */}
      <section aria-labelledby="trust-heading" className="py-14 lg:py-20">
        <h2
          id="trust-heading"
          className="px-6 text-center text-lg text-base-content/80"
        >
          Ils m’ont confié leur projet
        </h2>
        <div className="apso-marquee mt-6">
          <LogoTiles />
          <LogoTiles hidden />
        </div>
      </section>

      {/* ──────────────────── RÉALISATIONS ──────────────────── */}
      <section
        id="realisations"
        aria-labelledby="realisations-heading"
        className="py-20 lg:py-28"
      >
        <div className={container}>
          <h2 id="realisations-heading" className="apso-h2 max-w-3xl">
            Mes réalisations&nbsp;: sites, applications et projets IA
          </h2>

          <div className="mt-12">
            <ProjectGrid caseStudies={caseStudies} />
          </div>

          <Link
            href="/realisations"
            className="apso-tap interactive mt-8 inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Toutes les réalisations <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ──────────────────── SERVICES ──────────────────── */}
      <section
        id="offres"
        aria-labelledby="offers-heading"
        className="py-20 lg:py-28"
      >
        <div className={`${container} flex flex-col items-center text-center`}>
          <h2 id="offers-heading" className="apso-h2 max-w-3xl">
            Quatre services, un seul interlocuteur
          </h2>
        </div>

        <div className={`${container} mt-12 grid gap-4 sm:grid-cols-2`}>
          {offers.map((offer) => {
            const OfferIcon = offerIcons[offer.icon]
            return (
              <article
                key={offer.title}
                className="apso-card apso-link-card flex flex-col p-7"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-[color:var(--brand-blue)] text-white">
                  <OfferIcon aria-hidden="true" size={22} />
                </span>
                <h3 className="apso-card-title mt-6">
                  <Link
                    href={offer.href}
                    className="apso-stretched focus-visible:outline-none"
                  >
                    {offer.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-7 text-base-content/65">
                  {offer.detail}
                </p>
                <ul className="mt-5 grid gap-1.5 text-sm text-base-content/75">
                  {offer.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="text-[color:var(--brand-blue-strong)]"
                      >
                        —
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div
          className={`${container} mt-10 flex flex-col items-center gap-4 text-center`}
        >
          <Link
            href="/services"
            className="apso-tap interactive text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Comparer tous les services <span aria-hidden="true">→</span>
          </Link>
          <a href="#contact" className="apso-btn interactive">
            Partagez-moi votre projet
            <span className="apso-btn-icon" aria-hidden="true">
              <ArrowUpRightIcon size={16} weight="bold" />
            </span>
          </a>
        </div>
      </section>

      {/* ──────────────────── TÉMOIGNAGES ──────────────────── */}
      <section
        aria-labelledby="testimonials-heading"
        className="py-20 lg:py-28"
      >
        <div className={container}>
          <h2 id="testimonials-heading" className="apso-h2 max-w-2xl">
            Ce qu’en disent mes clients
          </h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
            {testimonials.map((testimonial, index) => (
              <figure
                key={testimonial.company}
                className={`apso-card flex flex-col p-7 sm:p-9 ${
                  index === 0 ? 'lg:row-span-2' : ''
                }`}
              >
                <span className="flex h-12 w-12 overflow-hidden rounded-xl bg-white">
                  <Image
                    src={testimonial.logo}
                    alt={`Logo ${testimonial.company}`}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain p-1"
                  />
                </span>
                <blockquote
                  className={`mt-8 mb-10 text-base-content/90 ${
                    index === 0
                      ? 'apso-h3 text-[clamp(1.5rem,2.6vw,2.1rem)] lg:my-auto'
                      : 'text-lg leading-8'
                  }`}
                >
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center justify-between gap-4 border-t border-[color:var(--surface-line)] pt-5 text-sm">
                  <span className="font-semibold">
                    {testimonial.name}, {testimonial.company}
                  </span>
                  <a
                    href={testimonial.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Voir le site de ${testimonial.company}`}
                    className="apso-social interactive shrink-0"
                  >
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      size={16}
                      weight="bold"
                    />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── GUIDES ──────────────────── */}
      <section aria-labelledby="guides-heading" className="py-20 lg:py-28">
        <div className={container}>
          <h2 id="guides-heading" className="apso-h2 max-w-2xl">
            Préparer votre projet web ou n8n
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="apso-card apso-link-card flex flex-col p-6"
              >
                <h3 className="apso-card-title">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="apso-stretched focus-visible:outline-none"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-base-content/65">
                  {post.description}
                </p>
              </article>
            ))}
          </div>
          <Link
            href="/blog"
            className="apso-tap interactive mt-8 inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Tous les guides web et automatisation{' '}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ──────────────────── FAQ ──────────────────── */}
      <FaqSection
        items={faqItems}
        title="Questions fréquentes sur les sites, les applications et l’IA"
      />

      {/* ──────────────────── CONTACT ──────────────────── */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="surface-light mt-10 py-20 lg:py-28"
      >
        <div
          className={`${container} grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}
        >
          <div>
            <h2
              id="contact-heading"
              className="apso-h2 text-[clamp(2.4rem,5vw,3.75rem)]"
            >
              Parlons de votre projet.
            </h2>
            <div className="mt-10 rounded-2xl bg-[color:var(--surface-page)] p-6 text-[color:oklch(96.5%_0.003_265)]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="apso-tap interactive flex text-lg font-medium hover:underline"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.phone.href}
                className="apso-tap interactive mt-1 flex text-lg font-medium hover:underline"
              >
                {siteConfig.phone.display}
              </a>
              <a
                href="https://www.linkedin.com/in/benoit-bruynbroeck-a21214b4/"
                target="_blank"
                rel="noreferrer"
                className="apso-tap interactive mt-1 flex text-lg font-medium hover:underline"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-base-200 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
