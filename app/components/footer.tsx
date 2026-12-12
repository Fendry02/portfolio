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

export default function Footer() {
  return (
    <footer className="px-4 pb-4">
      <div className="apso-card mx-auto max-w-6xl px-6 py-12 lg:px-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <nav aria-label="Navigation de pied de page">
            <ul className="grid gap-2 sm:grid-cols-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="apso-footer-link interactive"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid content-start gap-8 sm:grid-cols-2">
            <div>
              <BrandLogo size="sm" />
              <p className="mt-4 text-sm leading-6 text-base-content/65">
                Développeur web freelance à Lyon&nbsp;: sites, applications et
                solutions IA sur mesure, pour les entreprises et les
                particuliers.
              </p>
            </div>
            <div>
              <p className="apso-h3 text-2xl">Lyon</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="interactive mt-3 block text-sm text-base-content/70 hover:text-base-content"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.phone.href}
                className="interactive mt-1.5 block text-sm text-base-content/70 hover:text-base-content"
              >
                {siteConfig.phone.display}
              </a>
              <a
                href={siteConfig.googleBusinessProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="interactive mt-1.5 block text-sm text-base-content/70 hover:text-base-content"
              >
                Fiche Google et avis ↗
              </a>
              <p className="mt-1.5 text-sm text-base-content/50">
                Sur place à Lyon, à distance partout en France
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-[color:var(--surface-line)] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-base-content/50">
            <p>
              © {currentYear} {siteConfig.name}
            </p>
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="interactive hover:text-base-content"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="apso-social interactive"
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
