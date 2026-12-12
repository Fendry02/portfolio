import Image, { type StaticImageData } from 'next/image'

import electreauLogo from '@/public/works/electreau.png'
import maraLogo from '@/public/works/mara-logo.webp'
import vikoLogo from '@/public/works/viko.jpg'

type Testimonial = {
  quote: string
  name: string
  role?: string
  company: string
  logo: StaticImageData
  logoAlt: string
  siteHref: string
  siteLabel: string
  /** Spans the full row above the others. */
  featured?: boolean
}

const accent = 'var(--brand-blue)'

const testimonials: Testimonial[] = [
  {
    quote:
      'Je suis super contente d’avoir rencontré Benoit, qui m’a aidée au-delà de la simple demande et m’a accompagnée sur la stratégie de lancement d’entreprise.',
    name: 'Sandra',
    role: 'Fondatrice',
    company: 'Mara Lingerie',
    logo: maraLogo,
    logoAlt: 'Logo Mara Lingerie',
    siteHref: 'https://mara-lingerie.fr',
    siteLabel: 'mara-lingerie.fr',
    featured: true,
  },
  {
    quote:
      'Le site nous donne une image plus professionnelle et facilite les premiers échanges avec les clients.',
    name: 'Thibaut Cuny',
    role: 'Gérant',
    company: 'Electreau Lyon',
    logo: electreauLogo,
    logoAlt: 'Logo Electreau Lyon',
    siteHref: 'https://www.electreau-lyon.fr/',
    siteLabel: 'electreau-lyon.fr',
  },
  {
    quote:
      'Benoit a cadré le besoin rapidement, puis livré une solution claire et facile à gérer.',
    name: 'Victor Cavrois',
    role: 'Gérant',
    company: 'Chez Viko',
    logo: vikoLogo,
    logoAlt: 'Logo Chez Viko',
    siteHref: 'https://chezviko.fr',
    siteLabel: 'chezviko.fr',
  },
]

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="qclay-section qclay-flow-section qclay-flow-voices qclay-scroll-reveal cv-auto py-24 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <h2
            id="testimonials-heading"
            className="font-display text-[clamp(2.4rem,5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
          >
            Ce qu’en disent mes clients.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-base-content/70 md:text-lg md:leading-8">
            Des retours de clients que j’ai accompagnés, sur leur site comme sur
            le lancement de leur activité.
          </p>
        </div>

        <div
          className="qclay-reveal-grid mt-10 grid gap-6 md:grid-cols-2"
          data-motion="settle"
        >
          {testimonials.map((testimonial) => (
            <figure
              key={`${testimonial.name}-${testimonial.company}`}
              className={`qclay-voice relative flex h-full flex-col p-7 sm:p-9 ${
                testimonial.featured ? 'md:col-span-2' : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="font-display text-6xl leading-none opacity-20"
                style={{ color: accent }}
              >
                “
              </span>
              <blockquote className="-mt-3 mb-8 text-lg font-medium leading-8 tracking-tight text-base-content/85 sm:text-xl sm:leading-9">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-base-300 pt-6">
                <Image
                  src={testimonial.logo}
                  alt={testimonial.logoAlt}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-lg border border-base-300 object-cover"
                />
                <span className="min-w-0 flex-1 basis-40 text-sm">
                  <span className="block font-semibold text-base-content">
                    {testimonial.name}
                  </span>
                  <span className="block text-base-content/65">
                    {testimonial.role
                      ? `${testimonial.role}, ${testimonial.company}`
                      : testimonial.company}
                  </span>
                </span>
                <a
                  href={testimonial.siteHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Voir le site de ${testimonial.company}`}
                  className="interactive ml-auto inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
                >
                  {testimonial.siteLabel}
                  <span aria-hidden="true">↗</span>
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
