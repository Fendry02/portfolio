import Image from 'next/image'
import type { CaseStudy } from '@/app/lib/case-studies'

type Props = {
  caseStudy: CaseStudy
  sizes: string
  priority?: boolean
  className?: string
}

// Fills its (positioned, sized) parent. Website captures cover the frame;
// phone screenshots are shown whole on a soft backdrop, so no line of the
// screen is cut in half.
export default function CaseStudyImage({
  caseStudy,
  sizes,
  priority,
  className = '',
}: Props) {
  const portrait = caseStudy.portraitImage

  if (!portrait) {
    return (
      <Image
        src={caseStudy.image}
        alt={caseStudy.imageAlt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover object-top ${className}`}
      />
    )
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_30%,oklch(86%_0.08_230),oklch(95%_0.03_240)_70%)] p-5 sm:p-6">
      <Image
        src={caseStudy.image}
        alt={caseStudy.imageAlt}
        width={portrait.width}
        height={portrait.height}
        priority={priority}
        sizes="(max-width: 767px) 40vw, 240px"
        className={`h-full w-auto rounded-[1.1rem] shadow-[0_18px_40px_rgba(15,23,42,0.18)] ring-1 ring-black/5 ${className}`}
      />
    </div>
  )
}
