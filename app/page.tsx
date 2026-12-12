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
  CheckIcon,
  DeviceMobileIcon,
  GlobeHemisphereWestIcon,
  GraduationCapIcon,
  SparkleIcon,
} from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'

import ContactForm from './components/contact-form'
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
  linkLabel: string
  title: string
  desc: string
  detail: string
  bullets: string[]
}

const offers: Offer[] = [
  {
    accent: 'var(--brand-violet)',
    ink: 'var(--brand-violet-ink)',
    icon: 'ai',
    href: serviceRoutes.automationN8nLyon,
    linkLabel: 'Découvrir les solutions IA et n8n',
    title: 'Solutions IA et automatisation n8n',
    desc: 'Des assistants et des workflows n8n qui prennent en charge vos tâches répétitives.',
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
    linkLabel: 'Découvrir la création de site web',
    title: 'Site web vitrine',
    desc: 'Une présence en ligne claire, qui inspire confiance et fait venir les demandes.',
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
    linkLabel: 'Découvrir l’offre application',
    title: 'Application web et mobile',
    desc: 'Un outil sur mesure, sur le web et sur mobile, pour un besoin métier précis.',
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
    linkLabel: 'Découvrir la formation IA',
    title: 'Formation IA',
    desc: 'Je vous forme, vous ou votre équipe, à utiliser l’IA au quotidien.',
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
  proof: string
  /** Transparent or non-square mark: show it whole on a white tile. */
  contain?: boolean
}

const trustLogos: TrustEntry[] = [
  {
    name: 'CitizenPlane',
    src: citizenplane,
    href: 'https://citizenplane.com',
    proof: 'Plateforme B2B et flux produit à fort trafic',
  },
  {
    name: 'OpenClassrooms',
    src: openclassrooms,
    href: 'https://openclassrooms.com',
    proof: 'Mentorat et revues de projets JavaScript',
  },
  {
    name: 'Business & Decision',
    src: businessDecision,
    href: 'https://www.businessdecision.com/',
    proof: 'CRM, data et intégrations grands comptes',
  },
  {
    name: 'Electreau Lyon',
    src: electreau,
    contain: true,
    href: 'https://electreau-lyon.fr/',
    proof: 'Site local pensé pour les demandes qualifiées',
  },
  {
    name: 'Chez Viko',
    src: viko,
    href: 'https://chezviko.fr',
    proof: 'Vitrine restaurant, infos pratiques immédiates',
  },
  {
    name: 'Mara Lingerie',
    src: maraLogo,
    href: 'https://mara-lingerie.fr',
    proof: 'Boutique Shopify bilingue et stratégie de lancement',
  },
]

const testimonials = [
  {
    quote:
      'Je suis super contente d’avoir rencontré Benoit, qui m’a aidée au-delà de la simple demande et m’a accompagnée sur la stratégie de lancement d’entreprise.',
    name: 'Sandra',
    role: 'Fondatrice',
    company: 'Mara Lingerie',
    logo: maraLogo,
    href: 'https://mara-lingerie.fr',
  },
  {
    quote:
      'Le site nous donne une image plus professionnelle et facilite les premiers échanges avec les clients.',
    name: 'Thibaut Cuny',
    role: 'Gérant',
    company: 'Electreau Lyon',
    logo: electreau,
    href: 'https://electreau-lyon.fr/',
  },
  {
    quote:
      'Benoit a cadré le besoin rapidement, puis livré une solution claire et facile à gérer.',
    name: 'Victor Cavrois',
    role: 'Gérant',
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

const promises = [
  '100 % sur mesure',
  'Référencement intégré',
  'Cadrage clair dès le départ',
  'IA utilisée en production',
  'Un seul interlocuteur',
  'Suivi après la mise en ligne',
]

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
            className="apso-card interactive flex h-20 w-64 items-center gap-3 px-4 hover:border-[color:var(--brand-blue-strong)]/40"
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
            <span className="min-w-0">
              <span className="block truncate font-medium">{entry.name}</span>
              <span className="block truncate text-xs text-base-content/55">
                {entry.proof}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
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
            Développeur web freelance à Lyon&nbsp;: sites, applications et IA
            sur mesure
          </h1>
          <p className="apso-lead mt-6 max-w-2xl">
            Je suis Benoit Bruynbroeck. Je conçois des sites rapides, des
            applications métier et des automatisations IA qui font gagner du
            temps, du cadrage à la mise en ligne.
          </p>
          <ul className="mt-7 flex flex-wrap justify-center gap-2">
            {['10+ ans d’expérience', '100 % sur mesure', 'Basé à Lyon'].map(
              (label) => (
                <li key={label} className="apso-pill">
                  <span className="apso-check" aria-hidden="true">
                    <CheckIcon size={11} weight="bold" />
                  </span>
                  {label}
                </li>
              ),
            )}
          </ul>
          <div className="apso-btn-group mt-9">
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
          className={`${container} mt-16 lg:mt-20`}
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
        <div className="apso-marquee mt-8">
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
          <div className="max-w-3xl">
            <h2 id="realisations-heading" className="apso-h2">
              Mes réalisations&nbsp;: sites, applications et projets IA
            </h2>
            <p className="apso-lead mt-5">
              Chaque projet part d’un blocage concret&nbsp;: inspirer confiance,
              clarifier une offre ou rendre une action évidente sur mobile.
              Quelques exemples, à Lyon et ailleurs.
            </p>
          </div>

          <dl className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ['10+', 'ans à livrer des produits utiles'],
              [
                String(caseStudies.length),
                'projets détaillés, du besoin au résultat',
              ],
              ['24 h', 'pour une première réponse, en jours ouvrés'],
            ].map(([value, label]) => (
              <div key={label} className="apso-chip">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="apso-h3 block text-3xl">{value}</span>
                  <span className="mt-1 block text-sm text-base-content/60">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {caseStudies.map((caseStudy) => {
              const href =
                'productPage' in caseStudy
                  ? caseStudy.productPage
                  : `/realisations/${caseStudy.slug}`
              const isPortrait = 'portraitImage' in caseStudy
              return (
                <article
                  key={caseStudy.slug}
                  className="apso-card apso-project relative p-3"
                >
                  <div className="apso-shot aspect-[16/10]">
                    <Image
                      src={caseStudy.image}
                      alt={caseStudy.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className={
                        isPortrait
                          ? 'object-contain py-4'
                          : 'object-cover object-top'
                      }
                    />
                  </div>
                  <div className="px-2 pb-2 pt-5">
                    <h3 className="text-lg font-semibold tracking-tight">
                      <Link
                        href={href}
                        className="interactive after:absolute after:inset-0 after:rounded-[1.25rem]"
                      >
                        {caseStudy.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-base-content/60">
                      {caseStudy.scope}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <p className="apso-chip text-sm">
                        <span className="block text-base-content">
                          {caseStudy.sector}
                        </span>
                        <span className="text-base-content/55">
                          {caseStudy.city}
                        </span>
                      </p>
                      <p className="apso-chip text-sm">
                        <span className="block text-base-content">
                          {caseStudy.stack[0]}
                        </span>
                        <span className="text-base-content/55">
                          {caseStudy.stack.slice(1).join(' · ')}
                        </span>
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <Link
            href="/realisations"
            className="interactive mt-8 inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Toutes les réalisations →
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
          <p className="apso-lead mt-5 max-w-2xl">
            Un bon site ne se contente pas d’être joli, et une bonne
            automatisation ne se remarque plus. J’accompagne les entreprises et
            les particuliers, à Lyon et à distance, en partant toujours de votre
            besoin.
          </p>
          <ul className="mt-9 grid gap-x-10 gap-y-3 text-left sm:grid-cols-2">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-3">
                <span className="apso-check" aria-hidden="true">
                  <CheckIcon size={11} weight="bold" />
                </span>
                {promise}
              </li>
            ))}
          </ul>
        </div>

        <div className={`${container} mt-14 grid gap-4 sm:grid-cols-2`}>
          {offers.map((offer) => {
            const OfferIcon = offerIcons[offer.icon]
            return (
              <article
                key={offer.title}
                className="apso-card apso-project relative flex flex-col p-7"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-[color:var(--brand-blue)] text-white">
                  <OfferIcon aria-hidden="true" size={22} />
                </span>
                <h3 className="apso-h3 mt-6 text-2xl">
                  <Link
                    href={offer.href}
                    className="interactive after:absolute after:inset-0 after:rounded-[1.25rem]"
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
                <span
                  aria-hidden="true"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--brand-blue-strong)]"
                >
                  {offer.linkLabel}
                  <ArrowUpRightIcon size={14} weight="bold" />
                </span>
              </article>
            )
          })}
        </div>

        <div
          className={`${container} mt-10 flex flex-col items-center gap-4 text-center`}
        >
          <p className="text-base-content/65">
            Vous ne savez pas encore quoi automatiser&nbsp;? Commencez par un{' '}
            <Link
              href={serviceRoutes.itAuditLyon}
              className="interactive font-medium text-[color:var(--brand-blue-strong)] hover:underline"
            >
              audit informatique de vos outils et processus
            </Link>
            .
          </p>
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
                  <span>
                    <span className="block font-semibold">
                      {testimonial.name}
                    </span>
                    <span className="block text-base-content/60">
                      {testimonial.role}, {testimonial.company}
                    </span>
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
          <p className="apso-lead mt-5 max-w-2xl">
            Des guides pour préciser le besoin, comprendre un devis et choisir
            la première étape.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="apso-card apso-project relative flex flex-col p-6"
              >
                <h3 className="text-lg font-semibold leading-snug tracking-tight">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="interactive after:absolute after:inset-0 after:rounded-[1.25rem]"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-base-content/65">
                  {post.description}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-auto pt-6 text-sm font-medium text-[color:var(--brand-blue-strong)]"
                >
                  Lire le guide →
                </span>
              </article>
            ))}
          </div>
          <Link
            href="/blog"
            className="interactive mt-8 inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Tous les guides web et automatisation →
          </Link>
        </div>
      </section>

      {/* ──────────────────── FAQ ──────────────────── */}
      <section aria-labelledby="faq-heading" className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <h2 id="faq-heading" className="apso-h2 text-center">
            Questions fréquentes sur les sites, les applications et l’IA
          </h2>
          <div className="mt-12 grid gap-3">
            {faqItems.map((item) => (
              <details key={item.question} className="apso-faq">
                <summary className="interactive">
                  <span className="apso-faq-icon" aria-hidden="true" />
                  {item.question}
                </summary>
                <p className="apso-faq-answer">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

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
            <p className="mt-6 max-w-md text-base leading-7 text-base-content/70">
              Décrivez en quelques lignes votre activité, votre objectif et vos
              contraintes. Je vous réponds sous 24&nbsp;h ouvrées avec une
              première lecture, sans engagement.
            </p>
            <div className="mt-10 rounded-2xl bg-[color:var(--surface-page)] p-6 text-[color:oklch(96.5%_0.003_265)]">
              <p className="text-sm opacity-60">
                Vous préférez écrire directement&nbsp;?
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="interactive mt-3 block text-lg font-medium hover:underline"
              >
                {siteConfig.email}
              </a>
              <a
                href="https://www.linkedin.com/in/benoit-bruynbroeck-a21214b4/"
                target="_blank"
                rel="noreferrer"
                className="interactive mt-1 block text-lg font-medium hover:underline"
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
