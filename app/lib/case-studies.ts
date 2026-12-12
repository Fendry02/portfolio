type RelatedService =
  | '/services/creation-site-web-lyon'
  | '/services/application-web-sur-mesure-lyon'

export type CaseStudy = {
  slug: string
  title: string
  client: string
  scope: string
  sector: string
  city: string
  challenge: string
  /** Search-result description, 140–160 characters. */
  metaDescription: string
  solution: string
  impact: string
  stack: readonly string[]
  image: string
  imageAlt: string
  /** A phone screenshot: shown whole instead of cropped to the frame. */
  portraitImage?: { width: number; height: number }
  href: string
  /** Dedicated page on this site, when the project has one. */
  productPage?: '/quoiporter'
  relatedService: RelatedService
  publishedAt: string
  /** The client's own words, quoted as given. */
  testimonial?: { quote: string; name: string }
}

export const caseStudies = [
  {
    slug: 'petit-nid',
    metaDescription:
      'Petit Nid, application mobile de suivi bébé\u00a0: une page produit mobile-first qui explique l’app en quelques secondes et guide les parents vers le téléchargement.',
    title: 'Petit Nid',
    client: 'Petit Nid',
    scope: 'Projet fondateur, application mobile de suivi bébé',
    sector: 'Application de suivi bébé',
    city: 'Projet en ligne',
    challenge:
      'Expliquer un produit sensible en quelques secondes, sans noyer de jeunes parents dans une logique de tableau de bord.',
    solution:
      'Une page produit rassurante, mobile-first, qui met le bénéfice avant les fonctionnalités et guide vers le téléchargement sur iOS et Android.',
    impact:
      'Une proposition lisible dès la première visite, un parcours clair et une base prête à évoluer.',
    stack: ['Next.js', 'React', 'TypeScript'],
    image: '/works/petitnid-capture.webp',
    imageAlt:
      'Capture du site Petit Nid\u00a0: «\u00a0C’est quand la prochaine sieste de bébé\u00a0?\u00a0», avec les liens App Store et Google Play',
    href: 'https://petitnid.app',
    relatedService: '/services/application-web-sur-mesure-lyon',
    publishedAt: '2026-08-11',
  },
  {
    slug: 'electreau-lyon',
    metaDescription:
      'Electreau Lyon, site vitrine d’un électricien lyonnais\u00a0: services, avis, zones d’intervention et contact réunis dans un parcours court, pensé pour mobile.',
    title: 'Electreau Lyon',
    client: 'Electreau Lyon',
    scope: 'Site vitrine d’électricien',
    sector: 'Artisan électricien',
    city: 'Lyon',
    challenge:
      'Un artisan lyonnais avait besoin d’une vitrine directe, rassurante et efficace sur mobile.',
    solution:
      'Services, avis, zones d’intervention et contact sont ramenés dans un parcours court.',
    impact:
      'Les demandes importantes sont plus faciles à qualifier dès le premier échange.',
    stack: ['Next.js', 'React', 'SEO local'],
    image: '/works/electreau-capture.webp',
    imageAlt:
      "Capture du site Electreau Lyon présentant les services d'un artisan local",
    href: 'https://www.electreau-lyon.fr/',
    relatedService: '/services/creation-site-web-lyon',
    publishedAt: '2026-08-11',
  },
  {
    slug: 'chez-viko',
    metaDescription:
      'Chez Viko, pizzeria au feu de bois à Lyon\u00a0: un site vitrine qui donne envie avant la visite et met la carte, les horaires et l’adresse en avant.',
    title: 'Chez Viko',
    client: 'Chez Viko',
    scope: 'Site vitrine de pizzeria',
    sector: 'Restauration',
    city: 'Lyon',
    challenge:
      'Donner envie avant la visite, tout en rendant les infos pratiques impossibles à rater.',
    solution:
      'La carte, les horaires, l’adresse et l’ambiance sont placés avant les détails secondaires.',
    impact:
      'Une adresse plus crédible en ligne et un parcours simple avant de réserver ou venir sur place.',
    stack: ['Next.js', 'React', 'SEO local'],
    image: '/works/chezviko-capture.webp',
    imageAlt: 'Capture du site Chez Viko, pizzeria au feu de bois à Lyon',
    href: 'https://chezviko.fr',
    relatedService: '/services/creation-site-web-lyon',
    publishedAt: '2026-08-11',
  },
  {
    slug: 'quoiporter',
    metaDescription:
      'QuoiPorter, application iPhone qui vous dit quoi mettre selon la météo de votre ville\u00a0: une tenue, les affaires à emporter et le widget «\u00a0Tenue du jour\u00a0».',
    title: 'QuoiPorter',
    client: 'QuoiPorter',
    scope: 'Application iPhone de recommandation vestimentaire selon la météo',
    sector: 'Application mobile météo',
    city: 'Disponible sur l’App Store',
    challenge:
      'Répondre à la question «\u00a0quoi mettre\u00a0?\u00a0» sans présenter une succession de cartes météo à décoder.',
    solution:
      'Une application iPhone qui lit les prévisions de la ville choisie et propose une tenue, les éléments à emporter et une vue de la semaine.',
    impact:
      'Une réponse disponible en quelques secondes, dans l’app comme dans le widget «\u00a0Tenue du jour\u00a0».',
    stack: ['Expo', 'React Native', 'Open-Meteo', 'Widget iOS'],
    image: '/quoiporter/tenue-du-jour.png',
    portraitImage: { width: 1320, height: 2868 },
    imageAlt:
      'Capture de QuoiPorter affichant une tenue conseillée selon la météo du jour',
    href: 'https://apps.apple.com/fr/app/quoiporter/id6801611537',
    productPage: '/quoiporter',
    relatedService: '/services/application-web-sur-mesure-lyon',
    publishedAt: '2026-08-26',
  },
  {
    slug: 'arttent',
    metaDescription:
      'ArtTent, application iPhone qui transforme l’iPhone Duo posé en tente en cadre d’art\u00a0: chefs-d’œuvre ou photos, cadre doré, heure et météo.',
    title: 'ArtTent',
    client: 'ArtTent',
    scope: 'Application iPhone qui transforme l’iPhone Duo en cadre d’art',
    sector: 'Cadre d’art pour iPhone',
    city: 'Disponible sur l’App Store',
    challenge:
      'Faire d’un iPhone posé en tente un vrai cadre d’exposition, beau de loin, sans noyer l’app sous les réglages.',
    solution:
      'Une app iPhone qui expose des chefs-d’œuvre ou vos photos dans un cadre doré, noyer ou noir, avec l’heure, la météo et une rotation en fondu.',
    impact:
      'Une exposition prête en quelques secondes, hors ligne, en français et en anglais, gratuite avec des expositions thématiques en achat unique.',
    stack: ['SwiftUI', 'StoreKit', 'iPhone Duo', 'MET Norway'],
    image: '/works/arttent-capture.webp',
    imageAlt:
      'Capture d’ArtTent affichant La Grande Vague de Kanagawa dans un cadre doré, avec l’heure et la météo',
    href: 'https://apps.apple.com/fr/app/arttent-cadre-dart/id6832294724',
    relatedService: '/services/application-web-sur-mesure-lyon',
    publishedAt: '2026-12-12',
  },
  {
    slug: 'mara-lingerie',
    metaDescription:
      'Mara Lingerie, marque de lingerie grande taille née à Marrakech\u00a0: une boutique Shopify en français et en anglais, ouverte d’abord en pré-lancement.',
    title: 'Mara Lingerie',
    client: 'Mara Lingerie',
    scope:
      'Boutique Shopify de lingerie grande taille, en français et en anglais',
    sector: 'Boutique Shopify',
    city: 'Lancement prochainement',
    challenge:
      'Lancer une marque de lingerie grande taille en ligne et donner envie avant même la première collection.',
    solution:
      'Une boutique Shopify bilingue, à l’identité chaude et soignée, avec une page d’attente qui recueille les e-mails pour l’invitation au lancement. J’ai aussi accompagné Sandra sur sa stratégie de lancement.',
    impact:
      'La boutique est prête à ouvrir, et les premières clientes peuvent déjà s’inscrire pour être prévenues.',
    stack: [
      'Shopify',
      'Français / anglais',
      'Page de pré-lancement',
      'Stratégie de lancement',
    ],
    image: '/works/mara-capture.webp',
    imageAlt:
      'Capture de la page de pré-lancement de Mara Lingerie, lingerie grande taille née à Marrakech',
    href: 'https://mara-lingerie.fr',
    relatedService: '/services/creation-site-web-lyon',
    publishedAt: '2026-12-12',
    testimonial: {
      quote:
        'Je suis super contente d’avoir rencontré Benoit, qui m’a aidée au-delà de la simple demande et m’a accompagnée sur la stratégie de lancement d’entreprise.',
      name: 'Sandra, fondatrice de Mara Lingerie',
    },
  },
] as const satisfies readonly CaseStudy[]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug)
}
