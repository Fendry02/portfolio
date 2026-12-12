import Image from 'next/image'
import Link from 'next/link'

import type { CaseStudy } from '@/app/lib/case-studies'

type ProjectGridProps = {
  caseStudies: readonly CaseStudy[]
  /** Heading level of each card title, to keep the outline valid. */
  headingLevel?: 'h2' | 'h3'
  /** The first image is above the fold: load it eagerly. */
  priorityFirst?: boolean
}

export function caseStudyHref(caseStudy: CaseStudy) {
  return caseStudy.productPage ?? `/realisations/${caseStudy.slug}`
}

export default function ProjectGrid({
  caseStudies,
  headingLevel: Heading = 'h3',
  priorityFirst = false,
}: ProjectGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {caseStudies.map((caseStudy, index) => (
        <article
          key={caseStudy.slug}
          className="apso-card apso-project apso-link-card p-3"
        >
          <div className="apso-shot aspect-[16/10]">
            <Image
              src={caseStudy.image}
              alt={caseStudy.imageAlt}
              fill
              priority={priorityFirst && index === 0}
              sizes="(max-width: 768px) 100vw, 560px"
              className={
                caseStudy.portraitImage
                  ? 'object-contain py-4'
                  : 'object-cover object-top'
              }
            />
          </div>
          <div className="px-2 pb-2 pt-5">
            <Heading className="text-lg font-semibold tracking-tight">
              <Link
                href={caseStudyHref(caseStudy)}
                className="apso-stretched interactive focus-visible:outline-none"
              >
                {caseStudy.title}
              </Link>
            </Heading>
            <p className="mt-1 text-sm text-base-content/60">
              {caseStudy.scope}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <p className="apso-chip text-sm">
                <span className="block text-base-content">
                  {caseStudy.sector}
                </span>
                <span className="text-base-content/55">{caseStudy.city}</span>
              </p>
              <p className="apso-chip text-sm">
                <span className="block text-base-content">
                  {caseStudy.stack[0]}
                </span>
                <span className="text-base-content/55">
                  {caseStudy.stack.slice(1).join(' · ')}
                </span>
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
