import type { Atout } from '@/types'

/**
 * Les cinq atouts de l’accueil.
 * Le taux de réussite reste un placeholder : aucun pourcentage n’est inventé.
 */
export const atouts: readonly Atout[] = [
  {
    id: 'accompagnement',
    title: 'Accompagnement personnalisé',
    text: 'Un suivi adapté au rythme de chaque élève.',
    icon: 'HeartHandshake',
  },
  {
    id: 'moniteurs',
    title: 'Moniteurs expérimentés',
    text: 'Des moniteurs pour vous accompagner jusqu’à l’examen.',
    icon: 'GraduationCap',
  },
  {
    id: 'reussite',
    title: 'Taux de réussite élevé',
    text: 'Taux de réussite : [XX %].',
    icon: 'Trophy',
  },
  {
    id: 'planning',
    title: 'Planning flexible',
    text: 'Des créneaux à composer selon votre emploi du temps. Horaires : [À DÉFINIR].',
    icon: 'CalendarClock',
  },
  {
    id: 'zone',
    title: 'Gray et alentours',
    text: 'Les leçons se déroulent à Gray et dans les environs.',
    icon: 'MapPin',
  },
]
