import { formations } from '@/data/formations'
import type { ContactPayload } from '@/types'

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>

function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  if (digits.startsWith('33')) return digits.length === 11
  return digits.length === 10 && digits.startsWith('0')
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

/** Contrôles du formulaire, avant l’appel à `sendContact`. */
export function validateContact(draft: ContactPayload): ContactErrors {
  const errors: ContactErrors = {}
  if (draft.lastName.trim().length < 2) errors.lastName = 'Indiquez votre nom.'
  if (draft.firstName.trim().length < 2) errors.firstName = 'Indiquez votre prénom.'
  if (!isPhone(draft.phone)) errors.phone = 'Indiquez un numéro de téléphone valide.'
  if (!isEmail(draft.email)) errors.email = 'Indiquez une adresse e-mail valide.'
  if (!formations.some((item) => item.slug === draft.formationSlug)) {
    errors.formationSlug = 'Choisissez une formation.'
  }
  if (draft.message.trim().length < 10) {
    errors.message = 'Écrivez votre message (au moins 10 caractères).'
  }
  if (!draft.consent) errors.consent = 'Cochez cette case pour envoyer le message.'
  return errors
}

/**
 * Envoi fictif. Remplacer ce corps par EmailJS, Formspree ou une API
 * sans changer l’appel depuis le formulaire.
 */
export function sendContact(draft: ContactPayload): Promise<void> {
  const payload: ContactPayload = {
    lastName: draft.lastName.trim(),
    firstName: draft.firstName.trim(),
    phone: draft.phone.trim(),
    email: draft.email.trim(),
    formationSlug: draft.formationSlug,
    message: draft.message.trim(),
    consent: draft.consent,
  }
  console.log('[sendContact]', payload)
  return Promise.resolve()
}
