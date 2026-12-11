import type { Vehicle } from '@/types'

/** Flotte citée par l’école. Pas de modèle ajouté au-delà de cette liste. */
export const vehicules: readonly Vehicle[] = [
  {
    id: 'golf-8',
    name: 'Volkswagen Golf 8',
    usage: 'Permis B – boîte manuelle',
    formationSlug: 'permis-b-manuel',
  },
  {
    id: 'z650',
    name: 'Kawasaki Z650',
    usage: 'Permis A2',
    formationSlug: 'permis-a2',
  },
  {
    id: 'polo',
    name: 'Volkswagen Polo',
    usage: 'Permis B – boîte automatique',
    formationSlug: 'permis-b-automatique',
  },
]
