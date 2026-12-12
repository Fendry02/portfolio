import Image from 'next/image'
import Link from 'next/link'

import BrandLogo from './brand-logo'
import { serviceRoutes, siteConfig } from '@/app/lib/seo'
import github from '@/public/socials/github.svg'
import linkedin from '@/public/socials/linkedin.svg'
import facebook from '@/public/socials/facebook.svg'

const currentYear = 2026

const socials = [
  {
    href: 'https://github.com/Fendry02',
    src: github,
    alt: 'GitHub - Benoit Bruynbroeck',
  },
  {
    href: 'https://www.linkedin.com/in/benoit-bruynbroeck-a21214b4/',
    src: linkedin,
    alt: 'LinkedIn - Benoit Bruynbroeck',
  },
  {
    href: 'https://www.facebook.com/benoit.bruynbroeck/',
    src: facebook,
    alt: 'Facebook - Benoit Bruynbroeck',
  },
]

const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Tous les services', href: '/services' },
  {
    label: 'Solutions IA et automatisation n8n',
    href: serviceRoutes.automationN8nLyon,
  },
  { label: 'Site web vitrine', href: serviceRoutes.websiteCreationLyon },
  { label: 'Application web et mobile', href: serviceRoutes.customAppLyon },
  { label: 'Formation IA', href: serviceRoutes.aiTrainingLyon },
  { label: 'Audit informatique', href: serviceRoutes.itAuditLyon },
  { label: 'Réalisations', href: '/realisations' },
  { label: 'Guides', href: '/blog' },
  { label: 'Parcours', href: '/jobs' },
  { label: 'Contact', href: '/#contact' },
]

const legalLinks = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
]

const linkClass =
  'interactive text-sm text-base-content/60 hover:text-base-content'
const columnTitle = 'text-sm font-semibold text-base-content/80'

export default function Footer() {
  return (
    <footer className="qclay-site-footer border-t border-base-300">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm sm:col-span-2 lg:col-span-1">
            <BrandLogo size="sm" />
            <p className="mt-4 text-sm leading-6 text-base-content/60">
              Développeur web freelance à Lyon&nbsp;: sites, applications et
              solutions IA sur mesure, pour les entreprises et les particuliers.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="interactive mt-4 inline-block text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.googleBusinessProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="interactive mt-2 block text-sm text-base-content/60 hover:text-base-content hover:underline"
            >
              Voir la fiche Google et les avis ↗
            </a>
          </div>

          <nav aria-label="Navigation de pied de page">
            <p className={columnTitle}>Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Informations légales">
            <p className={columnTitle}>Légal</p>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-base-300 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-base-content/60">
            © {currentYear} {siteConfig.name}. Conçu et développé par mes soins.
          </p>
          <div className="-mr-2.5 flex items-center gap-1 max-sm:-ml-2.5">
            {socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="interactive grid size-9 place-items-center opacity-50 hover:opacity-100"
                aria-label={s.alt}
              >
                <Image
                  src={s.src}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
