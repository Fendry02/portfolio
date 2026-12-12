import Link from 'next/link'

import { Breadcrumbs } from '@/app/components/apso'
import { buildPageMetadata, siteConfig } from '@/app/lib/seo'

const pageTitle = 'Support — QuoiPorter'
const pageDescription =
  "Aide et contact pour QuoiPorter, l'app qui donne la tenue du jour selon la météo."
const pagePath = '/quoiporter/support'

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
const question =
  'border-l-2 border-[color:var(--brand-blue-strong)]/50 pl-4 text-base italic leading-7 text-base-content/65'
const link =
  'interactive font-medium text-[color:var(--brand-blue-strong)] hover:underline'

export default function QuoiPorterSupportPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-24 pt-12 text-base-content lg:pb-32 lg:pt-20">
      <Breadcrumbs
        items={[
          { name: 'QuoiPorter', href: '/quoiporter' },
          { name: 'Support' },
        ]}
      />
      <h1 className="apso-h1 mt-6">Support</h1>
      <p className="apso-lead mt-6 md:text-lg md:leading-8">
        QuoiPorter répond à une seule question&nbsp;: qu’est-ce que je
        mets&nbsp;? Si la réponse te paraît fausse ou si quelque chose bloque,
        écris-nous — on lit tout.
      </p>

      <div className="apso-card mt-12 space-y-10 p-6 sm:p-10">
        <section className={section}>
          <h2 className={heading}>Nous écrire</h2>
          <p className={body}>
            <a href={`mailto:${siteConfig.email}`} className={link}>
              {siteConfig.email}
            </a>
          </p>
          <p className={body}>
            Pour un problème d’affichage, dis-nous ta ville et le moment de la
            journée&nbsp;: c’est presque toujours suffisant pour reproduire le
            souci.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>L’app ne trouve pas ma position</h2>
          <p className={question}>
            «&nbsp;On me demande une ville alors que j’ai un GPS.&nbsp;»
          </p>
          <p className={body}>
            L’autorisation de localisation a probablement été refusée. Tu peux
            la rétablir dans les réglages de ton téléphone, à la fiche de
            QuoiPorter. Ce n’est pas obligatoire&nbsp;: ouvre la recherche de
            ville, tape «&nbsp;Paris&nbsp;», «&nbsp;Lisbonne&nbsp;» ou n’importe
            quel autre nom, et l’app retiendra ce lieu pour les fois suivantes.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>La tenue ne me correspond pas</h2>
          <p className={question}>
            «&nbsp;Je suis toujours plus frileux que ce qu’on me propose.&nbsp;»
          </p>
          <p className={body}>
            Le vestiaire dans lequel les tenues sont choisies est réglable
            depuis l’écran principal. Change-le et la recommandation se
            recalcule aussitôt, pour aujourd’hui comme pour les sept jours
            suivants.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Le widget n’est pas à jour</h2>
          <p className={question}>
            «&nbsp;L’écran d’accueil me montre la tenue d’hier.&nbsp;»
          </p>
          <p className={body}>
            iOS et Android limitent la fréquence à laquelle un widget peut se
            réveiller, pour préserver la batterie — ce n’est pas nous qui
            décidons du rythme. Ouvrir l’app force la mise à jour immédiatement.
            Si le widget reste figé plus d’une journée, dis-le-nous.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Aucune prévision ne s’affiche</h2>
          <p className={question}>«&nbsp;L’écran reste vide.&nbsp;»</p>
          <p className={body}>
            Une connexion internet est nécessaire pour aller chercher le
            bulletin. Les prévisions viennent d’{' '}
            <a
              href="https://open-meteo.com"
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              Open-Meteo
            </a>{' '}
            : si leur service est momentanément indisponible, l’app n’a rien à
            afficher. Réessaye un peu plus tard.
          </p>
        </section>

        <section className={section}>
          <h2 className={heading}>Supprimer mes données</h2>
          <p className={body}>
            Il n’y a rien à supprimer ailleurs que sur ton téléphone&nbsp;: le
            lieu et les préférences ne quittent jamais l’appareil. Désinstaller
            l’app efface tout. Le détail est sur la page{' '}
            <Link href="/quoiporter/confidentialite" className={link}>
              confidentialité
            </Link>
            .
          </p>
        </section>
      </div>

      <p className="mt-10 text-sm text-base-content/60">
        Version 1.0 ·{' '}
        <Link href="/quoiporter/confidentialite" className={link}>
          Confidentialité
        </Link>
      </p>
    </main>
  )
}
