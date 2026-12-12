import Link from 'next/link'
import {
  ArrowsClockwiseIcon,
  CheckCircleIcon,
  DatabaseIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
} from '@phosphor-icons/react/dist/ssr'

import JsonLd from '@/app/components/json-ld'
import {
  RelatedServiceLinks,
  ServiceBreadcrumbs,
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

const pagePath = serviceRoutes.automationN8nLyon
const pageTitle = 'Solutions IA et automatisation n8n à Lyon'
const pageDescription =
  'Solutions IA et automatisation n8n à Lyon\u00a0: assistants IA et workflows reliés à votre CRM, vos formulaires et vos outils métier. Audit, mise en place et supervision.'

const useCases = [
  {
    title: 'Ventes et relation client',
    text: 'Synchroniser les formulaires avec le CRM, qualifier les demandes, relancer les devis et notifier la bonne personne.',
  },
  {
    title: 'Opérations et administration',
    text: 'Transférer les données entre vos outils, générer des documents et supprimer les doubles saisies qui ralentissent les équipes.',
  },
  {
    title: 'Support et communication',
    text: 'Un assistant IA trie les messages entrants et prépare des réponses à valider. Les tickets sont créés et les demandes suivies sans perdre le contexte.',
  },
  {
    title: 'Données et reporting',
    text: 'Collecter les informations utiles, contrôler leur qualité et produire des tableaux de bord ou alertes à intervalles réguliers.',
  },
]

const deliverables = [
  'Cartographie du processus et des gains attendus',
  'Assistants IA et workflows n8n documentés et versionnés',
  'Connexions API, webhooks et outils métier',
  'Gestion des erreurs, reprises et alertes',
  'Intégration IA seulement quand elle est pertinente',
  'Mise en production, transfert et maintenance',
]

const processSteps = [
  {
    title: 'Observer le travail réel',
    text: 'On identifie les actions répétitives, les données utilisées, les exceptions et les points où une validation humaine reste nécessaire.',
  },
  {
    title: 'Prioriser un premier flux',
    text: 'Je sélectionne une automatisation utile, mesurable et assez ciblée pour produire rapidement un résultat sans fragiliser vos opérations.',
  },
  {
    title: 'Construire et sécuriser',
    text: 'Je développe le workflow n8n, connecte les API, protège les accès et prévois les erreurs, les doublons et les reprises.',
  },
  {
    title: 'Mettre en production et suivre',
    text: 'Le flux est testé avec des cas réels, documenté puis supervisé. Vous gardez une vision claire de ce qui s’exécute et de ce qui demande une action.',
  },
]

const faqItems = [
  {
    question: 'Combien coûte une automatisation n8n sur mesure\u00a0?',
    answer:
      'Le devis dépend des outils à connecter, de leurs API, des règles métier et des erreurs à traiter. Je distingue le cadrage, le développement et les tests des frais récurrents\u00a0: hébergement n8n, abonnements des outils, éventuelles API d’IA et maintenance. Un exemple de processus et quelques données représentatives permettent de préciser le périmètre.',
  },
  {
    question:
      'Faut-il choisir n8n Cloud ou un hébergement sur son serveur\u00a0?',
    answer:
      'Le choix dépend de vos contraintes et de la personne qui exploitera le service. n8n Cloud simplifie la gestion de l’infrastructure. Un hébergement sur votre serveur demande de prévoir les mises à jour, sauvegardes, accès et surveillance. Ces responsabilités sont définies au cadrage.',
  },
  {
    question: 'Que faut-il préparer pour un audit de vos processus\u00a0?',
    answer:
      'Décrivez une tâche répétitive, les logiciels concernés, son volume, les difficultés rencontrées et le résultat attendu. Un exemple anonymisé d’entrée et de sortie aide à comprendre le flux. Ce diagnostic porte sur les processus et les intégrations entre outils. Pour un audit de cybersécurité, de réseau ou de parc informatique, il faut un spécialiste de ce périmètre.',
  },
  {
    question: 'Mon équipe pourra-t-elle reprendre les workflows\u00a0?',
    answer:
      'La livraison comprend le workflow documenté, ses règles, les outils connectés et la procédure à suivre en cas d’incident. Nous précisons qui possède les comptes, qui reçoit les alertes et qui prend en charge les évolutions pour que votre équipe sache exploiter le flux.',
  },
  {
    question: 'Quelles tâches peut-on automatiser avec n8n\u00a0?',
    answer:
      'n8n est adapté aux processus qui font circuler des données entre plusieurs outils\u00a0: formulaires, CRM, e-mails, bases de données, facturation, support, reporting ou API métier. Je commence par vérifier que le volume et la fréquence justifient réellement l’automatisation.',
  },
  {
    question: 'Faut-il remplacer les outils déjà en place\u00a0?',
    answer:
      'Non. Le plus souvent, n8n sert de couche d’orchestration entre vos outils existants. Il récupère une information, applique des règles puis déclenche les bonnes actions sans imposer un nouveau logiciel à toute l’équipe.',
  },
  {
    question:
      'Peut-on intégrer de l’intelligence artificielle dans un workflow n8n\u00a0?',
    answer:
      'Oui, pour classer, résumer, extraire ou générer du contenu lorsque le résultat peut être contrôlé. Je conserve des règles déterministes et une validation humaine dès que le risque métier le demande.',
  },
  {
    question: 'Que se passe-t-il si une automatisation échoue\u00a0?',
    answer:
      'Un workflow professionnel doit rendre ses erreurs visibles. Je prévois les journaux, alertes, tentatives de reprise et procédures manuelles adaptées pour éviter qu’un échec reste silencieux.',
  },
] as const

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
    serviceType: 'Automatisation de processus avec n8n',
  }),
  createFaqPageJsonLd([...faqItems]),
  createBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: pageTitle, path: pagePath },
  ]),
])

const sectionTitle =
  'text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em]'
const bodyText = 'max-w-[68ch] text-base leading-7 text-base-content/65'
const btnBlue =
  'interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-medium text-white hover:bg-[color:var(--brand-blue-strong)]'
const btnGhost =
  'interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-base-content/70 hover:bg-base-200 hover:text-base-content'

export default function AutomationN8nLyonPage() {
  return (
    <main className="bg-base-100 text-base-content">
      <JsonLd data={pageJsonLd} />
      <ServiceBreadcrumbs title={pageTitle} />

      <section className="qclay-hero relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-20 lg:px-10 lg:pb-28 lg:pt-16">
          <div className="qclay-reveal-stack qclay-reveal-stack--hero flex flex-col justify-center">
            <h1 className="text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.05] tracking-tight">
              Solutions IA et automatisation n8n à Lyon.
            </h1>
            <p className={`mt-6 ${bodyText} md:text-lg md:leading-8`}>
              Je suis Benoit Bruynbroeck, développeur web freelance à Lyon. Je
              me sers de l’IA tous les jours en production. Je conçois des
              assistants IA et des workflows n8n sur mesure pour connecter vos
              outils, fiabiliser les échanges de données et automatiser les
              tâches répétitives, sans perdre le contrôle de vos processus.
            </p>
            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <Link href="/#contact" className={btnBlue}>
                Étudier un processus
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/services" className={btnGhost}>
                Voir les offres
              </Link>
            </div>
          </div>

          <div
            role="img"
            aria-label="Exemple de workflow n8n reliant un formulaire et des e-mails à une base de données et des actions automatisées"
            className="qclay-reveal-stack rounded-xl border border-base-300 bg-base-100 p-5 shadow-[0_20px_60px_oklch(20.8%_0.042_265.755/0.08)] sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-base-300 pb-4">
              <div>
                <p className="text-sm font-medium text-base-content/60">
                  Workflow opérationnel
                </p>
                <p className="mt-1 text-xl font-semibold tracking-tight">n8n</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-base-content/60">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Supervisé
              </span>
            </div>

            <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="grid gap-3">
                <div className="flex items-center gap-3 rounded-lg border border-base-300 px-3 py-3 text-sm font-medium">
                  <FileTextIcon
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.5}
                    className="shrink-0 text-[color:var(--brand-blue-strong)]"
                  />
                  Formulaires
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-base-300 px-3 py-3 text-sm font-medium">
                  <EnvelopeSimpleIcon
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.5}
                    className="shrink-0 text-[color:var(--brand-blue-strong)]"
                  />
                  E-mails
                </div>
              </div>

              <ArrowsClockwiseIcon
                aria-hidden="true"
                size={26}
                strokeWidth={1.5}
                className="text-[color:var(--brand-blue-strong)]"
              />

              <div className="grid gap-3">
                <div className="flex items-center gap-3 rounded-lg border border-base-300 px-3 py-3 text-sm font-medium">
                  <DatabaseIcon
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.5}
                    className="shrink-0 text-[color:var(--brand-blue-strong)]"
                  />
                  CRM à jour
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-base-300 px-3 py-3 text-sm font-medium">
                  <CheckCircleIcon
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.5}
                    className="shrink-0 text-[color:var(--brand-blue-strong)]"
                  />
                  Actions suivies
                </div>
              </div>
            </div>

            <p className="mt-6 border-t border-base-300 pt-4 text-base leading-7 text-base-content/70">
              Déclencheurs, règles métier, contrôles et alertes réunis dans un
              flux documenté.
            </p>
          </div>
        </div>
      </section>

      <section className="qclay-section qclay-scroll-reveal cv-auto py-16 lg:py-20">
        <div className="mx-auto flex max-w-6xl px-6 lg:px-10 flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-base leading-7 text-base-content/65">
            Chaque flux part d’un processus réel. Voyez d’abord à quoi ressemble
            un flux type, du formulaire au CRM.
          </p>
          <Link
            href="#exemple"
            className="interactive shrink-0 text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
          >
            Voir l’exemple →
          </Link>
        </div>
      </section>

      <section id="audit-processus" className="qclay-section py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl px-6 lg:px-10 gap-12 lg:grid-cols-[0.38fr_0.62fr]">
          <div>
            <h2 className={`${sectionTitle}`}>Audit de processus à Lyon.</h2>
          </div>
          <div className="space-y-6">
            <p className={bodyText}>
              Avant de développer, j’examine une tâche précise avec vous&nbsp;:
              qui la réalise, à quelle fréquence, dans quels outils et avec
              quelles exceptions. Le diagnostic permet de décider si une
              automatisation n8n est utile ou si une simplification du processus
              suffit.
            </p>
            <p className={bodyText}>
              Vous obtenez une cartographie du flux, les points de ressaisie,
              les accès et API à vérifier, puis un périmètre de réalisation. Le
              devis distingue la construction du workflow de son
              exploitation&nbsp;: hébergement, abonnements, surveillance et
              maintenance.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <Link
                href="/services/audit-informatique-lyon"
                className="interactive inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                Voir l’offre d’audit informatique à Lyon →
              </Link>
              <Link
                href="/blog/audit-informatique-lyon-processus-automatisation"
                className="interactive inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
              >
                Préparer un audit de vos outils et processus →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="exemple"
        className="qclay-section scroll-mt-24 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <h2 className={`max-w-3xl ${sectionTitle}`}>
            Exemple&nbsp;: du formulaire au CRM.
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Recevoir la demande',
                text: 'Un formulaire déclenche le workflow. Les champs obligatoires sont contrôlés avant toute écriture.',
              },
              {
                title: 'Mettre à jour le CRM',
                text: 'Le contact est recherché pour éviter un doublon. La demande est ajoutée avec son origine et son statut.',
              },
              {
                title: 'Alerter la bonne personne',
                text: 'Une notification transmet les informations utiles au responsable, avec un lien vers la fiche client.',
              },
              {
                title: 'Vérifier la suite',
                text: 'Les échecs sont signalés. Une relance peut être proposée selon une règle validée avec l’équipe.',
              },
            ].map((step, index) => (
              <li key={step.title} className="rounded-xl bg-base-200/70 p-5">
                <p className="text-sm text-[color:var(--brand-blue-strong)]">
                  Étape {index + 1}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 max-w-[68ch] text-base leading-7 text-base-content/70">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
          <p className={`mt-6 ${bodyText}`}>
            Pour valider ce flux, on teste notamment une demande incomplète, un
            contact déjà connu et un CRM temporairement indisponible. Le
            résultat attendu est défini avant la mise en production.
          </p>
        </div>
      </section>
      <section className="qclay-section qclay-scroll-reveal cv-auto py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl px-6 lg:px-10 gap-12 lg:grid-cols-[0.38fr_0.62fr]">
          <div>
            <h2 className={`${sectionTitle}`}>
              n8n comme socle d’intégration lisible.
            </h2>
          </div>

          <div className="space-y-6">
            <p className={bodyText}>
              Une automatisation utile ne consiste pas à empiler des actions.
              Elle doit respecter vos règles métier, gérer les données
              incomplètes et rendre chaque incident visible. Je structure les
              workflows n8n pour qu’ils restent compréhensibles et modifiables.
            </p>
            <p className={bodyText}>
              Mon expérience de développeur full stack me permet d’aller au-delà
              des connecteurs prêts à l’emploi&nbsp;: API REST, webhooks,
              authentification, transformation de données, requêtes SQL et code
              personnalisé lorsque le cas le demande.
            </p>
            <p className={bodyText}>
              L’intelligence artificielle peut enrichir certains flux, mais elle
              n’est jamais ajoutée par principe. Les étapes critiques conservent
              des contrôles explicites et, si nécessaire, une validation
              humaine.
            </p>
          </div>
        </div>
      </section>

      <section className="qclay-section qclay-scroll-reveal cv-auto bg-base-200/50 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className={`${sectionTitle}`}>
              Des flux concrets autour de vos outils existants.
            </h2>
          </div>

          <div className="qclay-reveal-grid mt-10 grid gap-4 sm:grid-cols-2">
            {useCases.map((item) => (
              <article
                key={item.title}
                className="rounded-xl bg-base-200/70 p-5"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-base-content/70">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="qclay-section qclay-scroll-reveal cv-auto py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className={`${sectionTitle}`}>Ce qui est inclus.</h2>
          </div>

          <ul className="qclay-reveal-grid mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-base-200/70 p-5 text-base font-medium leading-7 text-base-content/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="qclay-section qclay-scroll-reveal cv-auto py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className={`${sectionTitle}`}>
              Commencer petit, mesurer, puis étendre.
            </h2>
          </div>

          <ol className="qclay-reveal-grid mt-10 grid gap-4 sm:grid-cols-2">
            {processSteps.map((step, index) => (
              <li key={step.title} className="rounded-xl bg-base-200/70 p-5">
                <p className="text-sm font-semibold text-[color:var(--brand-blue-strong)]">
                  Étape {index + 1}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-base-content/70">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="qclay-section qclay-scroll-reveal cv-auto py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl px-6 lg:px-10 gap-12 lg:grid-cols-[0.38fr_0.62fr]">
          <div>
            <h2 className={`${sectionTitle}`}>Avant d’automatiser avec n8n.</h2>
          </div>

          <div className="qclay-reveal-grid divide-y divide-base-300 border-y border-base-300">
            {faqItems.map((item) => (
              <article key={item.question} className="py-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.question}
                </h3>
                <p className="mt-3 max-w-[68ch] text-base leading-7 text-base-content/70">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RelatedServiceLinks servicePath={pagePath} />
      <ServiceResources servicePath={pagePath} />

      <section className="qclay-section qclay-scroll-reveal cv-auto px-6 py-20 text-center lg:px-10 lg:py-24">
        <div className="qclay-reveal-stack mx-auto max-w-2xl">
          <h2 className={sectionTitle}>
            Quel processus vous fait perdre du temps chaque semaine&nbsp;?
          </h2>
          <p className={`mx-auto mt-5 ${bodyText}`}>
            Décrivez-moi les outils concernés, les actions répétitives et le
            résultat attendu. Je vous réponds sous 24 h ouvrées avec une
            première lecture du flux et de son potentiel d’automatisation.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/#contact" className={btnBlue}>
              Étudier mon processus
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
