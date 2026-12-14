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
          // An odd count would leave the last card alone on the left: center
          // it on its own row instead, at the same size as the others.
          className={`apso-card apso-project apso-link-card p-3 ${
            index === caseStudies.length - 1 && caseStudies.length % 2 === 1
              ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.5rem)]'
              : ''
          }`}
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
            <Heading className="apso-card-title">
              <Link
                href={caseStudyHref(caseStudy)}
                className="apso-stretched focus-visible:outline-none"
              >
                {caseStudy.title}
              </Link>
            </Heading>
          </div>
        </article>
      ))}
    </div>
  )
}
