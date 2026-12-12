import Link from 'next/link'

import {
  getRelatedServices,
  getServiceResources,
  type ServicePath,
} from '@/app/lib/service-navigation'

import { Breadcrumbs, Section } from './apso'

type ServiceNavigationProps = {
  servicePath: ServicePath
}

export function ServiceBreadcrumbs({ title }: { title: string }) {
  return (
    <Breadcrumbs
      items={[
        { name: 'Accueil', href: '/' },
        { name: 'Services', href: '/services' },
        { name: title },
      ]}
    />
  )
}

export function RelatedServiceLinks({ servicePath }: ServiceNavigationProps) {
  const relatedServices = getRelatedServices(servicePath)

  return (
    <Section labelledBy="related-services-heading">
      <h2 id="related-services-heading" className="apso-h2 max-w-2xl">
        Deux services pour aller plus loin
      </h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {relatedServices.map((service) => (
          <article
            key={service.href}
            className="apso-card apso-link-card flex flex-col p-7"
          >
            <h3 className="text-xl font-semibold tracking-tight">
              <Link
                href={service.href}
                className="apso-stretched interactive focus-visible:outline-none"
              >
                {service.title}
              </Link>
            </h3>
            <p className="mt-2 leading-7 text-base-content/65">
              {service.description}
            </p>
            <span
              aria-hidden="true"
              className="mt-auto pt-6 text-sm font-medium text-[color:var(--brand-blue-strong)]"
            >
              Découvrir ce service →
            </span>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function ServiceResources({ servicePath }: ServiceNavigationProps) {
  const resources = getServiceResources(servicePath)

  if (resources.length === 0) {
    return null
  }

  return (
    <Section labelledBy="service-resources-heading">
      <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
        <h2 id="service-resources-heading" className="apso-h2">
          Des guides pour préparer votre projet
        </h2>
        <div className="grid gap-3">
          {resources.map((resource) => (
            <article
              key={resource.href}
              className="apso-card apso-link-card p-6"
            >
              <h3 className="text-lg font-semibold tracking-tight">
                <Link
                  href={resource.href}
                  className="apso-stretched interactive focus-visible:outline-none"
                >
                  {resource.title}
                </Link>
              </h3>
              <p className="mt-2 leading-7 text-base-content/65">
                {resource.description}
              </p>
              <span
                aria-hidden="true"
                className="mt-4 inline-flex text-sm font-medium text-[color:var(--brand-blue-strong)]"
              >
                Lire le guide →
              </span>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
