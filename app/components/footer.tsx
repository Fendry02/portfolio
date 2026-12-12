import Image from 'next/image'
import Link from 'next/link'

import BrandLogo from './brand-logo'
import { serviceRoutes, siteConfig } from '@/app/lib/seo'
import github from '@/public/socials/github.svg'
import linkedin from '@/public/socials/linkedin.svg'
import facebook from '@/public/socials/facebook.svg'

const currentYear = new Date().getFullYear()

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

const linkGroups = [
  {
    title: 'Services',
    links: [
      { label: 'Tous les services', href: '/services' },
      {
        label: 'Solutions IA et automatisation n8n',
        href: serviceRoutes.automationN8nLyon,
      },
      { label: 'Site web vitrine', href: serviceRoutes.websiteCreationLyon },
      { label: 'Application web et mobile', href: serviceRoutes.customAppLyon },
      { label: 'Formation IA', href: serviceRoutes.aiTrainingLyon },
      { label: 'Audit informatique', href: serviceRoutes.itAuditLyon },
    ],
  },
  {
    title: 'Navigation',
    links: [
      { label: 'Accueil', href: '/' },
      { label: 'Réalisations', href: '/realisations' },
      { label: 'Guides', href: '/blog' },
      { label: 'Parcours', href: '/jobs' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
]

const legalLinks = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
]

export default function Footer() {
  return (
    <footer className="px-4 pb-4 pt-4">
      <div className="apso-card mx-auto max-w-6xl px-6 py-12 lg:px-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr_0.8fr] lg:gap-16">
          <div className="max-w-sm">
            <BrandLogo size="sm" />
            <p className="mt-4 text-sm leading-6 text-base-content/65">
              Développeur web freelance à Lyon&nbsp;: sites, applications et
              solutions IA sur mesure, pour les entreprises et les particuliers.
            </p>
            <ul className="mt-6 grid gap-1.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="apso-footer-link interactive"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phone.href}
                  className="apso-footer-link interactive"
                >
                  {siteConfig.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="apso-footer-link interactive"
                >
                  Fiche Google et avis ↗
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-base-content/50">
              Sur place à Lyon, à distance partout en France
            </p>
          </div>

          <nav
            aria-label="Navigation de pied de page"
            className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-[1fr_0.8fr] lg:gap-16"
          >
            {linkGroups.map((group) => (
              <div key={group.title}>
                <p className="apso-footer-title">{group.title}</p>
                <ul className="mt-4 grid gap-2.5 text-sm">
                  {group.links.map((link) => (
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
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-5 border-t border-[color:var(--surface-line)] pt-6 sm:flex-row sm:items-center">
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
