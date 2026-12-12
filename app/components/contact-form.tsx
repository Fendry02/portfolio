'use client'

import {
  Check,
  ChatCircleDots,
  DeviceMobile,
  GlobeHemisphereWest,
  GraduationCap,
  Sparkle,
  type Icon,
} from '@phosphor-icons/react'
import { useActionState, useEffect, useRef } from 'react'

import { submitContact, type ContactState } from '@/app/actions/contact'
import { PROJECT_TYPES } from '@/app/lib/contact-options'

const initialState: ContactState = { status: 'idle' }

const projectTypeIcons: Record<(typeof PROJECT_TYPES)[number], Icon> = {
  'Solutions IA': Sparkle,
  'Site vitrine': GlobeHemisphereWest,
  'Application web et mobile': DeviceMobile,
  'Formation IA': GraduationCap,
  Autre: ChatCircleDots,
}

const fieldBase =
  'w-full rounded-lg border bg-base-100 px-4 py-3 text-base text-base-content transition focus:border-[color:var(--brand-blue)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-blue)]'
const labelBase = 'mb-1.5 block text-sm font-medium text-base-content/75'

function fieldClass(hasError: boolean): string {
  return `${fieldBase} ${hasError ? 'border-red-400' : 'border-base-300'}`
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  )
  const startedAtRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (startedAtRef.current) {
      startedAtRef.current.value = String(Date.now())
    }
  }, [])

  if (state.status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="qclay-feedback-in qclay-subtle-card rounded-xl border border-base-300 bg-base-100 p-8 text-center"
      >
        <p className="text-lg font-semibold tracking-tight">
          Message envoyé, merci&nbsp;!
        </p>
        <p className="mt-2 text-sm leading-6 text-base-content/65">
          Je reviens vers vous sous 24&nbsp;h ouvrées.
        </p>
      </div>
    )
  }

  const errors = state.errors ?? {}

  return (
    <form action={formAction} className="grid gap-4 text-left" noValidate>
      <input ref={startedAtRef} type="hidden" name="_ts" defaultValue="0" />
      {/* Honeypot: off-screen, off accessibility tree, off tab order */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="name" className={labelBase}>
          Nom
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={fieldClass(Boolean(errors.name))}
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelBase}>
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={fieldClass(Boolean(errors.email))}
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <fieldset
        aria-invalid={Boolean(errors.projectType)}
        aria-describedby={errors.projectType ? 'projectType-error' : undefined}
      >
        <legend className={labelBase}>Type de projet</legend>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TYPES.map((type) => {
            const Icon = projectTypeIcons[type]
            return (
              <label key={type} className="qclay-choice">
                <input
                  type="radio"
                  name="projectType"
                  value={type}
                  required
                  className="peer sr-only"
                />
                <span className="qclay-choice-pill inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium">
                  <Icon
                    aria-hidden="true"
                    size={16}
                    weight="regular"
                    className="qclay-choice-icon"
                  />
                  {type}
                  <Check
                    aria-hidden="true"
                    size={14}
                    weight="bold"
                    className="qclay-choice-check"
                  />
                </span>
              </label>
            )
          })}
        </div>
        {errors.projectType && (
          <p id="projectType-error" className="mt-1.5 text-sm text-red-600">
            {errors.projectType}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="message" className={labelBase}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${fieldClass(Boolean(errors.message))} resize-y`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {state.status === 'error' && state.message && (
        <p
          role="alert"
          aria-live="assertive"
          className="qclay-feedback-in text-sm text-red-600"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-medium text-white hover:bg-[color:var(--brand-blue-strong)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? (
          <>
            <span className="qclay-spinner" aria-hidden="true" />
            Envoi…
          </>
        ) : (
          <>
            Envoyer le message
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>
    </form>
  )
}
