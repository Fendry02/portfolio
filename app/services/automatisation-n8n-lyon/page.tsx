import Link from 'next/link'
import {
  ArrowsClockwiseIcon,
  CheckCircleIcon,
  DatabaseIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
} from '@phosphor-icons/react/dist/ssr'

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

const exampleSteps = [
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
]

const workflowSources = [
  { label: 'Formulaires', icon: FileTextIcon },
  { label: 'E-mails', icon: EnvelopeSimpleIcon },
]

const workflowTargets = [
  { label: 'CRM à jour', icon: DatabaseIcon },
  { label: 'Actions suivies', icon: CheckCircleIcon },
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

const linkClass =
  'interactive inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline'

function WorkflowNode({
  label,
  icon: NodeIcon,
}: {
  label: string
  icon: typeof FileTextIcon
}) {
  return (
    <div className="apso-chip flex items-center gap-3 px-3 py-3 text-sm font-medium">
      <NodeIcon
        aria-hidden="true"
        size={20}
        className="shrink-0 text-[color:var(--brand-blue-strong)]"
      />
      {label}
    </div>
  )
}

export default function AutomationN8nLyonPage() {
  return (
    <main className="text-base-content">
      <JsonLd data={pageJsonLd} />

      <PageHero
        breadcrumbs={[
          { name: 'Accueil', href: '/' },
          { name: 'Services', href: '/services' },
          { name: pageTitle },
        ]}
        title="Solutions IA et automatisation n8n à Lyon."
        intro="Je suis Benoit Bruynbroeck, développeur web freelance à Lyon. Je me sers de l’IA tous les jours en production. Je conçois des assistants IA et des workflows n8n sur mesure pour connecter vos outils, fiabiliser les échanges de données et automatiser les tâches répétitives, sans perdre le contrôle de vos processus."
        actions={
          <ButtonGroup>
            <ButtonLink href="/#contact">Étudier un processus</ButtonLink>
            <ButtonLink href="/services" variant="ghost" icon="right">
              Voir les offres
            </ButtonLink>
          </ButtonGroup>
        }
        aside={
          <div
            role="img"
            aria-label="Exemple de workflow n8n reliant un formulaire et des e-mails à une base de données et des actions automatisées"
            className="apso-card p-5 sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-[color:var(--surface-line)] pb-4">
              <div>
                <p className="text-sm font-medium text-base-content/60">
                  Workflow opérationnel
                </p>
                <p className="apso-h3 mt-1 text-2xl">n8n</p>
              </div>
              <span className="apso-pill text-xs">
                <span className="ml-1 h-2 w-2 rounded-full bg-[color:var(--brand-mint)]" />
                Supervisé
              </span>
            </div>

            <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="grid gap-3">
                {workflowSources.map((node) => (
                  <WorkflowNode key={node.label} {...node} />
                ))}
              </div>

              <span className="grid size-10 place-items-center rounded-full bg-[color:var(--brand-blue)] text-white">
                <ArrowsClockwiseIcon aria-hidden="true" size={20} />
              </span>

              <div className="grid gap-3">
                {workflowTargets.map((node) => (
                  <WorkflowNode key={node.label} {...node} />
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-[color:var(--surface-line)] pt-4 text-base leading-7 text-base-content/65">
              Déclencheurs, règles métier, contrôles et alertes réunis dans un
              flux documenté.
            </p>
          </div>
        }
      >
        <div className="apso-card flex flex-col justify-between gap-5 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-2xl text-base leading-7 text-base-content/65">
            Chaque flux part d’un processus réel. Voyez d’abord à quoi ressemble
            un flux type, du formulaire au CRM.
          </p>
          <Link href="#exemple" className={`${linkClass} shrink-0`}>
            Voir l’exemple →
          </Link>
        </div>
      </PageHero>

      <Section id="audit-processus" labelledBy="n8n-audit-heading">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <h2 id="n8n-audit-heading" className="apso-h2">
            Audit de processus à Lyon
          </h2>
          <div className="space-y-6">
            <p className="apso-lead">
              Avant de développer, j’examine une tâche précise avec vous&nbsp;:
              qui la réalise, à quelle fréquence, dans quels outils et avec
              quelles exceptions. Le diagnostic permet de décider si une
              automatisation n8n est utile ou si une simplification du processus
              suffit.
            </p>
            <p className="apso-lead">
              Vous obtenez une cartographie du flux, les points de ressaisie,
              les accès et API à vérifier, puis un périmètre de réalisation. Le
              devis distingue la construction du workflow de son
              exploitation&nbsp;: hébergement, abonnements, surveillance et
              maintenance.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
              <Link
                href="/services/audit-informatique-lyon"
                className={linkClass}
              >
                Voir l’offre d’audit informatique à Lyon →
              </Link>
              <Link
                href="/blog/audit-informatique-lyon-processus-automatisation"
                className={linkClass}
              >
                Préparer un audit de vos outils et processus →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="exemple"
        labelledBy="n8n-example-heading"
        className="scroll-mt-24"
      >
        <SectionHeader
          id="n8n-example-heading"
          title={<>Exemple&nbsp;: du formulaire au CRM</>}
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exampleSteps.map((step, index) => (
            <li key={step.title} className="apso-card flex flex-col p-6">
              <span className="apso-step-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">
                <span className="sr-only">Étape {index + 1}&nbsp;: </span>
                {step.title}
              </h3>
              <p className="mt-2 leading-7 text-base-content/65">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl leading-7 text-base-content/65">
          Pour valider ce flux, on teste notamment une demande incomplète, un
          contact déjà connu et un CRM temporairement indisponible. Le résultat
          attendu est défini avant la mise en production.
        </p>
      </Section>

      <Section labelledBy="n8n-foundation-heading">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <h2 id="n8n-foundation-heading" className="apso-h2">
            n8n comme socle d’intégration lisible
          </h2>
          <div className="space-y-6">
            <p className="apso-lead">
              Une automatisation utile ne consiste pas à empiler des actions.
              Elle doit respecter vos règles métier, gérer les données
              incomplètes et rendre chaque incident visible. Je structure les
              workflows n8n pour qu’ils restent compréhensibles et modifiables.
            </p>
            <p className="apso-lead">
              Mon expérience de développeur full stack me permet d’aller au-delà
              des connecteurs prêts à l’emploi&nbsp;: API REST, webhooks,
              authentification, transformation de données, requêtes SQL et code
              personnalisé lorsque le cas le demande.
            </p>
            <p className="apso-lead">
              L’intelligence artificielle peut enrichir certains flux, mais elle
              n’est jamais ajoutée par principe. Les étapes critiques conservent
              des contrôles explicites et, si nécessaire, une validation
              humaine.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="n8n-usecases-heading">
        <SectionHeader
          id="n8n-usecases-heading"
          title="Des flux concrets autour de vos outils existants"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {useCases.map((item) => (
            <article key={item.title} className="apso-card p-7">
              <h3 className="text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 leading-7 text-base-content/65">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="n8n-deliverables-heading">
        <div className="apso-card px-6 py-12 sm:px-12 lg:py-16">
          <SectionHeader
            id="n8n-deliverables-heading"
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

      <Section labelledBy="n8n-steps-heading">
        <SectionHeader
          id="n8n-steps-heading"
          title="Commencer petit, mesurer, puis étendre"
        />
        <div className="mt-12">
          <StepCards steps={processSteps} />
        </div>
      </Section>

      <RelatedServiceLinks servicePath={pagePath} />
      <ServiceResources servicePath={pagePath} />

      <FaqSection
        items={faqItems}
        title="Avant d’automatiser avec n8n"
        id="n8n-faq-heading"
      />

      <ContactBand
        title={
          <>Quel processus vous fait perdre du temps chaque semaine&nbsp;?</>
        }
        text="Décrivez-moi les outils concernés, les actions répétitives et le résultat attendu. Je vous réponds sous 24 h ouvrées avec une première lecture du flux et de son potentiel d’automatisation."
        ctaLabel="Étudier mon processus"
      />
    </main>
  )
}
