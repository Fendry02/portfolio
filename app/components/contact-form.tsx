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
  'w-full rounded-lg border bg-base-100 px-4 py-3 text-base text-base-content focus:border-[color:var(--brand-blue)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-blue)]'
const labelBase = 'mb-1.5 block text-sm font-medium text-base-content/75'
// Every field keeps one line under it for its error, empty until needed, so
// an error arriving from the server never pushes the submit button down.
const errorLine = 'mt-1 min-h-5 text-sm leading-5 text-red-600'

function fieldClass(hasError: boolean): string {
  return `${fieldBase} ${hasError ? 'border-red-600 aria-invalid:focus:border-red-600 aria-invalid:focus:ring-red-600/30' : 'border-base-300'}`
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

  const sent = state.status === 'success'
  const errors = state.errors ?? {}

  // The thank-you card takes the form's place in the same grid cell, and the
  // hidden form keeps holding its height, so the page below doesn't jump up.
  return (
    <div className="grid *:[grid-area:1/1]">
      <form
        action={formAction}
        className={`grid text-left ${sent ? 'invisible' : ''}`}
        inert={sent}
        noValidate
      >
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
            maxLength={80}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass(Boolean(errors.name))}
          />
          <p id={errors.name ? 'name-error' : undefined} className={errorLine}>
            {errors.name}
          </p>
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
          <p
            id={errors.email ? 'email-error' : undefined}
            className={errorLine}
          >
            {errors.email}
          </p>
        </div>

        <fieldset
          aria-invalid={Boolean(errors.projectType)}
          aria-describedby={
            errors.projectType ? 'projectType-error' : undefined
          }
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
          <p
            id={errors.projectType ? 'projectType-error' : undefined}
            className={errorLine}
          >
            {errors.projectType}
          </p>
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
          <p
            id={errors.message ? 'message-error' : undefined}
            className={errorLine}
          >
            {errors.message}
          </p>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-medium text-white enabled:hover:bg-[color:var(--brand-blue-hover)] disabled:cursor-not-allowed disabled:opacity-70"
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

        <p role="alert" aria-live="assertive" className={`mt-2 ${errorLine}`}>
          {state.status === 'error' && state.message && (
            <span className="qclay-feedback-in block">{state.message}</span>
          )}
        </p>
      </form>

      {sent && (
        <div
          role="status"
          aria-live="polite"
          className="qclay-feedback-in flex flex-col justify-center rounded-xl border border-base-300 bg-base-100 p-8 text-center"
        >
          <p className="text-lg font-semibold tracking-tight">
            Message envoyé, merci&nbsp;!
          </p>
        </div>
      )}
    </div>
  )
}
