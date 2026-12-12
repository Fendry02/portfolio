import { MapPinIcon } from '@phosphor-icons/react/dist/ssr'
import Image from 'next/image'

import profile from '@/public/profile.jpg'

import RevealWords from './reveal-words'
import type { WordSegment } from './reveal-words'

const headline: readonly WordSegment[] = [
  { text: 'Développeur' },
  { text: 'web' },
  { text: 'freelance' },
  { text: 'à' },
  { text: 'Lyon.', accent: true },
]

const accent = 'var(--brand-blue)'

export default function ScrollStory() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="qclay-hero-story"
      data-qclay-scroll-story
      data-story-steps="3"
    >
      <div className="qclay-hero-story-stage">
        <div className="qclay-hero-story-art" aria-hidden="true">
          <span className="qclay-story-shape qclay-story-shape--blue" />
          <span className="qclay-story-shape qclay-story-shape--mint" />
          <span className="qclay-story-shape qclay-story-shape--violet" />
          <span className="qclay-story-shape qclay-story-shape--light" />
        </div>

        <div className="qclay-story-frame qclay-story-frame--intro mx-auto w-full max-w-6xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(3.2rem,7.4vw,6rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-base-content"
            >
              <RevealWords segments={headline} baseDelayMs={80} stepMs={34} />
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-base-content/72 md:text-lg md:leading-8">
              Je suis Benoit Bruynbroeck. Je crée des sites, des applications et
              des solutions d’IA sur mesure pour les entreprises et les
              particuliers. Depuis Lyon, je vous accompagne du cadrage à la mise
              en ligne.
            </p>
            <a
              href="#contact"
              className="interactive mt-8 inline-flex items-center gap-2 rounded-lg bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-medium text-white hover:bg-[color:var(--brand-blue-strong)]"
            >
              Discuter de mon projet
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="qclay-story-scroll-hint mt-12 text-sm text-base-content/60">
            Faites défiler pour entrer dans le projet
          </p>
        </div>

        <div className="qclay-story-frame qclay-story-frame--build mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div>
            <h2 className="font-display max-w-xl text-[clamp(2.6rem,5.2vw,5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-base-content">
              On commence par votre besoin.
            </h2>
            <p className="mt-7 max-w-md text-base leading-7 text-base-content/72 md:text-lg md:leading-8">
              Je pars de votre offre et de vos priorités, puis je cherche le
              chemin le plus simple vers l’action.
            </p>
          </div>
          <div className="qclay-story-services grid gap-x-6 gap-y-3 sm:grid-cols-2">
            <div>
              <strong>IA</strong>
              <span>Des assistants qui travaillent pour vous.</span>
            </div>
            <div>
              <strong>Automatisation</strong>
              <span>Du temps rendu à votre équipe.</span>
            </div>
            <div>
              <strong>Site</strong>
              <span>Une présence qui inspire confiance.</span>
            </div>
            <div>
              <strong>App</strong>
              <span>Un outil qui suit votre métier.</span>
            </div>
          </div>
        </div>

        <div className="qclay-story-frame qclay-story-frame--impact mx-auto grid w-full max-w-6xl items-center gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
          <div className="qclay-story-portrait relative mx-auto aspect-square w-full max-w-[18rem]">
            <Image
              src={profile}
              alt="Portrait de Benoit Bruynbroeck, développeur full stack JavaScript"
              fill
              sizes="(max-width: 640px) 288px, 320px"
              className="rounded-[38%_62%_55%_45%/48%_42%_58%_52%] object-cover object-[center_32%]"
            />
            <div className="absolute -right-4 top-6 inline-flex items-center gap-1.5 rounded-full border border-base-content/10 bg-base-100/90 px-3 py-1.5 text-[13px] font-medium text-base-content/70 shadow-[0_14px_35px_oklch(20.8%_0.042_265.755/0.12)] backdrop-blur-md">
              <MapPinIcon
                aria-hidden="true"
                size={12}
                weight="regular"
                strokeWidth={1.5}
                color={accent}
              />
              Lyon, France
            </div>
          </div>
          <div>
            <p className="font-display text-[clamp(3.2rem,7.5vw,6rem)] font-semibold leading-none tracking-[-0.04em] text-[color:var(--brand-blue-strong)]">
              <span data-motion-count="10">10</span>
              <span className="align-top text-[0.45em]">+</span>
            </p>
            <h2 className="font-display mt-4 max-w-xl text-[clamp(2.4rem,4.6vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-base-content">
              ans à livrer des produits utiles.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-7 text-base-content/72 md:text-lg md:leading-8">
              Je maîtrise l’IA et je m’en sers tous les jours en production. Je
              sais où elle fait gagner du temps, et où elle n’a rien à faire.
              Ensuite, je vous laisse la main.
            </p>
          </div>
        </div>

        <p className="qclay-story-count" aria-hidden="true">
          <span data-story-count>1</span> sur 3
        </p>
      </div>
    </section>
  )
}
