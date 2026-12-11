import type { SchoolContent, TeamMember } from '@/types'

export const ecole: SchoolContent = {
  lead: 'L’Auto École Grayloise forme au permis à Gray et alentours.',
  paragraphs: [
    'Au programme : permis B sur boîte manuelle et boîte automatique, permis AM, permis A1, permis A2 et formation 125 cm³ pour les titulaires du permis B.',
    'L’école met en avant un accompagnement personnalisé, des moniteurs expérimentés et un planning flexible. Le taux de réussite sera affiché lorsqu’il sera connu : [XX %].',
  ],
  teamTitle: 'L’équipe',
  zoneTitle: 'Zone desservie',
  zoneText: 'Les formations se déroulent à Gray et alentours. Les autres communes couvertes seront précisées ici.',
  places: ['Gray (70)', '[COMMUNES À PRÉCISER]'],
}

/**
 * Une fiche témoin, sans nom inventé.
 * Dupliquer l’objet pour chaque moniteur à présenter.
 */
export const equipe: readonly TeamMember[] = [
  {
    id: 'moniteur-1',
    name: '[NOM À DÉFINIR]',
    role: 'Moniteur',
    bio: '[PRÉSENTATION À DÉFINIR]',
  },
]
