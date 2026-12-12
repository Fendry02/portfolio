import Link from 'next/link'

import { Breadcrumbs } from '@/app/components/apso'
import { buildPageMetadata, siteConfig } from '@/app/lib/seo'

const pageTitle = 'Confidentialité — QuoiPorter'
const pageDescription =
  "Ce que QuoiPorter fait de ta position, et tout ce qu'elle ne fait pas."
const pagePath = '/quoiporter/confidentialite'

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  index: false,
})

const section =
  'space-y-3 border-t border-[color:var(--surface-line)] pt-10 first:border-t-0 first:pt-0'
const heading = 'apso-h3 text-2xl'
const body = 'text-base leading-7 text-base-content/70'
const link =
  'interactive font-medium text-[color:var(--brand-blue-strong)] hover:underline'

export default function QuoiPorterConfidentialitePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-24 pt-12 text-base-content lg:pb-32 lg:pt-20">
      <Breadcrumbs
        items={[
          { name: 'QuoiPorter', href: '/quoiporter' },
          { name: 'Confidentialité' },
        ]}
      />
      <h1 className="apso-h1 mt-6">Confidentialité</h1>
      <p className="apso-lead mt-6 md:text-lg md:leading-8">
        L’app n’a pas de compte, pas de serveur et rien à vendre. Voici quand
        même le détail, écrit pour être lu.
      </p>
      <p className="mt-4 text-sm text-base-content/60">
        Dernière mise à jour&nbsp;: 15 août 2026
      </p>

      <div className="apso-card mt-12 space-y-10 p-6 sm:p-10">
        <section className={section}>
          <h2 className={heading}>Ta position</h2>
          <p className={body}>
            Si tu l’autorises, QuoiPorter lit la position de ton appareil pour
            aller chercher la météo de l’endroit où tu te trouves. Les
            coordonnées partent vers{' '}
            <a
              href="https://open-meteo.com"
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              Open-Meteo
            </a>
            , le service de prévisions qui alimente l’app, le temps d’obtenir le
            bulletin. Elles ne sont transmises à personne d’autre, et ne servent
            à rien d’autre.
          </p>
          <p className={body}>
            Tu peux refuser cette autorisation. La recherche de ville te laisse
            alors choisir un lieu à la main, et toutes les fonctions restent
            accessibles.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Ce qui reste sur ton téléphone</h2>
          <p className={body}>
            Le lieu que tu as choisi et tes préférences de garde-robe sont
            enregistrés sur l’appareil, uniquement. Ils ne remontent vers aucun
            serveur et disparaissent le jour où tu supprimes l’app.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Ce que l’app ne fait pas</h2>
          <p className={body}>
            Aucune publicité. Aucun pistage, sous aucune forme. Aucun outil de
            mesure d’audience, même anonyme. Aucun partage ni revente de données
            à des tiers, et aucun profil publicitaire. Rien de tout cela n’est
            dans le code, et aucune dépendance ne pourrait le faire à notre
            place.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Les enfants</h2>
          <p className={body}>
            L’app ne s’adresse pas spécifiquement aux enfants et ne collecte
            sciemment aucune donnée les concernant.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Tes droits</h2>
          <p className={body}>
            Comme rien n’est conservé en dehors de ton téléphone, il n’y a aucun
            dossier à consulter, corriger ou faire effacer chez nous. Supprimer
            l’app efface tout. Si tu veux une confirmation ou poser une
            question, écris-nous.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Nous écrire</h2>
          <p className={body}>
            <a href={`mailto:${siteConfig.email}`} className={link}>
              {siteConfig.email}
            </a>
          </p>
        </section>
      </div>

      <p className="mt-10 text-sm text-base-content/60">
        <Link href="/quoiporter/support" className={link}>
          Support
        </Link>
      </p>
    </main>
  )
}
