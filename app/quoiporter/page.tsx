import { AppleLogoIcon, ArrowDownIcon } from '@phosphor-icons/react/dist/ssr'
import Image from 'next/image'
import type { ReactNode } from 'react'

import {
  ContactBand,
  FaqSection,
  PageHero,
  Section,
  SectionHeader,
} from '@/app/components/apso'
import JsonLd from '@/app/components/json-ld'
import {
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createFaqPageJsonLd,
  createJsonLdGraph,
  createWebPageJsonLd,
} from '@/app/lib/seo'

const pagePath = '/quoiporter'
const appStoreUrl = 'https://apps.apple.com/fr/app/quoiporter/id6801611537'
const pageTitle = 'Quoi porter selon la météo ?'
const pageDescription =
  'QuoiPorter vous dit quoi mettre selon la météo de votre ville : vêtements, couche, chaussures et ce qu’il faut emporter.'

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
})

const softwareApplication = {
  '@type': 'SoftwareApplication',
  name: 'QuoiPorter',
  applicationCategory: 'WeatherApplication',
  operatingSystem: 'iOS',
  description: pageDescription,
  downloadUrl: appStoreUrl,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR',
  },
}

const faqItems = [
  {
    question: 'QuoiPorter a besoin d’un compte ?',
    answer:
      'Non. Autorisez votre position ou recherchez une ville ; elle reste enregistrée sur votre téléphone.',
  },
  {
    question: 'L’app peut-elle afficher mon planning de la semaine ?',
    answer:
      'Oui. Les sept prochains jours sont accessibles par un simple glissement afin de préparer une journée pluvieuse ou fraîche.',
  },
  {
    question: 'Mes données servent-elles à la publicité ?',
    answer:
      'Non. QuoiPorter ne contient ni publicité ni pistage. Consultez la politique de confidentialité dans l’app ou sur le site.',
  },
]

const features = [
  {
    title: 'Tenue du jour',
    text: 'Haut, bas, couche extérieure, chaussures et l’accessoire utile.',
  },
  {
    title: 'Météo utile',
    text: 'Ressenti, pluie, vent et UV n’apparaissent que lorsqu’ils changent vraiment la journée.',
  },
  {
    title: 'Semaine prévue',
    text: 'Faites glisser les sept prochains jours avant une averse ou un coup de froid.',
  },
]

/** App Store button: same shape as ButtonLink, with the Apple mark. */
function AppStoreLink({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={appStoreUrl}
      className={`apso-btn apso-btn--plain interactive gap-2.5 ${className}`}
    >
      <AppleLogoIcon aria-hidden="true" size={18} weight="fill" />
      {children}
    </a>
  )
}

export default function QuoiPorterPage() {
  return (
    <main className="overflow-hidden text-base-content">
      <JsonLd
        data={createJsonLdGraph([
          createWebPageJsonLd({
            path: pagePath,
            name: pageTitle,
            description: pageDescription,
          }),
          softwareApplication,
          createFaqPageJsonLd(faqItems),
          createBreadcrumbJsonLd([
            { name: 'Accueil', path: '/' },
            { name: 'QuoiPorter', path: pagePath },
          ]),
        ])}
      />

      <PageHero
        breadcrumbs={[{ name: 'Accueil', href: '/' }, { name: 'QuoiPorter' }]}
        title="Sachez quoi mettre."
        intro={
          <>
            QuoiPorter lit la météo de votre ville et donne une tenue
            claire&nbsp;: vêtements, couche, chaussures et ce qu’il faut
            emporter.
          </>
        }
        actions={
          <>
            <div className="apso-btn-group">
              <AppStoreLink>Télécharger sur l’App Store</AppStoreLink>
              <a
                href="#comment-ca-marche"
                className="apso-btn apso-btn--ghost interactive"
              >
                Voir comment ça marche
                <span className="apso-btn-icon" aria-hidden="true">
                  <ArrowDownIcon size={16} weight="bold" />
                </span>
              </a>
            </div>
            <p className="mt-5 text-sm text-base-content/60">
              Gratuit sur iPhone. Sans compte. Sans publicité.
            </p>
          </>
        }
        aside={
          <div className="relative mx-auto w-full max-w-[24rem] lg:max-w-[26rem]">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-16 bottom-10 rounded-full bg-[color:var(--brand-blue)] opacity-35 blur-3xl"
            />
            <div className="relative overflow-hidden rounded-[2.65rem] border-[7px] border-black bg-black shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
              <Image
                alt="La tenue conseillée par QuoiPorter pour une journée de chaleur"
                className="h-[34rem] w-full object-cover object-top sm:h-[39rem]"
                height={2868}
                priority
                sizes="(min-width: 1024px) 416px, (min-width: 432px) 384px, calc(100vw - 3rem)"
                src="/quoiporter/tenue-du-jour.png"
                width={1320}
              />
              {/* The screenshot is cropped: fade it out instead of cutting a
                  line of copy against the bezel. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[color:var(--surface-page)] via-[color:var(--surface-page)]/80 to-transparent"
              />
            </div>
          </div>
        }
      />

      <Section id="comment-ca-marche" labelledBy="quoiporter-how-heading">
        <SectionHeader
          id="quoiporter-how-heading"
          title="La météo devient une réponse"
          lead={
            <>
              Ouvrez l’app le matin. La tenue du jour arrive avant le
              bulletin&nbsp;: vous savez quoi porter, puis vous regardez les
              détails seulement si vous en avez besoin.
            </>
          }
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="apso-card flex flex-col p-7"
            >
              <p className="apso-step-index">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="apso-h3 mt-10 text-[1.875rem]">{feature.title}</h3>
              <p className="mt-3 leading-7 text-base-content/65">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="quoiporter-widget-heading">
        <div className="apso-card grid items-center gap-14 overflow-hidden px-6 py-12 sm:px-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20 lg:py-16">
          <div className="relative mx-auto w-full max-w-[22rem]">
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-[2rem] bg-[color:var(--brand-blue)] opacity-40 blur-3xl"
            />
            <Image
              alt="Le widget QuoiPorter affiche la tenue du jour sur un écran d’accueil"
              className="relative rounded-[2rem] shadow-2xl ring-1 ring-white/10"
              height={2868}
              sizes="(min-width: 400px) 352px, calc(100vw - 6rem)"
              src="/quoiporter/widget.png"
              width={1320}
            />
          </div>
          <div className="max-w-xl">
            <h2 id="quoiporter-widget-heading" className="apso-h2">
              La réponse reste là
            </h2>
            <p className="apso-lead mt-6">
              Ajoutez «&nbsp;Tenue du jour&nbsp;» à l’écran d’accueil et
              consultez la recommandation sans ouvrir l’app. Parce qu’à 8 h 12,
              vous avez autre chose à faire que déchiffrer une météo.
            </p>
            <AppStoreLink className="mt-9">Télécharger QuoiPorter</AppStoreLink>
          </div>
        </div>
      </Section>

      <FaqSection
        items={faqItems}
        title="Questions fréquentes"
        id="quoiporter-faq-heading"
      />

      <ContactBand />
    </main>
  )
}
