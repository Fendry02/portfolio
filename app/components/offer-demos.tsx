'use client'

import {
  Check,
  EnvelopeSimple,
  PaperPlaneTilt,
  Sparkle,
} from '@phosphor-icons/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

type DemoKind = 'ai' | 'website' | 'app' | 'training'

/**
 * Plays once the first time the figure is on screen while its offer is open.
 * Closing the offer drops the class, so reopening it replays the demo.
 */
function usePlay(active: boolean) {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, playing: active && seen }
}

function Frame({
  active,
  caption,
  children,
}: {
  active: boolean
  caption: string
  children: ReactNode
}) {
  const { ref, playing } = usePlay(active)

  return (
    <figure
      ref={ref}
      className={`qclay-demo mt-6 overflow-hidden rounded-2xl p-4 text-white sm:p-5 ${
        playing ? 'is-playing' : ''
      }`}
    >
      <figcaption className="flex items-center gap-2 text-[13px] font-medium text-white/75">
        <Sparkle
          aria-hidden="true"
          size={14}
          weight="fill"
          color="currentColor"
        />
        {caption}
      </figcaption>
      {children}
    </figure>
  )
}

function Step({ index, children }: { index: number; children: ReactNode }) {
  return (
    <li
      className="qclay-demo-step flex items-center gap-2.5 text-sm leading-5"
      style={{ '--i': index } as React.CSSProperties}
    >
      <span
        aria-hidden="true"
        className="qclay-demo-dot flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
      >
        <Check size={11} weight="bold" color="currentColor" />
      </span>
      <span>{children}</span>
    </li>
  )
}

function AiDemo({ active }: { active: boolean }) {
  return (
    <Frame
      active={active}
      caption={'Exemple\u00a0: un assistant IA au travail'}
    >
      <p className="mt-3 rounded-lg bg-white/10 px-3.5 py-2.5 text-sm leading-5">
        «&nbsp;Prépare les réponses aux demandes de devis de ce matin.&nbsp;»
      </p>
      <div className="qclay-demo-track mt-3.5" aria-hidden="true">
        <span />
      </div>
      <ol className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
        <Step index={0}>18 e-mails lus</Step>
        <Step index={1}>5 demandes de devis repérées</Step>
        <Step index={2}>Prix vérifiés dans le catalogue</Step>
        <Step index={3}>5 réponses à valider</Step>
      </ol>
    </Frame>
  )
}

function WebsiteDemo({ active }: { active: boolean }) {
  return (
    <Frame
      active={active}
      caption={'Exemple\u00a0: votre site reçoit sa première demande'}
    >
      <div
        className="relative mt-3 overflow-hidden rounded-lg bg-white/[0.06]"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-2 text-[11px] text-white/55">
            votre-entreprise.fr
          </span>
        </div>
        <div className="flex flex-col gap-2 p-3.5">
          <span
            className="qclay-demo-block h-2.5 w-3/5 rounded-full"
            style={{ '--i': 0 } as React.CSSProperties}
          />
          <span
            className="qclay-demo-block h-2 w-4/5 rounded-full"
            style={{ '--i': 1 } as React.CSSProperties}
          />
          <span
            className="qclay-demo-block h-2 w-2/3 rounded-full"
            style={{ '--i': 1.5 } as React.CSSProperties}
          />
          <span
            className="qclay-demo-block qclay-demo-block--cta mt-1 h-6 w-28 rounded-md"
            style={{ '--i': 2 } as React.CSSProperties}
          />
        </div>
        <div
          className="qclay-demo-toast absolute bottom-3 right-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-[13px] font-medium text-slate-900 shadow-[0_12px_30px_-10px_rgb(0_0_0/0.5)]"
          style={{ '--i': 3.2 } as React.CSSProperties}
        >
          <EnvelopeSimple size={15} weight="bold" color="currentColor" />
          Nouvelle demande de devis
        </div>
      </div>
      <p className="sr-only">
        Un site se construit, puis une demande de devis arrive.
      </p>
    </Frame>
  )
}

function AppDemo({ active }: { active: boolean }) {
  const rows = [
    ['Parquet chêne, 32 m²', '1 280 €'],
    ['Plinthes, 24 m', '216 €'],
    ['Déplacement', '45 €'],
  ]

  return (
    <Frame
      active={active}
      caption={'Exemple\u00a0: un devis fait sur le chantier'}
    >
      <div className="mt-3 rounded-lg bg-white/[0.06] p-3.5">
        <ul className="flex flex-col gap-1.5">
          {rows.map(([label, price], index) => (
            <li
              key={label}
              className="qclay-demo-step flex items-center justify-between gap-4 text-sm leading-5"
              style={{ '--i': index } as React.CSSProperties}
            >
              <span>{label}</span>
              <span className="tabular-nums">{price}</span>
            </li>
          ))}
        </ul>
        <div
          className="qclay-demo-step mt-2.5 flex items-center justify-between border-t border-white/15 pt-2.5 text-sm font-semibold"
          style={{ '--i': 3 } as React.CSSProperties}
        >
          <span>Total TTC</span>
          <span className="tabular-nums">1 541 €</span>
        </div>
      </div>
      <p
        className="qclay-demo-chip mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium"
        style={{ '--i': 4 } as React.CSSProperties}
      >
        <PaperPlaneTilt
          aria-hidden="true"
          size={13}
          weight="bold"
          color="currentColor"
        />
        Envoyé au client
      </p>
    </Frame>
  )
}

function TrainingDemo({ active }: { active: boolean }) {
  const parts = [
    ['Rôle', 'assistant commercial'],
    ['Contexte', 'facture en retard'],
    ['Ton', 'courtois et ferme'],
    ['Format', '5 lignes'],
  ]

  return (
    <Frame
      active={active}
      caption={'Exemple\u00a0: un prompt, avant et après la formation'}
    >
      <p className="qclay-demo-before mt-3 text-sm leading-5 text-white/60">
        «&nbsp;Écris un mail à un client.&nbsp;»
      </p>
      <ul className="mt-2.5 flex flex-wrap gap-1.5">
        {parts.map(([label, value], index) => (
          <li
            key={label}
            className="qclay-demo-step rounded-md bg-white/10 px-2.5 py-1 text-[13px] leading-5"
            style={{ '--i': index } as React.CSSProperties}
          >
            <span className="qclay-demo-label font-semibold">{label}</span>{' '}
            {value}
          </li>
        ))}
      </ul>
      <p
        className="qclay-demo-chip mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium"
        style={{ '--i': 4 } as React.CSSProperties}
      >
        <Check
          aria-hidden="true"
          size={13}
          weight="bold"
          color="currentColor"
        />
        Brouillon prêt, à relire avant l’envoi
      </p>
    </Frame>
  )
}

export default function OfferDemo({
  kind,
  active,
}: {
  kind: DemoKind
  active: boolean
}) {
  if (kind === 'ai') return <AiDemo active={active} />
  if (kind === 'website') return <WebsiteDemo active={active} />
  if (kind === 'app') return <AppDemo active={active} />
  return <TrainingDemo active={active} />
}
