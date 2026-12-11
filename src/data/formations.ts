import type { FaqItem, Formation, FormationFilter, FormationStep } from '@/types'

/** Tarif non communiqué : ne jamais remplacer par un montant inventé. */
export const PRICE_LABEL = '[PRIX À DÉFINIR]'

export const formationsIntro =
  'Permis auto, moto et scooter, à Gray et alentours.'

export const formationFilters: readonly FormationFilter[] = [
  { id: 'toutes', label: 'Toutes' },
  { id: 'auto', label: 'Auto' },
  { id: 'moto', label: 'Moto' },
  { id: 'scooter', label: 'Scooter' },
]

const tarifFaq: FaqItem = {
  question: 'Quel est le tarif ?',
  answer: `Le tarif est ${PRICE_LABEL}. Il est communiqué sur demande, par téléphone ou via le formulaire de contact.`,
}

/** Parcours code → leçons → examen, sans volume horaire inventé. */
function examenSteps(conduite: string): readonly FormationStep[] {
  return [
    {
      title: 'Code',
      text: 'Préparation à l’épreuve théorique du code de la route.',
    },
    {
      title: 'Leçons',
      text: conduite,
    },
    {
      title: 'Examen',
      text: 'Accompagnement le jour de l’épreuve pratique.',
    },
  ]
}

function formation(
  input: Omit<Formation, 'priceLabel' | 'faq'> & { extraFaq?: readonly FaqItem[] },
): Formation {
  const { extraFaq = [], ...rest } = input
  return {
    ...rest,
    priceLabel: PRICE_LABEL,
    faq: [
      {
        question: 'Quel est le prérequis ?',
        answer: rest.ageLabel.startsWith('[')
          ? `Le prérequis de cette formation est ${rest.ageLabel}.`
          : rest.ageLabel.endsWith('.')
            ? rest.ageLabel
            : `${rest.ageLabel}.`,
      },
      tarifFaq,
      {
        question: 'Que comprend la formation ?',
        answer: `La formation comprend : ${rest.included.join(', ')}.`,
      },
      ...extraFaq,
    ],
  }
}

export const formations: readonly Formation[] = [
  formation({
    slug: 'permis-b-manuel',
    title: 'Permis B',
    subtitle: 'Boîte manuelle',
    category: 'auto',
    icon: 'Car',
    ageLabel: '[ÂGE À DÉFINIR]',
    vehicleLabel: 'Volkswagen Golf 8',
    excerpt: 'Apprentissage de la conduite sur boîte manuelle, à Gray et alentours.',
    included: [
      'Préparation au code de la route',
      'Leçons de conduite sur boîte manuelle',
      'Véhicule Volkswagen Golf 8',
      'Accompagnement jusqu’à l’examen',
    ],
    steps: examenSteps('Leçons de conduite sur boîte manuelle, avec un moniteur.'),
  }),
  formation({
    slug: 'permis-b-automatique',
    title: 'Permis B',
    subtitle: 'Boîte automatique',
    category: 'auto',
    icon: 'CarFront',
    ageLabel: '[ÂGE À DÉFINIR]',
    vehicleLabel: 'Volkswagen Polo',
    excerpt: 'Apprentissage de la conduite sur boîte automatique, à Gray et alentours.',
    included: [
      'Préparation au code de la route',
      'Leçons de conduite sur boîte automatique',
      'Véhicule Volkswagen Polo',
      'Accompagnement jusqu’à l’examen',
    ],
    steps: examenSteps('Leçons de conduite sur boîte automatique, avec un moniteur.'),
  }),
  formation({
    slug: 'permis-am',
    title: 'Permis AM',
    subtitle: 'Dès 14 ans – scooter 50 cm³',
    category: 'scooter',
    icon: 'Scooter',
    ageLabel: 'Dès 14 ans',
    vehicleLabel: 'Scooter 50 cm³',
    excerpt: 'Formation au scooter 50 cm³, accessible dès 14 ans.',
    included: [
      'Préparation au code de la route',
      'Leçons sur scooter 50 cm³',
      'Accompagnement jusqu’à l’examen',
    ],
    steps: examenSteps('Leçons de conduite sur scooter 50 cm³, avec un moniteur.'),
  }),
  formation({
    slug: 'permis-a1',
    title: 'Permis A1',
    subtitle: 'Dès 16 ans – moto 125 cm³ (jusqu’à 11 kW)',
    category: 'moto',
    icon: 'Bike',
    ageLabel: 'Dès 16 ans',
    vehicleLabel: 'Moto 125 cm³ (jusqu’à 11 kW)',
    excerpt: 'Moto 125 cm³, dans la limite de 11 kW, dès 16 ans.',
    included: [
      'Préparation au code de la route',
      'Leçons sur moto 125 cm³, jusqu’à 11 kW',
      'Accompagnement jusqu’à l’examen',
    ],
    steps: examenSteps('Leçons de conduite sur moto 125 cm³ (jusqu’à 11 kW), avec un moniteur.'),
  }),
  formation({
    slug: 'permis-a2',
    title: 'Permis A2',
    subtitle: 'Dès 18 ans – moto jusqu’à 35 kW',
    category: 'moto',
    icon: 'Motorbike',
    ageLabel: 'Dès 18 ans',
    vehicleLabel: 'Kawasaki Z650',
    excerpt: 'Moto jusqu’à 35 kW, dès 18 ans, sur Kawasaki Z650.',
    included: [
      'Préparation au code de la route',
      'Leçons sur moto jusqu’à 35 kW',
      'Véhicule Kawasaki Z650',
      'Accompagnement jusqu’à l’examen',
    ],
    steps: examenSteps('Leçons de conduite sur Kawasaki Z650, dans la limite de 35 kW.'),
  }),
  formation({
    slug: 'formation-125',
    title: 'Formation 125 cm³',
    subtitle: 'Accessible avec le permis B',
    category: 'moto',
    icon: 'Gauge',
    ageLabel: 'Accessible avec le permis B',
    vehicleLabel: 'Moto 125 cm³',
    excerpt: 'Pour les titulaires du permis B qui souhaitent conduire une 125 cm³.',
    included: [
      'Formation pratique sur moto 125 cm³',
      'Accès réservé aux titulaires du permis B',
    ],
    steps: [
      {
        title: 'Prérequis',
        text: 'Être titulaire du permis B. Les autres conditions restent [À DÉFINIR].',
      },
      {
        title: 'Formation',
        text: 'Séances de conduite sur moto 125 cm³. Durée : [DURÉE À DÉFINIR].',
      },
      {
        title: 'Validation',
        text: 'Clôture de la formation selon le cadre annoncé par l’école.',
      },
    ],
  }),
]

export function getFormationBySlug(slug: string): Formation | undefined {
  return formations.find((item) => item.slug === slug)
}
