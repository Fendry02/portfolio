import type { CSSProperties } from 'react'

import OfferDemo from '@/app/components/offer-demos'
import ServicePage from '@/app/components/service-page'
import { buildPageMetadata, serviceRoutes } from '@/app/lib/seo'

const pagePath = serviceRoutes.itAuditLyon
const pageTitle = 'Audit informatique à Lyon : outils et processus'
const pageDescription =
  'Audit informatique à Lyon pour PME et indépendants : logiciels, échanges de données, ressaisies et tâches à automatiser. Un diagnostic avant d’investir.'

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
})

export default function ItAuditLyonPage() {
  return (
    <ServicePage
      path={pagePath}
      title={pageTitle}
      description={pageDescription}
      hero="Audit informatique à Lyon."
      intro="J’examine avec vous les logiciels de votre PME et la façon dont l’information circule entre eux&nbsp;: qui ressaisit quoi, où les demandes se perdent, quelles tâches reviennent chaque semaine. Vous repartez avec un diagnostic clair et un premier périmètre, pour décider quoi simplifier, connecter ou automatiser avant d’engager un budget."
      problemTitle="Quel audit informatique cherchez-vous&nbsp;?"
      problem={[
        'Le terme « audit informatique » recouvre plusieurs métiers. Mon diagnostic porte sur les outils métier et les processus : CRM, formulaires, tableurs, facturation, messagerie, et les échanges de données entre eux. C’est là que se cachent la plupart des ressaisies, des oublis et des tâches qu’on pourrait automatiser.',
        'Je ne réalise pas d’audit de cybersécurité, de réseau ou de parc de postes. Si votre priorité est une intrusion, une sauvegarde de postes ou un réseau défaillant, un spécialiste de ce périmètre sera plus utile. Je peux en revanche vérifier les accès, les comptes partagés et les données sensibles qui transitent dans les processus étudiés.',
      ]}
      deliverables={[
        'Inventaire des logiciels utilisés et de leurs rôles',
        'Cartographie des flux de données entre les outils',
        'Repérage des ressaisies, doublons et validations manuelles',
        'Vérification des API, exports et droits d’accès disponibles',
        'Estimation du temps passé sur les tâches répétitives',
        'Priorités et premier périmètre d’automatisation chiffrable',
      ]}
      processSteps={[
        {
          title: 'Choisir le périmètre',
          text: 'Nous partons d’un ou plusieurs processus qui coûtent du temps ou provoquent des erreurs : demandes entrantes, devis, facturation, reporting.',
        },
        {
          title: 'Observer le fonctionnement réel',
          text: 'Un échange avec les personnes qui font le travail, à partir d’exemples anonymisés. Aucun mot de passe n’est demandé à cette étape.',
        },
        {
          title: 'Vérifier les outils',
          text: 'Pour chaque logiciel concerné, je regarde ce qui peut être connecté : API, exports, limites d’usage, format des données.',
        },
        {
          title: 'Restituer et prioriser',
          text: 'Vous recevez la cartographie, les difficultés constatées et les pistes classées par intérêt et difficulté, y compris celles qui ne demandent aucun développement.',
        },
      ]}
      audiences={[
        {
          title: 'PME et TPE',
          text: 'Les outils se sont ajoutés au fil des années et l’équipe compense par des copier-coller. Vous voulez savoir où agir en premier.',
        },
        {
          title: 'Dirigeants avant un projet',
          text: 'Vous hésitez entre un nouveau logiciel, une automatisation ou un outil sur mesure. L’audit sert à trancher avec des faits.',
        },
        {
          title: 'Indépendants et cabinets',
          text: 'Vos journées se remplissent de tâches administratives répétées. Un regard extérieur aide à les réduire sans tout changer.',
        },
        {
          title: 'Équipes qui veulent automatiser',
          text: 'Vous avez déjà des idées de workflows n8n ou Make. L’audit vérifie qu’elles reposent sur des données et des règles fiables.',
        },
      ]}
      faqItems={[
        {
          question: 'Quelle différence avec un audit de cybersécurité ?',
          answer:
            'Un audit de cybersécurité teste la protection de votre réseau, de vos postes et de vos accès contre les attaques. Mon audit porte sur l’organisation de vos outils et de vos processus : comment l’information circule, ce qui est ressaisi et ce qui peut être automatisé. Pour la sécurité du réseau ou du parc, adressez-vous à un spécialiste.',
        },
        {
          question: 'Que faut-il préparer avant l’audit ?',
          answer:
            'La liste des logiciels utilisés, un exemple anonymisé de demande ou de dossier traité, le volume sur une période représentative et les erreurs les plus fréquentes. Le guide sur les processus à automatiser, dans les ressources de cette page, détaille ces éléments.',
        },
        {
          question: 'L’audit débouche-t-il forcément sur un développement ?',
          answer:
            'Non. Certaines tâches peuvent être supprimées ou simplifiées sans rien développer. Quand une automatisation ou un outil sur mesure est pertinent, le diagnostic sert de base à un devis précis.',
        },
        {
          question: 'Intervenez-vous en dehors de Lyon ?',
          answer:
            'Je travaille depuis Lyon. Selon le projet, les échanges peuvent aussi se faire à distance, en partage d’écran avec les personnes concernées.',
        },
      ]}
      visual={
        <div
          className="w-full max-w-md [&>figure]:mt-0"
          style={{ '--accent': 'var(--brand-violet)' } as CSSProperties}
        >
          <OfferDemo kind="ai" active />
        </div>
      }
      relatedCaseStudies={[]}
    />
  )
}
