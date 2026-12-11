/** Entrée de la navigation principale. */
export interface NavItem {
  label: string
  to: string
}

/**
 * Réseau social affiché dans le header et le pied de page.
 * `href` reste vide tant que l’URL réelle n’est pas renseignée.
 */
export interface SocialLink {
  id: 'facebook' | 'instagram' | 'tiktok'
  label: string
  href: string
}

/** Identité, contact et navigation. Aucun chiffre commercial ici. */
export interface SiteInfo {
  name: string
  slogan: string
  tagline: string
  wordmark: readonly string[]
  phoneDisplay: string
  phoneHref: string
  city: string
  area: string
  /** Ligne postale affichée, telle que saisie par l’école. */
  address: string
  streetAddress: string
  postalCode: string
  hours: string
  socials: readonly SocialLink[]
  nav: readonly NavItem[]
}

/** Famille utilisée par le filtre des formations. */
export type FormationCategory = 'auto' | 'moto' | 'scooter'

export type FormationFilterId = FormationCategory | 'toutes'

export interface FormationFilter {
  id: FormationFilterId
  label: string
}

/** Nom d’export Lucide, résolu plus tard dans les composants. */
export type FormationIcon = 'Car' | 'CarFront' | 'Scooter' | 'Bike' | 'Motorbike' | 'Gauge'

export interface FormationStep {
  title: string
  text: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface Formation {
  slug: string
  title: string
  /** Deuxième ligne de la carte, comme sur l’affiche. */
  subtitle: string
  category: FormationCategory
  icon: FormationIcon
  /** Âge ou prérequis. Placeholder si l’école ne l’a pas encore fixé. */
  ageLabel: string
  vehicleLabel: string
  excerpt: string
  priceLabel: string
  included: readonly string[]
  steps: readonly FormationStep[]
  faq: readonly FaqItem[]
}

export interface Vehicle {
  id: string
  name: string
  /** Usage affiché sous le nom, ex. « Permis B – boîte manuelle ». */
  usage: string
  formationSlug: string
}

export type AtoutIcon =
  | 'HeartHandshake'
  | 'GraduationCap'
  | 'Trophy'
  | 'CalendarClock'
  | 'MapPin'

export interface Atout {
  id: string
  title: string
  text: string
  icon: AtoutIcon
}

export interface ForfaitLine {
  label: string
  value: string
}

export interface Forfait {
  id: string
  formationSlug: string
  priceLabel: string
  lines: readonly ForfaitLine[]
}

export interface Financement {
  id: string
  title: string
  text: string
  /** Tant que l’école n’a pas confirmé le dispositif. */
  statusLabel: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
}

/** Fragment d’un paragraphe des mentions légales. */
export interface LegalPiece {
  text: string
  href?: string
  /** Lien qui s’ouvre hors du site. */
  external?: boolean
}

export interface LegalSection {
  id: string
  title: string
  paragraphs: readonly (readonly LegalPiece[])[]
}

export interface SchoolContent {
  lead: string
  paragraphs: readonly string[]
  teamTitle: string
  zoneTitle: string
  zoneText: string
  /** Communes citées. Les inconnues restent en placeholder. */
  places: readonly string[]
}

/** Message du formulaire de contact, avant envoi réel. */
export interface ContactPayload {
  lastName: string
  firstName: string
  phone: string
  email: string
  formationSlug: string
  message: string
  consent: boolean
}
