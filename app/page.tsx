import Image from 'next/image'
import Link from 'next/link'

import citizenplane from '@/public/works/citizenplane.webp'
import businessDecision from '@/public/works/business-decision-mark.webp'
import openclassrooms from '@/public/works/openclassrooms.webp'
import electreau from '@/public/works/electreau.png'
import maraLogo from '@/public/works/mara-logo.webp'
import viko from '@/public/works/viko.jpg'
import OffersAccordion from './components/offers-accordion'
import ContactForm from './components/contact-form'
import CaseStudies from './components/case-studies'
import Testimonials from './components/testimonials'
import RevealWords from './components/reveal-words'
import ScrollStory from './components/scroll-story'
import Showreel from './components/showreel'
import type { WordSegment } from './components/reveal-words'
import JsonLd from './components/json-ld'
import { getBlogPosts } from './lib/blog'
import {
  absoluteUrl,
  buildPageMetadata,
  createBreadcrumbJsonLd,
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
    href: 'https://www.electreau-lyon.fr/',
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
])

/* ─── Shared typography tokens (kept consistent across sections) ───────── */
const displayTitle =
  'font-display text-[clamp(2.4rem,5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.035em]'
const sectionTitle =
  'font-display text-[clamp(2.25rem,3.6vw,3.5rem)] font-semibold leading-[1.08] tracking-tight'
const leadText =
  'text-base leading-7 text-base-content/70 md:text-lg md:leading-8'
const contactHeading: readonly WordSegment[] = [
  { text: 'Parlons' },
  { text: 'de' },
  { text: 'votre' },
  { text: 'projet.', accent: true },
]

export default async function Home() {
  const latestPosts = (await getBlogPosts()).slice(0, 3)

  return (
    <main className="qclay-home relative isolate bg-base-100 text-base-content">
      <JsonLd data={homeJsonLd} />
      <div className="qclay-scroll-scene" aria-hidden="true">
        <span className="qclay-scene-shape qclay-scene-shape--blue" />
        <span className="qclay-scene-shape qclay-scene-shape--mint" />
        <span className="qclay-scene-shape qclay-scene-shape--violet" />
      </div>
      <ScrollStory />

      {/* ──────────────────── SHOWREEL ──────────────────── */}
      <section
        id="video"
        aria-labelledby="showreel-heading"
        className="qclay-section qclay-flow-section qclay-flow-showreel qclay-scroll-reveal py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 id="showreel-heading" className={displayTitle}>
                Mon travail en 30 secondes.
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-base-content/65 md:pb-2">
              Solutions IA, sites, applications et formation&nbsp;: l’essentiel
              de ce que je construis, en une vidéo.
            </p>
          </div>

          <div className="mt-10 lg:mt-14" data-motion="picture">
            <Showreel />
          </div>
        </div>
      </section>

      {/* ──────────────────── TRUST STRIP / CLIENTS ──────────────────── */}
      <section
        aria-labelledby="trust-heading"
        className="qclay-trust qclay-flow-section qclay-flow-trust py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <h2 id="trust-heading" className={displayTitle}>
            Ils m’ont fait confiance.
          </h2>
          <p className={`mt-6 max-w-2xl ${leadText}`}>
            Des startups, des grands comptes, des artisans lyonnais et des
            marques qui se lancent, avec qui j’ai travaillé.
          </p>
          <div className="qclay-logo-row mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trustLogos.map((entry) => (
              <a
                key={entry.name}
                href={entry.href}
                target="_blank"
                rel="noreferrer"
                className="qclay-flow-trust-entry interactive group flex items-start gap-3 p-3 py-5"
              >
                <span className="flex h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-base-content/10 transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.03]">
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
                <span>
                  <span className="block text-base font-semibold tracking-tight text-base-content">
                    {entry.name}
                  </span>
                  <span className="mt-0.5 block text-sm leading-5 text-base-content/65">
                    {entry.proof}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── OFFRES / PROPOSITIONS ──────────────────── */}
      <section
        id="offres"
        aria-labelledby="offers-heading"
        className="qclay-section qclay-flow-section qclay-flow-offers qclay-scroll-reveal cv-auto py-24 lg:py-36"
      >
        <div className="qclay-reveal-grid mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 id="offers-heading" className={displayTitle}>
              Quatre services, un seul interlocuteur.
            </h2>
            <p className={`mt-6 max-w-2xl ${leadText}`}>
              J’accompagne les entreprises et les particuliers, à Lyon et à
              distance&nbsp;: solutions IA, site vitrine, application métier et
              formation. Chaque projet commence par votre besoin et un périmètre
              clair. Vous ne savez pas encore quoi automatiser&nbsp;? Commencez
              par un{' '}
              <Link
                href="/services/audit-informatique-lyon"
                className="interactive font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                audit informatique de vos outils et processus
              </Link>
              .
            </p>
          </div>

          <OffersAccordion offers={offers} />

          <Link
            href="/services"
            className="interactive mt-10 inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Comparer tous les services →
          </Link>
        </div>
      </section>

      <CaseStudies />

      <Testimonials />

      <section
        aria-labelledby="guides-heading"
        className="qclay-section py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <h2 id="guides-heading" className={sectionTitle}>
            Préparer votre projet web ou n8n.
          </h2>
          <p className={`mt-5 max-w-2xl ${leadText}`}>
            Des guides pour préciser le besoin, comprendre un devis et choisir
            la première étape.
          </p>
          <div className="qclay-reveal-grid mt-10 grid gap-5 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-xl bg-base-200/60 p-6"
              >
                <h3 className="text-xl font-semibold tracking-tight">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="interactive hover:text-[color:var(--brand-blue-strong)]"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-7 text-base-content/70">
                  {post.description}
                </p>
              </article>
            ))}
          </div>
          <Link
            href="/blog"
            className="interactive mt-6 inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Tous les guides web et automatisation →
          </Link>
        </div>
      </section>

      {/* ──────────────────── SIMPLE CONTACT CTA ──────────────────── */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="qclay-section qclay-flow-section qclay-flow-contact qclay-scroll-reveal cv-auto px-6 py-24 lg:px-10 lg:py-36"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 id="contact-heading" className={sectionTitle}>
            <RevealWords segments={contactHeading} />
          </h2>

          <p className="qclay-contact-intro mt-4 max-w-xl text-base leading-7 md:text-lg md:leading-8">
            Décrivez en quelques lignes votre activité, votre objectif et vos
            contraintes. Je vous réponds sous 24 h ouvrées avec une première
            lecture, sans engagement.
          </p>

          <div className="mt-8 w-full max-w-xl">
            <ContactForm />

            <p className="qclay-contact-links mt-6 text-center text-base">
              Vous préférez l’e-mail&nbsp;?{' '}
              <a
                href="mailto:bruy.benoit@gmail.com"
                className="font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                bruy.benoit@gmail.com
              </a>{' '}
              <span className="whitespace-nowrap">
                ·{' '}
                <a
                  href="https://www.linkedin.com/in/benoit-bruynbroeck-a21214b4/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[color:var(--brand-blue-strong)] hover:underline"
                >
                  LinkedIn
                </a>
              </span>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
