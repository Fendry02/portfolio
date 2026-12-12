import type { Metadata } from 'next'

export type JsonLdNode = Record<string, unknown>

export const siteConfig = {
  name: 'Benoit Bruynbroeck',
  alternateNames: ['B/B', 'bbenoit', 'bbenoit.fr'],
  url: 'https://www.bbenoit.fr',
  email: 'bruy.benoit@gmail.com',
  phone: {
    display: '06 98 48 11 21',
    international: '+33 6 98 48 11 21',
    href: 'tel:+33698481121',
  },
  locale: 'fr_FR',
  language: 'fr-FR',
  location: {
    city: 'Lyon',
    country: 'France',
  },
  legal: {
    name: 'Benoit Bruynbroeck EI',
    status: 'Entrepreneur individuel (micro-entrepreneur)',
    address: {
      street: '302 rue Garibaldi',
      postalCode: '69007',
      city: 'Lyon',
      country: 'France',
      countryCode: 'FR',
    },
    siren: '923 618 433',
    siret: '923 618 433 00018',
    vatStatement: 'TVA non applicable, art. 293 B du CGI',
  },
  defaultTitle: 'Développeur web freelance à Lyon | Benoit Bruynbroeck',
  titleTemplate: '%s | Benoit Bruynbroeck',
  description:
    'Benoit Bruynbroeck, développeur web freelance à Lyon, crée des sites, applications et solutions IA sur mesure pour les entreprises et les particuliers.',
  twitterHandle: '@benoit_bruynbroeck',
  sameAs: [
    'https://www.linkedin.com/in/benoit-bruynbroeck-a21214b4/',
    'https://github.com/Fendry02',
    'https://www.facebook.com/benoit.bruynbroeck/',
  ],
  googleBusinessProfileUrl:
    'https://www.google.com/maps?cid=3390754003538065861',
} as const

type OpenGraphImage = {
  url: string
  width: number
  height: number
  alt: string
}

export const defaultOpenGraphImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Benoit Bruynbroeck - développeur web freelance à Lyon',
} satisfies OpenGraphImage

export const jobsOpenGraphImage = {
  url: '/jobs/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Benoit Bruynbroeck - Tech Lead JavaScript et développeur full stack',
} satisfies OpenGraphImage

export const serviceRoutes = {
  websiteCreationLyon: '/services/creation-site-web-lyon',
  automationN8nLyon: '/services/automatisation-n8n-lyon',
  customAppLyon: '/services/application-web-sur-mesure-lyon',
  aiTrainingLyon: '/services/formation-ia-lyon',
  itAuditLyon: '/services/audit-informatique-lyon',
} as const

export const serviceOffers = [
  {
    name: 'Solutions IA et automatisation n8n',
    description:
      'Assistants IA et workflows n8n pour relier vos outils et automatiser les tâches répétitives, en entreprise comme chez les particuliers.',
    url: serviceRoutes.automationN8nLyon,
  },
  {
    name: 'Site web vitrine',
    description:
      'Création de sites web vitrines rapides, responsives et optimisés SEO pour générer des prospects qualifiés.',
    url: serviceRoutes.websiteCreationLyon,
  },
  {
    name: 'Application web et mobile',
    description:
      'Conception et développement d’applications web et mobiles sur mesure pour répondre à un besoin métier spécifique.',
    url: serviceRoutes.customAppLyon,
  },
  {
    name: 'Formation IA',
    description:
      'Formations pratiques, en équipe ou en individuel, pour utiliser l’intelligence artificielle au quotidien.',
    url: serviceRoutes.aiTrainingLyon,
  },
  {
    name: 'Audit informatique des outils et processus',
    description:
      'Diagnostic des logiciels, des échanges de données et des tâches répétées pour décider quoi simplifier, connecter ou automatiser.',
    url: serviceRoutes.itAuditLyon,
  },
] as const

export type IndexedRoute = {
  path: string
  lastModified: Date
  changeFrequency: 'weekly' | 'monthly'
  priority: number
}

const lastModified = (value: string) => new Date(`${value}T00:00:00.000Z`)

export const routeRegistry = [
  {
    path: '/',
    lastModified: lastModified('2026-10-02'),
    changeFrequency: 'monthly',
    priority: 1,
  },
  {
    path: '/jobs',
    lastModified: lastModified('2026-07-30'),
    changeFrequency: 'monthly',
    priority: 0.85,
  },
  {
    path: '/services',
    lastModified: lastModified('2026-10-02'),
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    path: serviceRoutes.websiteCreationLyon,
    lastModified: lastModified('2026-10-02'),
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    path: serviceRoutes.automationN8nLyon,
    lastModified: lastModified('2026-10-26'),
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    path: serviceRoutes.customAppLyon,
    lastModified: lastModified('2026-10-02'),
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    path: serviceRoutes.aiTrainingLyon,
    lastModified: lastModified('2026-10-02'),
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    path: serviceRoutes.itAuditLyon,
    lastModified: lastModified('2026-12-12'),
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  {
    path: '/realisations',
    lastModified: lastModified('2026-12-12'),
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/realisations/petit-nid',
    lastModified: lastModified('2026-08-11'),
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/realisations/electreau-lyon',
    lastModified: lastModified('2026-08-11'),
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/realisations/chez-viko',
    lastModified: lastModified('2026-08-11'),
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/realisations/quoiporter',
    lastModified: lastModified('2026-08-26'),
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/realisations/arttent',
    lastModified: lastModified('2026-12-12'),
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/realisations/mara-lingerie',
    lastModified: lastModified('2026-12-12'),
    changeFrequency: 'monthly',
    priority: 0.75,
  },
  {
    path: '/blog',
    lastModified: lastModified('2026-10-02'),
    changeFrequency: 'weekly',
    priority: 0.7,
  },
  {
    path: '/quoiporter',
    lastModified: lastModified('2026-08-26'),
    changeFrequency: 'monthly',
    priority: 0.8,
  },
] as const satisfies readonly IndexedRoute[]

export function absoluteUrl(path = '/'): string {
  return new URL(path, siteConfig.url).toString()
}

export function createStaticSitemapEntries() {
  return routeRegistry.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}

// Visible copy keeps French non-breaking spaces (« ; », « ? »…); titles,
// descriptions and structured data get plain spaces so search results and
// share cards read the same everywhere.
export function plainSpaces(text: string): string {
  return text.replace(/[\u00a0\u202f]/g, ' ')
}

function withBrand(title: string): string {
  return title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`
}

type PageMetadataInput = {
  title: string
  description: string
  path: string
  image?: OpenGraphImage
  locale?: string
  index?: boolean
  article?: {
    publishedTime: string
    modifiedTime: string
  }
}

const maxTitleLength = 60

export function buildPageMetadata({
  title,
  description,
  path,
  image = defaultOpenGraphImage,
  locale = siteConfig.locale,
  index = true,
  article,
}: PageMetadataInput): Metadata {
  title = plainSpaces(title)
  description = plainSpaces(description)
  image = { ...image, alt: plainSpaces(image.alt) }
  const canonical = absoluteUrl(path)
  const socialTitle = withBrand(title)
  // Google truncates around 60 characters: long titles keep their keywords
  // and drop the brand suffix instead.
  const fitsWithBrand = socialTitle.length <= maxTitleLength

  return {
    title: fitsWithBrand ? title : { absolute: title },
    description,
    alternates: {
      canonical,
      types: {
        'application/rss+xml': [
          {
            url: '/blog/rss.xml',
            title: 'Guides de Benoit Bruynbroeck',
          },
        ],
      },
    },
    robots: index
      ? undefined
      : {
          index: false,
          follow: true,
        },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale,
      images: [image],
      ...(article
        ? {
            type: 'article',
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: [siteConfig.url],
          }
        : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      creator: siteConfig.twitterHandle,
      images: [image.url],
    },
  }
}

const personId = absoluteUrl('/#person')
const websiteId = absoluteUrl('/#website')
const professionalServiceId = absoluteUrl('/#professional-service')

export const personJsonLd: JsonLdNode = {
  '@type': 'Person',
  '@id': personId,
  name: siteConfig.name,
  url: siteConfig.url,
  image: absoluteUrl('/profile.jpg'),
  email: siteConfig.email,
  jobTitle: 'Développeur full stack JavaScript & Tech Lead',
  description: siteConfig.description,
  sameAs: siteConfig.sameAs,
  homeLocation: {
    '@type': 'Place',
    name: `${siteConfig.location.city}, ${siteConfig.location.country}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.location.city,
      addressCountry: 'FR',
    },
  },
  knowsAbout: [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Vue.js',
    'Node.js',
    'PostgreSQL',
    'API Development',
    'Software Architecture',
    'Team Leadership',
    'n8n',
    'Workflow Automation',
    'Business Process Automation',
    'AI Automation',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'CitizenPlane',
    url: 'https://citizenplane.com',
  },
  alumniOf: [
    {
      '@type': 'Organization',
      name: 'Business & Decision',
    },
    {
      '@type': 'CollegeOrUniversity',
      name: 'ESIEE Amiens',
    },
  ],
}

export const websiteJsonLd: JsonLdNode = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: siteConfig.url,
  name: siteConfig.name,
  alternateName: siteConfig.alternateNames,
  description: siteConfig.description,
  inLanguage: siteConfig.language,
  publisher: {
    '@id': personId,
  },
}

export const professionalServiceJsonLd: JsonLdNode = {
  '@type': 'ProfessionalService',
  '@id': professionalServiceId,
  name: siteConfig.name,
  legalName: siteConfig.legal.name,
  url: siteConfig.url,
  image: absoluteUrl('/profile.jpg'),
  email: siteConfig.email,
  telephone: siteConfig.phone.international,
  description: siteConfig.description,
  priceRange: 'Sur devis',
  areaServed: [
    {
      '@type': 'Country',
      name: 'France',
    },
    {
      '@type': 'City',
      name: siteConfig.location.city,
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Métropole de Lyon',
    },
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 45.75119,
    longitude: 4.85356,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
      timezone: 'Europe/Paris',
    },
  ],
  knowsLanguage: ['fr-FR', 'en'],
  founder: {
    '@id': personId,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.legal.address.street,
    postalCode: siteConfig.legal.address.postalCode,
    addressLocality: siteConfig.legal.address.city,
    addressCountry: siteConfig.legal.address.countryCode,
  },
  hasMap: siteConfig.googleBusinessProfileUrl,
  sameAs: [...siteConfig.sameAs, siteConfig.googleBusinessProfileUrl],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services web et IA',
    itemListElement: serviceOffers.map((offer) => ({
      '@type': 'Offer',
      url: absoluteUrl(offer.url),
      itemOffered: {
        '@type': 'Service',
        name: offer.name,
        description: offer.description,
        provider: {
          '@id': professionalServiceId,
        },
      },
    })),
  },
}

export function createJsonLdGraph(nodes: JsonLdNode[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}

export function createWebPageJsonLd({
  path,
  name,
  description,
  inLanguage = siteConfig.language,
}: {
  path: string
  name: string
  description: string
  inLanguage?: string
}): JsonLdNode {
  const url = absoluteUrl(path)

  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage,
    isPartOf: {
      '@id': websiteId,
    },
    about: {
      '@id': professionalServiceId,
    },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl(defaultOpenGraphImage.url),
      width: defaultOpenGraphImage.width,
      height: defaultOpenGraphImage.height,
    },
  }
}

export function createProfilePageJsonLd({
  path,
  name,
  description,
}: {
  path: string
  name: string
  description: string
}): JsonLdNode {
  const url = absoluteUrl(path)

  return {
    '@type': 'ProfilePage',
    '@id': `${url}#profile-page`,
    url,
    name,
    description,
    inLanguage: siteConfig.language,
    isPartOf: {
      '@id': websiteId,
    },
    mainEntity: {
      '@id': personId,
    },
  }
}

export function createBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function createServiceJsonLd({
  path,
  name,
  description,
  serviceType = 'Création de site web professionnel',
}: {
  path: string
  name: string
  description: string
  serviceType?: string
}): JsonLdNode {
  return {
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    areaServed: [
      {
        '@type': 'City',
        name: siteConfig.location.city,
      },
      {
        '@type': 'Country',
        name: siteConfig.location.country,
      },
    ],
    provider: {
      '@id': professionalServiceId,
    },
    url: absoluteUrl(path),
  }
}

export function createFaqPageJsonLd(
  questions: Array<{ question: string; answer: string }>,
): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
